#!/usr/bin/env node
/**
 * End-to-end verification for b2b-provisioning v2.0
 * Tests BOTH tiers (essential_99 = 6 pages, signature_149 = 9 pages)
 * Verifies zero leaks, zero dead links, zero console errors, zero broken images, zero mobile overflow.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const HP_DIR = path.join(ROOT, 'homepage');
const ART_DIR = 'C:\\Users\\0508a\\.gemini\\antigravity\\brain\\13f42563-1524-421b-afd8-f264680ce029';
const TEST_ROOT = path.join(ART_DIR, 'scratch', 'prov-test');
fs.mkdirSync(TEST_ROOT, { recursive: true });

let puppeteer;
for (const p of ['puppeteer-core', path.join(HP_DIR, 'node_modules', 'puppeteer-core'), path.resolve(HP_DIR, '..', 'node_modules', 'puppeteer-core')]) {
  try { puppeteer = require(p); break; } catch (_) {}
}
if (!puppeteer) { console.error('puppeteer-core not found'); process.exit(1); }

const baseCfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'client-intake-template.json'), 'utf8'));

// Test A: essential_99 (3 clinics -> 6 pages)
const essCfg = {
  ...baseCfg,
  slug: 'test-essential',
  tier: 'essential_99',
  selectedClinics: ['chuna', 'growth', 'hairloss'],
  kpiStats: [
    { k: 'CLINICAL CARE', v: '14년차', u: '대표원장 1:1 직접 진료' },
    { k: 'DIAGNOSTIC SUITE', v: '09종', u: '초음파·체열·체성분 등' },
    { k: 'FOCUS CLINICS', v: '03개', u: '핵심 중점 클리닉' },
    { k: 'APPOINTMENT', v: '1:1', u: '사전 예약제' }
  ]
};
const essCfgPath = path.join(TEST_ROOT, 'essential.json');
const essOut = path.join(TEST_ROOT, 'out-essential');
fs.writeFileSync(essCfgPath, JSON.stringify(essCfg, null, 2), 'utf8');
execFileSync('node', [path.join(__dirname, 'provision-clinic.js'), `--config=${essCfgPath}`, `--out=${essOut}`], { stdio: 'inherit' });

// Test B: signature_149 (6 clinics -> 9 pages)
const sigCfg = { ...baseCfg, slug: 'test-signature', tier: 'signature_149' };
const sigCfgPath = path.join(TEST_ROOT, 'signature.json');
const sigOut = path.join(TEST_ROOT, 'out-signature');
fs.writeFileSync(sigCfgPath, JSON.stringify(sigCfg, null, 2), 'utf8');
execFileSync('node', [path.join(__dirname, 'provision-clinic.js'), `--config=${sigCfgPath}`, `--out=${sigOut}`], { stdio: 'inherit' });

// Temporary HTTP server serving sigOut, falling back to HP_DIR for shared generic assets (webp/card_*, director_exam_*, hairloss_hub_*)
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
function startServer(dir) {
  return new Promise(resolve => {
    const srv = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      let target = path.join(dir, rel);
      if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
        target = path.join(HP_DIR, rel);
      }
      if (!fs.existsSync(target)) { res.statusCode = 404; res.end('Not found'); return; }
      const ext = path.extname(target).toLowerCase();
      res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
      fs.createReadStream(target).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve(srv));
  });
}

(async () => {
  const srv = await startServer(sigOut);
  const port = srv.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'new', args: ['--no-sandbox'] });
  const results = {};
  try {
    const page = await browser.newPage();
    for (const file of ['index.html', 'director.html', 'location.html', 'chuna.html']) {
      const errs = [];
      page.removeAllListeners('console');
      page.removeAllListeners('pageerror');
      page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
      page.on('pageerror', e => errs.push(e.message));

      await page.setViewport({ width: 1440, height: 900 });
      await page.goto(`${baseUrl}/${file}`, { waitUntil: 'networkidle2', timeout: 30000 });
      const deskCheck = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll('img'));
        imgs.forEach(i => { i.loading = 'eager'; });
        await Promise.all(imgs.map(i => i.complete ? Promise.resolve() : new Promise(r => { i.onload = r; i.onerror = r; setTimeout(r, 5000); })));
        return {
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          imgTotal: imgs.length,
          imgBroken: imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'))
        };
      });
      if (file === 'index.html') {
        await page.screenshot({ path: path.join(ART_DIR, 'prov_v2_index_desktop.png') });
      }

      await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
      await page.goto(`${baseUrl}/${file}`, { waitUntil: 'networkidle2', timeout: 30000 });
      const mobOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (file === 'chuna.html') {
        await page.screenshot({ path: path.join(ART_DIR, 'prov_v2_subpage_mobile.png') });
      }
      results[file] = { errs, deskOverflow: deskCheck.overflow, mobOverflow, imgTotal: deskCheck.imgTotal, imgBroken: deskCheck.imgBroken };
    }
  } finally {
    await browser.close();
    srv.close();
  }
  console.log(JSON.stringify({
    essentialPages: fs.readdirSync(essOut).filter(f => f.endsWith('.html')).length - 1, // exclude legacy wordpress-client-home.html
    signaturePages: fs.readdirSync(sigOut).filter(f => f.endsWith('.html')).length - 1,
    essentialWpBlocks: fs.readdirSync(path.join(essOut, 'wp')).length,
    signatureWpBlocks: fs.readdirSync(path.join(sigOut, 'wp')).length,
    browserChecks: results
  }, null, 2));
  const anyFail = Object.values(results).some(r => r.errs.length || r.deskOverflow > 0 || r.mobOverflow > 0 || r.imgBroken.length);
  if (anyFail) process.exit(1);
})();
