#!/usr/bin/env node
/**
 * (주)바른컨설팅 · 바른 메디웹 48시간 원클릭 신규 한의원 프로비저닝 CLI v2.0
 * - 티어별 멀티페이지 자동 생성:
 *     essential_99  (기본 99만): index + director + location + 선택 3과목 = 6페이지 (+ 6 wp/ 블록)
 *     signature_149 (고급 149만): index + director + location + 선택 6과목 = 9페이지 (+ 9 wp/ 블록)
 * - 원본 본점(바른한의원/안정위/대전/실사 8종/개인 서사/1,784건/127편+) 누출 0건 강제 감사
 * - 생성된 모든 HTML의 내부 상대 링크 0 데드링크 강제 감사
 * - robots.txt, sitemap.xml, subscription-manifest.json, license-gate.js 자동 생성
 *
 * Usage:
 *   node b2b-provisioning/provision-clinic.js --config=<path.json> --out=<output-dir>
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const {
  resolveActiveClinics,
  escapeHtml,
  deriveSeal,
  renderDirectorPage,
  renderLocationPage,
  renderClinicSubpage,
  renderWpBlock
} = require('./clinic-catalog');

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

function replaceElementInner(html, id, content) {
  const re = new RegExp(`(<([a-zA-Z0-9]+)[^>]*\\bid="${id}"[^>]*>)([\\s\\S]*?)(<\\/\\2>)`);
  return html.replace(re, (_, open, _tag, _old, close) => `${open}${content}${close}`);
}

function replaceBalancedBlock(html, openRegex, tagName, replacement) {
  const m = openRegex.exec(html);
  if (!m) return html;
  const start = m.index;
  let pos = m.index + m[0].length;
  let depth = 1;
  const tagRe = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi');
  tagRe.lastIndex = pos;
  let tm;
  while ((tm = tagRe.exec(html)) !== null) {
    if (tm[0].startsWith('</')) depth--;
    else if (!tm[0].endsWith('/>')) depth++;
    if (depth === 0) {
      return html.slice(0, start) + replacement + html.slice(tm.index + tm[0].length);
    }
  }
  return html;
}

function buildMainIndex(cfg, activeClinics, assetBase) {
  const srcPath = path.join(HP_DIR, 'uxui-sample-hybrid.html');
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Skin source not found: ${srcPath}`);
  }
  let html = fs.readFileSync(srcPath, 'utf8');
  const phoneDigits = String(cfg.phone || '').replace(/[^0-9+]/g, '');
  const seal = deriveSeal(cfg.clinicShort || cfg.clinicFull);
  const directorLabel = `${cfg.directorName} ${cfg.directorTitle || '대표원장'}`;
  const cleanDomain = String(cfg.domain || '').replace(/\/+$/, '');
  const seoDesc = cfg.seoDescription || `${cfg.clinicFull} (${directorLabel}) — ${cfg.address}. ${cfg.heroSub || ''}`;

  // 1) SEO meta & MedicalClinic JSON-LD
  html = html.replace(
    /<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/?>/i,
    '<meta name="robots" content="index, follow">'
  );
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(cfg.clinicFull)} — ${escapeHtml(directorLabel)} · 정밀검진 통합 한의원</title>`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(seoDesc)}">`
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: cfg.clinicFull,
    url: cleanDomain,
    telephone: cfg.phone,
    description: seoDesc,
    address: { '@type': 'PostalAddress', streetAddress: cfg.address, addressCountry: 'KR' },
    founder: { '@type': 'Person', name: cfg.directorName, jobTitle: cfg.directorTitle || '대표원장' },
    openingHours: [`Mo-Fr ${cfg.hoursWeekday}`, `Sa ${cfg.hoursSat}`]
  };
  const headInsert = [
    `<link rel="canonical" href="${escapeHtml(cleanDomain)}/">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="ko_KR">`,
    `<meta property="og:site_name" content="${escapeHtml(cfg.clinicFull)}">`,
    `<meta property="og:title" content="${escapeHtml(cfg.clinicFull)} — ${escapeHtml(directorLabel)}">`,
    `<meta property="og:description" content="${escapeHtml(seoDesc)}">`,
    `<meta property="og:url" content="${escapeHtml(cleanDomain)}/">`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  ].join('\n  ');
  html = html.replace('</head>', `  ${headInsert}\n</head>`);

  // 2) Strip B2B preview top bar & CSS
  html = html.replace(/<!--\s*5-SECOND WHITE-LABEL B2B SWAPPER BAR\s*-->\s*/i, '');
  html = replaceBalancedBlock(html, /<div\s+class="wl-bar"[^>]*>/, 'div', '');
  html = html.replace(/\.wl-bar\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-inner\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-badge\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-dot\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-form\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-input(?:::placeholder|:focus)?\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\.wl-btn(?::hover|\.primary(?::hover)?)?\s*\{[\s\S]*?\}\s*/g, '');
  html = html.replace(/\/\*\s*B2B 5-SECOND WHITE-LABEL PREVIEW BAR\s*\*\//g, '');

  // 3) Masthead & Hero text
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

  // Header nav link to gallery only when gallery exists
  const hasGallery = cfg.images && Array.isArray(cfg.images.gallery) && cfg.images.gallery.length > 0;
  html = html.replace(
    /<nav class="mh-nav"[^>]*>[\s\S]*?<\/nav>/,
    `<nav class="mh-nav" aria-label="주요 섹션 이동">
        <a href="#clinics">중점 클리닉</a>
        <a href="#diagnostics">9종 검진 장비</a>
        ${hasGallery ? '<a href="#gallery">원내 사진</a>' : ''}
        <a href="director.html">대표원장</a>
        <a href="location.html">오시는길·비급여</a>
        <a href="#faq">자주 묻는 질문</a>
      </nav>`
  );

  // 4) Replace Hero director photo (NEVER ship Bareun's director photo!)
  const directorImg = cfg.images && cfg.images.directorProfile ? String(cfg.images.directorProfile).trim() : '';
  const heroMediaReplacement = directorImg
    ? `<div class="hero-img-box"><img src="${escapeHtml(directorImg)}" alt="${escapeHtml(cfg.clinicFull)} ${escapeHtml(directorLabel)} 프로필 사진" style="width:100%;height:100%;object-fit:contain;background:#ECE7DE;"></div>`
    : `<div class="hero-img-box" style="display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(155deg,#142347 0%,#245966 100%);color:#FFFFFF;padding:28px;text-align:center;">
         <div class="mono" style="font-size:11px;letter-spacing:.18em;color:#CBD3E3;margin-bottom:10px;">${escapeHtml(cfg.clinicSub || 'MAIN CLINIC')}</div>
         <div class="serif" style="font-size:32px;font-weight:700;letter-spacing:-0.02em;margin-bottom:8px;">${escapeHtml(cfg.clinicShort)}</div>
         <div style="font-size:15px;color:#E2E8F5;margin-bottom:18px;">${escapeHtml(directorLabel)} · ${escapeHtml(cfg.careerYears || '')}</div>
         <div style="font-size:11.5px;padding:6px 12px;border:1px solid rgba(255,255,255,0.3);color:#E2E8F5;">원장님 실사 프로필 사진 교체 영역</div>
       </div>`;
  html = replaceBalancedBlock(html, /<div\s+class="hero-img-box"[^>]*>/, 'div', heroMediaReplacement);
  // Update caption right sublabel
  html = html.replace(
    /(<figcaption class="hero-caption">[\s\S]*?<span class="mono">)[\s\S]*?(<\/span>)/,
    `$1${escapeHtml(cfg.clinicSub || 'MAIN CLINIC')}$2`
  );

  // 5) Replace KPI stats (ELIMINATES 127편+, 1,784건, 804건 leaks!)
  const kpiStats = Array.isArray(cfg.kpiStats) && cfg.kpiStats.length === 4
    ? cfg.kpiStats
    : [
        { k: 'CLINICAL CARE', v: cfg.careerYears || '1:1', u: '대표원장 직접 진료' },
        { k: 'DIAGNOSTIC SUITE', v: '09종', u: '초음파·체열·체성분 등' },
        { k: 'FOCUS CLINICS', v: String(activeClinics.length).padStart(2, '0') + '개', u: '맞춤 중점 클리닉 운영' },
        { k: 'APPOINTMENT', v: '1:1', u: '사전 예약 · 대기 최소화' }
      ];
  html = replaceBalancedBlock(
    html,
    /<div\s+class="kpi-grid"\s+id="jsKpiGrid"[^>]*>/,
    'div',
    `<div class="kpi-grid" id="jsKpiGrid">\n` +
      kpiStats.map(s => `          <div class="kpi-cell"><div class="kpi-k mono">${escapeHtml(s.k)}</div><div class="kpi-v">${escapeHtml(s.v)}</div><div class="kpi-u">${escapeHtml(s.u)}</div></div>`).join('\n') +
    `\n        </div>`
  );

  // Dynamic clinic count label in #clinics eyebrow
  html = html.replace(
    'CLINICAL COMPASS · 07 CORE CLINICS',
    `CLINICAL COMPASS · ${String(activeClinics.length + 1).padStart(2, '0')} CORE CLINICS`
  );

  // 6) Replace Clinic Cards & Filter bar (ONLY director + activeClinics -> ZERO leaks, ZERO 404!)
  const allCats = new Set(activeClinics.flatMap(c => c.cat.split(/\s+/)));
  const filterDefs = [
    { key: 'all', label: `전체 ${activeClinics.length + 1}개 안내` },
    { key: 'family', label: '성장·가족' },
    { key: 'pain', label: '통증·추나' },
    { key: 'vital', label: '다이어트·활력' },
    { key: 'scalp', label: '탈모·두피' }
  ].filter(f => f.key === 'all' || allCats.has(f.key));

  html = replaceBalancedBlock(
    html,
    /<div\s+class="filter-bar"[^>]*>/,
    'div',
    `<div class="filter-bar" role="group" aria-label="진료 분야 필터">\n` +
      filterDefs.map((f, i) => `          <button type="button" class="flt-btn${i === 0 ? ' active' : ''}" data-filter="${f.key}">${f.label}</button>`).join('\n') +
    `\n        </div>`
  );

  const directorCard = `          <article class="clinic-card" data-cat="family pain vital scalp">
            <a href="director.html">
              <div class="clinic-thumb"><img src="webp/card_1_director.webp" width="1280" height="714" loading="lazy" alt="${escapeHtml(cfg.clinicFull)} ${escapeHtml(directorLabel)} 통합진맥"></div>
              <div class="clinic-body">
                <div class="clinic-meta mono"><span>DIRECTOR · 1:1 CARE</span><span>01</span></div>
                <h3 class="clinic-name">${escapeHtml(directorLabel)} · 진료철학</h3>
                <div class="clinic-sub">${escapeHtml(cfg.careerYears || '')} 한의사 1:1 직접 진료</div>
                <p class="clinic-desc">${escapeHtml(cfg.directorPhilosophy || '객관적인 검진 자료와 1:1 진맥을 결합해 환자분께 꼭 필요한 치료만 정직하게 안내합니다.')}</p>
                <div class="clinic-foot"><span>${escapeHtml(cfg.clinicShort)}</span>진료철학 보기 →</div>
              </div>
            </a>
          </article>`;
  const clinicCards = activeClinics.map((c, idx) => `          <article class="clinic-card" data-cat="${c.cat}">
            <a href="${c.slug}.html">
              <div class="clinic-thumb"><img src="${c.cardImg}" width="1280" height="714" loading="lazy" alt="${escapeHtml(cfg.clinicFull)} ${escapeHtml(c.title)}"></div>
              <div class="clinic-body">
                <div class="clinic-meta mono"><span>${escapeHtml(c.eyebrow)}</span><span>${String(idx + 2).padStart(2, '0')}</span></div>
                <h3 class="clinic-name">${escapeHtml(c.title)}</h3>
                <div class="clinic-sub">${escapeHtml(c.sub)}</div>
                <p class="clinic-desc">${escapeHtml(c.summary)}</p>
                <div class="clinic-foot"><span>${escapeHtml(c.footLabel)}</span>자세히 보기 →</div>
              </div>
            </a>
          </article>`).join('\n');
  html = replaceBalancedBlock(
    html,
    /<div\s+class="clinic-grid"\s+id="jsClinicGrid"[^>]*>/,
    'div',
    `<div class="clinic-grid" id="jsClinicGrid">\n${directorCard}\n${clinicCards}\n        </div>`
  );

  // 7) Handle Real Gallery section (NEVER ship Bareun's 8 real photos!)
  if (hasGallery) {
    const galItems = cfg.images.gallery.map((g, i) => `          <figure class="gal-item">
            <div class="gal-img"><img src="${escapeHtml(g.url)}" loading="lazy" alt="${escapeHtml(g.title || cfg.clinicFull)}"></div>
            <figcaption class="gal-cap"><strong>${String(i + 1).padStart(2, '0')} · ${escapeHtml(g.title || '원내 사진')}</strong><span>${escapeHtml(g.caption || cfg.clinicShort)}</span></figcaption>
          </figure>`).join('\n');
    html = html.replace(
      /<section\s+class="sec sec-indigo"\s+id="gallery">[\s\S]*?<\/section>/,
      `<section class="sec sec-indigo" id="gallery">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <div class="sec-eyebrow mono">CLINIC ARCHIVE · REAL PHOTOS</div>
            <h2 class="sec-title">${escapeHtml(cfg.clinicFull)} 원내 사진</h2>
          </div>
          <p class="sec-desc">방문 전 안심하실 수 있도록 실제 공간과 진료 환경을 투명하게 공개합니다.</p>
        </div>
        <div class="gallery-grid">\n${galItems}\n        </div>
      </div>
    </section>`
    );
  } else {
    html = html.replace(/<!--\s*WHANKI INDIGO REAL NAVER PLACE GALLERY[\s\S]*?<\/section>\s*/i, '');
    html = html.replace(/<section\s+class="sec sec-indigo"\s+id="gallery">[\s\S]*?<\/section>\s*/i, '');
  }

  // 8) Replace #specialties grid (ONLY links to actually generated pages -> ZERO dead links!)
  const specLinks = [
    ...activeClinics.map((c, i) =>
      `          <a class="spec-link" href="${c.slug}.html"><span class="spec-cat">${String(i + 1).padStart(2, '0')} · ${escapeHtml(c.eyebrow)}</span><span class="spec-name">${escapeHtml(c.title)}</span><span class="spec-sub">${escapeHtml(c.sub)}</span></a>`
    ),
    `          <a class="spec-link" href="director.html"><span class="spec-cat">DIRECTOR</span><span class="spec-name">${escapeHtml(directorLabel)}</span><span class="spec-sub">약력·진료 철학 보기 →</span></a>`,
    `          <a class="spec-link" href="location.html" style="background:var(--indigo);color:#FFFFFF;border-color:var(--indigo);"><span class="spec-cat" style="color:#E5A096;">LOCATION &amp; GUIDE</span><span class="spec-name" style="color:#FFFFFF;">오시는길 · 비급여 안내</span><span class="spec-sub" style="color:#CBD3E3;">지도 길찾기·진료시간 →</span></a>`
  ].join('\n');
  html = html.replace(
    /<section\s+class="sec sec-paper"\s+id="specialties">[\s\S]*?<\/section>/,
    `<section class="sec sec-paper" id="specialties">
      <div class="wrap">
        <div class="sec-head">
          <div>
            <div class="sec-eyebrow mono">SPECIALTY INDEX · ${activeClinics.length} ACTIVE CLINICS</div>
            <h2 class="sec-title">중점 진료 바로가기</h2>
          </div>
          <p class="sec-desc">현재 운영 중인 모든 진료 페이지와 오시는길·비급여 안내를 1클릭으로 이동하실 수 있습니다.</p>
        </div>
        <div class="spec11-grid">\n${specLinks}\n        </div>
      </div>
    </section>`
  );

  // 9) Replace #trust credentials, hours & fee table cleanly
  html = html.replace(
    /<ul class="cred-list">[\s\S]*?<\/ul>/,
    `<ul class="cred-list">
            <li><strong id="jsTrustDirector">${escapeHtml(directorLabel)}</strong> · ${escapeHtml(cfg.careerYears || '')} 한의사 1:1 직접 진료</li>
            <li><strong>중점 진료:</strong> ${escapeHtml(cfg.focusAreas || activeClinics.map(c => c.title).join(' · '))}</li>
            <li><strong>진료 철학:</strong> ${escapeHtml(cfg.directorPhilosophy || '객관적 검진과 1:1 상담을 바탕으로 꼭 필요한 치료만 안내합니다.')}</li>
            <li><strong>평일 진료:</strong> ${escapeHtml(cfg.hoursWeekday)}</li>
            <li><strong>토요일:</strong> ${escapeHtml(cfg.hoursSat)}</li>
            <li><strong>정기 휴진:</strong> ${escapeHtml(cfg.closedDay)}</li>
            <li><strong>주소:</strong> <span id="jsTrustAddr">${escapeHtml(cfg.address)}</span></li>
            <li><strong>대표전화:</strong> <a href="tel:${phoneDigits}" style="color:var(--vermilion);font-weight:700;" id="jsTrustPhone">${escapeHtml(cfg.phone)}</a> · 사업자등록번호 <span class="mono">${escapeHtml(cfg.bizNo)}</span></li>
          </ul>`
  );
  if (Array.isArray(cfg.fees) && cfg.fees.length) {
    const feeRows = cfg.fees.map(f => `              <tr><td>${escapeHtml(f.item)}</td><td>${escapeHtml(f.price)}</td></tr>`).join('\n');
    html = html.replace(
      /(<table class="fee-table">[\s\S]*?<tbody>)([\s\S]*?)(<\/tbody>)/,
      `$1\n${feeRows}\n            $3`
    );
  }
  html = html.replace(
    /<p class="fee-note">[\s\S]*?<\/p>/,
    `<p class="fee-note">※ 의료법 제45조에 따른 원내 비급여 진료비용 안내이며, 체질 및 처방 구성에 따라 세부 금액은 진료 후 투명하게 안내드립니다.</p>`
  );

  // 10) Replace footer links
  html = html.replace(
    /<div class="footer-links">[\s\S]*?<\/div>/,
    `<div class="footer-links">
        <a href="director.html">대표원장</a>
        <a href="location.html">오시는길·비급여</a>
        <a href="#clinics">중점 클리닉</a>
        <a href="${escapeHtml(cfg.naverPlaceUrl)}" target="_blank" rel="noopener">네이버 플레이스</a>
      </div>`
  );

  // 11) Replace B2B demo JS with clean Clinical Compass filter script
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
  html = html.replace(/<script\s+src="uxui-b2b-presets\.js"><\/script>\s*<script>[\s\S]*?<\/script>/i, cleanFilterScript);

  // 12) Global Bareun brand/contact/location string replacements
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
    ['평일은 09:00–19:00(점심시간 13:00–14:00)이며, 토요일과 공휴일은 09:00–14:00 점심시간 없이 진료합니다. 매주 일요일은 정기 휴진입니다.', `평일은 ${cfg.hoursWeekday}, 토요일은 ${cfg.hoursSat}이며, ${cfg.closedDay}은 휴진입니다.`],
    ['DAEJEON MAIN', cfg.clinicSub || 'MAIN CLINIC'],
    ['B2B 제작 안내', '진료시간 안내'],
    ['B2B 5초 상호 치환 체험바', ''],
    ['B2B 표준 스킨 데모', '원내 안내'],
    ['b2b-landing.html', '#trust'],
    ['uxui-samples.html', '#top'],
    ['바른 추나', '맞춤 추나'],
    ['바른 난임', '난임'],
    ['바른 수족냉증', '수족냉증'],
    ['바른 하이푸', '하이푸']
  ];
  for (const [from, to] of globalPairs) {
    html = html.split(from).join(to);
  }

  return { html, jsonLd };
}

function buildLicenseGateScript() {
  return `/**
 * (주)바른컨설팅 · 바른 메디웹 구독 권한 스위치 v2.1 (b2b-control-plane 실연동 대응)
 * - 기본 홈페이지 HTML은 구독 상태와 무관하게 100% 정상 작동합니다.
 * - 구독 전용 위젯([data-sub-feature])만 licenseApiUrl이 설정된 경우 상태를 조회하여 잠금 제어합니다.
 * - licenseApiUrl이 null인 동안은 임의 'ACTIVE' 가짜 응답 없이 'unconfigured'로 정직하게 표기합니다.
 */
(function () {
  var manifestUrl = 'subscription-manifest.json';
  window.BAREUN_SUB_STATUS = 'unconfigured';
  window.BAREUN_SUB_FEATURES = {};

  function applyLock(el, status, supportContact) {
    el.setAttribute('data-sub-locked', 'true');
    el.querySelectorAll('input, textarea, select, button').forEach(function (ctrl) {
      ctrl.disabled = true;
    });
    if (el.querySelector('.bareun-sub-lock-overlay')) return;
    if (getComputedStyle(el).position === 'static') {
      el.style.position = 'relative';
    }
    var overlay = document.createElement('div');
    overlay.className = 'bareun-sub-lock-overlay';
    overlay.setAttribute('role', 'alert');
    overlay.style.cssText = 'position:absolute;inset:0;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;background:rgba(20,35,71,0.88);color:#FFFFFF;border-radius:16px;backdrop-filter:blur(4px);';
    var label = status === 'PAUSED' ? '구독 일시중지(PAUSED)' : '구독 해지(CANCELLED)';
    overlay.innerHTML =
      '<div style="font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;background:#B83022;color:#FFFFFF;margin-bottom:10px;">' + label + '</div>' +
      '<strong style="font-size:16px;line-height:1.4;margin-bottom:8px;">셀프 수정 및 구독 전용 서비스 사용이 중단되었습니다</strong>' +
      '<p style="font-size:13px;line-height:1.6;color:#E2E8F5;max-width:340px;margin:0 0 12px;">납품된 기본 홈페이지는 원장님 카페24에서 100% 정상 유지됩니다. 재구독 시 즉시 잠금이 해제됩니다.</p>' +
      '<span style="font-size:12px;color:#8FE0B0;font-weight:700;">문의: ' + supportContact + '</span>';
    el.appendChild(overlay);
  }

  fetch(manifestUrl)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (m) {
      if (!m || !m.licenseApiUrl) {
        window.BAREUN_SUB_STATUS = 'unconfigured';
        return;
      }
      var sep = m.licenseApiUrl.indexOf('?') === -1 ? '?' : '&';
      var supportContact = m.supportContact || '(주)바른컨설팅 고객지원';
      return fetch(m.licenseApiUrl + sep + 'slug=' + encodeURIComponent(m.slug))
        .then(function (r) { return r.ok ? r.json() : { status: 'unknown', features: {} }; })
        .then(function (d) {
          var status = d.status || 'unknown';
          var features = d.features || {};
          window.BAREUN_SUB_STATUS = status;
          window.BAREUN_SUB_FEATURES = features;
          try {
            window.dispatchEvent(new CustomEvent('bareun:license', { detail: d }));
          } catch (_) {}
          if (status === 'PAUSED' || status === 'CANCELLED') {
            document.querySelectorAll('[data-sub-feature]').forEach(function (el) {
              applyLock(el, status, supportContact);
            });
          } else {
            document.querySelectorAll('[data-sub-feature]').forEach(function (el) {
              var fk = el.getAttribute('data-sub-feature');
              if (fk && features[fk] === false) {
                el.setAttribute('data-sub-locked', 'true');
              }
            });
          }
        });
    })
    .catch(function () {
      window.BAREUN_SUB_STATUS = 'offline';
    });
})();
`;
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
  const wpDir = path.join(outDir, 'wp');
  fs.mkdirSync(wpDir, { recursive: true });

  const assetBase = String(cfg.assetBaseUrl || '').replace(/\/+$/, '') + '/';
  const cleanDomain = String(cfg.domain || '').replace(/\/+$/, '');
  const activeClinics = resolveActiveClinics(cfg);
  const generatedPages = [];

  // 1) Main index.html
  const { html: indexHtml, jsonLd: homeJsonLd } = buildMainIndex(cfg, activeClinics, assetBase);
  fs.writeFileSync(path.join(outDir, 'index.html'), indexHtml, 'utf8');
  const wpHome = renderWpBlock(indexHtml, assetBase, homeJsonLd);
  fs.writeFileSync(path.join(wpDir, 'wordpress-home.html'), wpHome, 'utf8');
  fs.writeFileSync(path.join(outDir, 'wordpress-client-home.html'), wpHome, 'utf8');
  generatedPages.push('index.html');

  // 2) Director page
  const directorHtml = renderDirectorPage(cfg, activeClinics);
  fs.writeFileSync(path.join(outDir, 'director.html'), directorHtml, 'utf8');
  fs.writeFileSync(path.join(wpDir, 'wordpress-director.html'), renderWpBlock(directorHtml, assetBase, null), 'utf8');
  generatedPages.push('director.html');

  // 3) Location & Fees page
  const locationHtml = renderLocationPage(cfg, activeClinics);
  fs.writeFileSync(path.join(outDir, 'location.html'), locationHtml, 'utf8');
  fs.writeFileSync(path.join(wpDir, 'wordpress-location.html'), renderWpBlock(locationHtml, assetBase, null), 'utf8');
  generatedPages.push('location.html');

  // 4) Selected specialty subpages
  for (const clinic of activeClinics) {
    const subHtml = renderClinicSubpage(cfg, clinic, activeClinics);
    const file = `${clinic.slug}.html`;
    fs.writeFileSync(path.join(outDir, file), subHtml, 'utf8');
    fs.writeFileSync(path.join(wpDir, `wordpress-${clinic.slug}.html`), renderWpBlock(subHtml, assetBase, null), 'utf8');
    generatedPages.push(file);
  }

  // 5) robots.txt & sitemap.xml
  const robotsTxt = `User-agent: *\nAllow: /\nSitemap: ${cleanDomain}/sitemap.xml\n`;
  fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt, 'utf8');

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    generatedPages.map(p => {
      const loc = p === 'index.html' ? `${cleanDomain}/` : `${cleanDomain}/${p}`;
      const pri = p === 'index.html' ? '1.0' : '0.8';
      return `  <url><loc>${escapeHtml(loc)}</loc><lastmod>${today}</lastmod><priority>${pri}</priority></url>`;
    }).join('\n') +
    `\n</urlset>\n`;
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf8');

  // 6) Subscription entitlement manifest + honest license-gate.js (StepPay-ready)
  const manifest = {
    slug,
    clinicFull: cfg.clinicFull,
    tier: cfg.tier || 'essential_99',
    skin: cfg.skin || 'skin01_hybrid',
    pagesCount: generatedPages.length,
    specialtySlugs: activeClinics.map(c => c.slug),
    licenseApiUrl: cfg.licenseApiUrl || null,
    billingProvider: 'steppay_pending',
    supportContact: '(주)바른컨설팅 · 010-5631-1275',
    subscriptionFeatures: cfg.tier === 'signature_149'
      ? ['studio', 'weekly_column_2x', 'threads_auto', 'free_template_updates', '3d_portal', 'chairside_3d', 'unlimited_pages', 'master_stats', 'ai_polish']
      : ['studio', 'weekly_column_1x', 'threads_auto', 'free_template_updates'],
    threadsOnboarding: {
      guideUrl: 'b2b-threads-onboarding.html',
      scopes: [
        'threads_basic',
        'threads_content_publish',
        'threads_read_replies',
        'threads_manage_replies',
        'threads_manage_mentions',
        'threads_manage_insights'
      ]
    },
    note: '기본 홈페이지 HTML은 해지 후에도 원장님 카페24에 100% 유지되며, 해지 시 셀프 수정 스튜디오·스레드 자동화 등 구독 전용 기능만 잠깁니다.'
  };
  fs.writeFileSync(path.join(outDir, 'subscription-manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  fs.writeFileSync(path.join(outDir, 'license-gate.js'), buildLicenseGateScript(), 'utf8');

  // 7) Deploy checklist
  const checklist = [
    `# ${cfg.clinicFull} — 48시간 납품·오픈 체크리스트 (v2.0)`,
    ``,
    `- **플랜 / 스킨**: \`${cfg.tier}\` / \`${cfg.skin}\``,
    `- **생성 페이지 (${generatedPages.length}개)**: ${generatedPages.map(p => `\`${p}\``).join(', ')}`,
    `- **대표원장**: ${cfg.directorName} ${cfg.directorTitle || '대표원장'} (${cfg.careerYears || ''})`,
    `- **대표전화 / 사업자번호**: ${cfg.phone} / ${cfg.bizNo}`,
    `- **주소 / 도메인**: ${cfg.address} / ${cfg.domain}`,
    ``,
    `## 1. 인프라 (0~6시간)`,
    `- [ ] 원장님 명의 카페24 호스팅 & 도메인 개설 + SSL(HTTPS) 적용`,
    `- [ ] 워드프레스 관리자 계정 수령`,
    ``,
    `## 2. 사진·페이지 반영 (6~24시간)`,
    `- [ ] 원장님 실사 프로필 사진 (\`images.directorProfile\`) 반영 확인`,
    `- [ ] 원내 실사 갤러리 사진 (\`images.gallery\`) 반영 확인`,
    `- [ ] \`wp/\` 폴더 내 ${generatedPages.length}개 HTML 블록을 각 워드프레스 페이지에 붙여넣기`,
    `- [ ] \`robots.txt\`, \`sitemap.xml\` 루트 업로드`,
    ``,
    `## 3. 검수 · 검색 등록 · 인계 (24~48시간)`,
    `- [ ] PC(1440px) · 모바일(390px) 가로 넘침 0px, 콘솔 에러 0건`,
    `- [ ] 전화 / 카톡 / 네이버 예약 3채널 실클릭 테스트`,
    `- [ ] 네이버 서치어드바이저 · 구글 서치콘솔 등록 및 \`sitemap.xml\` 제출`,
    `- [ ] \`(주)바른컨설팅\` 증빙 발행(계좌: 전자세금계산서 / 카드: 매출전표) 및 스튜디오 사용법 인계`,
    ``,
    `## 4. 구독 잠금 제어 & 스레드(Threads) 온보딩`,
    `- [ ] 컨트롤 서버에 한의원 테넌트 등록: \`node b2b-control-plane/cli.js register --config=b2b-provisioning/${slug}.json\``,
    `- [ ] 발급된 \`studioKey\` 1회 안전 전달 및 \`licenseApiUrl\` 실서버 주소 연결 확인`,
    `- [ ] 원장님 스레드(Threads) 10분 계정 연결 완료 (\`homepage/b2b-threads-onboarding.html\` · \`b2b-control-plane/THREADS_ONBOARDING_SOP.md\`)`,
    `- [ ] 해지 잠금 리허설 확인: \`PAUSED\` / \`CANCELLED\` 전환 시 스튜디오·스레드 HTTP 403 차단 여부 점검`,
    ``
  ].join('\n');
  fs.writeFileSync(path.join(outDir, 'DEPLOY_CHECKLIST.md'), checklist, 'utf8');

  // 8) Strict Multi-Page Audit (Leaks + Dead Links + JS Syntax)
  const forbiddenTokens = [
    '바른한의원', '안정위', '010-5631-1275', '211-91-10479', 'noindex', 'wl-bar',
    '70885113', '_ykxcLK', '2012년생', '2014년생', '1,784', '804건', '127편',
    '비래동', '대전IC', 'bareun_real_', '바른 추나', '바른 난임', '바른 수족냉증', '바른 하이푸'
  ];
  const allLeaks = [];
  const deadLinks = [];
  const pageSet = new Set(generatedPages);
  let jsCount = 0;

  const auditFiles = [
    ...generatedPages.map(f => ({ label: f, full: path.join(outDir, f), checkLinks: true })),
    ...fs.readdirSync(wpDir).filter(f => f.endsWith('.html')).map(f => ({ label: `wp/${f}`, full: path.join(wpDir, f), checkLinks: false }))
  ];

  for (const item of auditFiles) {
    const raw = fs.readFileSync(item.full, 'utf8');
    // Check bareun_real_ on FULL html (no exceptions), other tokens after stripping allowed assetBase
    if (raw.includes('bareun_real_')) allLeaks.push(`${item.label}: bareun_real_`);
    const stripped = raw.split(assetBase).join('');
    for (const tok of forbiddenTokens) {
      if (tok === 'bareun_real_') continue;
      if (stripped.includes(tok)) allLeaks.push(`${item.label}: ${tok}`);
    }
    // Check inline script syntax
    const scripts = [...raw.matchAll(/<script(?![^>]*src=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi)];
    for (const s of scripts) {
      new vm.Script(s[1]);
      jsCount++;
    }
    // Check relative *.html links
    if (item.checkLinks) {
      const hrefs = [...raw.matchAll(/href="([a-zA-Z0-9_-]+\.html)"/g)];
      for (const h of hrefs) {
        if (!pageSet.has(h[1])) deadLinks.push(`${item.label} -> ${h[1]}`);
      }
    }
  }

  console.log(`[PROVISION v2.0] Client     : ${cfg.clinicFull} (${slug}) [${cfg.tier}]`);
  console.log(`[PROVISION v2.0] Output     : ${outDir}`);
  console.log(`[PROVISION v2.0] Pages (${generatedPages.length})  : ${generatedPages.join(', ')}`);
  console.log(`[PROVISION v2.0] WP Blocks  : ${fs.readdirSync(wpDir).filter(f => f.endsWith('.html')).length} files in wp/`);
  console.log(`[PROVISION v2.0] JS OK      : ${jsCount} inline script(s) parsed cleanly`);
  console.log(`[PROVISION v2.0] Leaks      : ${allLeaks.length === 0 ? '0 (CLEAN)' : allLeaks.join(' | ')}`);
  console.log(`[PROVISION v2.0] Dead links : ${deadLinks.length === 0 ? '0 (CLEAN)' : deadLinks.join(' | ')}`);

  if (allLeaks.length > 0 || deadLinks.length > 0) {
    process.exit(2);
  }
}

main();
