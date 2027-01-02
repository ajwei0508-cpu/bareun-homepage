#!/usr/bin/env node
'use strict';

/**
 * Surgical 0-KRW Slot 3 (Director Portrait) Live Updater for Bareun Health Notes
 * Usage: node update-healthnote-slot3.js <noteId> <localImagePath> [slot1|slot2|slot3]
 *
 * - Uploads a locally generated & eye-verified 0-KRW image to Cafe24 WordPress Media Library
 * - Updates ONLY the specified note slot inside `bareun_health_notes_cfg_v1`
 * - Clears WP Super Cache automatically (zero frozen files modified, zero paid APIs called)
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const CANONICAL = 'https://www.bareunhaniwon.com';

function loadPuppeteer() {
  const candidates = [
    path.join(__dirname, '..', '..', 'wealthywei', 'node_modules', 'puppeteer-core'),
    path.join(__dirname, 'node_modules', 'puppeteer-core'),
    'D:\\wealthywei\\node_modules\\puppeteer-core',
    'puppeteer-core'
  ];
  const brainDir = path.join(os.homedir(), '.gemini', 'antigravity', 'brain');
  if (fs.existsSync(brainDir)) {
    for (const sub of fs.readdirSync(brainDir)) {
      candidates.push(path.join(brainDir, sub, 'scratch', 'node_modules', 'puppeteer-core'));
    }
  }
  for (const c of candidates) {
    try { return require(c); } catch (e) {}
  }
  throw new Error('puppeteer-core not found');
}

function loadWpCredentials() {
  if (process.env.BAREUN_WP_USER && process.env.BAREUN_WP_PASS) {
    return { user: process.env.BAREUN_WP_USER, pass: process.env.BAREUN_WP_PASS };
  }
  const deployPath = path.join(__dirname, 'deploy-cafe24.js');
  if (fs.existsSync(deployPath)) {
    const src = fs.readFileSync(deployPath, 'utf8');
    const um = src.match(/#user_login['"],\s*['"]([^'"]+)['"]/);
    const pm = src.match(/#user_pass['"],\s*['"]([^'"]+)['"]/);
    if (um && pm) return { user: um[1], pass: pm[1] };
  }
  throw new Error('WP credentials not found');
}

function toDataUrl(filePath) {
  const buf = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : (ext === '.webp' ? 'image/webp' : 'image/jpeg');
  return `data:${mime};base64,` + buf.toString('base64');
}

(async () => {
  const noteId = String(process.argv[2] || '').trim().replace(/^health-note-/i, '');
  const localImg = String(process.argv[3] || '').trim();
  const slotKey = String(process.argv[4] || 'slot3').toLowerCase();

  if (!noteId || !localImg || !fs.existsSync(localImg)) {
    console.error('Usage: node update-healthnote-slot3.js <noteId> <localImagePath> [slot1|slot2|slot3]');
    process.exit(1);
  }

  const fieldMap = {
    slot1: 'empathyIllustImg',
    slot2: 'deepIllustImg',
    slot3: 'routineIllustImg'
  };
  const targetField = fieldMap[slotKey] || 'routineIllustImg';
  const creds = loadWpCredentials();
  const puppeteer = loadPuppeteer();

  let browser;
  try {
    browser = await puppeteer.launch({
      executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled']
    });
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36');

    await page.goto(`${CANONICAL}/wp-login.php`, { waitUntil: 'networkidle2', timeout: 30000 });
    for (let attempt = 1; attempt <= 2; attempt++) {
      if (!page.url().includes('wp-login.php')) break;
      const confirmBtn = await page.$('#correct-admin-email');
      if (confirmBtn) {
        await Promise.all([page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 20000 }).catch(() => {}), confirmBtn.click()]);
        break;
      }
      await page.waitForSelector('#user_login', { timeout: 15000 });
      await page.evaluate(() => {
        const u = document.getElementById('user_login');
        const p = document.getElementById('user_pass');
        if (u) u.value = '';
        if (p) p.value = '';
      });
      await page.type('#user_login', creds.user, { delay: 15 });
      await page.type('#user_pass', creds.pass, { delay: 15 });
      await Promise.all([page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 25000 }).catch(() => {}), page.click('#wp-submit')]);
    }

    await page.goto(`${CANONICAL}/wp-admin/post-new.php`, { waitUntil: 'domcontentloaded', timeout: 25000 });
    const nonce = await page.evaluate(() => {
      if (window.wpApiSettings && window.wpApiSettings.nonce) return window.wpApiSettings.nonce;
      const scripts = Array.from(document.querySelectorAll('script')).map(s => s.textContent || '');
      for (const t of scripts) {
        const m = t.match(/"nonce":"([a-f0-9]+)"/);
        if (m) return m[1];
      }
      return '';
    });
    if (!nonce) throw new Error('WP REST nonce unavailable');

    const safeFile = `bareun_hn_${noteId.slice(0, 26)}_${slotKey}_0krw.jpg`;
    const upRes = await page.evaluate(async ({ wpNonce, fileName, dataUrl }) => {
      const r = await fetch('/wp-json/bareun/v1/studio/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': wpNonce },
        body: JSON.stringify({ fileName, dataUrl })
      });
      return await r.json();
    }, { wpNonce: nonce, fileName: safeFile, dataUrl: toDataUrl(localImg) });

    if (!upRes || !upRes.ok || !upRes.url) {
      throw new Error('Upload failed: ' + JSON.stringify(upRes));
    }
    const liveUrl = String(upRes.url).replace(/^http:\/\//i, 'https://');

    const saveRes = await page.evaluate(async ({ wpNonce, id, field, imgUrl }) => {
      const g = await fetch('/wp-json/bareun/v1/studio/health-notes?_t=' + Date.now(), { headers: { 'X-WP-Nonce': wpNonce } });
      const gj = await g.json();
      if (!gj || !gj.healthNotesConfig || !Array.isArray(gj.healthNotesConfig.notes)) {
        return { ok: false, err: 'Invalid healthNotesConfig' };
      }
      const note = gj.healthNotesConfig.notes.find(x => x && String(x.id || '').toLowerCase() === id.toLowerCase());
      if (!note) return { ok: false, err: 'Note not found: ' + id };
      note[field] = imgUrl;
      const p = await fetch('/wp-json/bareun/v1/studio/health-notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': wpNonce },
        body: JSON.stringify({ healthNotesConfig: gj.healthNotesConfig })
      });
      return { status: p.status, body: await p.json() };
    }, { wpNonce: nonce, id: noteId, field: targetField, imgUrl: liveUrl });

    if (!saveRes.body || !saveRes.body.ok) {
      throw new Error('Save failed: ' + JSON.stringify(saveRes));
    }

    await page.goto(`${CANONICAL}/wp-admin/options-general.php?page=wpsupercache`, { waitUntil: 'domcontentloaded', timeout: 15000 }).catch(() => {});
    await page.evaluate(() => {
      const btn = document.querySelector('input[name="wp_delete_cache"], button[name="wp_delete_cache"]');
      if (btn && btn.form) btn.form.submit();
    }).catch(() => {});
    await new Promise(r => setTimeout(r, 1200));

    console.log(JSON.stringify({ ok: true, noteId, slot: slotKey, field: targetField, url: liveUrl, pageUrl: `${CANONICAL}/health-note-${noteId}/` }, null, 2));
  } catch (err) {
    console.error('[UPDATE ERROR]', err.message || err);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close().catch(() => {});
    process.exit(process.exitCode || 0);
  }
})();
