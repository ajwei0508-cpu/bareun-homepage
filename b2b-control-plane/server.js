'use strict';
/**
 * (주)바른컨설팅 · 바른 메디웹 B2B 구독 잠금 & 멀티테넌트 Threads OAuth 컨트롤 서버
 * - 기본 포트: process.env.B2B_CONTROL_PORT || 3100
 * - 공식 한의원 서버(serve.js / bareunhaniwon.com)와 100% 독립 운영
 * - 구독 상태가 PAUSED / CANCELLED 인 경우 스튜디오 편집 API 및 스레드 발행을 HTTP 403으로 즉시 차단
 */
const http = require('http');
const crypto = require('crypto');
const { createEntitlementStore } = require('./entitlement-store');
const {
  isOAuthConfigured,
  buildAuthorizeUrl,
  verifySignedState,
  exchangeCodeForLongLived,
  validateAndStoreToken,
  refreshDueTokens,
  publishThreadsPostGuarded
} = require('./threads-oauth');

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw.trim()) { resolve({}); return; }
      try { resolve(JSON.parse(raw)); } catch (_) { reject(new Error('Invalid JSON body')); }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

function sendHtml(res, status, title, message, ok) {
  const accent = ok ? '#146C43' : '#B83022';
  const html = `<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${title}</title></head>` +
    `<body style="margin:0;padding:40px 20px;font-family:-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo',sans-serif;background:#ECECE7;color:#17202E;display:flex;justify-content:center;">` +
    `<div style="max-width:520px;width:100%;background:#FFFFFF;border-radius:18px;padding:30px;border:1px solid rgba(20,35,71,0.14);box-shadow:0 16px 36px rgba(20,35,71,0.08);">` +
    `<div style="display:inline-block;padding:4px 10px;border-radius:999px;background:${ok ? '#E7F4ED' : '#FDF0EE'};color:${accent};font-size:12px;font-weight:800;margin-bottom:10px;">${ok ? '연결 완료' : '연결 실패'}</div>` +
    `<h1 style="margin:0 0 10px;font-size:22px;color:#142347;">${title}</h1>` +
    `<p style="margin:0 0 18px;font-size:14.5px;line-height:1.65;color:#475467;">${message}</p>` +
    `<p style="margin:0;font-size:12.5px;color:#667085;">이 창을 닫고 원래 안내 화면으로 돌아가실 수 있습니다.</p>` +
    `</div></body></html>`;
  res.writeHead(status, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}

function safeEqualString(a, b) {
  if (!a || !b) return false;
  const ba = Buffer.from(String(a), 'utf8');
  const bb = Buffer.from(String(b), 'utf8');
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function createControlPlaneServer({ dataDir, env = process.env, fetchImpl = fetch } = {}) {
  const store = createEntitlementStore({ dataDir, tokenSecret: env.B2B_TOKEN_SECRET });

  const server = http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', env.B2B_CORS_ORIGIN || '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Studio-Key, X-Admin-Key');
    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const p = parsedUrl.pathname;

    function requireAdmin() {
      const configured = env.B2B_ADMIN_KEY || '';
      if (!configured) {
        sendJson(res, 503, { ok: false, code: 'ADMIN_KEY_UNCONFIGURED', message: 'B2B_ADMIN_KEY 환경변수가 설정되지 않았습니다.' });
        return false;
      }
      const provided = req.headers['x-admin-key'] || '';
      if (!safeEqualString(provided, configured)) {
        sendJson(res, 401, { ok: false, code: 'INVALID_ADMIN_KEY', message: '관리자 인증 키가 올바르지 않습니다.' });
        return false;
      }
      return true;
    }

    try {
      // 1) Health check
      if (p === '/api/b2b/health' && req.method === 'GET') {
        sendJson(res, 200, {
          ok: true,
          service: 'bareun-b2b-control-plane',
          oauthConfigured: isOAuthConfigured(env),
          billingProvider: 'steppay_pending'
        });
        return;
      }

      // 2) Public License Check (consumed by provisioned license-gate.js)
      if (p === '/api/b2b/license' && req.method === 'GET') {
        const slug = parsedUrl.searchParams.get('slug') || '';
        const t = store.getTenant(slug);
        if (!t) {
          sendJson(res, 404, { ok: false, code: 'TENANT_NOT_FOUND', message: '등록되지 않은 한의원입니다.', basicHomepageMaintained: true });
          return;
        }
        sendJson(res, 200, {
          ok: true,
          slug: t.slug,
          status: t.status,
          tier: t.tier,
          features: t.features,
          basicHomepageMaintained: true,
          lockMessage: t.lockMessage,
          updatedAt: t.updatedAt
        });
        return;
      }

      // 3) Studio Session (Key Auth + Subscription Gate)
      if (p === '/api/b2b/studio/session' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const slug = body.slug || '';
        const studioKey = body.studioKey || req.headers['x-studio-key'] || '';
        const auth = store.verifyStudioKey(slug, studioKey);
        if (!auth.ok) {
          sendJson(res, auth.httpStatus, { ok: false, code: auth.code, message: '스튜디오 인증에 실패했습니다.' });
          return;
        }
        const gate = store.assertFeatureAllowed(slug, 'studio');
        if (!gate.allowed) {
          sendJson(res, gate.httpStatus, { ok: false, ...gate });
          return;
        }
        const state = store.getStudioDraft(slug);
        sendJson(res, 200, {
          ok: true,
          slug: gate.tenant.slug,
          clinicFull: gate.tenant.clinicFull,
          tier: gate.tier,
          status: gate.status,
          features: gate.features,
          draft: state.draft,
          customPages: state.customPages
        });
        return;
      }

      // 4) Studio Save (HARD BLOCK when PAUSED/CANCELLED)
      if (p === '/api/b2b/studio/save' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const slug = body.slug || '';
        const studioKey = body.studioKey || req.headers['x-studio-key'] || '';
        const auth = store.verifyStudioKey(slug, studioKey);
        if (!auth.ok) {
          sendJson(res, auth.httpStatus, { ok: false, code: auth.code, message: '스튜디오 인증에 실패했습니다.' });
          return;
        }
        const gate = store.assertFeatureAllowed(slug, 'studio');
        if (!gate.allowed) {
          sendJson(res, gate.httpStatus, { ok: false, ...gate });
          return;
        }
        const saved = store.saveStudioDraft(slug, body.patch || {});
        sendJson(res, 200, { ok: true, slug, ...saved });
        return;
      }

      // 5) Studio Add Custom Page (ACTIVE + signature_149 ONLY)
      if (p === '/api/b2b/studio/add-page' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const slug = body.slug || '';
        const studioKey = body.studioKey || req.headers['x-studio-key'] || '';
        const auth = store.verifyStudioKey(slug, studioKey);
        if (!auth.ok) {
          sendJson(res, auth.httpStatus, { ok: false, code: auth.code, message: '스튜디오 인증에 실패했습니다.' });
          return;
        }
        const gate = store.assertFeatureAllowed(slug, 'unlimited_pages');
        if (!gate.allowed) {
          sendJson(res, gate.httpStatus, { ok: false, ...gate });
          return;
        }
        const added = store.addCustomPage(slug, body.page || {});
        sendJson(res, 200, { ok: true, slug, ...added });
        return;
      }

      // 6) Threads Status (Public masked summary — NEVER returns token)
      if (p === '/api/b2b/threads/status' && req.method === 'GET') {
        const slug = parsedUrl.searchParams.get('slug') || '';
        const summary = store.getPublicThreadsSummary(slug);
        if (!summary) {
          sendJson(res, 404, { ok: false, code: 'TENANT_NOT_FOUND', message: '등록되지 않은 한의원입니다.' });
          return;
        }
        sendJson(res, 200, { ok: true, oauthConfigured: isOAuthConfigured(env), ...summary });
        return;
      }

      // 7) Threads OAuth Connect URL (requires ACTIVE + X-Studio-Key)
      if (p === '/api/b2b/threads/connect-url' && req.method === 'GET') {
        const slug = parsedUrl.searchParams.get('slug') || '';
        const studioKey = req.headers['x-studio-key'] || '';
        const auth = store.verifyStudioKey(slug, studioKey);
        if (!auth.ok) {
          sendJson(res, auth.httpStatus, { ok: false, code: auth.code, message: '스튜디오 인증 키가 필요합니다.' });
          return;
        }
        const gate = store.assertFeatureAllowed(slug, 'threads_auto');
        if (!gate.allowed) {
          sendJson(res, gate.httpStatus, { ok: false, ...gate });
          return;
        }
        if (!isOAuthConfigured(env)) {
          sendJson(res, 200, {
            ok: true,
            oauthConfigured: false,
            fallbackMode: 'manual_tester_token',
            message: 'Meta OAuth 환경변수 미설정 상태입니다. 초기 테스터 단계에서는 토큰 직접 연결 모드를 이용하세요.'
          });
          return;
        }
        const result = buildAuthorizeUrl({ slug, env });
        sendJson(res, 200, { ok: true, oauthConfigured: true, ...result });
        return;
      }

      // 8) Threads OAuth Callback
      if (p === '/api/b2b/threads/callback' && req.method === 'GET') {
        const code = parsedUrl.searchParams.get('code') || '';
        const state = parsedUrl.searchParams.get('state') || '';
        const errorDesc = parsedUrl.searchParams.get('error_description') || parsedUrl.searchParams.get('error') || '';
        if (errorDesc) {
          sendHtml(res, 400, '스레드 계정 연결이 취소되었습니다', `Meta 응답: ${errorDesc}`, false);
          return;
        }
        const secret = env.B2B_TOKEN_SECRET || env.THREADS_APP_SECRET || '';
        const verified = verifySignedState(state, secret);
        if (!verified.valid) {
          sendHtml(res, 400, '보안 검증 실패', `유효하지 않거나 만료된 요청입니다 (${verified.reason}). 처음부터 다시 시도해 주세요.`, false);
          return;
        }
        const gate = store.assertFeatureAllowed(verified.slug, 'threads_auto');
        if (!gate.allowed) {
          sendHtml(res, 403, '구독 상태 확인 필요', gate.message, false);
          return;
        }
        const exchanged = await exchangeCodeForLongLived({ code, env, fetchImpl });
        const saved = store.saveThreadsToken(verified.slug, exchanged);
        sendHtml(
          res,
          200,
          `@${saved.username} 연결 완료`,
          `${gate.tenant.clinicFull}의 스레드 계정이 안전하게 암호화(AES-256-GCM)되어 연결되었습니다. 만료 예정일: ${String(saved.expiresAt).slice(0, 10)} (7일 주기 자동 연장).`,
          true
        );
        return;
      }

      // 9) Threads Manual Token Save (Tester mode, guarded by ACTIVE + studioKey)
      if (p === '/api/b2b/threads/token' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const slug = body.slug || '';
        const studioKey = body.studioKey || req.headers['x-studio-key'] || '';
        const auth = store.verifyStudioKey(slug, studioKey);
        if (!auth.ok) {
          sendJson(res, auth.httpStatus, { ok: false, code: auth.code, message: '스튜디오 인증에 실패했습니다.' });
          return;
        }
        const result = await validateAndStoreToken({
          store,
          slug,
          rawToken: body.rawToken,
          env,
          fetchImpl
        });
        sendJson(res, result.httpStatus, result);
        return;
      }

      // 10) Threads Publish Readiness Check (enforces ACTIVE + threads_auto gate)
      if (p === '/api/b2b/threads/publish-check' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const slug = body.slug || '';
        const studioKey = body.studioKey || req.headers['x-studio-key'] || '';
        const auth = store.verifyStudioKey(slug, studioKey);
        if (!auth.ok) {
          sendJson(res, auth.httpStatus, { ok: false, code: auth.code, message: '스튜디오 인증에 실패했습니다.' });
          return;
        }
        const result = await publishThreadsPostGuarded({
          store,
          slug,
          text: body.text || '연결 상태 점검',
          dryRun: true,
          fetchImpl
        });
        sendJson(res, result.httpStatus, result);
        return;
      }

      // 11) Admin: List / Register Tenants
      if (p === '/api/b2b/admin/tenants' && req.method === 'GET') {
        if (!requireAdmin()) return;
        sendJson(res, 200, { ok: true, tenants: store.listTenants() });
        return;
      }
      if (p === '/api/b2b/admin/tenants' && req.method === 'POST') {
        if (!requireAdmin()) return;
        const body = await readJsonBody(req);
        const created = store.registerTenant({ ...body, actor: 'admin_api' });
        sendJson(res, 201, { ok: true, ...created });
        return;
      }

      // 12) Admin: Set Tenant Subscription Status
      const statusMatch = p.match(/^\/api\/b2b\/admin\/tenants\/([a-z0-9_-]+)\/status$/i);
      if (statusMatch && req.method === 'POST') {
        if (!requireAdmin()) return;
        const body = await readJsonBody(req);
        const updated = store.setTenantStatus(statusMatch[1], body.status, body.reason || '', 'admin_api');
        sendJson(res, 200, { ok: true, tenant: updated });
        return;
      }

      // 13) Admin: Refresh Due Threads Tokens (ACTIVE tenants only)
      if (p === '/api/b2b/admin/threads/refresh-due' && req.method === 'POST') {
        if (!requireAdmin()) return;
        const body = await readJsonBody(req);
        const report = await refreshDueTokens({
          store,
          minAgeDays: typeof body.minAgeDays === 'number' ? body.minAgeDays : 7,
          fetchImpl
        });
        sendJson(res, 200, { ok: true, report });
        return;
      }

      sendJson(res, 404, { ok: false, code: 'NOT_FOUND', message: `알 수 없는 경로: ${p}` });
    } catch (err) {
      sendJson(res, 500, { ok: false, code: 'INTERNAL_ERROR', message: err.message });
    }
  });

  return { server, store };
}

if (require.main === module) {
  const port = Number(process.env.B2B_CONTROL_PORT || 3100);
  const { server } = createControlPlaneServer();
  server.listen(port, '127.0.0.1', () => {
    console.log(`[B2B-CONTROL-PLANE] Listening on http://127.0.0.1:${port} (oauthConfigured=${isOAuthConfigured(process.env)})`);
  });
}

module.exports = { createControlPlaneServer };
