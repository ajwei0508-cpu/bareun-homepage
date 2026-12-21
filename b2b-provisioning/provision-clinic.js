#!/usr/bin/env node
/**
 * (주)바른컨설팅 · 바른 메디웹 48시간 원클릭 신규 한의원 프로비저닝 CLI
 * Usage:
 *   node b2b-provisioning/provision-clinic.js --config=<path.json> --out=<output-dir>
 *
 * Outputs inside <output-dir>:
 *   1) index.html                  — standalone static client homepage (zero B2B bar, indexable SEO + JSON-LD)
 *   2) wordpress-client-home.html  — Cafe24 WordPress Custom HTML block (Astra reset + absolute assetBaseUrl)
 *   3) DEPLOY_CHECKLIST.md         — client-specific 48h Cafe24 / DNS / Search Advisor checklist
 *
 * Performs a strict leak audit (exits non-zero if any bareun source leak remains).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const HP_DIR = path.join(ROOT, 'homepage');

function parseArgs(argv) {
  const args = {};
  for (const raw of argv.slice(2)) {
    const m = raw.match(/^--([a-zA-Z0-9_-]+)=(.*)$/);
    if (m) args[m[1]] = m[2];
  }
  return args;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function deriveSeal(clinicShort) {
  const clean = String(clinicShort || '')
    .replace(/한의원|치과의원|피부과의원|정형외과|성형외과|의원|본점|지점|\s+/g, '');
  return clean.slice(0, 2) || '진료';
}

function replaceElementInner(html, id, content) {
  const re = new RegExp(`(<([a-zA-Z0-9]+)[^>]*\\bid="${id}"[^>]*>)([\\s\\S]*?)(<\\/\\2>)`);
  return html.replace(re, (_, open, _tag, _old, close) => `${open}${content}${close}`);
}

function removeBlockByClass(html, cls) {
  const re = new RegExp(`<div\\s+class="${cls}"[^>]*>`);
  const m = re.exec(html);
  if (!m) return html;
  const start = m.index;
  let pos = m.index + m[0].length;
  let depth = 1;
  const tagRe = /<\/?div\b[^>]*>/gi;
  tagRe.lastIndex = pos;
  let tm;
  while ((tm = tagRe.exec(html)) !== null) {
    if (tm[0].startsWith('</')) depth--;
    else if (!tm[0].endsWith('/>')) depth++;
    if (depth === 0) {
      const end = tm.index + tm[0].length;
      return html.slice(0, start) + html.slice(end);
    }
  }
  return html;
}

function main() {
  const args = parseArgs(process.argv);
  const cfgPath = path.resolve(args.config || path.join(__dirname, 'client-intake-template.json'));
  if (!fs.existsSync(cfgPath)) {
    console.error(`[ERROR] Config file not found: ${cfgPath}`);
    process.exit(1);
  }
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  const slug = cfg.slug || 'client-clinic';
  const outDir = path.resolve(args.out || path.join(__dirname, 'dist', slug));
  fs.mkdirSync(outDir, { recursive: true });

  const skinFile = cfg.skin === 'skin03_whanki' ? 'uxui-sample-3.html' : 'uxui-sample-hybrid.html';
  const srcPath = path.join(HP_DIR, skinFile);
  if (!fs.existsSync(srcPath)) {
    console.error(`[ERROR] Skin source not found: ${srcPath}`);
    process.exit(1);
  }

  let html = fs.readFileSync(srcPath, 'utf8');
  const phoneDigits = String(cfg.phone || '').replace(/[^0-9+]/g, '');
  const seal = deriveSeal(cfg.clinicShort || cfg.clinicFull);
  const directorLabel = `${cfg.directorName} ${cfg.directorTitle || '대표원장'}`;
  const assetBase = String(cfg.assetBaseUrl || '').replace(/\/+$/, '') + '/';

  // 1) SEO meta & JSON-LD
  html = html.replace(
    /<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/?>/i,
    '<meta name="robots" content="index, follow">'
  );
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(cfg.clinicFull)} — ${escapeHtml(directorLabel)} · 정밀검진 통합 한의원</title>`
  );
  const seoDesc = cfg.seoDescription || `${cfg.clinicFull} (${directorLabel}) — ${cfg.address}. ${cfg.heroSub || ''}`;
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(seoDesc)}">`
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: cfg.clinicFull,
    url: cfg.domain,
    telephone: cfg.phone,
    description: seoDesc,
    address: {
      '@type': 'PostalAddress',
      streetAddress: cfg.address,
      addressCountry: 'KR'
    },
    founder: {
      '@type': 'Person',
      name: cfg.directorName,
      jobTitle: cfg.directorTitle || '대표원장'
    },
    openingHours: [
      `Mo-Fr ${cfg.hoursWeekday}`,
      `Sa ${cfg.hoursSat}`
    ]
  };
  const headInsert = [
    `<link rel="canonical" href="${escapeHtml(cfg.domain)}/">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="ko_KR">`,
    `<meta property="og:site_name" content="${escapeHtml(cfg.clinicFull)}">`,
    `<meta property="og:title" content="${escapeHtml(cfg.clinicFull)} — ${escapeHtml(directorLabel)}">`,
    `<meta property="og:description" content="${escapeHtml(seoDesc)}">`,
    `<meta property="og:url" content="${escapeHtml(cfg.domain)}/">`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  ].join('\n  ');
  html = html.replace('</head>', `  ${headInsert}\n</head>`);

  // 2) Strip B2B preview top bar and CSS reference
  html = html.replace(/<!--\s*5-SECOND WHITE-LABEL B2B SWAPPER BAR\s*-->\s*/i, '');
  html = removeBlockByClass(html, 'wl-bar');
  html = html.replace(/\.wl-bar\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-inner\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-badge\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-dot\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-form\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-input(?:::placeholder|:focus)?\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-btn(?::hover|\.primary(?::hover)?)?\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\/\*\s*B2B 5-SECOND WHITE-LABEL PREVIEW BAR\s*\*\//g, '');

  // 3) Targeted ID replacements (SKIN 01 hybrid)
  if (cfg.skin !== 'skin03_whanki') {
    html = replaceElementInner(html, 'jsSeal', escapeHtml(seal));
    html = replaceElementInner(html, 'jsBrandName', escapeHtml(cfg.clinicShort));
    html = replaceElementInner(html, 'jsBrandSub', escapeHtml(cfg.clinicSub || 'MAIN CLINIC'));
    html = replaceElementInner(html, 'jsHeroKicker', escapeHtml(cfg.heroKicker || `${cfg.clinicSub} · KOREAN MEDICINE`));
    html = replaceElementInner(html, 'jsHeroT1', escapeHtml(cfg.heroTitle1 || '내 가족에게 처방하는'));
    html = replaceElementInner(html, 'jsHeroT2', escapeHtml(cfg.heroTitle2 || '정직한 맞춤 진료'));
    html = replaceElementInner(html, 'jsHeroSub', escapeHtml(cfg.heroSub || seoDesc));
    html = replaceElementInner(html, 'jsDirectorCaption', escapeHtml(`${directorLabel} · ${cfg.careerYears || ''}`));
    html = replaceElementInner(html, 'jsTrustDirector', escapeHtml(directorLabel));
    html = replaceElementInner(html, 'jsFooterBrand', escapeHtml(cfg.clinicFull));
    html = replaceElementInner(html, 'jsFooterDoc', escapeHtml(cfg.directorName));
    html = replaceElementInner(html, 'jsTrustAddr', escapeHtml(cfg.address));
    html = replaceElementInner(html, 'jsFooterAddr', escapeHtml(cfg.address));

    // Replace fee table rows
    if (Array.isArray(cfg.fees) && cfg.fees.length) {
      const feeRows = cfg.fees
        .map((f) => `              <tr><td>${escapeHtml(f.item)}</td><td>${escapeHtml(f.price)}</td></tr>`)
        .join('\n');
      html = html.replace(
        /(<table class="fee-table">[\s\S]*?<tbody>)([\s\S]*?)(<\/tbody>)/,
        `$1\n${feeRows}\n            $3`
      );
    }
    html = html.replace(
      /<p class="fee-note">[\s\S]*?<\/p>/,
      `<p class="fee-note">※ 의료법 제45조에 따른 원내 비급여 진료비용 안내이며, 체질 및 처방 구성에 따라 세부 금액은 진료 후 투명하게 안내드립니다.</p>`
    );

    // Replace B2B footer links with client clinic links
    html = html.replace(
      /<div class="footer-links">[\s\S]*?<\/div>/,
      `<div class="footer-links">
        <a href="#clinics">핵심 클리닉</a>
        <a href="#diagnostics">9대 검진 장비</a>
        <a href="#specialties">특화 진료</a>
        <a href="#trust">진료시간 · 위치</a>
        <a href="${escapeHtml(cfg.naverPlaceUrl)}" target="_blank" rel="noopener">네이버 플레이스</a>
      </div>`
    );

    // Remove B2B demo JS + presets import; keep clean Clinical Compass filter script only
    const cleanFilterScript = `<script>
    (function () {
      const fltBtns = document.querySelectorAll('.flt-btn');
      const cards = document.querySelectorAll('.clinic-card');
      fltBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.filter;
          fltBtns.forEach(b => b.classList.toggle('active', b === btn));
          cards.forEach(card => {
            const cats = (card.dataset.cat || '').split(/\\s+/);
            const show = target === 'all' || cats.includes(target);
            card.classList.toggle('is-hidden', !show);
          });
        });
      });
    })();
  </script>`;
    html = html.replace(
      /<script\s+src="uxui-b2b-presets\.js"><\/script>\s*<script>[\s\S]*?<\/script>/i,
      cleanFilterScript
    );
  } else {
    html = html.replace(/<script\s+src="uxui-b2b-presets\.js"><\/script>/gi, '');
    html = html.replace(/href="uxui-samples\.html"/g, 'href="#top"');
    html = html.replace(/href="uxui-sample-[123]\.html"/g, 'href="#top"');
  }

  // 4) Global brand, phone, legal, channel & location replacements
  const globalPairs = [
    ['https://m.place.naver.com/hospital/70885113/booking', cfg.naverPlaceUrl],
    ['https://m.place.naver.com/hospital/70885113/home', cfg.naverPlaceUrl],
    ['https://pf.kakao.com/_ykxcLK/chat', cfg.kakaoUrl],
    ['tel:01056311275', `tel:${phoneDigits}`],
    ['010-5631-1275', cfg.phone],
    ['211-91-10479', cfg.bizNo],
    ['바른한의원 대전본점', cfg.clinicFull],
    ['바른한의원', cfg.clinicShort],
    ['안정위', cfg.directorName],
    ['16년차', cfg.careerYears || '10년+'],
    ['대전광역시 대덕구 비래동로7번길 1, 2층 (대전IC 3분 · 무료주차)', cfg.address],
    ['대전광역시 대덕구 비래동로7번길 1, 2층 (무료 주차)', cfg.address],
    ['대전광역시 대덕구 비래동로7번길 1, 2층', cfg.address],
    ['대덕구 비래동로7번길 1, 2층', cfg.address],
    ['대전IC 3분 · 무료주차', cfg.parkingShort || '무료주차 가능'],
    ['평일 09:00–19:00 (점심 13:00–14:00) · 토·공휴일 09:00–14:00 · 일 휴진', `평일 ${cfg.hoursWeekday} · 토 ${cfg.hoursSat} · ${cfg.closedDay} 휴진`],
    ['평일 09:00–19:00(점심시간 13:00–14:00)이며, 토요일과 공휴일은 09:00–14:00 점심시간 없이 진료합니다. 매주 일요일은 정기 휴진입니다.', `평일은 ${cfg.hoursWeekday}, 토요일은 ${cfg.hoursSat}이며, ${cfg.closedDay}은 휴진입니다.`],
    ['DAEJEON MAIN', cfg.clinicSub || 'MAIN CLINIC'],
    ['B2B 제작 안내', '진료시간 안내'],
    ['B2B 5초 상호 치환 체험바', ''],
    ['B2B 표준 스킨 데모', '원내 안내'],
    ['b2b-landing.html', '#trust'],
    ['uxui-samples.html', '#top']
  ];
  for (const [from, to] of globalPairs) {
    html = html.split(from).join(to);
  }

  // Write standalone index.html
  const indexOut = path.join(outDir, 'index.html');
  fs.writeFileSync(indexOut, html, 'utf8');

  // 5) Build WordPress / Cafe24 Custom HTML block with Astra theme reset + absolute assetBaseUrl
  const styleMatch = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyInner = (bodyMatch ? bodyMatch[1] : html).replace(
    /src="(?!(?:https?:|data:|\/\/))([^"]+)"/g,
    (_, rel) => `src="${assetBase}${rel.replace(/^\/+/, '')}"`
  );
  const astraReset = [
    '.site-header,.site-footer,#masthead,#colophon,.entry-header,.ast-mobile-header-wrap,.ast-main-header-wrap,.ast-breadcrumbs-wrapper{display:none!important;height:0!important;margin:0!important;padding:0!important;}',
    '#page,#content,#primary,#main,.entry-content,.ast-container,.site-content,article.page{padding:0!important;margin:0!important;max-width:100vw!important;width:100%!important;overflow-x:clip!important;}'
  ].join('\n');
  const wpHtml = [
    '<!-- (주)바른컨설팅 · 바른 메디웹 WordPress / Cafe24 납품용 HTML 블록 -->',
    `<link rel="preconnect" href="https://fonts.googleapis.com">`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`,
    `<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Noto+Serif+KR:wght@400;600;700&display=swap" rel="stylesheet">`,
    `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    `<style>\n${astraReset}\n${styleMatch ? styleMatch[1] : ''}\n</style>`,
    bodyInner
  ].join('\n');
  const wpOut = path.join(outDir, 'wordpress-client-home.html');
  fs.writeFileSync(wpOut, wpHtml, 'utf8');

  // 6) Generate client-specific DEPLOY_CHECKLIST.md
  const checklist = [
    `# ${cfg.clinicFull} — 48시간 납품·오픈 체크리스트`,
    ``,
    `- **패키지 / 스킨**: \`${cfg.tier}\` / \`${cfg.skin}\``,
    `- **대표원장**: ${directorLabel} (${cfg.careerYears})`,
    `- **대표전화**: ${cfg.phone}`,
    `- **사업자등록번호**: ${cfg.bizNo}`,
    `- **주소**: ${cfg.address}`,
    `- **연결 도메인**: ${cfg.domain}`,
    `- **네이버 플레이스**: ${cfg.naverPlaceUrl}`,
    `- **카카오톡 상담**: ${cfg.kakaoUrl}`,
    ``,
    `## 1. 인프라 (0~6시간)`,
    `- [ ] 원장님 명의 카페24 호스팅 & 도메인 개설 확인`,
    `- [ ] SSL(HTTPS) 인증서 발급 및 \`${cfg.domain}\` 연결`,
    `- [ ] 워드프레스 관리자 계정 전달 및 Astra/기본 테마 활성화`,
    ``,
    `## 2. 디자인·콘텐츠 교체 (6~24시간)`,
    `- [ ] 원장님 실사 프로필 사진 + 원내 실사 8종 교체`,
    `- [ ] \`wordpress-client-home.html\` 메인 페이지 Custom HTML 블록 붙여넣기`,
    `- [ ] 주력 진료 ${cfg.coreClinicsCount || 6}개 세부 페이지 및 비급여 표(${(cfg.fees || []).length}행) 최종 확인`,
    ``,
    `## 3. 검수 · 검색 등록 · 인계 (24~48시간)`,
    `- [ ] 모바일(390px) 가로 넘침 0px · 전화/카톡/네이버 예약 3채널 실클릭 테스트`,
    `- [ ] 네이버 서치어드바이저 & 구글 서치콘솔 소유권 인증 · 사이트맵 제출`,
    `- [ ] 노코드 커스텀 스튜디오 사용법 10분 안내 & \`(주)바른컨설팅\` 전자세금계산서 발행`,
    ``
  ].join('\n');
  fs.writeFileSync(path.join(outDir, 'DEPLOY_CHECKLIST.md'), checklist, 'utf8');

  // 7) Validate inline scripts & leak audit
  const scripts = [...html.matchAll(/<script(?![^>]*src=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const s of scripts) {
    new vm.Script(s[1]);
  }

  // Strip allowed assetBaseUrl URLs before checking brand leaks
  const htmlForLeakCheck = html.split(assetBase).join('');
  const forbidden = ['바른한의원', '안정위', '010-5631-1275', '211-91-10479', 'noindex', 'wl-bar', '70885113', '_ykxcLK'];
  const leaks = forbidden.filter((tok) => htmlForLeakCheck.includes(tok));

  console.log(`[PROVISION] Client: ${cfg.clinicFull} (${slug})`);
  console.log(`[PROVISION] Output: ${outDir}`);
  console.log(`[PROVISION] Files : index.html (${fs.statSync(indexOut).size}B), wordpress-client-home.html (${fs.statSync(wpOut).size}B), DEPLOY_CHECKLIST.md`);
  console.log(`[PROVISION] JS OK : ${scripts.length} inline script(s) parsed cleanly`);
  console.log(`[PROVISION] Leaks : ${leaks.length === 0 ? '0 (CLEAN)' : leaks.join(', ')}`);

  if (leaks.length > 0) {
    process.exit(2);
  }
}

main();
