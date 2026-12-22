'use strict';
/**
 * Comprehensive End-to-End Test Suite for b2b-control-plane & provisioned license-gate.js
 * - Zero real Meta API calls (mocked fetchImpl)
 * - Zero persistent pollution (uses OS temp dir)
 */
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { spawn, execFileSync } = require('child_process');
const { createControlPlaneServer } = require('./server');
const { encryptSecret, decryptSecret } = require('./entitlement-store');
const { createSignedState, verifySignedState, refreshDueTokens } = require('./threads-oauth');

function createMockFetch() {
  const calls = [];
  const fn = async (url, init = {}) => {
    calls.push({ url: String(url), method: init.method || 'GET' });
    const u = String(url);
    if (u.includes('/oauth/access_token')) {
      return { ok: true, status: 200, json: async () => ({ access_token: 'short_tok_abc', user_id: '10001' }) };
    }
    if (u.includes('/access_token?')) {
      return { ok: true, status: 200, json: async () => ({ access_token: 'long_tok_xyz_999', expires_in: 5184000 }) };
    }
    if (u.includes('/refresh_access_token?')) {
      return { ok: true, status: 200, json: async () => ({ access_token: 'refreshed_long_tok_777', expires_in: 5184000 }) };
    }
    if (u.includes('/v1.0/me?')) {
      return { ok: true, status: 200, json: async () => ({ id: '10001', username: 'khsu_clinic', name: '경희수한의원' }) };
    }
    return { ok: false, status: 404, json: async () => ({ error: { message: 'Mock endpoint not handled: ' + u } }) };
  };
  fn.calls = calls;
  return fn;
}

async function httpJson(url, { method = 'GET', headers = {}, body } = {}) {
  const opts = { method, headers: { ...headers } };
  if (body !== undefined) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(url, opts);
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

async function testLicenseGateInBrowser(controlBaseUrl, slug, tmpDir) {
  const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (!fs.existsSync(CHROME)) {
    console.log('[SKIP] Chrome not found for live license-gate DOM check');
    return;
  }
  const provOut = path.join(tmpDir, 'prov-out');
  const cfgPath = path.join(tmpDir, 'cfg.json');
  const tpl = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../b2b-provisioning/client-intake-template.json'), 'utf8'));
  tpl.slug = slug;
  tpl.licenseApiUrl = `${controlBaseUrl}/api/b2b/license`;
  fs.writeFileSync(cfgPath, JSON.stringify(tpl, null, 2), 'utf8');
  execFileSync('node', [path.resolve(__dirname, '../b2b-provisioning/provision-clinic.js'), `--config=${cfgPath}`, `--out=${provOut}`], { stdio: 'pipe' });

  // Serve minimal test page referencing provisioned license-gate.js & subscription-manifest.json
  const testHtml = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>Gate Test</title></head><body>
    <div id="basic-site">기본 홈페이지 정상 표시</div>
    <div id="studio-widget" data-sub-feature="studio"><input id="studio-input" value="editable"><button id="studio-btn">저장</button></div>
    <script src="license-gate.js"></script>
  </body></html>`;
  const testSrv = http.createServer((req, res) => {
    const p = (req.url || '/').split('?')[0];
    if (p === '/') { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.end(testHtml); return; }
    const fp = path.join(provOut, p.replace(/^\/+/, ''));
    if (fs.existsSync(fp)) {
      res.setHeader('Content-Type', fp.endsWith('.js') ? 'application/javascript' : 'application/json');
      fs.createReadStream(fp).pipe(res);
      return;
    }
    res.statusCode = 404; res.end('not found');
  });
  await new Promise(r => testSrv.listen(0, '127.0.0.1', r));
  const testUrl = `http://127.0.0.1:${testSrv.address().port}/`;

  const port = 9251;
  const proc = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    `--remote-debugging-port=${port}`,
    '--user-data-dir=' + path.join(tmpDir, 'chrome-gate'),
    'about:blank'
  ], { stdio: 'ignore' });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let ws;
  try {
    for (let i = 0; i < 30; i++) {
      try { const r = await fetch(`http://127.0.0.1:${port}/json/version`); if (r.ok) break; } catch {}
      await sleep(150);
    }
    const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let id = 0;
    const pending = new Map();
    ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.id && pending.has(m.id)) {
        const { res, rej } = pending.get(m.id); pending.delete(m.id);
        if (m.error) rej(new Error(JSON.stringify(m.error))); else res(m.result);
      }
    };
    const send = (method, params = {}) => new Promise((res, rej) => {
      const mid = ++id; pending.set(mid, { res, rej }); ws.send(JSON.stringify({ id: mid, method, params }));
    });
    const evalJs = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true })).result.value;

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Page.navigate', { url: testUrl });
    await sleep(600);
    const domState = await evalJs(`(() => ({
      subStatus: window.BAREUN_SUB_STATUS,
      basicVisible: document.getElementById('basic-site').textContent.includes('정상'),
      lockedAttr: document.getElementById('studio-widget').getAttribute('data-sub-locked'),
      inputDisabled: document.getElementById('studio-input').disabled,
      btnDisabled: document.getElementById('studio-btn').disabled,
      overlayCount: document.querySelectorAll('.bareun-sub-lock-overlay').length
    }))()`);
    assert.strictEqual(domState.subStatus, 'CANCELLED', 'Browser license-gate must observe CANCELLED');
    assert.strictEqual(domState.basicVisible, true, 'Basic homepage must stay visible');
    assert.strictEqual(domState.lockedAttr, 'true', 'Studio widget must have data-sub-locked=true');
    assert.strictEqual(domState.inputDisabled, true, 'Studio input must be disabled');
    assert.strictEqual(domState.btnDisabled, true, 'Studio button must be disabled');
    assert.strictEqual(domState.overlayCount, 1, 'Lock overlay must be injected');
    console.log('[PASS] Live Chrome license-gate.js DOM lock on CANCELLED');
  } finally {
    if (ws) ws.close();
    proc.kill();
    testSrv.close();
  }
}

async function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bareun-b2b-cp-'));
  const mockFetch = createMockFetch();
  const testEnv = {
    B2B_TOKEN_SECRET: 'unit-test-secret-32-bytes-minimum-123456',
    B2B_ADMIN_KEY: 'unit-admin-key-xyz',
    THREADS_APP_ID: '1234567890',
    THREADS_APP_SECRET: 'mock-meta-app-secret',
    THREADS_REDIRECT_URI: 'https://control.example.com/api/b2b/threads/callback'
  };

  // Crypto & OAuth state unit assertions
  const blob = encryptSecret('secret_access_token_123', testEnv.B2B_TOKEN_SECRET);
  assert.strictEqual(blob.alg, 'aes-256-gcm');
  assert.ok(!JSON.stringify(blob).includes('secret_access_token_123'), 'Ciphertext must not expose plaintext');
  assert.strictEqual(decryptSecret(blob, testEnv.B2B_TOKEN_SECRET), 'secret_access_token_123');
  const st = createSignedState('clinic-a', testEnv.B2B_TOKEN_SECRET);
  assert.strictEqual(verifySignedState(st, testEnv.B2B_TOKEN_SECRET).valid, true);
  assert.strictEqual(verifySignedState(st + 'tamper', testEnv.B2B_TOKEN_SECRET).valid, false);
  console.log('[PASS] AES-256-GCM encryption & signed OAuth state');

  const { server, store } = createControlPlaneServer({ dataDir: tmpDir, env: testEnv, fetchImpl: mockFetch });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;

  try {
    // 1) Health & Admin auth guard
    const health = await httpJson(`${base}/api/b2b/health`);
    assert.strictEqual(health.status, 200);
    assert.strictEqual(health.data.oauthConfigured, true);
    assert.strictEqual(health.data.billingProvider, 'steppay_pending');

    const badAdmin = await httpJson(`${base}/api/b2b/admin/tenants`, { headers: { 'X-Admin-Key': 'wrong' } });
    assert.strictEqual(badAdmin.status, 401);
    console.log('[PASS] Health check & admin 401 guard');

    // 2) Register essential_99 & signature_149
    const regEss = await httpJson(`${base}/api/b2b/admin/tenants`, {
      method: 'POST',
      headers: { 'X-Admin-Key': testEnv.B2B_ADMIN_KEY },
      body: { slug: 'ess-clinic', clinicFull: '에센셜한의원', tier: 'essential_99' }
    });
    assert.strictEqual(regEss.status, 201);
    const essKey = regEss.data.studioKey;
    assert.ok(essKey.startsWith('bm_studio_'));

    const regSig = await httpJson(`${base}/api/b2b/admin/tenants`, {
      method: 'POST',
      headers: { 'X-Admin-Key': testEnv.B2B_ADMIN_KEY },
      body: { slug: 'sig-clinic', clinicFull: '시그니처한의원', tier: 'signature_149' }
    });
    assert.strictEqual(regSig.status, 201);
    const sigKey = regSig.data.studioKey;
    console.log('[PASS] Tenant registration (essential_99 & signature_149)');

    // 3) ACTIVE essential_99 permissions
    const essLic = await httpJson(`${base}/api/b2b/license?slug=ess-clinic`);
    assert.strictEqual(essLic.status, 200);
    assert.strictEqual(essLic.data.features.studio, true);
    assert.strictEqual(essLic.data.features.threads_auto, true);
    assert.strictEqual(essLic.data.features.free_template_updates, true);
    assert.strictEqual(essLic.data.features.unlimited_pages, false);

    const badKey = await httpJson(`${base}/api/b2b/studio/session`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: 'wrong' }
    });
    assert.strictEqual(badKey.status, 401);

    const essSess = await httpJson(`${base}/api/b2b/studio/session`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey }
    });
    assert.strictEqual(essSess.status, 200);

    const essSave = await httpJson(`${base}/api/b2b/studio/save`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey, patch: { banner: '정상 영업' } }
    });
    assert.strictEqual(essSave.status, 200);

    const essAdd = await httpJson(`${base}/api/b2b/studio/add-page`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey, page: { title: '추가페이지' } }
    });
    assert.strictEqual(essAdd.status, 403);
    assert.strictEqual(essAdd.data.code, 'TIER_UPGRADE_REQUIRED');

    const sigAdd = await httpJson(`${base}/api/b2b/studio/add-page`, {
      method: 'POST', body: { slug: 'sig-clinic', studioKey: sigKey, page: { title: '추가페이지' } }
    });
    assert.strictEqual(sigAdd.status, 200);
    console.log('[PASS] ACTIVE tier enforcement (essential vs signature)');

    // 4) Threads connect & encrypted storage (no raw token exposure)
    const connUrl = await httpJson(`${base}/api/b2b/threads/connect-url?slug=ess-clinic`, {
      headers: { 'X-Studio-Key': essKey }
    });
    assert.strictEqual(connUrl.status, 200);
    assert.ok(connUrl.data.authorizeUrl.startsWith('https://threads.net/oauth/authorize?'));

    const tokSave = await httpJson(`${base}/api/b2b/threads/token`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey, rawToken: 'short_input_tok' }
    });
    assert.strictEqual(tokSave.status, 200);
    assert.strictEqual(tokSave.data.threads.username, 'khsu_clinic');

    const rawDbText = fs.readFileSync(store.storePath, 'utf8');
    assert.ok(!rawDbText.includes('long_tok_xyz_999'), 'tenants.json must NOT contain plaintext token');
    assert.ok(!rawDbText.includes(essKey), 'tenants.json must NOT contain plaintext studioKey');

    const pubSt = await httpJson(`${base}/api/b2b/threads/status?slug=ess-clinic`);
    assert.strictEqual(pubSt.status, 200);
    assert.strictEqual(pubSt.data.connected, true);
    assert.ok(!JSON.stringify(pubSt.data).includes('long_tok_xyz_999'), 'status API must NOT expose token');

    const dryOk = await httpJson(`${base}/api/b2b/threads/publish-check`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey, text: '테스트 게시' }
    });
    assert.strictEqual(dryOk.status, 200);
    assert.strictEqual(dryOk.data.readyToPublish, true);
    console.log('[PASS] Threads encrypted token storage & publish-check');

    // 5) PAUSED blocks Studio & Threads while basic homepage remains true
    await httpJson(`${base}/api/b2b/admin/tenants/ess-clinic/status`, {
      method: 'POST',
      headers: { 'X-Admin-Key': testEnv.B2B_ADMIN_KEY },
      body: { status: 'PAUSED', reason: 'D+10 미납' }
    });
    const pausedLic = await httpJson(`${base}/api/b2b/license?slug=ess-clinic`);
    assert.strictEqual(pausedLic.data.basicHomepageMaintained, true);
    assert.strictEqual(pausedLic.data.features.studio, false);
    assert.strictEqual(pausedLic.data.features.threads_auto, false);
    assert.strictEqual(pausedLic.data.features.free_template_updates, false);

    const pSave = await httpJson(`${base}/api/b2b/studio/save`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey, patch: { banner: '차단되어야함' } }
    });
    assert.strictEqual(pSave.status, 403);
    assert.strictEqual(pSave.data.code, 'SUBSCRIPTION_PAUSED');
    const pPub = await httpJson(`${base}/api/b2b/threads/publish-check`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey, text: '차단' }
    });
    assert.strictEqual(pPub.status, 403);
    assert.strictEqual(pPub.data.code, 'SUBSCRIPTION_PAUSED');
    console.log('[PASS] PAUSED lock blocks Studio & Threads (HTTP 403)');

    // 6) CANCELLED blocks Studio, Threads token, publish, AND refreshDueTokens skips inactive
    await httpJson(`${base}/api/b2b/admin/tenants/ess-clinic/status`, {
      method: 'POST',
      headers: { 'X-Admin-Key': testEnv.B2B_ADMIN_KEY },
      body: { status: 'CANCELLED', reason: '구독 해지' }
    });
    const cSess = await httpJson(`${base}/api/b2b/studio/session`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey }
    });
    assert.strictEqual(cSess.status, 403);
    assert.strictEqual(cSess.data.code, 'SUBSCRIPTION_CANCELLED');
    const cTok = await httpJson(`${base}/api/b2b/threads/token`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey, rawToken: 'new_tok' }
    });
    assert.strictEqual(cTok.status, 403);
    assert.strictEqual(cTok.data.code, 'SUBSCRIPTION_CANCELLED');

    const refSkipped = await refreshDueTokens({ store, minAgeDays: 0, fetchImpl: mockFetch });
    const essRef = refSkipped.find(r => r.slug === 'ess-clinic');
    assert.strictEqual(essRef.result, 'skipped_inactive');
    console.log('[PASS] CANCELLED lock & refreshDueTokens skips inactive');

    // 7) Live Chrome test of provisioned license-gate.js on CANCELLED
    await testLicenseGateInBrowser(base, 'ess-clinic', tmpDir);

    // 8) Re-activate -> ACTIVE immediately restores access & draft is preserved
    await httpJson(`${base}/api/b2b/admin/tenants/ess-clinic/status`, {
      method: 'POST',
      headers: { 'X-Admin-Key': testEnv.B2B_ADMIN_KEY },
      body: { status: 'ACTIVE', reason: '재구독' }
    });
    const reSess = await httpJson(`${base}/api/b2b/studio/session`, {
      method: 'POST', body: { slug: 'ess-clinic', studioKey: essKey }
    });
    assert.strictEqual(reSess.status, 200);
    assert.strictEqual(reSess.data.draft.banner, '정상 영업', 'Saved draft must remain intact after reactivation');

    const refActive = await refreshDueTokens({ store, minAgeDays: 0, fetchImpl: mockFetch });
    assert.strictEqual(refActive.find(r => r.slug === 'ess-clinic').result, 'refreshed');
    console.log('[PASS] Re-activation restores Studio & Threads refresh cleanly');

    console.log('\nALL CONTROL-PLANE TESTS PASSED (100%)');
  } finally {
    server.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch(err => {
  console.error('[FAIL]', err);
  process.exit(1);
});
