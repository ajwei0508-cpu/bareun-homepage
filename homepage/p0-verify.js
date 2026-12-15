#!/usr/bin/env node
'use strict';

/**
 * Phase P0 Black-Box Acceptance & Regression Verification Harness (Round 2)
 * Target: c:\Users\0508a\.gemini\antigravity\scratch\바른한의원 홈페이지\homepage
 * Live:   https://www.bareunhaniwon.com/
 *
 * Usage:
 *   node p0-verify.js --mode=local
 *   node p0-verify.js --mode=live
 *   node p0-verify.js --mode=all
 *   node p0-verify.js --mode=live --screenshot-dir=C:\path\to\screenshots
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { execSync, spawnSync } = require('child_process');

const REPO_DIR = __dirname;
const DEFAULT_SCREENSHOT_DIR = 'C:\\Users\\0508a\\.gemini\\antigravity\\brain\\e1cbfb5b-bb9b-4920-9853-e34c1777e523\\scratch\\teamwork_tmp\\screenshots';
const LIVE_ORIGIN = process.env.BAREUN_LIVE_ORIGIN || 'https://www.bareunhaniwon.com';

const FROZEN_FILES = [
  'seo-master-config.js',
  'geo-entity-dossier.js',
  'auto-blog-engine.js',
  'disease-blog-seed-data.js',
  'body-3d-auto-notes-data.js',
  'llms.txt',
  'llms-full.txt',
  'wp-published-posts-map.json',
  'wp-plugin/bareun-member-private-qna/bareun-member-private-qna.php',
  'deploy-cafe24.js'
];

const DETAIL_SLUGS = [
  'director',
  'chuna',
  'growth',
  'diet-zero',
  'hairloss',
  'hairloss-male',
  'hairloss-alopecia',
  'hairloss-female',
  'hairloss-seborrheic',
  'gongjindan',
  'prostate',
  'infertility',
  'cold-hands-feet',
  'traffic-accident',
  'headache-dizziness',
  'chuna-yakchim',
  'ultrasound-yakchim',
  'knee-joint',
  'gastritis-reflux',
  'rhinitis',
  'tmj-asymmetry',
  'hifu-lifting'
];

const CHUNA_TRAFFIC_SLUGS = new Set([
  'chuna',
  'chuna-yakchim',
  'traffic-accident',
  'knee-joint',
  'tmj-asymmetry',
  'ultrasound-yakchim'
]);

const REASSURANCE_LINE1 = '✓ 검사·상담만 먼저 확인 가능 (치료·한약 처방 강요 없음)';
const REASSURANCE_LINE3 = '✓ 안정위 대표원장 처음부터 끝까지 1:1 프라이빗 단독 진료';

function getExpectedReassuranceLine2(slug) {
  if (CHUNA_TRAFFIC_SLUGS.has(slug)) {
    return '✓ 건보 추나요법(연 20회) · 교통사고 자동차보험 본인부담금 0원 기준 안내';
  }
  if (slug === 'hairloss' || slug.startsWith('hairloss-')) {
    return '✓ 200배 고배율 두피 확대경 · 적외선 체열(DITI)로 두피열·모낭 정밀 확인';
  }
  if (slug === 'prostate') {
    return '✓ 체열(DITI)·자율신경(HRV)·맥진으로 배뇨·골반 울혈 원인 정밀 확인';
  }
  if (slug === 'growth') {
    return '✓ 방사선 0 무방사선 초음파 성장판 참고 평가 · 체성분(인바디) 정밀 확인';
  }
  if (slug === 'diet-zero') {
    return '✓ 복용 전 원내 간수치(AST·ALT) · 인바디 체성분 안전 점검 우선 시행';
  }
  if (slug === 'gongjindan') {
    return '✓ 식약처 CITES 인증 정품 사향 · 원내 직접 제환 및 맞춤 상담';
  }
  return '✓ 9대 과학 정밀검진 기반 원인 분석 · 식약처 GMP 인증 원내 직탕';
}

const SCRIPT_CHECK_HTML_FILES = [
  'story-3d.html',
  'prostate.html',
  'hairloss.html',
  'chuna-yakchim.html',
  'location.html',
  'body-explorer.html',
  'ask-doctor.html'
];

const WP_CHECK_BUNDLES = [
  'wordpress-main-home.html',
  'wordpress-story-3d.html',
  'wordpress-prostate.html',
  'wordpress-hairloss.html',
  'wordpress-chuna-yakchim.html',
  'wordpress-location.html',
  'wordpress-body-explorer.html'
];

function getClinicWpBundles() {
  const set = new Set([
    'wordpress-main-home.html',
    'wordpress-story-3d.html',
    'wordpress-body-explorer.html',
    'wordpress-lifting-compare.html',
    'wordpress-location.html'
  ]);
  try {
    const cfg = JSON.parse(readRepoFile('detail-pages-config.json'));
    for (const p of cfg.pages || []) {
      if (p && p.slug && p.slug !== 'home') {
        set.add(p.wpFile || `wordpress-${p.slug}.html`);
      }
    }
  } catch (e) {}
  return Array.from(set).filter((f) => fs.existsSync(path.join(REPO_DIR, f)));
}

const CANONICAL_NAVER_BOOKING = 'https://m.place.naver.com/hospital/70885113/booking';
const CANONICAL_KAKAO_CHAT = 'https://pf.kakao.com/_ykxcLK/chat';
const CANONICAL_NAVER_MAP = 'https://map.naver.com/p/entry/place/70885113';
const CANONICAL_NAVER_REVIEW = 'https://m.place.naver.com/hospital/70885113/review/visitor';

const MOBILE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const DESKTOP_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function parseArgs() {
  const modeArg = process.argv.find((a) => a.startsWith('--mode='));
  const mode = modeArg ? modeArg.split('=')[1].trim().toLowerCase() : 'all';
  if (!['local', 'live', 'all'].includes(mode)) {
    throw new Error(`Invalid --mode=${mode}. Expected local, live, or all.`);
  }
  const ssArg = process.argv.find((a) => a.startsWith('--screenshot-dir='));
  const screenshotDir = ssArg ? ssArg.slice('--screenshot-dir='.length).trim() : (process.env.BAREUN_SCREENSHOT_DIR || DEFAULT_SCREENSHOT_DIR);
  return { mode, json: process.argv.includes('--json'), screenshotDir };
}

const results = [];
function record(name, pass, detail = '', severity = 'FAIL') {
  results.push({ name, pass: Boolean(pass), detail: String(detail || ''), severity });
  const tag = pass ? 'PASS' : severity;
  console.log(`[${tag}] ${name}${detail ? ' — ' + detail : ''}`);
}

function readRepoFile(relPath) {
  return fs.readFileSync(path.join(REPO_DIR, relPath), 'utf8');
}

function sha256File(relPath) {
  const buf = fs.readFileSync(path.join(REPO_DIR, relPath));
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function decodeWpInlineScripts(html) {
  const scripts = [];
  const re = /<script(?![^>]*\bsrc=)(?![^>]*type=["'](?:importmap|application\/ld\+json)["'])([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const raw = (m[2] || '').trim();
    if (!raw) continue;
    scripts.push(raw);
    const b64Re = /atob\(["']([A-Za-z0-9+/=]+)["']\)/g;
    let bm;
    while ((bm = b64Re.exec(raw)) !== null) {
      try {
        scripts.push(Buffer.from(bm[1], 'base64').toString('utf8'));
      } catch (e) {}
    }
  }
  return scripts;
}

function checkHtmlScriptsSyntax(relPath) {
  const html = readRepoFile(relPath);
  const re = /<script(?![^>]*\bsrc=)(?![^>]*type=["'](?:importmap|application\/ld\+json)["'])([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  let idx = 0;
  while ((m = re.exec(html)) !== null) {
    const code = (m[2] || '').trim();
    if (!code) continue;
    idx += 1;
    try {
      new vm.Script(code, { filename: `${relPath}#script-${idx}` });
    } catch (err) {
      return { ok: false, count: idx, error: `script #${idx}: ${err.message}` };
    }
    const b64Re = /atob\(["']([A-Za-z0-9+/=]+)["']\)/g;
    let bm;
    let bIdx = 0;
    while ((bm = b64Re.exec(code)) !== null) {
      bIdx += 1;
      const decoded = Buffer.from(bm[1], 'base64').toString('utf8');
      try {
        new vm.Script(decoded, { filename: `${relPath}#b64-${idx}-${bIdx}` });
      } catch (err) {
        return { ok: false, count: idx, error: `b64 script #${idx}.${bIdx}: ${err.message}` };
      }
    }
  }
  return { ok: true, count: idx };
}

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

function runLocalChecks() {
  console.log('\n=== [1] Frozen Files & Repository Integrity ===');
  try {
    const diffOut = execSync('git diff --name-only HEAD', { cwd: REPO_DIR, encoding: 'utf8' });
    const diffStaged = execSync('git diff --cached --name-only', { cwd: REPO_DIR, encoding: 'utf8' });
    const changed = (diffOut + '\n' + diffStaged)
      .split(/\r?\n/)
      .map((s) => s.trim().replace(/\\/g, '/'))
      .filter(Boolean);
    const touchedFrozen = FROZEN_FILES.filter((f) =>
      changed.some((c) => c === f || c.endsWith('/' + f))
    );
    record(
      'Frozen files untouched (git diff)',
      touchedFrozen.length === 0,
      touchedFrozen.length ? `Touched frozen files: ${touchedFrozen.join(', ')}` : '0 of 10 frozen files modified'
    );
  } catch (err) {
    record('Frozen files untouched (git diff)', false, err.message);
  }

  // Identical home files
  const hStory = sha256File('story-3d.html');
  const hIndex = sha256File('index.html');
  record(
    'story-3d.html === index.html (SHA-256)',
    hStory === hIndex,
    `story-3d=${hStory.slice(0, 12)}, index=${hIndex.slice(0, 12)}`
  );

  console.log('\n=== [2] Inline Script Syntax Checks (vm.Script) ===');
  for (const file of [...SCRIPT_CHECK_HTML_FILES, ...WP_CHECK_BUNDLES]) {
    if (!fs.existsSync(path.join(REPO_DIR, file))) {
      record(`Syntax check: ${file}`, false, 'File does not exist');
      continue;
    }
    const res = checkHtmlScriptsSyntax(file);
    record(`Syntax check: ${file}`, res.ok, res.ok ? `${res.count} inline scripts parsed` : res.error);
  }

  if (fs.existsSync(path.join(REPO_DIR, 'qna-alert-watcher.js'))) {
    const chk = spawnSync(process.execPath, ['-c', path.join(REPO_DIR, 'qna-alert-watcher.js')], { encoding: 'utf8' });
    record('Syntax check: qna-alert-watcher.js', chk.status === 0, chk.status === 0 ? 'node -c OK' : chk.stderr);
  } else {
    record('Watcher present: qna-alert-watcher.js', false, 'Missing qna-alert-watcher.js');
  }

  console.log('\n=== [3] Static Contract, Round 2 Defect Fixes & Hygiene Checks ===');
  const detailHtmlFiles = DETAIL_SLUGS.map((s) => `${s}.html`);
  const allClinicWpBundles = getClinicWpBundles();

  const nonFrozenScanFiles = Array.from(new Set([
    'story-3d.html',
    'index.html',
    'location.html',
    'body-explorer.html',
    'ask-doctor.html',
    ...detailHtmlFiles,
    'visit-tracker.js',
    'bareun-luxury-motion.js',
    'clinic-global-info.json',
    'clinic-template-config.js',
    'detail-pages-config.json',
    'bareun-detail-compiler.js',
    'build-story-detail-pages.js',
    'build-body-explorer.js',
    'build-ask-doctor.js',
    'build-location-page.js',
    'bundle-wp.js',
    ...WP_CHECK_BUNDLES
  ])).filter((f) => fs.existsSync(path.join(REPO_DIR, f)));

  const legacy042Hits = [];
  const alimtalkHits = [];
  const execCopyAlertHits = [];
  const detailWpBundles = DETAIL_SLUGS.map((s) => (s === 'diet-zero' ? 'wordpress-diet.html' : `wordpress-${s}.html`));
  const reserveCopyAlertFiles = new Set([
    'story-3d.html',
    'index.html',
    ...detailHtmlFiles,
    'bareun-detail-compiler.js',
    'build-story-detail-pages.js',
    'wordpress-main-home.html',
    'wordpress-story-3d.html',
    ...detailWpBundles
  ]);

  for (const f of nonFrozenScanFiles) {
    const raw = readRepoFile(f);
    const decoded = f.endsWith('.html') ? raw + '\n' + decodeWpInlineScripts(raw).join('\n') : raw;
    if (/042-\d{3,4}-\d{4}/.test(decoded)) legacy042Hits.push(f);
    if (/\/api\/send-alimtalk/.test(decoded)) alimtalkHits.push(f);
    const hasNearbyCopyAlert = /execCommand\(['"]copy['"]\)[\s\S]{0,2500}alert\(/.test(decoded);
    const hasReserveFileCopyAlert = reserveCopyAlertFiles.has(f) && /execCommand\(['"]copy['"]\)/.test(decoded) && /alert\(/.test(decoded);
    if (hasNearbyCopyAlert || hasReserveFileCopyAlert) execCopyAlertHits.push(f);
  }

  record('Zero legacy 042-* phone numbers', legacy042Hits.length === 0, legacy042Hits.length ? `Found in: ${legacy042Hits.join(', ')}` : 'Clean');
  record('Zero /api/send-alimtalk references', alimtalkHits.length === 0, alimtalkHits.length ? `Found in: ${alimtalkHits.join(', ')}` : 'Clean');
  record('Zero execCommand(copy)+alert() traps', execCopyAlertHits.length === 0, execCopyAlertHits.length ? `Found in: ${execCopyAlertHits.join(', ')}` : 'Clean');

  // Zero "특허 24K" in home files
  const homeBad24k = ['story-3d.html', 'index.html', 'wordpress-main-home.html', 'wordpress-story-3d.html'].filter((f) =>
    fs.existsSync(path.join(REPO_DIR, f)) && /특허\s*24K/.test(readRepoFile(f))
  );
  record('Zero "특허 24K" in home HTML/WP bundles', homeBad24k.length === 0, homeBad24k.length ? `Found in: ${homeBad24k.join(', ')}` : 'Clean');

  // Canonical URLs
  const bookingFiles = ['clinic-global-info.json', 'visit-tracker.js', 'bareun-luxury-motion.js', 'story-3d.html', 'prostate.html', 'hairloss.html', 'location.html', 'body-explorer.html'];
  const missingBooking = bookingFiles.filter((f) => !readRepoFile(f).includes(CANONICAL_NAVER_BOOKING));
  record(`Canonical Naver Booking URL (${CANONICAL_NAVER_BOOKING})`, missingBooking.length === 0, missingBooking.length ? `Missing in: ${missingBooking.join(', ')}` : 'Present in all expected files');

  const missingKakao = bookingFiles.filter((f) => !readRepoFile(f).includes(CANONICAL_KAKAO_CHAT));
  record(`Canonical Kakao Chat URL (${CANONICAL_KAKAO_CHAT})`, missingKakao.length === 0, missingKakao.length ? `Missing in: ${missingKakao.join(', ')}` : 'Present in all expected files');

  const hasMapEntry = readRepoFile('visit-tracker.js').includes(CANONICAL_NAVER_MAP);
  record(`Canonical Naver Map URL (${CANONICAL_NAVER_MAP}) in visit-tracker.js`, hasMapEntry);

  // hairloss.html specific static checks
  const hairHtml = readRepoFile('hairloss.html');
  const hairAutoPopup = /detail-hairloss-4type-modal/.test(hairHtml) && /setTimeout\s*\([^)]*openDetailHairlossModal/s.test(hairHtml);
  const hairMaleLocked = hairHtml.includes('남성 모유두세포') || hairHtml.includes('[남성탈모 임상 노트]');
  record('hairloss.html: NO setTimeout(..., openDetailHairlossModal)', !hairAutoPopup);
  record('hairloss.html: universal 4-type copy (no male-only copy)', !hairMaleLocked);

  // [Round 2 Defect 1] .skip-link:not(:focus), .screen-reader-text:not(:focus) in bundle-wp.js, bareun-detail-compiler.js, and WP_CHECK_BUNDLES + all clinic WP bundles
  const skipLinkRe = /\.skip-link:not\(:focus\),\s*\.screen-reader-text:not\(:focus\)/;
  const skipTargets = Array.from(new Set(['bundle-wp.js', 'bareun-detail-compiler.js', ...WP_CHECK_BUNDLES, ...allClinicWpBundles]));
  const missingSkipReset = skipTargets.filter((f) => !fs.existsSync(path.join(REPO_DIR, f)) || !skipLinkRe.test(readRepoFile(f)));
  record(
    'Defect 1: .skip-link:not(:focus), .screen-reader-text:not(:focus) present in generators & WP bundles',
    missingSkipReset.length === 0,
    missingSkipReset.length ? `Missing in: ${missingSkipReset.join(', ')}` : `${skipTargets.length} files verified`
  );

  // [Round 2 Defect 2] All 22 detail HTMLs: Trust Strip + Per-Slug Line 2 Reassurance Box
  const nonChunaForbidden = [
    'prostate',
    'hairloss',
    'hairloss-male',
    'hairloss-alopecia',
    'hairloss-female',
    'hairloss-seborrheic',
    'growth',
    'diet-zero',
    'gongjindan',
    'director'
  ];
  const badReassurance = [];
  for (const slug of DETAIL_SLUGS) {
    const file = `${slug}.html`;
    if (!fs.existsSync(path.join(REPO_DIR, file))) {
      badReassurance.push(`${file}(missing)`);
      continue;
    }
    const content = readRepoFile(file);
    const hasReviewUrl = content.includes(CANONICAL_NAVER_REVIEW);
    const boxMatch = content.match(/<ul\s+class=["']detail-first-visit-reassurance["'][^>]*>([\s\S]*?)<\/ul>/i);
    const boxText = boxMatch ? boxMatch[1] : '';
    const hasLine1 = boxText.includes(REASSURANCE_LINE1);
    const expectedLine2 = getExpectedReassuranceLine2(slug);
    const hasLine2 = boxText.includes(expectedLine2);
    const hasLine3 = boxText.includes(REASSURANCE_LINE3);
    const hasForbiddenChuna = !CHUNA_TRAFFIC_SLUGS.has(slug) && boxText.includes('건보 추나요법');
    if (!hasReviewUrl || !hasLine1 || !hasLine2 || !hasLine3 || hasForbiddenChuna) {
      badReassurance.push(`${file}(url=${hasReviewUrl},1=${hasLine1},2=${hasLine2},3=${hasLine3},badChuna=${hasForbiddenChuna})`);
    }
  }
  record(
    'Defect 2: All 22 detail HTMLs have Trust Strip & exact per-slug 3-line reassurance box',
    badReassurance.length === 0,
    badReassurance.length ? badReassurance.join('; ') : `All ${DETAIL_SLUGS.length} pages verified (0 Chuna copy leaks on ${nonChunaForbidden.length}+ non-chuna pages)`
  );

  // [Round 2 Defect 3A] Zero Pretendard in fonts.googleapis.com URLs across generators, standalone HTMLs, and WP bundles
  const pretendardGoogleFontRe = /fonts\.googleapis\.com\/css2\?[^"'\s>]*Pretendard/i;
  const pretendardCheckFiles = Array.from(new Set([
    'bareun-detail-compiler.js',
    'build-story-detail-pages.js',
    'build-body-explorer.js',
    'build-ask-doctor.js',
    'build-location-page.js',
    'story-3d.html',
    'index.html',
    'location.html',
    'body-explorer.html',
    'ask-doctor.html',
    ...detailHtmlFiles,
    ...WP_CHECK_BUNDLES,
    ...allClinicWpBundles
  ])).filter((f) => fs.existsSync(path.join(REPO_DIR, f)));

  const pretendardHits = pretendardCheckFiles.filter((f) => pretendardGoogleFontRe.test(readRepoFile(f)));
  record(
    'Defect 3A: Zero Pretendard in fonts.googleapis.com URLs (generators, HTMLs & WP bundles)',
    pretendardHits.length === 0,
    pretendardHits.length ? `Found in: ${pretendardHits.join(', ')}` : `${pretendardCheckFiles.length} files clean`
  );

  // [Round 2 Defect 3C] #bareun-geo-ssr-top-dossier at byte 0 of WP bundles with full GEO SSR content
  const geoTargets = Array.from(new Set([...WP_CHECK_BUNDLES, ...allClinicWpBundles]));
  const badGeoByte0 = [];
  for (const f of geoTargets) {
    if (!fs.existsSync(path.join(REPO_DIR, f))) {
      badGeoByte0.push(`${f}(missing)`);
      continue;
    }
    const raw = readRepoFile(f);
    const startsAtByte0 = raw.startsWith('<section id="bareun-geo-ssr-top-dossier"');
    const secMatch = raw.match(/^<section id="bareun-geo-ssr-top-dossier"[\s\S]*?<\/section>/);
    const sec = secMatch ? secMatch[0] : '';
    const hasH2 = /<h2\b/.test(sec);
    const hasAeo = sec.includes('aeo-direct-answer');
    const hasTable = /<table\b/.test(sec);
    const hasDisambig = sec.includes('geo-disambig-box');
    const faqCount = (sec.match(/class="geo-faq-item"/g) || []).length;
    if (!startsAtByte0 || !hasH2 || !hasAeo || !hasTable || !hasDisambig || faqCount < 3) {
      badGeoByte0.push(`${f}(byte0=${startsAtByte0},h2=${hasH2},aeo=${hasAeo},tbl=${hasTable},dis=${hasDisambig},faq=${faqCount})`);
    }
  }
  record(
    'Defect 3C: #bareun-geo-ssr-top-dossier at byte 0 of WP bundles with full SSR GEO structure',
    badGeoByte0.length === 0,
    badGeoByte0.length ? badGeoByte0.join('; ') : `${geoTargets.length} WP bundles verified`
  );

  // Secret hygiene check on client JS/HTML
  const secretValues = [];
  for (const kf of ['solapi-keys.json', 'wp-reporter-creds.json']) {
    const kp = path.join(REPO_DIR, kf);
    if (fs.existsSync(kp)) {
      try {
        const obj = JSON.parse(fs.readFileSync(kp, 'utf8'));
        ['apiKey', 'apiSecret', 'password'].forEach((k) => {
          if (obj[k] && String(obj[k]).length >= 8) secretValues.push(String(obj[k]));
        });
      } catch (e) {}
    }
  }
  const clientFiles = ['story-3d.html', 'visit-tracker.js', 'bareun-luxury-motion.js', 'bareun-detail-compiler.js', 'build-body-explorer.js', 'build-ask-doctor.js'];
  const leakedSecrets = [];
  for (const f of clientFiles) {
    const c = readRepoFile(f);
    for (const s of secretValues) {
      if (c.includes(s)) leakedSecrets.push(f);
    }
  }
  record('Secret hygiene (no API secrets/passwords in client files)', leakedSecrets.length === 0, leakedSecrets.length ? `Leak in: ${leakedSecrets.join(', ')}` : 'Clean');
}

async function inspectSkipLinkAndTopStrip(page, topSelector) {
  return page.evaluate((sel) => {
    const skip = document.querySelector('.skip-link, a.screen-reader-text');
    let skipPresent = Boolean(skip);
    let skipFocused = Boolean(skip && document.activeElement === skip);
    let skipHidden = true;
    let skipDim = 'not in DOM';
    if (skip && !skipFocused) {
      const sr = skip.getBoundingClientRect();
      skipHidden = sr.height <= 2 && sr.width <= 2;
      skipDim = `${Math.round(sr.width)}x${Math.round(sr.height)}`;
    }
    const topEl = document.querySelector(sel);
    const tr = topEl ? topEl.getBoundingClientRect() : null;
    const topStartsAtZero = Boolean(tr && tr.top <= 2 && tr.top >= -2);
    return {
      skipPresent,
      skipFocused,
      skipHidden,
      skipDim,
      topFound: Boolean(topEl),
      topY: tr ? Math.round(tr.top) : null,
      topStartsAtZero
    };
  }, topSelector);
}

async function inspectGeoDossierMobileToggle(page) {
  await page.$eval('#bareun-geo-ssr-top-dossier summary.bareun-geo-ssr-trigger', (el) => {
    el.scrollIntoView({ block: 'center' });
  });
  await new Promise((r) => setTimeout(r, 120));
  await page.click('#bareun-geo-ssr-top-dossier summary.bareun-geo-ssr-trigger');
  await new Promise((r) => setTimeout(r, 180));
  const openState = await page.evaluate(() => {
    const det = document.querySelector('#bareun-geo-ssr-top-dossier details.bareun-geo-ssr-details');
    const panel = document.querySelector('#bareun-geo-ssr-top-dossier .bareun-geo-ssr-panel');
    const pr = panel ? panel.getBoundingClientRect() : null;
    return {
      opened: Boolean(det && det.open === true),
      panelFound: Boolean(panel),
      panelWidth: pr ? Math.round(pr.width) : 0,
      panelHeight: pr ? Math.round(pr.height) : 0,
      left: pr ? Math.round(pr.left) : -1,
      right: pr ? Math.round(pr.right) : 9999,
      innerWidth: window.innerWidth,
      fitsViewportWidth: Boolean(pr && pr.width > 0 && pr.height > 0 && pr.left >= -1 && pr.right <= window.innerWidth + 1)
    };
  });
  await page.click('#bareun-geo-ssr-top-dossier summary.bareun-geo-ssr-trigger');
  await new Promise((r) => setTimeout(r, 150));
  const closedState = await page.evaluate(() => {
    const det = document.querySelector('#bareun-geo-ssr-top-dossier details.bareun-geo-ssr-details');
    window.scrollTo({ top: 0, behavior: 'instant' });
    return { closed: Boolean(det && det.open === false) };
  });
  return { ...openState, ...closedState };
}

function loadPuppeteerCore() {
  const candidates = [
    'puppeteer-core',
    path.join(REPO_DIR, 'node_modules', 'puppeteer-core'),
    path.resolve(REPO_DIR, '..', 'node_modules', 'puppeteer-core'),
    path.resolve(REPO_DIR, '..', '..', 'wealthywei', 'node_modules', 'puppeteer-core')
  ];
  let lastErr = null;
  for (const cand of candidates) {
    try {
      return require(cand);
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('Cannot resolve puppeteer-core');
}

async function runLiveChecks(screenshotDir) {
  console.log('\n=== [4] Live CRO Audit Engine (cro-team-audit.js --json) ===');
  try {
    const rawAudit = execSync('node cro-team-audit.js --json', { cwd: REPO_DIR, encoding: 'utf8', timeout: 45000 });
    const audit = JSON.parse(rawAudit);
    const f = audit.funnel || {};
    const m = audit.mobile || {};
    const u = audit.ux || {};
    const issues = Array.isArray(audit.issues) ? audit.issues : [];
    record('cro-team-audit: homeUsesAlertCopy === false', f.homeUsesAlertCopy === false, `actual=${f.homeUsesAlertCopy}`);
    record('cro-team-audit: homePostsToApi === true', f.homePostsToApi === true, `actual=${f.homePostsToApi}`);
    record('cro-team-audit: naverGoesDirectlyToBooking === true', f.naverGoesDirectlyToBooking === true, `actual=${f.naverGoesDirectlyToBooking}`);
    record('cro-team-audit: kakaoGoesDirectlyToChat === true', f.kakaoGoesDirectlyToChat === true, `actual=${f.kakaoGoesDirectlyToChat}`);
    record('cro-team-audit: kakaoHijackedToModal === false', f.kakaoHijackedToModal === false, `actual=${f.kakaoHijackedToModal}`);
    record('cro-team-audit: mobileBarSuppressedOnHome === false', m.mobileBarSuppressedOnHome === false, `actual=${m.mobileBarSuppressedOnHome}`);
    record('cro-team-audit: hairAutoPopupRisk === false', m.hairAutoPopupRisk === false, `actual=${m.hairAutoPopupRisk}`);
    record('cro-team-audit: hasLegacy042 === false', u.hasLegacy042 === false, `actual=${u.hasLegacy042}`);
    const p0Issues = issues.filter((x) => /P0|404|복붙|숨김|납치/.test(x));
    record('cro-team-audit: zero P0 issues', p0Issues.length === 0, p0Issues.length ? p0Issues.join(' | ') : `Score=${audit.scores && audit.scores.total}`);
    const fontIssues = issues.filter((x) => /Google Fonts|Pretendard/i.test(x));
    record('cro-team-audit: zero Google Fonts Pretendard 400 issues', fontIssues.length === 0 && f.brokenGoogleFontsPretendard !== true, fontIssues.length ? fontIssues.join(' | ') : 'Clean');
  } catch (err) {
    record('cro-team-audit execution', false, err.message);
  }

  if (fs.existsSync(path.join(REPO_DIR, 'qna-alert-watcher.js'))) {
    console.log('\n=== [5] Q&A Alert Watcher Dry-Run ===');
    try {
      const wOut = execSync('node qna-alert-watcher.js --dry-run --json', { cwd: REPO_DIR, encoding: 'utf8', timeout: 30000 });
      const wJson = JSON.parse(wOut);
      record('qna-alert-watcher --dry-run --json', Boolean(wJson && wJson.ok !== false), wOut.trim().slice(0, 180));
    } catch (err) {
      record('qna-alert-watcher --dry-run --json', false, err.message);
    }
  }

  console.log('\n=== [6] Puppeteer Live Browser Gate 1 Checks ===');
  let puppeteer;
  try {
    puppeteer = loadPuppeteerCore();
  } catch (e) {
    record('puppeteer-core load', false, e.message);
    return;
  }
  const executablePath = findChromeExecutable();
  if (!executablePath) {
    record('Chrome/Edge executable lookup', false, 'No Chrome/Edge binary found');
    return;
  }
  fs.mkdirSync(screenshotDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const httpFailures = [];
  const visitPostsWhenWebdriver = [];
  const visitGetsWhenWebdriver = [];

  function attachTelemetry(page, label) {
    const errors = [];
    page.on('pageerror', (err) => errors.push(`${label} pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(`${label} console.error: ${msg.text()}`);
      }
    });
    page.on('response', (res) => {
      const url = res.url();
      const status = res.status();
      if (
        status >= 400 &&
        (
          url.startsWith(LIVE_ORIGIN) ||
          url.includes('/api/send-alimtalk') ||
          url.includes('/wp-json/bareun/') ||
          url.includes('fonts.googleapis.com') ||
          url.includes('cdn.jsdelivr.net')
        )
      ) {
        httpFailures.push(`${label} HTTP ${status} ${url}`);
      }
    });
    page.on('request', (req) => {
      const url = req.url();
      if (url.includes('/wp-json/bareun/v1/visits') && !url.includes('/visits/event')) {
        if (req.method() === 'POST') visitPostsWhenWebdriver.push(`${label}: ${url}`);
        else if (req.method() === 'GET') visitGetsWhenWebdriver.push(`${label}: ${url}`);
      }
    });
    return errors;
  }

  try {
    // -----------------------------------------------------------------------
    // A. MOBILE 390x844
    // -----------------------------------------------------------------------
    const mPage = await browser.newPage();
    await mPage.setUserAgent(MOBILE_UA);
    await mPage.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true });

    const mErrors = attachTelemetry(mPage, 'mobile');
    const capturedPayloads = [];
    await mPage.setRequestInterception(true);
    mPage.on('request', (req) => {
      const url = req.url();
      if (req.method() === 'POST' && url.includes('/wp-json/bareun/v1/qna')) {
        capturedPayloads.push({ url, postData: req.postData() });
        return req.respond({
          status: 200,
          contentType: 'application/json; charset=utf-8',
          body: JSON.stringify({ ok: true, id: 999999, isSecret: true, message: '비밀글로 안전하게 등록되었습니다.' })
        });
      }
      if (url.includes('/api/send-alimtalk')) {
        capturedPayloads.push({ url, blockedForbidden: true });
        return req.abort();
      }
      return req.continue();
    });

    const mDialogs = [];
    mPage.on('dialog', async (dlg) => {
      mDialogs.push(dlg.message());
      await dlg.dismiss();
    });

    // 1) Mobile Home `/`
    await mPage.goto(`${LIVE_ORIGIN}/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 850));

    const homeMobSkip = await inspectSkipLinkAndTopStrip(mPage, '.spatial-top-nav');
    record(
      'Mobile /: .skip-link hidden (<=2px) & .spatial-top-nav starts at top <= 2px',
      homeMobSkip.skipHidden && homeMobSkip.topStartsAtZero,
      JSON.stringify(homeMobSkip)
    );

    const homeMob = await mPage.evaluate(() => {
      const ft = document.getElementById('mobile-fasttrack-home');
      const intro = document.getElementById('daddy-doc-intro-stage');
      const qbar = document.getElementById('bareun-mobile-quick-bar');
      const fab = document.getElementById('bareun-concierge-fab');

      const vis = (el) => {
        if (!el) return false;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.1 && r.height > 10 && r.width > 10;
      };
      const introBlocking = intro ? (getComputedStyle(intro).display !== 'none' && parseFloat(getComputedStyle(intro).opacity) > 0.05 && getComputedStyle(intro).pointerEvents !== 'none') : false;

      const headerControls = Array.from(document.querySelectorAll('.spatial-top-nav a, .spatial-top-nav button'));
      const clippedControls = [];
      for (const el of headerControls) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.right > window.innerWidth + 2 || r.left < -2) {
          clippedControls.push({ text: el.textContent.trim().slice(0, 24), left: Math.round(r.left), right: Math.round(r.right) });
        }
      }
      const hasTelHeader = headerControls.some((el) => (el.getAttribute('href') || '').startsWith('tel:01056311275'));
      const kakaoQuick = qbar ? qbar.querySelector('a[href*="pf.kakao.com"]') : null;
      return {
        webdriver: navigator.webdriver,
        fastTrackVisible: vis(ft),
        introBlocking,
        quickBarVisible: vis(qbar),
        fabHidden: !fab || getComputedStyle(fab).display === 'none',
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        clippedControls,
        hasTelHeader,
        kakaoHref: kakaoQuick ? kakaoQuick.getAttribute('href') : '',
        kakaoOnclick: kakaoQuick ? kakaoQuick.getAttribute('onclick') : ''
      };
    });

    record('Mobile /: navigator.webdriver === true', homeMob.webdriver === true);
    record('Mobile /: #mobile-fasttrack-home visible < 1s', homeMob.fastTrackVisible === true);
    record('Mobile /: 4.05s intro curtain NOT blocking', homeMob.introBlocking === false);
    record('Mobile /: #bareun-mobile-quick-bar visible', homeMob.quickBarVisible === true);
    record('Mobile /: #bareun-concierge-fab hidden', homeMob.fabHidden === true);
    record('Mobile /: no horizontal overflow & header controls unclipped', homeMob.scrollWidth <= homeMob.innerWidth + 2 && homeMob.clippedControls.length === 0, `scrollWidth=${homeMob.scrollWidth}, clipped=${JSON.stringify(homeMob.clippedControls)}`);
    record('Mobile /: header has tel:01056311275', homeMob.hasTelHeader === true);
    record('Mobile /: quick bar Kakao points to /chat without modal hijack', homeMob.kakaoHref === CANONICAL_KAKAO_CHAT && !String(homeMob.kakaoOnclick || '').includes('openConsultModal'), `href=${homeMob.kakaoHref}, onclick=${homeMob.kakaoOnclick || 'none'}`);

    // Defect 3C: #bareun-geo-ssr-top-dossier docked inside #mobile-fasttrack-home with zero overlap
    const homeMobGeo = await mPage.evaluate(() => {
      function overlapArea(r1, r2) {
        const dx = Math.max(0, Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left));
        const dy = Math.max(0, Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top));
        return Math.round(dx * dy);
      }
      const dossier = document.getElementById('bareun-geo-ssr-top-dossier');
      if (!dossier) return { exists: false };
      const cs = getComputedStyle(dossier);
      const dockedInFastTrack = Boolean(dossier.closest('#mobile-fasttrack-home'));
      const hasClass = dossier.classList.contains('bareun-geo-docked-inline');
      const cards = Array.from(document.querySelectorAll('#mobile-fasttrack-home .mft-clinic-card'));
      const dr = dossier.getBoundingClientRect();
      let cardOverlap = 0;
      for (const c of cards) {
        cardOverlap += overlapArea(dr, c.getBoundingClientRect());
      }
      const qbar = document.getElementById('bareun-mobile-quick-bar');
      const qbarOverlapTop = qbar ? overlapArea(dr, qbar.getBoundingClientRect()) : 0;
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
      const drBottom = dossier.getBoundingClientRect();
      const qbarBottomRect = qbar ? qbar.getBoundingClientRect() : null;
      const qbarOverlapBottom = qbarBottomRect ? overlapArea(drBottom, qbarBottomRect) : 0;
      window.scrollTo({ top: 0, behavior: 'instant' });
      return {
        exists: true,
        hasClass,
        position: cs.position,
        dockedInFastTrack,
        cardCount: cards.length,
        cardOverlap,
        qbarOverlapTop,
        qbarOverlapBottom
      };
    });
    record(
      'Mobile /: #bareun-geo-ssr-top-dossier docked inline inside #mobile-fasttrack-home (0 overlap with clinic cards & quick bar)',
      homeMobGeo.exists && homeMobGeo.hasClass && homeMobGeo.position === 'static' && homeMobGeo.dockedInFastTrack && homeMobGeo.cardOverlap === 0 && homeMobGeo.qbarOverlapTop === 0 && homeMobGeo.qbarOverlapBottom === 0,
      JSON.stringify(homeMobGeo)
    );

    // Click quick bar Kakao (prevent navigation so we stay on page and check no modal opens)
    await mPage.evaluate(() => {
      const k = document.querySelector('#bareun-mobile-quick-bar a[href*="pf.kakao.com"]');
      if (k) {
        k.addEventListener('click', (e) => e.preventDefault(), { once: true });
        k.click();
      }
    });
    await new Promise((r) => setTimeout(r, 150));
    const modalOpenedByKakao = await mPage.evaluate(() => {
      const cm = document.getElementById('consult-modal');
      const rd = document.getElementById('reserve-drawer-overlay');
      return Boolean((cm && cm.classList.contains('open')) || (rd && rd.classList.contains('open')));
    });
    record('Mobile /: clicking quick bar Kakao does NOT open consult/drawer modal', !modalOpenedByKakao);

    const homeGeoToggle = await inspectGeoDossierMobileToggle(mPage);
    record(
      'Mobile /: #bareun-geo-ssr-top-dossier opens inside viewport & closes on second click',
      homeGeoToggle.opened && homeGeoToggle.fitsViewportWidth && homeGeoToggle.closed,
      JSON.stringify(homeGeoToggle)
    );

    await mPage.screenshot({ path: path.join(screenshotDir, 'home_mobile.png'), fullPage: false });

    // 2) Mobile / Reserve Drawer & Intercepted DB Submit
    await mPage.click('#btn-open-reserve');
    await new Promise((r) => setTimeout(r, 250));
    const drawerState = await mPage.evaluate(() => {
      const ov = document.getElementById('reserve-drawer-overlay');
      if (!ov) return { exists: false };
      const cs = getComputedStyle(ov);
      const links = Array.from(ov.querySelectorAll('a')).map((a) => a.getAttribute('href') || '');
      const hasForm = Boolean(document.getElementById('quick-reserve-form'));
      const has24k = ov.textContent.includes('특허 24K');
      return {
        exists: true,
        isOpen: ov.classList.contains('open'),
        zIndex: Number(cs.zIndex) || 0,
        hasNaver: links.some((h) => h.includes('m.place.naver.com/hospital/70885113/booking')),
        hasKakao: links.some((h) => h.includes('pf.kakao.com/_ykxcLK/chat')),
        hasTel: links.some((h) => h.startsWith('tel:01056311275')),
        hasForm,
        has24k
      };
    });
    record('Mobile /: reserve drawer opens with z-index >= 26000', drawerState.isOpen && drawerState.zIndex >= 26000, `zIndex=${drawerState.zIndex}`);
    record('Mobile /: reserve drawer has 3-channel concierge links & clean copy', drawerState.hasNaver && drawerState.hasKakao && drawerState.hasTel && !drawerState.has24k);

    await mPage.screenshot({ path: path.join(screenshotDir, 'home_drawer_mobile.png'), fullPage: false });

    // Expand collapsible callback form & test intercepted submission
    await mPage.evaluate(() => {
      const det = document.querySelector('#reserve-drawer-overlay details');
      if (det) det.open = true;
    });
    await mPage.type('#reserve-name', '테스트환자');
    await mPage.type('#reserve-phone', '010-1234-5678');
    await mPage.type('#reserve-memo', 'P0 자동 검증 테스트');
    const prePayloads = capturedPayloads.length;
    await mPage.click('#quick-reserve-form button[type="submit"]');
    await new Promise((r) => setTimeout(r, 400));

    const postPayloads = capturedPayloads.slice(prePayloads);
    let drawerPayloadOk = false;
    if (postPayloads.length === 1 && !postPayloads[0].blockedForbidden) {
      try {
        const body = JSON.parse(postPayloads[0].postData || '{}');
        drawerPayloadOk = body.isSecret === true && body.secretPassword === '5678' && String(body.title || '').includes('[빠른예약/상담]') && body.name === '테스트환자';
      } catch (e) {}
    }
    const drawerSuccessRendered = await mPage.evaluate(() => {
      const ov = document.getElementById('reserve-drawer-overlay');
      return ov ? /접수 완료|안전하게 접수/.test(ov.textContent) : false;
    });
    record('Mobile /: quick-reserve-form submits to /wp-json/bareun/v1/qna (intercepted) with no alert()', drawerPayloadOk && drawerSuccessRendered && mDialogs.length === 0, `payloadOk=${drawerPayloadOk}, uiDone=${drawerSuccessRendered}, dialogs=${mDialogs.length}`);
    mDialogs.length = 0;

    // 3) Mobile /prostate/
    await mPage.goto(`${LIVE_ORIGIN}/prostate/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 850));

    const prostateMobSkip = await inspectSkipLinkAndTopStrip(mPage, '#header');
    record(
      'Mobile /prostate/: .skip-link hidden (<=2px) & #header starts at top <= 2px',
      prostateMobSkip.skipHidden && prostateMobSkip.topStartsAtZero,
      JSON.stringify(prostateMobSkip)
    );

    const expectedProstateLine2 = getExpectedReassuranceLine2('prostate');
    const prostateCheck = await mPage.evaluate((exp2) => {
      const meta = document.getElementById('project-details-meta');
      const box = document.querySelector('.detail-first-visit-reassurance');
      const txt = meta ? meta.textContent : document.body.textContent;
      const boxTxt = box ? box.textContent : '';
      const revLink = document.querySelector('a[href*="m.place.naver.com/hospital/70885113/review/visitor"]');
      return {
        hasTrustStrip: Boolean(revLink) && txt.includes('토/공휴일 14시'),
        hasLine1: boxTxt.includes('검사·상담만 먼저 확인 가능'),
        hasTailoredLine2: boxTxt.includes(exp2),
        hasLine3: boxTxt.includes('1:1 프라이빗'),
        hasForbiddenChuna: boxTxt.includes('건보 추나요법')
      };
    }, expectedProstateLine2);
    record(
      'Mobile /prostate/: Trust Strip + tailored 3-line reassurance box (no 건보 추나요법)',
      prostateCheck.hasTrustStrip && prostateCheck.hasLine1 && prostateCheck.hasTailoredLine2 && prostateCheck.hasLine3 && !prostateCheck.hasForbiddenChuna,
      JSON.stringify(prostateCheck)
    );

    const prostateMobGeo = await mPage.evaluate(() => {
      function overlapArea(r1, r2) {
        const dx = Math.max(0, Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left));
        const dy = Math.max(0, Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top));
        return Math.round(dx * dy);
      }
      const dossier = document.getElementById('bareun-geo-ssr-top-dossier');
      if (!dossier) return { exists: false };
      const cs = getComputedStyle(dossier);
      const dockedInDetails = Boolean(dossier.closest('#project-details'));
      const hasClass = dossier.classList.contains('bareun-geo-docked-inline');
      const qbar = document.getElementById('bareun-mobile-quick-bar');
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
      const dr = dossier.getBoundingClientRect();
      const qbarOverlapBottom = qbar ? overlapArea(dr, qbar.getBoundingClientRect()) : 0;
      window.scrollTo({ top: 0, behavior: 'instant' });
      return { exists: true, hasClass, position: cs.position, dockedInDetails, qbarOverlapBottom };
    });
    record(
      'Mobile /prostate/: #bareun-geo-ssr-top-dossier docked inside #project-details (0 overlap with quick bar)',
      prostateMobGeo.exists && prostateMobGeo.hasClass && prostateMobGeo.position === 'static' && prostateMobGeo.dockedInDetails && prostateMobGeo.qbarOverlapBottom === 0,
      JSON.stringify(prostateMobGeo)
    );

    await mPage.screenshot({ path: path.join(screenshotDir, 'prostate_mobile.png'), fullPage: false });

    // Open #consult-modal on /prostate/
    await mPage.evaluate(() => {
      if (typeof window.openConsultModal === 'function') window.openConsultModal();
      else {
        const b = document.querySelector('.header-talk-btn, #project-details-launch-cta');
        if (b) b.click();
      }
    });
    await new Promise((r) => setTimeout(r, 300));
    const modalCheck = await mPage.evaluate(() => {
      const m = document.getElementById('consult-modal');
      const card = m ? m.querySelector('.consult-modal-card') : null;
      if (!m || !card) return { open: false };
      const mcs = getComputedStyle(m);
      const ccs = getComputedStyle(card);
      const links = Array.from(card.querySelectorAll('a')).map((a) => a.getAttribute('href') || '');

      function parseRgb(str) {
        const mt = String(str || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
        return mt ? [Number(mt[1]), Number(mt[2]), Number(mt[3])] : null;
      }
      function relLum(rgb) {
        const [r, g, b] = rgb.map((v) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      }
      function contrastRatio(c1, c2) {
        if (!c1 || !c2) return 0;
        const l1 = relLum(c1), l2 = relLum(c2);
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      }

      const wasHanji = document.body.classList.contains('theme-hanji');
      if (!wasHanji) document.body.classList.add('theme-hanji');
      const hanjiBg = parseRgb(getComputedStyle(card).backgroundColor);
      const hanjiTextEl = card.querySelector('h3, h2, .consult-modal-title, p, summary') || card;
      const hanjiFg = parseRgb(getComputedStyle(hanjiTextEl).color);
      const hanjiContrast = contrastRatio(hanjiFg, hanjiBg);
      if (!wasHanji) document.body.classList.remove('theme-hanji');

      return {
        open: m.classList.contains('open') || mcs.display !== 'none',
        zIndex: Number(mcs.zIndex) || 0,
        maxHeight: ccs.maxHeight,
        overflowY: ccs.overflowY,
        cardHeight: Math.round(card.getBoundingClientRect().height),
        viewportHeight: window.innerHeight,
        hanjiContrast: Number(hanjiContrast.toFixed(2)),
        hasNaver: links.some((h) => h.includes('m.place.naver.com/hospital/70885113/booking')),
        hasKakao: links.some((h) => h.includes('pf.kakao.com/_ykxcLK/chat')),
        hasTel: links.some((h) => h.startsWith('tel:01056311275'))
      };
    });
    record('Mobile /prostate/: #consult-modal open, z-index >= 26500, scrollable, 3-channel links, readable hanji contrast', modalCheck.open && modalCheck.zIndex >= 26500 && ['auto', 'scroll'].includes(modalCheck.overflowY) && modalCheck.hasNaver && modalCheck.hasKakao && modalCheck.hasTel && modalCheck.hanjiContrast >= 4.5, JSON.stringify(modalCheck));

    // Test #detail-consult-form submit interception
    const beforeModalSubmit = capturedPayloads.length;
    await mPage.evaluate(() => {
      const det = document.querySelector('#consult-modal details');
      if (det) det.open = true;
    });
    await mPage.type('#modal-user-name', '전립선테스트');
    await mPage.type('#modal-user-phone', '010-9876-5432');
    await mPage.click('#detail-consult-form button[type="submit"]');
    await new Promise((r) => setTimeout(r, 400));
    const modalPayloads = capturedPayloads.slice(beforeModalSubmit);
    let modalPayloadOk = false;
    if (modalPayloads.length === 1 && !modalPayloads[0].blockedForbidden) {
      try {
        const body = JSON.parse(modalPayloads[0].postData || '{}');
        modalPayloadOk = body.isSecret === true && body.secretPassword === '5432' && body.partId === 'prostate' && String(body.title || '').includes('[빠른예약/상담]');
      } catch (e) {}
    }
    record('Mobile /prostate/: #detail-consult-form posts to /wp-json/bareun/v1/qna (zero /api/send-alimtalk, zero alert)', modalPayloadOk && mDialogs.length === 0);
    mDialogs.length = 0;

    // 4) Mobile /hairloss/
    await mPage.goto(`${LIVE_ORIGIN}/hairloss/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 750));

    const hairMobSkip = await inspectSkipLinkAndTopStrip(mPage, '#header');
    record(
      'Mobile /hairloss/: .skip-link hidden (<=2px) & #header starts at top <= 2px',
      hairMobSkip.skipHidden && hairMobSkip.topStartsAtZero,
      JSON.stringify(hairMobSkip)
    );

    const expectedHairLine2 = getExpectedReassuranceLine2('hairloss');
    const hairMob = await mPage.evaluate((exp2) => {
      const modal = document.getElementById('detail-hairloss-4type-modal');
      const modalVisible = modal ? (modal.classList.contains('open') || (getComputedStyle(modal).display !== 'none' && parseFloat(getComputedStyle(modal).opacity) > 0.05)) : false;
      const bodyTxt = document.body.textContent || '';
      const hasInlineChips = Boolean(document.querySelector('.hairloss-subtype-switcher'));
      const box = document.querySelector('.detail-first-visit-reassurance');
      const boxTxt = box ? box.textContent : '';
      return {
        modalAutoOpened: modalVisible,
        hasMaleOnlyCopy: bodyTxt.includes('남성 모유두세포') || bodyTxt.includes('[남성탈모 임상 노트]'),
        hasInlineChips,
        hasLine1: boxTxt.includes('검사·상담만 먼저 확인 가능'),
        hasTailoredLine2: boxTxt.includes(exp2),
        hasLine3: boxTxt.includes('1:1 프라이빗'),
        hasForbiddenChuna: boxTxt.includes('건보 추나요법')
      };
    }, expectedHairLine2);
    record('Mobile /hairloss/: NO forced modal open at 150-750ms', hairMob.modalAutoOpened === false);
    record('Mobile /hairloss/: universal 4-type copy & inline switcher present', !hairMob.hasMaleOnlyCopy && hairMob.hasInlineChips);
    record(
      'Mobile /hairloss/: tailored 3-line reassurance box (no 건보 추나요법)',
      hairMob.hasLine1 && hairMob.hasTailoredLine2 && hairMob.hasLine3 && !hairMob.hasForbiddenChuna,
      JSON.stringify(hairMob)
    );

    const hairMobGeo = await mPage.evaluate(() => {
      function overlapArea(r1, r2) {
        const dx = Math.max(0, Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left));
        const dy = Math.max(0, Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top));
        return Math.round(dx * dy);
      }
      const dossier = document.getElementById('bareun-geo-ssr-top-dossier');
      if (!dossier) return { exists: false };
      const cs = getComputedStyle(dossier);
      const dockedInDetails = Boolean(dossier.closest('#project-details'));
      const hasClass = dossier.classList.contains('bareun-geo-docked-inline');
      const qbar = document.getElementById('bareun-mobile-quick-bar');
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
      const dr = dossier.getBoundingClientRect();
      const qbarOverlapBottom = qbar ? overlapArea(dr, qbar.getBoundingClientRect()) : 0;
      window.scrollTo({ top: 0, behavior: 'instant' });
      return { exists: true, hasClass, position: cs.position, dockedInDetails, qbarOverlapBottom };
    });
    record(
      'Mobile /hairloss/: #bareun-geo-ssr-top-dossier docked inside #project-details (0 overlap with quick bar)',
      hairMobGeo.exists && hairMobGeo.hasClass && hairMobGeo.position === 'static' && hairMobGeo.dockedInDetails && hairMobGeo.qbarOverlapBottom === 0,
      JSON.stringify(hairMobGeo)
    );

    await mPage.screenshot({ path: path.join(screenshotDir, 'hairloss_mobile.png'), fullPage: false });

    // Open hairloss modal explicitly & screenshot
    await mPage.evaluate(() => {
      const btn = document.querySelector('.hairloss-subtype-modal-btn');
      if (btn) btn.click();
      else if (typeof window.openDetailHairlossModal === 'function') window.openDetailHairlossModal();
    });
    await new Promise((r) => setTimeout(r, 300));
    const hairModalOpen = await mPage.evaluate(() => {
      const modal = document.getElementById('detail-hairloss-4type-modal');
      return Boolean(modal && (modal.classList.contains('open') || getComputedStyle(modal).display !== 'none'));
    });
    record('Mobile /hairloss/: explicit modal open works', hairModalOpen);
    await mPage.screenshot({ path: path.join(screenshotDir, 'hairloss_modal_mobile.png'), fullPage: false });

    // 5) Mobile /location/
    await mPage.goto(`${LIVE_ORIGIN}/location/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 850));

    const locMobSkip = await inspectSkipLinkAndTopStrip(mPage, '.bareun-loc-shell');
    record(
      'Mobile /location/: .skip-link hidden (<=2px) & .bareun-loc-shell starts at top <= 2px',
      locMobSkip.skipHidden && locMobSkip.topStartsAtZero,
      JSON.stringify(locMobSkip)
    );

    const locMob = await mPage.evaluate(() => {
      function overlapArea(r1, r2) {
        const dx = Math.max(0, Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left));
        const dy = Math.max(0, Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top));
        return Math.round(dx * dy);
      }
      function findTextTarget(needle) {
        const all = Array.from(document.querySelectorAll('span, div, td, th, li, p, strong, h1, h2, h3, h4'));
        const matches = all.filter((el) => {
          if (el.closest('#bareun-geo-ssr-top-dossier')) return false;
          const txt = el.textContent || '';
          if (!txt.includes(needle)) return false;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        });
        matches.sort((a, b) => (a.textContent || '').length - (b.textContent || '').length);
        return matches[0] || null;
      }

      const qbar = document.getElementById('bareun-mobile-quick-bar');
      const fab = document.getElementById('bareun-concierge-fab');
      const kLink = qbar ? qbar.querySelector('a[href*="pf.kakao.com"]') : null;
      const nLink = qbar ? qbar.querySelector('a[href*="m.place.naver.com"]') : null;

      const dossier = document.getElementById('bareun-geo-ssr-top-dossier');
      const dcs = dossier ? getComputedStyle(dossier) : null;
      const dr = dossier ? dossier.getBoundingClientRect() : null;
      const lunchEl = findTextTarget('점심시간 (평일)');
      const holidayEl = document.getElementById('loc-holiday-badge') || findTextTarget('진료 안내');
      const legalFooter = document.querySelector('footer.legal-footer');

      const lunchOverlap = dr && lunchEl ? overlapArea(dr, lunchEl.getBoundingClientRect()) : -1;
      const holidayOverlap = dr && holidayEl ? overlapArea(dr, holidayEl.getBoundingClientRect()) : -1;
      const footerOverlap = dr && legalFooter ? overlapArea(dr, legalFooter.getBoundingClientRect()) : -1;
      const qbarOverlapTop = dr && qbar ? overlapArea(dr, qbar.getBoundingClientRect()) : 0;

      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
      const drBottom = dossier ? dossier.getBoundingClientRect() : null;
      const qbarOverlapBottom = drBottom && qbar ? overlapArea(drBottom, qbar.getBoundingClientRect()) : 0;
      window.scrollTo({ top: 0, behavior: 'instant' });

      return {
        quickBarVisible: Boolean(qbar && getComputedStyle(qbar).display !== 'none'),
        fabHidden: !fab || getComputedStyle(fab).display === 'none',
        kakaoHref: kLink ? kLink.getAttribute('href') : '',
        naverHref: nLink ? nLink.getAttribute('href') : '',
        dossierExists: Boolean(dossier),
        hasDockedClass: Boolean(dossier && dossier.classList.contains('bareun-geo-docked-inline')),
        position: dcs ? dcs.position : null,
        insideEdContainer: Boolean(dossier && dossier.closest('main.ed-container')),
        lunchFound: Boolean(lunchEl),
        lunchOverlap,
        holidayFound: Boolean(holidayEl),
        holidayOverlap,
        footerOverlap,
        qbarOverlapTop,
        qbarOverlapBottom
      };
    });
    record('Mobile /location/: quick bar visible, FAB hidden, canonical Kakao/Naver links', locMob.quickBarVisible && locMob.fabHidden && locMob.kakaoHref === CANONICAL_KAKAO_CHAT && locMob.naverHref === CANONICAL_NAVER_BOOKING);
    record(
      'Mobile /location/: #bareun-geo-ssr-top-dossier docked inline inside main.ed-container (0 overlap with 점심시간/진료안내/footer/quick-bar)',
      locMob.dossierExists && locMob.hasDockedClass && locMob.position === 'static' && locMob.insideEdContainer && locMob.lunchFound && locMob.lunchOverlap === 0 && locMob.holidayFound && locMob.holidayOverlap === 0 && locMob.footerOverlap === 0 && locMob.qbarOverlapTop === 0 && locMob.qbarOverlapBottom === 0,
      JSON.stringify(locMob)
    );

    const locGeoToggle = await inspectGeoDossierMobileToggle(mPage);
    record(
      'Mobile /location/: #bareun-geo-ssr-top-dossier opens inside viewport & closes on second click',
      locGeoToggle.opened && locGeoToggle.fitsViewportWidth && locGeoToggle.closed,
      JSON.stringify(locGeoToggle)
    );

    await mPage.screenshot({ path: path.join(screenshotDir, 'location_mobile.png'), fullPage: false });

    // 6) Mobile /body-explorer/?tab=qna
    await mPage.goto(`${LIVE_ORIGIN}/body-explorer/?tab=qna`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await mPage.waitForFunction(() => document.querySelectorAll('.qna-item-card').length > 0, { timeout: 12000 }).catch(() => null);
    await new Promise((r) => setTimeout(r, 700));
    const hasQic = await mPage.evaluate(() => Boolean(document.getElementById('qic-secret')));
    if (!hasQic) {
      await mPage.evaluate(() => {
        if (typeof window.toggleInlineQnaComposer === 'function') window.toggleInlineQnaComposer(true);
      });
      await new Promise((r) => setTimeout(r, 300));
    }

    const qnaInitial = await mPage.evaluate(() => {
      const sec = document.getElementById('qic-secret');
      const pwd = document.getElementById('qic-password');
      return {
        secExists: Boolean(sec),
        secChecked: Boolean(sec && sec.checked),
        pwdPlaceholder: pwd ? pwd.getAttribute('placeholder') || '' : ''
      };
    });
    record('Mobile /body-explorer/?tab=qna: #qic-secret checked by default', qnaInitial.secExists && qnaInitial.secChecked);

    await mPage.type('#qic-name', '테스트작성자');
    await mPage.type('#qic-title', '비밀글 PIN 검증 테스트');
    await mPage.type('#qic-content', '비밀번호 미입력 시 차단 검증입니다.');
    await mPage.$eval('#qic-submit-btn', (el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 150));
    const beforePinBlockCount = capturedPayloads.length;
    await mPage.click('#qic-submit-btn');
    await new Promise((r) => setTimeout(r, 300));
    const afterPinBlockCount = capturedPayloads.length;
    const pinBlockFeedback = await mPage.evaluate(() => {
      const activeId = document.activeElement ? document.activeElement.id : '';
      const panelTxt = document.body.textContent || '';
      return {
        activeId,
        hasValidationMsg: /4자리|비밀번호를 입력/.test(panelTxt)
      };
    });
    record(
      'Mobile /body-explorer/?tab=qna: submit without 4-digit PIN blocked client-side',
      afterPinBlockCount === beforePinBlockCount && (pinBlockFeedback.hasValidationMsg || pinBlockFeedback.activeId === 'qic-password' || mDialogs.length > 0),
      `networkCalls=${afterPinBlockCount - beforePinBlockCount}, activeId=${pinBlockFeedback.activeId}, inlineMsg=${pinBlockFeedback.hasValidationMsg}`
    );
    mDialogs.length = 0;

    await mPage.screenshot({ path: path.join(screenshotDir, 'body_explorer_qna_mobile.png'), fullPage: false });

    await mPage.type('#qic-password', '2468');
    await mPage.$eval('#qic-submit-btn', (el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 200));
    const beforePinOkCount = capturedPayloads.length;
    await mPage.click('#qic-submit-btn');
    await new Promise((r) => setTimeout(r, 500));
    const qnaPayloads = capturedPayloads.slice(beforePinOkCount);
    let qnaPayloadOk = false;
    if (qnaPayloads.length === 1) {
      try {
        const b = JSON.parse(qnaPayloads[0].postData || '{}');
        qnaPayloadOk = b.isSecret === true && b.secretPassword === '2468' && b.name === '테스트작성자';
      } catch (e) {}
    }
    record('Mobile /body-explorer/?tab=qna: submit with 4-digit PIN sends valid payload (intercepted)', qnaPayloadOk, `payloads=${qnaPayloads.length}`);

    await mPage.close();

    // -----------------------------------------------------------------------
    // B. DESKTOP 1440x900
    // -----------------------------------------------------------------------
    const dPage = await browser.newPage();
    await dPage.setUserAgent(DESKTOP_UA);
    await dPage.setViewport({ width: 1440, height: 900, isMobile: false, hasTouch: false });
    const dErrors = attachTelemetry(dPage, 'desktop');

    // Helper for Defect 3B FAB zero-overlap check on 1440x900 detail pages
    async function checkDesktopFabOverlap(routeLabel) {
      return dPage.evaluate((lbl) => {
        function isVisible(el) {
          if (!el) return false;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) <= 0.02) return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        }
        function overlapArea(r1, r2) {
          const dx = Math.max(0, Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left));
          const dy = Math.max(0, Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top));
          return Math.round(dx * dy);
        }
        const fab = document.getElementById('bareun-concierge-fab');
        if (!fab || !isVisible(fab)) return { fabVisible: false };
        const fr = fab.getBoundingClientRect();
        const selectors = [
          '.editorial-text-zone',
          '.editorial-headline',
          '.editorial-body-copy',
          '.plate-bottom-caption',
          '.spatial-top-nav',
          '.project-details-item',
          '#detail-card-jump-menu'
        ];
        const collisions = [];
        for (const sel of selectors) {
          const els = Array.from(document.querySelectorAll(sel));
          for (const el of els) {
            if (!isVisible(el)) continue;
            const er = el.getBoundingClientRect();
            const area = overlapArea(fr, er);
            if (area > 0) {
              collisions.push({
                selector: sel,
                area,
                fab: { l: Math.round(fr.left), t: Math.round(fr.top), r: Math.round(fr.right), b: Math.round(fr.bottom) },
                el: { l: Math.round(er.left), t: Math.round(er.top), r: Math.round(er.right), b: Math.round(er.bottom) }
              });
            }
          }
        }
        return {
          route: lbl,
          fabVisible: true,
          fabRect: { l: Math.round(fr.left), t: Math.round(fr.top), r: Math.round(fr.right), b: Math.round(fr.bottom) },
          hasJumpMenu: Boolean(document.getElementById('detail-card-jump-menu')),
          collisionCount: collisions.length,
          collisions
        };
      }, routeLabel);
    }

    // 1) Desktop Home `/`
    await dPage.goto(`${LIVE_ORIGIN}/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 900));

    const homeDeskSkip = await inspectSkipLinkAndTopStrip(dPage, '.spatial-top-nav');
    record(
      'Desktop /: .skip-link hidden (<=2px) & .spatial-top-nav starts at top <= 2px',
      homeDeskSkip.skipHidden && homeDeskSkip.topStartsAtZero,
      JSON.stringify(homeDeskSkip)
    );

    const homeDesk = await dPage.evaluate(() => {
      const qbar = document.getElementById('bareun-mobile-quick-bar');
      const hasTel = Boolean(document.querySelector('a[href^="tel:01056311275"]'));
      return {
        quickBarHidden: !qbar || getComputedStyle(qbar).display === 'none',
        hasTel
      };
    });
    record('Desktop /: #bareun-mobile-quick-bar hidden & tel:01056311275 present', homeDesk.quickBarHidden && homeDesk.hasTel);
    await dPage.screenshot({ path: path.join(screenshotDir, 'home_desktop.png'), fullPage: false });

    // 2) Desktop /prostate/
    await dPage.goto(`${LIVE_ORIGIN}/prostate/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 900));

    const prostateDeskSkip = await inspectSkipLinkAndTopStrip(dPage, '#header');
    record(
      'Desktop /prostate/: .skip-link hidden (<=2px) & #header starts at top <= 2px',
      prostateDeskSkip.skipHidden && prostateDeskSkip.topStartsAtZero,
      JSON.stringify(prostateDeskSkip)
    );

    const prostateDesk = await dPage.evaluate((exp2) => {
      const meta = document.getElementById('project-details-meta');
      const links = meta ? Array.from(meta.querySelectorAll('a')).map((a) => a.getAttribute('href') || '') : [];
      const box = document.querySelector('.detail-first-visit-reassurance');
      const boxTxt = box ? box.textContent : '';
      return {
        hasNaver: links.some((h) => h.includes('m.place.naver.com/hospital/70885113/booking')),
        hasKakao: links.some((h) => h.includes('pf.kakao.com/_ykxcLK/chat')),
        hasTel: links.some((h) => h.startsWith('tel:01056311275')),
        hasReview: links.some((h) => h.includes('m.place.naver.com/hospital/70885113/review/visitor')),
        hasTailoredLine2: boxTxt.includes(exp2),
        hasForbiddenChuna: boxTxt.includes('건보 추나요법')
      };
    }, expectedProstateLine2);
    record('Desktop /prostate/: direct 3-channel links + review trust strip + tailored Line 2', prostateDesk.hasNaver && prostateDesk.hasKakao && prostateDesk.hasTel && prostateDesk.hasReview && prostateDesk.hasTailoredLine2 && !prostateDesk.hasForbiddenChuna, JSON.stringify(prostateDesk));

    const prostateFab = await checkDesktopFabOverlap('/prostate/');
    record(
      'Desktop /prostate/: #bareun-concierge-fab zero overlap with stage/captions/nav',
      prostateFab.fabVisible && prostateFab.collisionCount === 0,
      JSON.stringify(prostateFab)
    );
    await dPage.screenshot({ path: path.join(screenshotDir, 'prostate_desktop.png'), fullPage: false });

    // 3) Desktop /hairloss/
    await dPage.goto(`${LIVE_ORIGIN}/hairloss/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 850));

    const hairDeskSkip = await inspectSkipLinkAndTopStrip(dPage, '#header');
    record(
      'Desktop /hairloss/: .skip-link hidden (<=2px) & #header starts at top <= 2px',
      hairDeskSkip.skipHidden && hairDeskSkip.topStartsAtZero,
      JSON.stringify(hairDeskSkip)
    );

    const hairDesk = await dPage.evaluate((exp2) => {
      const modal = document.getElementById('detail-hairloss-4type-modal');
      const box = document.querySelector('.detail-first-visit-reassurance');
      const boxTxt = box ? box.textContent : '';
      let modalAutoOpened = false;
      if (modal) {
        const style = getComputedStyle(modal);
        const isVisible = style.display !== 'none' && parseFloat(style.opacity || '1') > 0.05 && style.pointerEvents !== 'none';
        modalAutoOpened = Boolean(modal.classList.contains('open') || isVisible);
      }
      return {
        modalAutoOpened,
        hasTailoredLine2: boxTxt.includes(exp2),
        hasForbiddenChuna: boxTxt.includes('건보 추나요법')
      };
    }, expectedHairLine2);
    record('Desktop /hairloss/: NO forced modal open at 150-850ms & tailored Line 2', !hairDesk.modalAutoOpened && hairDesk.hasTailoredLine2 && !hairDesk.hasForbiddenChuna, JSON.stringify(hairDesk));

    const hairFab = await checkDesktopFabOverlap('/hairloss/');
    record(
      'Desktop /hairloss/: #bareun-concierge-fab zero overlap with stage/captions/nav',
      hairFab.fabVisible && hairFab.collisionCount === 0,
      JSON.stringify(hairFab)
    );
    await dPage.screenshot({ path: path.join(screenshotDir, 'hairloss_desktop.png'), fullPage: false });

    // 4) Desktop /chuna-yakchim/ (is-spec11-page with #detail-card-jump-menu)
    await dPage.goto(`${LIVE_ORIGIN}/chuna-yakchim/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 900));
    const chunaFab = await checkDesktopFabOverlap('/chuna-yakchim/');
    record(
      'Desktop /chuna-yakchim/: #bareun-concierge-fab zero overlap with stage/captions/#detail-card-jump-menu',
      chunaFab.fabVisible && chunaFab.hasJumpMenu && chunaFab.collisionCount === 0,
      JSON.stringify(chunaFab)
    );
    await dPage.screenshot({ path: path.join(screenshotDir, 'chuna_yakchim_desktop.png'), fullPage: false });

    // 5) Desktop /location/
    await dPage.goto(`${LIVE_ORIGIN}/location/`, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 850));

    const locDeskSkip = await inspectSkipLinkAndTopStrip(dPage, '.bareun-loc-shell');
    record(
      'Desktop /location/: .skip-link hidden (<=2px) & .bareun-loc-shell starts at top <= 2px',
      locDeskSkip.skipHidden && locDeskSkip.topStartsAtZero,
      JSON.stringify(locDeskSkip)
    );

    const locDeskGeo = await dPage.evaluate(() => {
      function overlapArea(r1, r2) {
        const dx = Math.max(0, Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left));
        const dy = Math.max(0, Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top));
        return Math.round(dx * dy);
      }
      function findTextTarget(needle) {
        const all = Array.from(document.querySelectorAll('span, div, td, th, li, p, strong, h1, h2, h3, h4'));
        const matches = all.filter((el) => {
          if (el.closest('#bareun-geo-ssr-top-dossier')) return false;
          const txt = el.textContent || '';
          if (!txt.includes(needle)) return false;
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        });
        matches.sort((a, b) => (a.textContent || '').length - (b.textContent || '').length);
        return matches[0] || null;
      }

      const dossier = document.getElementById('bareun-geo-ssr-top-dossier');
      if (!dossier) return { dossierExists: false };
      const dcs = getComputedStyle(dossier);
      const dr = dossier.getBoundingClientRect();
      const lunchEl = findTextTarget('점심시간 (평일)');
      const holidayEl = document.getElementById('loc-holiday-badge') || findTextTarget('진료 안내');
      const legalFooter = document.querySelector('footer.legal-footer');

      return {
        dossierExists: true,
        hasDockedClass: dossier.classList.contains('bareun-geo-docked-inline'),
        position: dcs.position,
        insideEdContainer: Boolean(dossier.closest('main.ed-container')),
        lunchFound: Boolean(lunchEl),
        lunchOverlap: lunchEl ? overlapArea(dr, lunchEl.getBoundingClientRect()) : -1,
        holidayFound: Boolean(holidayEl),
        holidayOverlap: holidayEl ? overlapArea(dr, holidayEl.getBoundingClientRect()) : -1,
        footerOverlap: legalFooter ? overlapArea(dr, legalFooter.getBoundingClientRect()) : -1
      };
    });
    record(
      'Desktop /location/: #bareun-geo-ssr-top-dossier docked inline inside main.ed-container (0 overlap with 점심시간/진료안내/footer)',
      locDeskGeo.dossierExists && locDeskGeo.hasDockedClass && locDeskGeo.position === 'static' && locDeskGeo.insideEdContainer && locDeskGeo.lunchFound && locDeskGeo.lunchOverlap === 0 && locDeskGeo.holidayFound && locDeskGeo.holidayOverlap === 0 && locDeskGeo.footerOverlap === 0,
      JSON.stringify(locDeskGeo)
    );
    await dPage.screenshot({ path: path.join(screenshotDir, 'location_desktop.png'), fullPage: false });

    await dPage.close();

    const allRuntimeErrors = [...mErrors, ...dErrors];
    record('Zero browser console/page errors across mobile & desktop (incl. Google Fonts)', allRuntimeErrors.length === 0, allRuntimeErrors.slice(0, 5).join(' | '));
    record('Zero own-origin & font CDN HTTP >= 400 (/api/send-alimtalk, fonts.googleapis.com, etc.)', httpFailures.length === 0, httpFailures.slice(0, 5).join(' | '));
    record('navigator.webdriver === true skips POST /visits and uses GET /visits', visitPostsWhenWebdriver.length === 0 && visitGetsWhenWebdriver.length > 0, `POSTs=${visitPostsWhenWebdriver.length}, GETs=${visitGetsWhenWebdriver.length}`);
  } finally {
    await browser.close();
  }
}

async function main() {
  const { mode, json, screenshotDir } = parseArgs();
  if (mode === 'local' || mode === 'all') {
    runLocalChecks();
  }
  if (mode === 'live' || mode === 'all') {
    await runLiveChecks(screenshotDir);
  }

  const failed = results.filter((r) => !r.pass);
  console.log(`\n=== SUMMARY (${mode}) ===`);
  console.log(`Total checks: ${results.length} | Passed: ${results.length - failed.length} | Failed: ${failed.length}`);

  if (json) {
    console.log(JSON.stringify({ mode, total: results.length, passed: results.length - failed.length, failed: failed.length, results }, null, 2));
  }

  process.exit(failed.length === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error('[p0-verify FATAL]', err);
  process.exit(1);
});
