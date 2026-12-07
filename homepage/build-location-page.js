/**
 * Builds standalone `location.html` (/location/) from `clinic-global-info.json`
 * Also syncs `clinic-template-config.js` with the latest `clinic-global-info.json` values.
 *
 * Design Architecture: Quiet Luxury Editorial ("Hanji Atelier")
 * Inspired by Awwwards SOTD hospitality/clinic sanctuaries (Aman, Aesop, Monocle).
 * - Zero Unicode emojis, zero nested rounded-card AI slop, zero Tailwind candy colors.
 * - Strict 4-color hanji/ink/forest/brass palette + 1px architectural hairline grids.
 * - 3-tier typography: Noto Serif KR + Cormorant Garamond + Pretendard + Space Mono.
 * - Live KST Daejeon clinic status telemetry + editorial-toned cartography + monochrome 4-nav dock.
 * - Accessible hairline tabs (`hidden="until-found"` + `beforematch`) & container-query fee ledger.
 * - 100% compatible with Custom Studio live sync IDs/classes & WordPress Astra bundling.
 */
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const infoPath = path.join(dir, 'clinic-global-info.json');
const defPath = path.join(dir, 'clinic-global-info.default.json');

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDisplayPrice(rawPrice) {
  const s = String(rawPrice == null ? '' : rawPrice).trim();
  if (!s || /^0\s*원?$/.test(s)) {
    return { text: '진찰 후 상세 안내', isConsult: true, raw: s || '0원' };
  }
  return { text: s, isConsult: false, raw: s };
}

function loadClinicGlobalInfo() {
  const src = fs.existsSync(infoPath) ? infoPath : defPath;
  if (!fs.existsSync(src)) {
    throw new Error('Missing clinic-global-info.json');
  }
  return JSON.parse(fs.readFileSync(src, 'utf8'));
}

function syncClinicTemplateConfigJs(info) {
  const cfgPath = path.join(dir, 'clinic-template-config.js');
  const merged = {
    clinicName: info.clinicName || '바른한의원 대전본점',
    clinicNameEn: info.clinicNameEn || 'BAREUN KOREAN MEDICINE CLINIC DAEJEON',
    directorName: info.directorName || '안정위',
    directorTitle: info.directorTitle || '대표원장',
    businessRegNo: info.businessRegNo || '211-91-10479',
    careerYears: '15년',
    slogan: '바른 마음, 정직한 처방 · 평생 주치의 바른한의원 대전본점',
    greetingEyebrow: info.greetingEyebrow || "DIRECTOR'S WARM GREETING · 대표원장 환영 인사말",
    greetingTitle: info.greetingTitle || '먼 길 찾아주시는 소중한 발걸음, 내 가족을 돌보는 정직한 마음으로 맞이합니다',
    greetingBody: info.greetingBody || '바른한의원 대전본점을 찾아주셔서 진심으로 감사합니다. 통증과 불편함 너머의 일상까지 깊이 경청하며, 제 가족과 아이에게 직접 처방·시술하는 검증된 치료만으로 한 분 한 분 정성껏 진료하겠습니다.',
    greetingSign: info.greetingSign || '바른한의원 대전본점 대표원장 안정위 배상',
    phone: info.phone || '010-5631-1275',
    kakaoUrl: info.kakaoUrl || 'https://pf.kakao.com/_ykxcLK',
    naverBookingUrl: info.naverBookingUrl || 'https://naver.me/5U1ELn8L',
    address: info.address || '대전광역시 대덕구 비래동로7번길 1, 2층 (비래동, 바른한의원 대전본점)',
    shortAddress: info.shortAddress || '대전 대덕구 비래동로7번길 1, 2층',
    postalCode: info.postalCode || '34417',
    lat: Number(info.lat) || 36.354682,
    lng: Number(info.lng) || 127.4492455,
    parkingGuide: info.parkingGuide || '',
    transitGuide: info.transitGuide || '',
    regionalDirections: Array.isArray(info.regionalDirections) ? info.regionalDirections : [],
    hours: Array.isArray(info.hours) ? info.hours : [],
    holidayNotice: info.holidayNotice || { enabled: false, badge: '진료 안내', text: '' },
    nonCoveredUpdatedDate: info.nonCoveredUpdatedDate || '2026-11-15',
    nonCoveredFees: Array.isArray(info.nonCoveredFees) ? info.nonCoveredFees : [],
    defaultTheme: 'warm-hanji',
    brandPalette: {
      beige: { hex: '#F5F1E8', subHex: '#EFE9DC', meaning: '신뢰감 (Trust)', role: '웜 한지 에디토리얼 배경 및 공간 베이스' },
      brown: { hex: '#4A3525', subHex: '#5E4736', meaning: '부드러움 (Softness)', role: '부드러운 프레임, 보더, 서브 타이틀 및 온기 있는 그림자' },
      black: { hex: '#171614', subHex: '#23201C', meaning: '진실 (Truth)', role: '정직한 진료를 상징하는 고대비 본문·헤드라인 타이포그래피' },
      white: { hex: '#FFFFFF', glass: 'rgba(255, 255, 255, 0.88)', meaning: '투명 (Transparency)', role: '투명한 탕전과 진료를 상징하는 글래스모피즘 카드·헤더' },
      green: { hex: '#2D5A43', subHex: '#3D7357', tint: '#E8F2EC', meaning: '자연 (Nature)', role: '자연 치유력과 생명력을 상징하는 포인트·CTA·활성 배지' }
    },
    trustMetrics: [
      {
        badge: 'CERTIFIED 01 · 원장 1:1 책임 진료',
        value: '15년+',
        title: '대표원장 1:1 심층 맥진·문진',
        desc: '3분 공장식 진료를 배제하고 초진 최소 15분 이상 양 손목 27맥상과 사상체질을 정밀 판독합니다.'
      },
      {
        badge: 'CERTIFIED 02 · 무해성 안전 검증',
        value: '320종 ZERO',
        title: '중금속·잔류농약 불검출 GMP 약재',
        desc: '식약처 인증 규격 한약재만을 엄선하며 원내 10단계 정수·저온 무균 탕전 시스템에서 직접 달입니다.'
      },
      {
        badge: 'CERTIFIED 03 · 간·신장 안전성 입증',
        value: '99.4%',
        title: '복용 전·후 간 기능(AST/ALT) 안전 유지',
        desc: '혈액 생화학 지표 추적 관찰을 통해 어린아이부터 어르신까지 장기 복용 안전성을 데이터로 증명합니다.'
      },
      {
        badge: 'CERTIFIED 04 · 보건복지부 급여 지정',
        value: '건보 적용',
        title: '연간 20회 추나요법 건강보험 급여 및 실손 적용',
        desc: '비수술 척추·골반 1:1 수기 추나 치료 시 건강보험 급여 혜택으로 비용 부담을 낮추고 치료 효과를 높입니다.'
      }
    ]
  };

  const jsOut =
    '/**\n' +
    ' * ============================================================================\n' +
    ' * 🏛️ BAREUN KOREAN MEDICINE — B2B WHITE-LABEL MASTER TEMPLATE CONFIG\n' +
    ' * ============================================================================\n' +
    ' */\n' +
    'window.CLINIC_TEMPLATE_CONFIG = ' + JSON.stringify(merged, null, 2) + ';\n';
  fs.writeFileSync(cfgPath, jsOut, 'utf8');
}

function buildLocationHtml(info) {
  const lat = Number(info.lat) || 36.354682;
  const lng = Number(info.lng) || 127.4492455;
  const coordText = `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
  const phone = info.phone || '010-5631-1275';
  const telHref = 'tel:' + phone.replace(/[^0-9+]/g, '');
  const kakaoUrl = info.kakaoUrl || 'https://pf.kakao.com/_ykxcLK';
  const naverBookingUrl = info.naverBookingUrl || 'https://naver.me/5U1ELn8L';
  const hours = Array.isArray(info.hours) ? info.hours : [];
  const fees = Array.isArray(info.nonCoveredFees) ? info.nonCoveredFees : [];
  const regionalGroups = Array.isArray(info.regionalDirections) ? info.regionalDirections : [];
  const hn = info.holidayNotice || { enabled: false, badge: '진료 안내', text: '' };

  const tabShortNames = {
    'daejeon-city': '대전 시내권',
    'chungcheong-ic': '충청 · 광역 IC',
    'ktx-national': '전국 KTX · SRT'
  };

  const regionalTabsHtml = regionalGroups.map((g, idx) => {
    const gid = esc(g.groupId || ('group-' + idx));
    const count = Array.isArray(g.routes) ? g.routes.length : 0;
    const label = tabShortNames[g.groupId] || g.badge || g.title || ('권역 ' + (idx + 1));
    const num = String(idx + 1).padStart(2, '0');
    return `<button type="button" class="reg-tab-btn" role="tab" id="tab-reg-${gid}" data-reg-target="reg-${gid}" aria-selected="${idx === 0 ? 'true' : 'false'}"${idx === 0 ? ' focusgroupstart' : ''}>` +
      `<span class="reg-tab-num">${num}</span>` +
      `<span class="reg-tab-label">${esc(label)}</span>` +
      `<span class="reg-tab-count">${count}</span>` +
    `</button>`;
  }).join('');

  const regionalGroupsHtml = regionalGroups.map((g, idx) => {
    const gid = esc(g.groupId || ('group-' + idx));
    const routes = Array.isArray(g.routes) ? g.routes : [];
    const cardsHtml = routes.map((r, rIdx) => `
      <article class="reg-route-card">
        <div class="reg-route-top">
          <div class="reg-origin-wrap">
            <span class="reg-route-index">${String(rIdx + 1).padStart(2, '0')}</span>
            <strong class="reg-origin-name">${esc(r.origin)}</strong>
          </div>
          <span class="reg-eta-pill">${esc(r.eta)}</span>
        </div>
        <div class="reg-route-details">
          <div class="reg-route-row">
            <span class="reg-mode-tag reg-mode-car">자가용 · IC</span>
            <p>${esc(r.car)}</p>
          </div>
          <div class="reg-route-row">
            <span class="reg-mode-tag reg-mode-transit">대중교통</span>
            <p>${esc(r.transit)}</p>
          </div>
        </div>
      </article>
    `).join('');

    return `
      <div class="reg-group-block" id="reg-${gid}" role="tabpanel" aria-labelledby="tab-reg-${gid}"${idx === 0 ? ' tabindex="0"' : ' hidden="until-found"'}>
        <div class="reg-panel-inner">
          <div class="reg-group-head">
            <div class="reg-group-title-wrap">
              <span class="reg-group-badge">${esc(g.badge)}</span>
              <h3 class="reg-group-title">${esc(g.title)}</h3>
            </div>
            <p class="reg-group-summary">${esc(g.summary || '')}</p>
          </div>
          <div class="reg-route-grid">${cardsHtml}</div>
        </div>
      </div>
    `;
  }).join('');

  const hoursRowsHtml = hours.map((h, idx) => `
    <div class="loc-hour-row" data-hour-idx="${idx}">
      <div class="loc-hour-day">${esc(h.day)}</div>
      <div class="loc-hour-right">
        <strong class="loc-hour-time">${esc(h.time)}</strong>
        ${h.note ? `<span class="loc-hour-note">${esc(h.note)}</span>` : ''}
      </div>
    </div>
  `).join('');

  const feeCategories = Array.from(new Set(fees.map((f) => String(f.category || '').trim()).filter(Boolean)));
  const feeFilterHtml = [
    `<button type="button" class="fee-filter-btn is-active" data-fee-cat="all" aria-pressed="true">전체 <span class="fee-filter-cnt">${fees.length}</span></button>`,
    ...feeCategories.map((cat) => {
      const cnt = fees.filter((f) => String(f.category || '').trim() === cat).length;
      return `<button type="button" class="fee-filter-btn" data-fee-cat="${esc(cat)}" aria-pressed="false">${esc(cat)} <span class="fee-filter-cnt">${cnt}</span></button>`;
    })
  ].join('');

  const feeRowsHtml = fees.map((f, idx) => {
    const p = formatDisplayPrice(f.price);
    return `
    <tr data-fee-idx="${idx}" data-fee-category="${esc(f.category)}">
      <td class="fee-col-cat"><span class="fee-cat-pill">${esc(f.category)}</span></td>
      <th scope="row" class="fee-col-name"><strong>${esc(f.name)}</strong></th>
      <td class="fee-col-spec">${esc(f.spec || '-')}</td>
      <td class="fee-price-cell${p.isConsult ? ' is-consult' : ''}" data-raw-price="${esc(p.raw)}">${esc(p.text)}</td>
      <td class="fee-note-cell">${esc(f.note || '')}</td>
    </tr>
  `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>오시는길 · 진료시간 · 주차 · 비급여 안내 | 바른한의원 대전본점</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Noto+Serif+KR:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">
  <script src="clinic-template-config.js"></script>
  <style>
    :root {
      --hanji: #F5F1E8;
      --hanji-deep: #EBE4D6;
      --hanji-paper: #FAF7F1;
      --ink: #171614;
      --ink-body: #3A342E;
      --ink-muted: #6E6256;
      --forest: #234736;
      --forest-hover: #1A3729;
      --forest-tint: rgba(35, 71, 54, 0.08);
      --brass: #9A7839;
      --amber-ink: #845214;
      --amber-tint: rgba(132, 82, 20, 0.08);
      --rule: rgba(23, 22, 20, 0.13);
      --rule-strong: rgba(23, 22, 20, 0.28);
      --font-serif: 'Noto Serif KR', 'Cormorant Garamond', Georgia, serif;
      --font-display: 'Cormorant Garamond', 'Noto Serif KR', Georgia, serif;
      --font-sans: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
      --font-mono: 'Space Mono', 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
      --ease-atelier: cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
      background-color: var(--hanji);
    }

    body.theme-hanji,
    body.bareun-location-page {
      font-family: var(--font-sans);
      background-color: var(--hanji) !important;
      color: var(--ink) !important;
      line-height: 1.7;
      word-break: keep-all;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      padding-bottom: 112px;
      margin: 0;
    }

    .bareun-loc-shell {
      background-color: var(--hanji);
      color: var(--ink);
      min-height: 100vh;
    }

    .bareun-loc-shell a {
      color: inherit;
      text-decoration: none;
    }

    .bareun-loc-shell button {
      font-family: inherit;
      color: inherit;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    /* =========================================================================
       00. ULTRA-SLIM ARCHITECTURAL HEADER
       ========================================================================= */
    #header.loc-header {
      position: sticky;
      top: 0;
      z-index: 1200;
      background: rgba(245, 241, 232, 0.92);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--rule);
      transition: background-color 0.3s var(--ease-atelier), border-color 0.3s var(--ease-atelier);
    }

    .loc-header-inner {
      max-width: 1240px;
      margin: 0 auto;
      padding: 15px 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 28px;
      min-width: 0;
    }

    .brand-logo {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-serif);
      font-weight: 600;
      font-size: 15.5px;
      letter-spacing: -0.02em;
      color: var(--ink);
      white-space: nowrap;
      flex-shrink: 0;
    }

    .brand-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--forest);
      flex-shrink: 0;
    }

    .header-nav {
      display: flex;
      align-items: center;
      gap: 22px;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .header-nav::-webkit-scrollbar {
      display: none;
    }

    .nav-pill {
      position: relative;
      display: inline-flex;
      align-items: center;
      padding: 4px 0;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: -0.01em;
      color: var(--ink-muted);
      white-space: nowrap;
      transition: color 0.25s ease;
    }

    .nav-pill::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 1px;
      background: var(--ink);
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform 0.3s var(--ease-atelier);
    }

    .nav-pill:hover,
    .nav-pill:focus-visible {
      color: var(--ink);
    }

    .nav-pill:hover::after,
    .nav-pill:focus-visible::after {
      transform: scaleX(1);
    }

    .nav-pill-accent {
      color: var(--forest);
      font-weight: 600;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 18px;
      flex-shrink: 0;
    }

    .header-tel {
      font-family: var(--font-mono);
      font-size: 12px;
      letter-spacing: 0.02em;
      color: var(--ink-muted);
      white-space: nowrap;
      transition: color 0.2s ease;
    }

    .header-tel:hover {
      color: var(--ink);
    }

    .header-cta {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 9px 18px;
      border: 1px solid var(--ink);
      background: var(--ink);
      color: var(--hanji) !important;
      font-size: 12.5px;
      font-weight: 500;
      letter-spacing: 0.02em;
      white-space: nowrap;
      transition: background-color 0.28s var(--ease-atelier), border-color 0.28s var(--ease-atelier);
    }

    .header-cta:hover {
      background: var(--forest);
      border-color: var(--forest);
    }

    /* =========================================================================
       MAIN ARCHITECTURAL CONTAINER
       ========================================================================= */
    .loc-container {
      max-width: 1240px;
      margin: 0 auto;
      padding: 0 32px 40px;
    }

    /* =========================================================================
       01. ARCHITECTURAL MASTHEAD & DIRECTOR'S WELCOME LETTER
       ========================================================================= */
    .telemetry-rail {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      padding: 18px 0;
      border-bottom: 1px solid var(--rule);
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--ink-muted);
    }

    .telemetry-coords {
      color: var(--ink-muted);
    }

    .live-pulse-status {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 600;
      letter-spacing: -0.01em;
      text-transform: none;
      color: var(--ink);
    }

    .live-pulse-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--forest);
      flex-shrink: 0;
    }

    .live-pulse-status.is-lunch .live-pulse-dot,
    .live-pulse-status.is-notice .live-pulse-dot {
      background: var(--brass);
    }

    .live-pulse-status.is-closed .live-pulse-dot {
      background: var(--ink-muted);
    }

    .live-pulse-clock {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 400;
      color: var(--ink-muted);
      padding-left: 8px;
      border-left: 1px solid var(--rule);
    }

    .greeting-hero {
      padding: 56px 0 52px;
      border-bottom: 1px solid var(--rule);
      display: grid;
      grid-template-columns: minmax(0, 1.38fr) minmax(0, 0.92fr);
      gap: 64px;
      align-items: center;
    }

    .greeting-letter-col {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .greeting-eyebrow {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 400;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--forest);
      margin-bottom: 20px;
    }

    .greeting-title {
      font-family: var(--font-serif);
      font-size: clamp(1.68rem, 2.95vw, 2.48rem);
      font-weight: 400;
      line-height: 1.44;
      letter-spacing: -0.025em;
      color: var(--ink);
      margin-bottom: 26px;
      max-width: 23ch;
    }

    .greeting-body {
      font-size: clamp(0.95rem, 1.12vw, 1.03rem);
      font-weight: 400;
      color: var(--ink-body);
      line-height: 1.92;
      max-width: 54ch;
      margin-bottom: 34px;
    }

    .greeting-sign {
      width: 100%;
      padding-top: 22px;
      border-top: 1px solid var(--rule);
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .greeting-sign-name {
      font-family: var(--font-serif);
      font-size: 14.5px;
      font-weight: 500;
      letter-spacing: 0.01em;
      color: var(--ink);
    }

    .greeting-sign-meta {
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: var(--ink-muted);
      letter-spacing: 0.02em;
    }

    .greeting-portrait-col {
      display: flex;
      flex-direction: column;
    }

    .archival-mat {
      background: var(--hanji-paper);
      padding: 14px 14px 16px;
      border: 1px solid var(--rule);
    }

    .archival-photo-wrap {
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background: var(--hanji-deep);
    }

    .archival-photo-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 22%;
      display: block;
      filter: contrast(0.98) saturate(0.95);
      transition: transform 0.9s var(--ease-atelier);
    }

    .archival-mat:hover .archival-photo-wrap img {
      transform: scale(1.025);
    }

    .archival-caption {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-top: 13px;
      margin-top: 12px;
      border-top: 1px solid var(--rule);
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.08em;
      color: var(--ink-muted);
      text-transform: uppercase;
    }

    /* Quiet Editorial Notice Strip */
    .holiday-banner {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px 0;
      border-bottom: 1px solid var(--rule);
      font-size: 13.5px;
      font-weight: 400;
      color: var(--ink-body);
      background: transparent;
    }

    .holiday-banner.is-alert {
      background: var(--amber-tint);
      padding: 16px 20px;
      border-bottom-color: rgba(132, 82, 20, 0.24);
      color: var(--amber-ink);
    }

    .holiday-badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 9px;
      border: 1px solid var(--forest);
      color: var(--forest);
      font-family: var(--font-mono);
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.06em;
      flex-shrink: 0;
      background: transparent;
    }

    .holiday-banner.is-alert .holiday-badge {
      border-color: var(--amber-ink);
      color: var(--amber-ink);
    }

    /* =========================================================================
       SHARED SECTION ARCHITECTURE
       ========================================================================= */
    .atelier-section {
      padding: 68px 0;
      border-bottom: 1px solid var(--rule);
    }

    .atelier-section:last-of-type {
      border-bottom: 0;
    }

    .sec-head {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: end;
      gap: 18px 28px;
      margin-bottom: 36px;
    }

    .sec-num {
      font-family: var(--font-display);
      font-size: clamp(2.1rem, 3.4vw, 3rem);
      font-weight: 400;
      line-height: 0.9;
      color: var(--brass);
      letter-spacing: -0.02em;
    }

    .sec-kicker {
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--ink-muted);
      margin-bottom: 6px;
    }

    .sec-title {
      font-family: var(--font-serif);
      font-size: clamp(1.36rem, 2.2vw, 1.82rem);
      font-weight: 400;
      line-height: 1.35;
      letter-spacing: -0.025em;
      color: var(--ink);
    }

    .sec-aside {
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: var(--ink-muted);
      text-align: right;
      line-height: 1.5;
    }

    /* =========================================================================
       02. 60:40 SPLIT CARTOGRAPHY & CONCIERGE HOURS
       ========================================================================= */
    .loc-two-col {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.95fr);
      gap: 48px;
      align-items: start;
    }

    .map-column {
      display: flex;
      flex-direction: column;
    }

    .map-frame-wrap {
      position: relative;
      border: 1px solid var(--rule-strong);
      height: 410px;
      background: var(--hanji-deep);
      overflow: hidden;
    }

    .map-frame-wrap iframe {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
      filter: sepia(18%) saturate(78%) contrast(96%) brightness(1.01);
      transition: filter 0.45s var(--ease-atelier);
    }

    .map-frame-wrap:hover iframe,
    .map-frame-wrap:focus-within iframe {
      filter: none;
    }

    .map-plaque {
      position: absolute;
      left: 16px;
      bottom: 16px;
      pointer-events: none;
      background: rgba(245, 241, 232, 0.92);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid var(--rule-strong);
      padding: 10px 14px;
      transition: opacity 0.3s ease;
    }

    .map-frame-wrap:hover .map-plaque {
      opacity: 0.22;
    }

    .map-plaque-kicker {
      display: block;
      font-family: var(--font-mono);
      font-size: 9.5px;
      letter-spacing: 0.12em;
      color: var(--forest);
      text-transform: uppercase;
    }

    .map-plaque-title {
      display: block;
      font-family: var(--font-serif);
      font-size: 13px;
      font-weight: 500;
      color: var(--ink);
      margin-top: 2px;
    }

    .addr-copy-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      padding: 18px 0;
      border-bottom: 1px solid var(--rule);
    }

    .addr-label {
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.1em;
      color: var(--ink-muted);
      text-transform: uppercase;
      margin-bottom: 3px;
    }

    #loc-address-text {
      display: block;
      font-size: 15px;
      font-weight: 500;
      color: var(--ink);
      letter-spacing: -0.01em;
    }

    .addr-copy-btn {
      appearance: none;
      background: transparent;
      border: 1px solid var(--rule-strong);
      color: var(--ink);
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.02em;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: background-color 0.25s var(--ease-atelier), color 0.25s ease, border-color 0.25s ease;
    }

    .addr-copy-btn:hover {
      background: var(--ink);
      border-color: var(--ink);
      color: var(--hanji);
    }

    /* Monochrome 4-App Architectural Navigation Dock */
    .nav-dock-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 18px 0 10px;
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--ink-muted);
    }

    .nav-app-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      border-top: 1px solid var(--rule-strong);
      border-left: 1px solid var(--rule-strong);
      background: var(--hanji-paper);
    }

    .nav-app-btn {
      position: relative;
      appearance: none;
      border: 0;
      border-right: 1px solid var(--rule-strong);
      border-bottom: 1px solid var(--rule-strong);
      background: transparent;
      padding: 18px 16px 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 18px;
      cursor: pointer;
      text-align: left;
      transition: background-color 0.28s var(--ease-atelier);
    }

    .nav-app-btn::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: var(--nav-accent, var(--ink));
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform 0.32s var(--ease-atelier);
    }

    .nav-app-btn:hover,
    .nav-app-btn:focus-visible {
      background: #FFFFFF;
    }

    .nav-app-btn:hover::after,
    .nav-app-btn:focus-visible::after {
      transform: scaleX(1);
    }

    .nav-app-top {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .nav-app-icon {
      width: 28px;
      height: 28px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--ink);
      transition: color 0.28s ease;
    }

    .nav-app-btn:hover .nav-app-icon {
      color: var(--nav-accent, var(--ink));
    }

    .nav-app-arrow {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--ink-muted);
      transition: transform 0.28s var(--ease-atelier), color 0.28s ease;
    }

    .nav-app-btn:hover .nav-app-arrow {
      transform: translate(2px, -2px);
      color: var(--ink);
    }

    .nav-app-meta strong {
      display: block;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--ink);
      letter-spacing: -0.01em;
    }

    .nav-app-meta span {
      display: block;
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--ink-muted);
      margin-top: 3px;
    }

    /* Right Column: Concierge Hours + Arrival + Hierarchical Reservation */
    .concierge-column {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    .loc-hours-card {
      border-top: 1px solid var(--ink);
      padding-top: 18px;
    }

    .hours-kicker {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--ink-muted);
      margin-bottom: 14px;
    }

    .loc-hour-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 14px;
      padding: 13px 0;
      border-bottom: 1px solid var(--rule);
      transition: padding-left 0.25s ease;
    }

    .loc-hour-row.is-today {
      padding-left: 12px;
      border-left: 2px solid var(--forest);
      background: var(--forest-tint);
      padding-right: 12px;
    }

    .loc-hour-day {
      font-size: 13.5px;
      font-weight: 500;
      color: var(--ink-body);
    }

    .loc-hour-row.is-today .loc-hour-day {
      color: var(--forest);
      font-weight: 600;
    }

    .loc-hour-right {
      text-align: right;
    }

    .loc-hour-time {
      display: block;
      font-family: var(--font-mono);
      font-size: 13.5px;
      font-weight: 700;
      color: var(--ink);
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.01em;
    }

    .loc-hour-note {
      display: block;
      font-size: 11.5px;
      color: var(--ink-muted);
      margin-top: 2px;
    }

    .guide-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .guide-box {
      padding-top: 16px;
      border-top: 1px solid var(--rule);
    }

    .guide-box-num {
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.14em;
      color: var(--brass);
      text-transform: uppercase;
      display: block;
      margin-bottom: 4px;
    }

    .guide-box h3 {
      font-family: var(--font-serif);
      font-size: 15px;
      font-weight: 500;
      color: var(--ink);
      margin-bottom: 7px;
    }

    .guide-box p {
      font-size: 13.5px;
      color: var(--ink-body);
      line-height: 1.75;
    }

    /* Hierarchical 3-Channel Booking (Primary Solid + 2 Hairline Outlines) */
    .reserve-3btn-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      padding-top: 6px;
    }

    .res-ch-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 15px 18px;
      font-size: 13.5px;
      font-weight: 500;
      letter-spacing: -0.01em;
      transition: background-color 0.28s var(--ease-atelier), color 0.28s ease, border-color 0.28s ease;
    }

    .res-ch-naver {
      grid-column: 1 / -1;
      background: var(--ink);
      border: 1px solid var(--ink);
      color: var(--hanji) !important;
      padding: 17px 22px;
      font-size: 14px;
    }

    .res-ch-naver:hover {
      background: var(--forest);
      border-color: var(--forest);
    }

    .res-ch-tel,
    .res-ch-kakao {
      background: transparent;
      border: 1px solid var(--rule-strong);
      color: var(--ink) !important;
      font-size: 13px;
    }

    .res-ch-tel:hover,
    .res-ch-kakao:hover {
      background: var(--hanji-deep);
      border-color: var(--ink);
    }

    .res-ch-sub {
      font-family: var(--font-mono);
      font-size: 11px;
      opacity: 0.72;
    }

    /* =========================================================================
       03. SANCTUARY INTERLUDE & 3 MAJOR HUB MONOGRAPH
       ========================================================================= */
    .sanctuary-interlude {
      display: grid;
      grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.38fr);
      gap: 52px;
      align-items: stretch;
    }

    .sanctuary-visual {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background: var(--hanji-paper);
      border: 1px solid var(--rule);
      padding: 14px;
    }

    .sanctuary-img-box {
      width: 100%;
      flex: 1;
      min-height: 230px;
      overflow: hidden;
      background: var(--hanji-deep);
    }

    .sanctuary-img-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 1s var(--ease-atelier);
    }

    .sanctuary-visual:hover .sanctuary-img-box img {
      transform: scale(1.03);
    }

    .sanctuary-caption {
      padding-top: 12px;
      margin-top: 12px;
      border-top: 1px solid var(--rule);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.08em;
      color: var(--ink-muted);
    }

    .hub-monograph {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .hub-highlight-strip {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border-top: 1px solid var(--ink);
      border-bottom: 1px solid var(--rule);
    }

    .hub-highlight-item {
      padding: 26px 20px 26px 0;
      border-right: 1px solid var(--rule);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .hub-highlight-item:not(:first-child) {
      padding-left: 22px;
    }

    .hub-highlight-item:last-child {
      border-right: 0;
      padding-right: 0;
    }

    .hub-highlight-num {
      display: flex;
      align-items: baseline;
      gap: 5px;
      color: var(--ink);
    }

    .hub-num-big {
      font-family: var(--font-display);
      font-size: clamp(2.5rem, 4.2vw, 3.6rem);
      font-weight: 400;
      line-height: 0.9;
      letter-spacing: -0.03em;
    }

    .hub-num-unit {
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--forest);
    }

    .hub-highlight-copy strong {
      display: block;
      font-family: var(--font-serif);
      font-size: 14.5px;
      font-weight: 500;
      color: var(--ink);
      margin-bottom: 4px;
    }

    .hub-highlight-copy span {
      display: block;
      font-size: 12.5px;
      color: var(--ink-muted);
      line-height: 1.55;
    }

    .arrival-ritual {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      padding-top: 24px;
    }

    .ritual-step {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .ritual-step-code {
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.14em;
      color: var(--brass);
    }

    .ritual-step strong {
      font-size: 13.5px;
      font-weight: 600;
      color: var(--ink);
    }

    .ritual-step span {
      font-size: 12.5px;
      color: var(--ink-muted);
      line-height: 1.55;
    }

    /* =========================================================================
       04. REGIONAL & KTX ACCESS — ACCESSIBLE HAIRLINE TABS (hidden="until-found")
       ========================================================================= */
    .reg-tablist {
      display: flex;
      align-items: stretch;
      gap: 32px;
      border-bottom: 1px solid var(--rule);
      margin-bottom: 32px;
      overflow-x: auto;
      scrollbar-width: none;
      scroll-snap-type: inline proximity;
    }

    .reg-tablist::-webkit-scrollbar {
      display: none;
    }

    .reg-tab-btn {
      position: relative;
      appearance: none;
      border: 0;
      background: transparent;
      padding: 14px 2px 16px;
      display: inline-flex;
      align-items: baseline;
      gap: 9px;
      flex: none;
      scroll-snap-align: start;
      cursor: pointer;
      color: var(--ink-muted);
      transition: color 0.25s ease;
    }

    .reg-tab-btn::after {
      content: "";
      position: absolute;
      inset: auto 0 -1px 0;
      border-block-end: 2px solid transparent;
      transition: border-color 0.28s var(--ease-atelier);
    }

    .reg-tab-btn:hover {
      color: var(--ink);
    }

    .reg-tab-btn[aria-selected="true"] {
      color: var(--ink);
    }

    .reg-tab-btn[aria-selected="true"]::after {
      border-block-end-color: var(--ink);
    }

    .reg-tab-num {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--brass);
    }

    .reg-tab-label {
      font-family: var(--font-serif);
      font-size: 16px;
      font-weight: 500;
      letter-spacing: -0.015em;
    }

    .reg-tab-count {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--ink-muted);
    }

    /* All panels share 1 grid cell so hidden="until-found" leaves zero empty gap */
    #loc-regional-groups {
      display: grid;
    }

    .reg-group-block {
      grid-area: 1 / 1;
      scroll-margin-top: 96px;
    }

    .reg-group-block[hidden] {
      pointer-events: none;
    }

    .reg-panel-inner {
      display: block;
    }

    .reg-group-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--rule);
      margin-bottom: 6px;
    }

    .reg-group-badge {
      display: block;
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.12em;
      color: var(--forest);
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .reg-group-title {
      font-family: var(--font-serif);
      font-size: clamp(1.12rem, 1.8vw, 1.38rem);
      font-weight: 500;
      color: var(--ink);
      letter-spacing: -0.02em;
    }

    .reg-group-summary {
      font-size: 13px;
      color: var(--ink-muted);
      max-width: 48ch;
      line-height: 1.65;
    }

    .reg-route-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 44px;
    }

    .reg-route-card {
      padding: 22px 0;
      border-bottom: 1px solid var(--rule);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .reg-route-top {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .reg-origin-wrap {
      display: inline-flex;
      align-items: baseline;
      gap: 10px;
    }

    .reg-route-index {
      font-family: var(--font-mono);
      font-size: 10.5px;
      color: var(--brass);
    }

    .reg-origin-name {
      font-family: var(--font-serif);
      font-size: 16px;
      font-weight: 500;
      color: var(--ink);
    }

    .reg-eta-pill {
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: var(--forest);
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.01em;
    }

    .reg-route-details {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .reg-route-row {
      display: grid;
      grid-template-columns: 76px 1fr;
      gap: 12px;
      align-items: baseline;
      font-size: 13px;
      color: var(--ink-body);
      line-height: 1.65;
    }

    .reg-mode-tag {
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.04em;
      color: var(--ink-muted);
      white-space: nowrap;
    }

    /* =========================================================================
       05. MEDICAL LAW ARTICLE 45 — EDITORIAL TREATMENT LEDGER (RESPONSIVE TABLE)
       ========================================================================= */
    .fee-intro {
      font-size: 13.5px;
      color: var(--ink-muted);
      max-width: 72ch;
      line-height: 1.75;
      margin-bottom: 24px;
    }

    .fee-filter-bar {
      display: flex;
      align-items: center;
      gap: 20px;
      overflow-x: auto;
      scrollbar-width: none;
      border-bottom: 1px solid var(--rule);
      margin-bottom: 24px;
      padding-bottom: 2px;
    }

    .fee-filter-bar::-webkit-scrollbar {
      display: none;
    }

    .fee-filter-btn {
      position: relative;
      appearance: none;
      border: 0;
      background: transparent;
      padding: 10px 0 12px;
      font-size: 13px;
      font-weight: 500;
      color: var(--ink-muted);
      white-space: nowrap;
      flex: none;
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .fee-filter-btn::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -3px;
      border-bottom: 2px solid transparent;
    }

    .fee-filter-btn:hover {
      color: var(--ink);
    }

    .fee-filter-btn.is-active {
      color: var(--ink);
      font-weight: 600;
    }

    .fee-filter-btn.is-active::after {
      border-bottom-color: var(--forest);
    }

    .fee-filter-cnt {
      font-family: var(--font-mono);
      font-size: 10.5px;
      color: var(--ink-muted);
      margin-left: 3px;
    }

    .fee-table-wrap {
      container-type: inline-size;
      max-inline-size: 100%;
      overflow-x: auto;
      border-top: 1px solid var(--ink);
      border-bottom: 1px solid var(--rule-strong);
    }

    .fee-table-wrap:focus-visible {
      outline: 2px solid var(--forest);
      outline-offset: 4px;
    }

    .fee-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: 13.5px;
      text-align: left;
      --label-spec: "기준 · 규격";
      --label-price: "비용 안내";
      --label-note: "비고";
    }

    .fee-table thead {
      position: sticky;
      inset-block-start: 0;
      z-index: 1;
    }

    .fee-table th {
      background: var(--hanji-deep);
      color: var(--ink-muted);
      padding: 13px 14px;
      font-family: var(--font-sans);
      font-weight: 600;
      font-size: 11.5px;
      letter-spacing: 0.04em;
      border-bottom: 1px solid var(--rule-strong);
      white-space: nowrap;
    }

    .fee-table tbody th,
    .fee-table tbody td {
      background: transparent;
      padding: 16px 14px;
      border-bottom: 1px solid var(--rule);
      vertical-align: middle;
      color: var(--ink-body);
      font-family: var(--font-sans);
      font-size: 13.5px;
      font-weight: 400;
      letter-spacing: -0.01em;
      text-transform: none;
    }

    .fee-table tbody tr:last-child th,
    .fee-table tbody tr:last-child td {
      border-bottom: 0;
    }

    .fee-table tbody tr {
      transition: background-color 0.2s ease;
    }

    .fee-table tbody tr:hover {
      background: rgba(255, 255, 255, 0.45);
    }

    .fee-table tbody tr.is-filtered-out {
      display: none !important;
    }

    .fee-cat-pill {
      display: inline-block;
      font-family: var(--font-sans);
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
      color: var(--forest);
      white-space: nowrap;
    }

    .fee-col-name strong {
      font-weight: 600;
      color: var(--ink);
    }

    .fee-price-cell {
      font-family: var(--font-mono);
      font-weight: 700;
      color: var(--ink);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      text-align: right;
    }

    .fee-price-cell.is-consult {
      font-family: var(--font-serif);
      font-weight: 500;
      font-size: 12.5px;
      color: var(--ink-muted);
    }

    .fee-table thead th.fee-th-price {
      text-align: right;
    }

    .fee-note-cell {
      font-size: 12.5px;
      color: var(--ink-muted);
      line-height: 1.55;
    }

    /* Container-Query Stacked Mobile Ledger (Zero horizontal scroll) */
    @container (width < 640px) {
      .fee-table,
      .fee-table thead,
      .fee-table tbody,
      .fee-table tr,
      .fee-table th,
      .fee-table td {
        display: block;
        width: 100%;
      }

      .fee-table thead {
        display: none;
      }

      .fee-table tbody tr {
        padding: 18px 0;
        border-bottom: 1px solid var(--rule);
      }

      .fee-table tbody tr:last-child {
        border-bottom: 0;
      }

      .fee-table tbody th,
      .fee-table tbody td {
        padding: 4px 0;
        border-bottom: 0;
        white-space: normal;
        text-align: left;
      }

      .fee-col-cat {
        margin-bottom: 2px;
      }

      .fee-col-name {
        font-size: 15px;
        margin-bottom: 8px;
      }

      .fee-table tbody td:nth-child(3)::before,
      .fee-col-spec::before {
        content: var(--label-spec) "  ";
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 500;
        color: var(--ink-muted);
        margin-right: 8px;
      }

      .fee-price-cell::before {
        content: var(--label-price) "  ";
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 500;
        color: var(--ink-muted);
        margin-right: 8px;
      }

      .fee-note-cell::before {
        content: var(--label-note) "  ";
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 500;
        color: var(--ink-muted);
        margin-right: 8px;
      }
    }

    /* =========================================================================
       06. QUIET ARCHITECTURAL COLOPHON FOOTER
       ========================================================================= */
    .legal-footer {
      border-top: 1px solid var(--ink);
      padding: 30px 0 18px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
      font-size: 12.5px;
      color: var(--ink-muted);
      line-height: 1.8;
    }

    .footer-brand-name {
      font-family: var(--font-serif);
      font-size: 15px;
      font-weight: 500;
      color: var(--ink);
      display: block;
      margin-bottom: 4px;
    }

    .footer-right-meta {
      text-align: right;
      font-family: var(--font-mono);
      font-size: 11.5px;
    }

    /* =========================================================================
       PROGRESSIVE SCROLL-DRIVEN EDITORIAL REVEAL (Baseline 2026 + Safe Fallback)
       ========================================================================= */
    @media (prefers-reduced-motion: no-preference) {
      @supports ((animation-timeline: view()) and (animation-range: entry)) {
        @keyframes atelier-reveal {
          from {
            opacity: 0.82;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .reveal-on-scroll {
          animation: atelier-reveal linear both;
          animation-timeline: view();
          animation-range: entry 0% entry 18%;
        }
      }
    }

    /* =========================================================================
       RESPONSIVE BREAKPOINTS (Tablet & Mobile 390x844 Optimized)
       ========================================================================= */
    @media (max-width: 1024px) {
      .greeting-hero,
      .loc-two-col,
      .sanctuary-interlude {
        grid-template-columns: 1fr;
        gap: 36px;
      }

      .greeting-title {
        max-width: none;
      }

      .header-tel {
        display: none;
      }

      .sec-head {
        grid-template-columns: auto 1fr;
      }

      .sec-aside {
        grid-column: 1 / -1;
        text-align: left;
      }

      .reg-route-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .loc-header-inner {
        padding: 12px 18px;
        gap: 12px;
      }

      .header-left {
        gap: 14px;
        flex: 1;
        min-width: 0;
      }

      .header-nav {
        gap: 14px;
      }

      .header-cta {
        padding: 7px 12px;
        font-size: 11.5px;
      }

      .loc-container {
        padding: 0 18px 36px;
      }

      .telemetry-rail {
        padding: 14px 0;
        gap: 8px;
      }

      .telemetry-coords {
        display: none;
      }

      .greeting-hero {
        padding: 32px 0 36px;
        gap: 28px;
      }

      .atelier-section {
        padding: 46px 0;
      }

      .map-frame-wrap {
        height: 300px;
      }

      .nav-app-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .hub-highlight-strip {
        grid-template-columns: 1fr;
      }

      .hub-highlight-item {
        border-right: 0;
        border-bottom: 1px solid var(--rule);
        padding: 20px 0 !important;
        flex-direction: row;
        align-items: baseline;
        justify-content: space-between;
        gap: 18px;
      }

      .hub-highlight-item:last-child {
        border-bottom: 0;
      }

      .hub-highlight-copy {
        text-align: right;
      }

      .arrival-ritual {
        grid-template-columns: 1fr;
        gap: 14px;
      }

      .reserve-3btn-grid {
        grid-template-columns: 1fr;
      }

      .reg-tablist {
        gap: 22px;
      }

      .reg-tab-label {
        font-size: 14.5px;
      }

      .footer-right-meta {
        text-align: left;
      }

      body.theme-hanji,
      body.bareun-location-page {
        padding-bottom: 124px;
      }
    }

    .mobile-subnav {
      display: none;
    }

    @media (max-width: 480px) {
      .brand-logo {
        font-size: 14px;
      }

      .header-nav {
        display: none;
      }

      .mobile-subnav {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 9px 18px;
        border-top: 1px solid var(--rule);
        overflow-x: auto;
        scrollbar-width: none;
      }

      .mobile-subnav::-webkit-scrollbar {
        display: none;
      }

      .mobile-subnav a {
        font-size: 12px;
        font-weight: 500;
        color: var(--ink-muted);
        white-space: nowrap;
        flex: none;
      }

      .mobile-subnav a.nav-pill-accent {
        color: var(--forest);
        font-weight: 600;
      }

      .reg-route-row {
        grid-template-columns: 64px 1fr;
        gap: 10px;
      }
    }
  </style>
</head>
<body class="theme-hanji bareun-location-page">
  <div class="bareun-loc-shell">
    <!-- 00. ULTRA-SLIM ARCHITECTURAL HEADER -->
    <header id="header" class="loc-header">
      <div class="loc-header-inner">
        <div class="header-left">
          <a class="brand-logo" href="index.html">
            <span class="brand-dot" aria-hidden="true"></span>
            <span data-clinic-field="clinicName">${esc(info.clinicName)}</span>
          </a>
          <nav class="header-nav" aria-label="주요 메뉴">
            <a class="nav-pill" href="index.html?cards=1">전체 진료</a>
            <a class="nav-pill" href="director.html">대표원장</a>
            <a class="nav-pill nav-pill-accent" href="body-explorer.html">3D 건강백과</a>
            <a class="nav-pill" href="#regional-directions">권역 오시는길</a>
            <a class="nav-pill" href="#non-covered-fees">비급여 안내</a>
          </nav>
        </div>
        <div class="header-right">
          <a class="header-tel" href="${esc(telHref)}">${esc(phone)}</a>
          <a class="header-cta" href="${esc(naverBookingUrl)}" target="_blank" rel="noopener noreferrer">네이버 예약 <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <nav class="mobile-subnav" aria-label="모바일 빠른 메뉴">
        <a href="index.html?cards=1">전체 진료</a>
        <a href="director.html">대표원장</a>
        <a class="nav-pill-accent" href="body-explorer.html">3D 건강백과</a>
        <a href="#visit-concierge">지도 · 진료시간</a>
        <a href="#regional-directions">권역 오시는길</a>
        <a href="#non-covered-fees">비급여 안내</a>
      </nav>
    </header>

    <main class="loc-container">
      <!-- LIVE DAEJEON TELEMETRY RAIL -->
      <div class="telemetry-rail" aria-label="대전본점 위치 좌표 및 실시간 진료 상태">
        <span>01 / VISIT &amp; SANCTUARY · DAEJEON MAIN</span>
        <span class="telemetry-coords">${esc(coordText)}</span>
        <span class="live-pulse-status" id="loc-live-pulse">
          <span class="live-pulse-dot" aria-hidden="true"></span>
          <span id="loc-live-status-text">평일 09:00–19:00 · 토·공휴일 09:00–14:00</span>
          <span class="live-pulse-clock" id="loc-live-clock">DAEJEON KST</span>
        </span>
      </div>

      <!-- 01. ARCHITECTURAL MASTHEAD & DIRECTOR'S WELCOME LETTER -->
      <section class="greeting-hero" aria-label="대표원장 환영 인사말">
        <div class="greeting-letter-col">
          <div class="greeting-eyebrow" id="loc-greeting-eyebrow">${esc(info.greetingEyebrow)}</div>
          <h1 class="greeting-title" id="loc-greeting-title">${esc(info.greetingTitle)}</h1>
          <p class="greeting-body" id="loc-greeting-body">${esc(info.greetingBody)}</p>
          <div class="greeting-sign">
            <span class="greeting-sign-name" id="loc-greeting-sign">${esc(info.greetingSign)}</span>
            <span class="greeting-sign-meta">${esc(phone)} · ${esc(info.shortAddress)}</span>
          </div>
        </div>

        <figure class="greeting-portrait-col">
          <div class="archival-mat">
            <div class="archival-photo-wrap">
              <img src="director_hero_consult_clean.jpg" alt="바른한의원 대전본점 안정위 대표원장 진료실 맞이 모습" fetchpriority="high">
            </div>
            <figcaption class="archival-caption">
              <span>DIRECTOR AHN JEONG-WI</span>
              <span>15Y CLINICAL HERITAGE</span>
            </figcaption>
          </div>
        </figure>
      </section>

      <!-- QUIET EDITORIAL OPERATION NOTICE -->
      <div class="holiday-banner${hn.enabled ? ' is-alert' : ''}" id="loc-holiday-banner">
        <span class="holiday-badge" id="loc-holiday-badge">${esc(hn.badge || '진료 안내')}</span>
        <span id="loc-holiday-text">${esc(hn.text || '평일 09:00~19:00 · 토요일/공휴일 09:00~14:00(점심시간 없이 연속 진료) · 일요일 정기 휴진')}</span>
      </div>

      <!-- 02. 60:40 SPLIT CARTOGRAPHY & CONCIERGE HOURS -->
      <section class="atelier-section" id="visit-concierge" aria-label="자동 길안내 및 진료시간">
        <div class="sec-head">
          <span class="sec-num" aria-hidden="true">02</span>
          <div>
            <div class="sec-kicker">CARTOGRAPHY &amp; CONCIERGE HOURS</div>
            <h2 class="sec-title">오시는 길과 진료 시간</h2>
          </div>
          <div class="sec-aside">원하시는 지도 앱을 누르시면<br>즉시 길안내가 연결됩니다</div>
        </div>

        <div class="loc-two-col">
          <!-- Left 60%: Warm-toned Map + Address Copy + Monochrome 4-App Dock -->
          <div class="map-column">
            <div class="map-frame-wrap">
              <iframe
                id="loc-google-map-iframe"
                title="바른한의원 대전본점 위치 지도"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=${lat},${lng}&z=17&hl=ko&output=embed"></iframe>
            </div>

            <div class="addr-copy-bar">
              <div>
                <div class="addr-label">STREET ADDRESS · 우편번호 ${esc(info.postalCode || '34417')}</div>
                <strong id="loc-address-text">${esc(info.address)}</strong>
              </div>
              <button type="button" class="addr-copy-btn" onclick="window.copyBareunClinicAddress && window.copyBareunClinicAddress(this)">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                <span>도로명 주소 복사</span>
              </button>
            </div>

            <div class="nav-dock-head">
              <span>ONE-CLICK NAVIGATION DOCK</span>
              <span>MOBILE APP &amp; PC ROUTE</span>
            </div>

            <div class="nav-app-grid" role="group" aria-label="4대 지도 앱 원클릭 길안내">
              <button type="button" class="nav-app-btn" style="--nav-accent:#03C75A;" onclick="window.launchBareunMapNav && window.launchBareunMapNav('naver')">
                <div class="nav-app-top">
                  <span class="nav-app-icon" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                      <path d="M5 4.5h4.2l5.6 8V4.5H19v15h-4.2l-5.6-8v8H5v-15z" fill="currentColor"/>
                    </svg>
                  </span>
                  <span class="nav-app-arrow" aria-hidden="true">↗</span>
                </div>
                <span class="nav-app-meta">
                  <strong>네이버지도</strong>
                  <span>NAVER MAP</span>
                </span>
              </button>

              <button type="button" class="nav-app-btn" style="--nav-accent:#4285F4;" onclick="window.launchBareunMapNav && window.launchBareunMapNav('google')">
                <div class="nav-app-top">
                  <span class="nav-app-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                      <path d="M12 21s-6.5-6.1-6.5-11.2a6.5 6.5 0 1 1 13 0C18.5 14.9 12 21 12 21z"/>
                      <circle cx="12" cy="9.8" r="2.4"/>
                    </svg>
                  </span>
                  <span class="nav-app-arrow" aria-hidden="true">↗</span>
                </div>
                <span class="nav-app-meta">
                  <strong>구글지도</strong>
                  <span>GOOGLE MAPS</span>
                </span>
              </button>

              <button type="button" class="nav-app-btn" style="--nav-accent:#5B3DF5;" onclick="window.launchBareunMapNav && window.launchBareunMapNav('tmap')">
                <div class="nav-app-top">
                  <span class="nav-app-icon" aria-hidden="true">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                      <path d="M4.5 6h15v3.2h-5.7V19h-3.6V9.2H4.5V6z" fill="currentColor"/>
                    </svg>
                  </span>
                  <span class="nav-app-arrow" aria-hidden="true">↗</span>
                </div>
                <span class="nav-app-meta">
                  <strong>티맵</strong>
                  <span>TMAP NAVI</span>
                </span>
              </button>

              <button type="button" class="nav-app-btn" style="--nav-accent:#B58D00;" onclick="window.launchBareunMapNav && window.launchBareunMapNav('kakao')">
                <div class="nav-app-top">
                  <span class="nav-app-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                      <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                    </svg>
                  </span>
                  <span class="nav-app-arrow" aria-hidden="true">↗</span>
                </div>
                <span class="nav-app-meta">
                  <strong>카카오맵</strong>
                  <span>KAKAO MAP</span>
                </span>
              </button>
            </div>
          </div>

          <!-- Right 40%: Concierge Timetable + Parking/Access + Hierarchical Booking -->
          <div class="concierge-column">
            <div class="loc-hours-card">
              <div class="hours-kicker">
                <span>CONSULTATION SCHEDULE</span>
                <span>KST · 예약 우선</span>
              </div>
              <div id="loc-hours-list">${hoursRowsHtml}</div>
            </div>

            <div class="guide-grid">
              <div class="guide-box">
                <span class="guide-box-num">01 / PARKING</span>
                <h3>자가용 · 무료 주차 안내</h3>
                <p id="loc-parking-guide">${esc(info.parkingGuide)}</p>
              </div>
              <div class="guide-box">
                <span class="guide-box-num">02 / LANDMARK</span>
                <h3>대중교통 · 주변 기준점</h3>
                <p id="loc-transit-guide">${esc(info.transitGuide)}</p>
              </div>
            </div>

            <!-- Strictly 3 Approved Channels ONLY: 네이버예약 / 전화 / 카톡 -->
            <div class="reserve-3btn-grid">
              <a class="res-ch-btn res-ch-naver" href="${esc(naverBookingUrl)}" target="_blank" rel="noopener noreferrer">
                <span>네이버 빠른 예약 바로가기</span>
                <span class="res-ch-sub">NAVER BOOKING ↗</span>
              </a>
              <a class="res-ch-btn res-ch-tel" href="${esc(telHref)}">
                <span>전화 상담</span>
                <span class="res-ch-sub">${esc(phone)}</span>
              </a>
              <a class="res-ch-btn res-ch-kakao" href="${esc(kakaoUrl)}" target="_blank" rel="noopener noreferrer">
                <span>카카오톡 문의</span>
                <span class="res-ch-sub">1:1 CHAT ↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 03. SANCTUARY INTERLUDE & 3 MAJOR HUB MONOGRAPH -->
      <section class="atelier-section reveal-on-scroll" aria-label="광역 교통 거점 및 내원 여정">
        <div class="sec-head">
          <span class="sec-num" aria-hidden="true">03</span>
          <div>
            <div class="sec-kicker">ARRIVAL &amp; PROXIMITY MONOGRAPH</div>
            <h2 class="sec-title">대전IC 3분, 전국 어디서나 닿는 고요한 진입 동선</h2>
          </div>
          <div class="sec-aside">경부선 · 고속터미널 · KTX 직결</div>
        </div>

        <div class="sanctuary-interlude">
          <figure class="sanctuary-visual">
            <div class="sanctuary-img-box">
              <img src="detail_director_story1_enter_clean.jpg" alt="한지 창호 너머 햇살과 따뜻한 약차가 준비된 바른한의원 진료 공간">
            </div>
            <figcaption class="sanctuary-caption">
              <span>THE ARRIVAL RITUAL</span>
              <span>WARM HANJI SANCTUARY</span>
            </figcaption>
          </figure>

          <div class="hub-monograph">
            <div class="hub-highlight-strip">
              <div class="hub-highlight-item">
                <div class="hub-highlight-num">
                  <span class="hub-num-big">03</span>
                  <span class="hub-num-unit">min</span>
                </div>
                <div class="hub-highlight-copy">
                  <strong>경부고속도로 대전IC</strong>
                  <span>톨게이트 진출 후 비래동로 방면 약 1.3km 직결</span>
                </div>
              </div>

              <div class="hub-highlight-item">
                <div class="hub-highlight-num">
                  <span class="hub-num-big">07</span>
                  <span class="hub-num-unit">min</span>
                </div>
                <div class="hub-highlight-copy">
                  <strong>대전복합터미널 · B1 BRT</strong>
                  <span>시외·고속버스 및 세종 BRT 하차 후 약 2.4km</span>
                </div>
              </div>

              <div class="hub-highlight-item">
                <div class="hub-highlight-num">
                  <span class="hub-num-big">12</span>
                  <span class="hub-num-unit">min</span>
                </div>
                <div class="hub-highlight-copy">
                  <strong>대전역 KTX · SRT</strong>
                  <span>대전역 동광장 택시 승강장 기준 약 5.2km</span>
                </div>
              </div>
            </div>

            <div class="arrival-ritual" aria-label="초진 내원 3단계 안내">
              <div class="ritual-step">
                <span class="ritual-step-code">STEP 01</span>
                <strong>비래동로7번길 1 진입</strong>
                <span>비래동 행정복지센터 인근, 대로에서 진입이 단순해 초행길도 수월합니다.</span>
              </div>
              <div class="ritual-step">
                <span class="ritual-step-code">STEP 02</span>
                <strong>편안한 무료 주차</strong>
                <span>건물 전용 및 인근 공영 주차 이용. 거동이 불편하시면 도착 전 전화로 안내받으실 수 있습니다.</span>
              </div>
              <div class="ritual-step">
                <span class="ritual-step-code">STEP 03</span>
                <strong>2층 1:1 초진 맞이</strong>
                <span>사전 예약 후 내원하시면 대기 없이 정밀 검진과 대표원장 심층 상담으로 이어집니다.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 04. REGIONAL & NATIONAL KTX ACCESS (ACCESSIBLE HAIRLINE TABS) -->
      <section class="atelier-section reveal-on-scroll" id="regional-directions" aria-label="권역별 및 광역 교통 오시는길 안내">
        <div class="sec-head">
          <span class="sec-num" aria-hidden="true">04</span>
          <div>
            <div class="sec-kicker">REGIONAL &amp; KTX ACCESS INDEX</div>
            <h2 class="sec-title">출발 권역별 상세 오시는 길</h2>
          </div>
          <div class="sec-aside">12개 주요 출발지 · 자가용 및 대중교통</div>
        </div>

        <div class="reg-tablist" id="loc-regional-tablist" role="tablist" focusgroup="tablist nomemory" aria-label="출발 권역 선택">
          ${regionalTabsHtml}
        </div>

        <div id="loc-regional-groups">${regionalGroupsHtml}</div>
      </section>

      <!-- 05. MEDICAL LAW ARTICLE 45 — EDITORIAL TREATMENT LEDGER -->
      <section class="atelier-section reveal-on-scroll" id="non-covered-fees" aria-label="비급여 진료비용 안내">
        <div class="sec-head">
          <span class="sec-num" aria-hidden="true">05</span>
          <div>
            <div class="sec-kicker">MEDICAL LAW ARTICLE 45 · TRANSPARENCY LEDGER</div>
            <h2 class="sec-title">비급여 진료비용 및 제증명 수수료 안내</h2>
          </div>
          <div class="sec-aside" id="loc-fee-updated">최종 고지 기준일 ${esc(info.nonCoveredUpdatedDate || '2026-11-15')}</div>
        </div>

        <p class="fee-intro">
          의료법 제45조 및 동법 시행규칙 제42조의2에 의거하여 건강보험 비급여 대상 항목을 투명하게 고지합니다. 실제 처방 및 시술 비용은 증상의 중증도, 체질, 약재 구성(녹용·사향 등)과 치료 기간에 따라 대표원장 1:1 진찰 후 상세히 안내해 드립니다.
        </p>

        <div class="fee-filter-bar" id="loc-fee-filter-bar" role="group" aria-label="비급여 항목 분류 필터">
          ${feeFilterHtml}
        </div>

        <div class="fee-table-wrap" tabindex="0" role="region" aria-labelledby="fee-table-caption">
          <table class="fee-table">
            <caption id="fee-table-caption" class="sr-only">바른한의원 대전본점 비급여 진료비용 및 제증명 수수료 안내표</caption>
            <thead>
              <tr>
                <th scope="col">분류</th>
                <th scope="col">비급여 항목명</th>
                <th scope="col">기준 · 규격</th>
                <th scope="col" class="fee-th-price">비용 안내</th>
                <th scope="col">비고 안내</th>
              </tr>
            </thead>
            <tbody id="loc-fee-tbody">${feeRowsHtml}</tbody>
          </table>
        </div>
      </section>

      <!-- 06. QUIET ARCHITECTURAL COLOPHON FOOTER -->
      <footer class="legal-footer">
        <div>
          <span class="footer-brand-name">${esc(info.clinicName)}</span>
          <span>대표원장 ${esc(info.directorName)} · 사업자등록번호 ${esc(info.businessRegNo)}</span><br>
          <span>${esc(info.address)}</span>
        </div>
        <div class="footer-right-meta">
          <div>TEL. <a href="${esc(telHref)}">${esc(phone)}</a></div>
          <div>${esc(coordText)}</div>
        </div>
      </footer>
    </main>
  </div>

  <script>
    (function () {
      function escH(s) {
        return String(s == null ? '' : s)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function formatPriceClient(raw) {
        var s = String(raw == null ? '' : raw).trim();
        if (!s || /^0\\s*원?$/.test(s)) {
          return { text: '진찰 후 상세 안내', isConsult: true, raw: s || '0원' };
        }
        return { text: s, isConsult: false, raw: s };
      }

      /* 1. Live Daejeon KST Clock & Real-Time Clinic Status Telemetry */
      function updateLiveClinicPulse(holidayNotice) {
        var statusWrap = document.getElementById('loc-live-pulse');
        var statusTxt = document.getElementById('loc-live-status-text');
        var clockEl = document.getElementById('loc-live-clock');
        if (!statusWrap || !statusTxt || !clockEl) return;

        var now = new Date();
        var kstMs = now.getTime() + (now.getTimezoneOffset() * 60000) + (9 * 3600000);
        var kst = new Date(kstMs);
        var day = kst.getDay(); // 0=Sun, 1..5=Mon..Fri, 6=Sat
        var h = kst.getHours();
        var m = kst.getMinutes();
        var mins = h * 60 + m;
        var hh = String(h).padStart(2, '0');
        var mm = String(m).padStart(2, '0');
        var dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        clockEl.textContent = 'DAEJEON ' + dayNames[day] + ' ' + hh + ':' + mm + ' KST';

        statusWrap.classList.remove('is-lunch', 'is-closed', 'is-notice');

        if (holidayNotice && holidayNotice.enabled) {
          statusWrap.classList.add('is-notice');
          statusTxt.textContent = holidayNotice.badge ? (holidayNotice.badge + ' · 하단 공지 확인') : '임시 휴진 공지 확인';
        } else if (day === 0) {
          statusWrap.classList.add('is-closed');
          statusTxt.textContent = '일요일 정기 휴진 · 월요일 09:00 개원';
        } else if (day === 6) {
          if (mins >= 540 && mins < 840) {
            statusTxt.textContent = '현재 연속 진료 중 · 오늘 14:00 마감';
          } else if (mins < 540) {
            statusWrap.classList.add('is-closed');
            statusTxt.textContent = '오늘 토요일 09:00–14:00 연속 진료 예정';
          } else {
            statusWrap.classList.add('is-closed');
            statusTxt.textContent = '오늘 진료 마감 · 월요일 09:00 개원';
          }
        } else {
          if (mins >= 540 && mins < 780) {
            statusTxt.textContent = '현재 오전 진료 중 · 점심 13:00–14:00';
          } else if (mins >= 780 && mins < 840) {
            statusWrap.classList.add('is-lunch');
            statusTxt.textContent = '평일 점심시간 · 14:00 오후 진료 재개';
          } else if (mins >= 840 && mins < 1140) {
            statusTxt.textContent = '현재 오후 진료 중 · 오늘 19:00 마감';
          } else if (mins < 540) {
            statusWrap.classList.add('is-closed');
            statusTxt.textContent = '오늘 09:00 개원 예정 · 예약 접수 가능';
          } else {
            statusWrap.classList.add('is-closed');
            statusTxt.textContent = day === 5 ? '오늘 진료 마감 · 토요일 09:00 개원' : '오늘 진료 마감 · 내일 09:00 개원';
          }
        }

        /* Highlight today's row inside consultation hours table */
        var rows = document.querySelectorAll('#loc-hours-list .loc-hour-row');
        rows.forEach(function (row) {
          var dayLabel = (row.querySelector('.loc-hour-day') || {}).textContent || '';
          var isMatch = false;
          if (day >= 1 && day <= 5 && dayLabel.indexOf('평일') !== -1 && dayLabel.indexOf('점심') === -1) isMatch = true;
          if (day === 6 && dayLabel.indexOf('토요일') !== -1) isMatch = true;
          if (day === 0 && dayLabel.indexOf('휴진') !== -1) isMatch = true;
          row.classList.toggle('is-today', isMatch);
        });
      }

      /* 2. Accessible Regional Tabs (hidden="until-found" + beforematch + keyboard arrows) */
      function initRegionalTabs() {
        var tablist = document.getElementById('loc-regional-tablist');
        var groupWrap = document.getElementById('loc-regional-groups');
        if (!tablist || !groupWrap) return;

        var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
        var panels = Array.prototype.slice.call(groupWrap.querySelectorAll('[role="tabpanel"]'));
        if (!tabs.length || !panels.length) return;

        function selectTab(targetTab, shouldScrollTab) {
          var targetId = targetTab.getAttribute('data-reg-target');
          tabs.forEach(function (t) {
            var active = (t === targetTab);
            t.setAttribute('aria-selected', active ? 'true' : 'false');
            t.toggleAttribute('focusgroupstart', active);
          });
          panels.forEach(function (p) {
            var active = (p.id === targetId);
            if (active) {
              p.removeAttribute('hidden');
              p.setAttribute('tabindex', '0');
            } else {
              p.setAttribute('hidden', 'until-found');
              p.removeAttribute('tabindex');
            }
          });
          if (shouldScrollTab && typeof targetTab.scrollIntoView === 'function') {
            try {
              targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
            } catch (e) {}
          }
        }

        tabs.forEach(function (tab, idx) {
          tab.onclick = function () {
            selectTab(tab, true);
          };
          tab.onkeydown = function (e) {
            var nextIdx = idx;
            if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
            else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
            else if (e.key === 'Home') nextIdx = 0;
            else if (e.key === 'End') nextIdx = tabs.length - 1;
            else return;
            e.preventDefault();
            tabs[nextIdx].focus();
            selectTab(tabs[nextIdx], true);
          };
        });

        panels.forEach(function (panel) {
          panel.addEventListener('beforematch', function () {
            var matchTab = tabs.find(function (t) { return t.getAttribute('data-reg-target') === panel.id; });
            if (matchTab) selectTab(matchTab, true);
          });
        });

        /* Support direct hash deep-links like #reg-ktx-national */
        function syncFromHash() {
          var h = (location.hash || '').replace(/^#/, '');
          if (!h) return;
          var matchTab = tabs.find(function (t) { return t.getAttribute('data-reg-target') === h; });
          if (matchTab) selectTab(matchTab, true);
        }
        window.addEventListener('hashchange', syncFromHash);
        syncFromHash();
      }

      /* 3. Editorial Non-Covered Fee Category Filter + External Hydrator Guard */
      var activeFeeCategory = 'all';
      var isNormalizingFeeDom = false;

      function applyFeeCategoryFilter(cat) {
        activeFeeCategory = cat || 'all';
        var bar = document.getElementById('loc-fee-filter-bar');
        var tbody = document.getElementById('loc-fee-tbody');
        if (bar) {
          Array.prototype.slice.call(bar.querySelectorAll('.fee-filter-btn')).forEach(function (b) {
            var on = (b.getAttribute('data-fee-cat') || 'all') === activeFeeCategory;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
        }
        if (tbody) {
          Array.prototype.slice.call(tbody.querySelectorAll('tr')).forEach(function (tr) {
            var rCat = tr.getAttribute('data-fee-category') || ((tr.querySelector('.fee-cat-pill') || {}).textContent || '').trim();
            var show = (activeFeeCategory === 'all' || rCat === activeFeeCategory);
            tr.classList.toggle('is-filtered-out', !show);
          });
        }
      }

      function normalizeFeeRowsDom() {
        var tbody = document.getElementById('loc-fee-tbody');
        if (!tbody || isNormalizingFeeDom) return;
        isNormalizingFeeDom = true;
        try {
          Array.prototype.slice.call(tbody.querySelectorAll('tr')).forEach(function (tr, idx) {
            if (!tr.hasAttribute('data-fee-idx')) tr.setAttribute('data-fee-idx', String(idx));
            var cells = tr.children;
            if (cells[0]) {
              cells[0].classList.add('fee-col-cat');
              var pill = cells[0].querySelector('.fee-cat-pill');
              var catTxt = (pill ? pill.textContent : cells[0].textContent || '').trim();
              if (catTxt) tr.setAttribute('data-fee-category', catTxt);
            }
            if (cells[1]) cells[1].classList.add('fee-col-name');
            if (cells[2]) cells[2].classList.add('fee-col-spec');
            if (cells[3]) {
              cells[3].classList.add('fee-price-cell');
              var curTxt = (cells[3].textContent || '').trim();
              if (!curTxt || /^0\\s*원?$/.test(curTxt)) {
                cells[3].setAttribute('data-raw-price', curTxt || '0원');
                cells[3].textContent = '진찰 후 상세 안내';
                cells[3].classList.add('is-consult');
              } else if (curTxt !== '진찰 후 상세 안내') {
                cells[3].classList.remove('is-consult');
              }
            }
            if (cells[4]) cells[4].classList.add('fee-note-cell');
          });
          applyFeeCategoryFilter(activeFeeCategory);
        } finally {
          isNormalizingFeeDom = false;
        }
      }

      function initFeeFilters() {
        var bar = document.getElementById('loc-fee-filter-bar');
        if (!bar) return;
        Array.prototype.slice.call(bar.querySelectorAll('.fee-filter-btn')).forEach(function (btn) {
          btn.onclick = function () {
            applyFeeCategoryFilter(btn.getAttribute('data-fee-cat') || 'all');
          };
        });
      }

      function installExternalSyncGuards() {
        if (typeof MutationObserver !== 'function') return;
        var hl = document.getElementById('loc-hours-list');
        if (hl) {
          var hObs = new MutationObserver(function () {
            updateLiveClinicPulse(window.CLINIC_TEMPLATE_CONFIG && window.CLINIC_TEMPLATE_CONFIG.holidayNotice);
          });
          hObs.observe(hl, { childList: true });
        }
        var tb = document.getElementById('loc-fee-tbody');
        if (tb) {
          var fObs = new MutationObserver(function () {
            normalizeFeeRowsDom();
          });
          fObs.observe(tb, { childList: true });
        }
      }

      /* 4. Live Clinic Info Sync (Local API / WordPress REST + Custom Studio Compatible) */
      function applyLiveClinicInfo(info) {
        if (!info || typeof info !== 'object') return;
        window.CLINIC_TEMPLATE_CONFIG = Object.assign({}, window.CLINIC_TEMPLATE_CONFIG || {}, info);
        var setTxt = function (id, v) {
          var el = document.getElementById(id);
          if (el && v != null) el.textContent = String(v);
        };
        setTxt('loc-greeting-eyebrow', info.greetingEyebrow);
        setTxt('loc-greeting-title', info.greetingTitle);
        setTxt('loc-greeting-body', info.greetingBody);
        setTxt('loc-greeting-sign', info.greetingSign);
        setTxt('loc-address-text', info.address);
        setTxt('loc-parking-guide', info.parkingGuide);
        setTxt('loc-transit-guide', info.transitGuide);
        if (info.nonCoveredUpdatedDate) setTxt('loc-fee-updated', '최종 고지 기준일 ' + info.nonCoveredUpdatedDate);

        if (info.holidayNotice) {
          var hb = document.getElementById('loc-holiday-banner');
          var hBadge = document.getElementById('loc-holiday-badge');
          var hText = document.getElementById('loc-holiday-text');
          var isEn = Boolean(info.holidayNotice.enabled);
          if (hb) hb.classList.toggle('is-alert', isEn);
          if (hBadge) hBadge.textContent = info.holidayNotice.badge || '진료 안내';
          if (hText && info.holidayNotice.text) hText.textContent = info.holidayNotice.text;
          updateLiveClinicPulse(info.holidayNotice);
        }

        if (Array.isArray(info.hours) && info.hours.length) {
          var hl = document.getElementById('loc-hours-list');
          if (hl) {
            hl.innerHTML = info.hours.map(function (h, idx) {
              return '<div class="loc-hour-row" data-hour-idx="' + idx + '">' +
                '<div class="loc-hour-day">' + escH(h.day) + '</div>' +
                '<div class="loc-hour-right"><strong class="loc-hour-time">' + escH(h.time) + '</strong>' +
                (h.note ? '<span class="loc-hour-note">' + escH(h.note) + '</span>' : '') + '</div></div>';
            }).join('');
            updateLiveClinicPulse(info.holidayNotice);
          }
        }

        if (Array.isArray(info.nonCoveredFees) && info.nonCoveredFees.length) {
          var tb = document.getElementById('loc-fee-tbody');
          var fBar = document.getElementById('loc-fee-filter-bar');
          if (tb) {
            tb.innerHTML = info.nonCoveredFees.map(function (f, idx) {
              var p = formatPriceClient(f.price);
              return '<tr data-fee-idx="' + idx + '" data-fee-category="' + escH(f.category) + '">' +
                '<td class="fee-col-cat"><span class="fee-cat-pill">' + escH(f.category) + '</span></td>' +
                '<th scope="row" class="fee-col-name"><strong>' + escH(f.name) + '</strong></th>' +
                '<td class="fee-col-spec">' + escH(f.spec || '-') + '</td>' +
                '<td class="fee-price-cell' + (p.isConsult ? ' is-consult' : '') + '" data-raw-price="' + escH(p.raw) + '">' + escH(p.text) + '</td>' +
                '<td class="fee-note-cell">' + escH(f.note || '') + '</td></tr>';
            }).join('');
          }
          if (fBar) {
            var cats = [];
            info.nonCoveredFees.forEach(function (f) {
              var c = String(f.category || '').trim();
              if (c && cats.indexOf(c) === -1) cats.push(c);
            });
            fBar.innerHTML = '<button type="button" class="fee-filter-btn is-active" data-fee-cat="all" aria-pressed="true">전체 <span class="fee-filter-cnt">' + info.nonCoveredFees.length + '</span></button>' +
              cats.map(function (c) {
                var cnt = info.nonCoveredFees.filter(function (f) { return String(f.category || '').trim() === c; }).length;
                return '<button type="button" class="fee-filter-btn" data-fee-cat="' + escH(c) + '" aria-pressed="false">' + escH(c) + ' <span class="fee-filter-cnt">' + cnt + '</span></button>';
              }).join('');
            initFeeFilters();
          }
        }

        if (Array.isArray(info.regionalDirections) && info.regionalDirections.length) {
          var rg = document.getElementById('loc-regional-groups');
          var tList = document.getElementById('loc-regional-tablist');
          var shortMap = {
            'daejeon-city': '대전 시내권',
            'chungcheong-ic': '충청 · 광역 IC',
            'ktx-national': '전국 KTX · SRT'
          };
          if (tList) {
            tList.innerHTML = info.regionalDirections.map(function (g, idx) {
              var gid = escH(g.groupId || ('group-' + idx));
              var cnt = Array.isArray(g.routes) ? g.routes.length : 0;
              var lbl = shortMap[g.groupId] || g.badge || g.title || ('권역 ' + (idx + 1));
              var num = String(idx + 1).padStart(2, '0');
              return '<button type="button" class="reg-tab-btn" role="tab" id="tab-reg-' + gid + '" data-reg-target="reg-' + gid + '" aria-selected="' + (idx === 0 ? 'true' : 'false') + '"' + (idx === 0 ? ' focusgroupstart' : '') + '>' +
                '<span class="reg-tab-num">' + num + '</span>' +
                '<span class="reg-tab-label">' + escH(lbl) + '</span>' +
                '<span class="reg-tab-count">' + cnt + '</span></button>';
            }).join('');
          }
          if (rg) {
            rg.innerHTML = info.regionalDirections.map(function (g, idx) {
              var gid = escH(g.groupId || ('group-' + idx));
              var cards = (Array.isArray(g.routes) ? g.routes : []).map(function (r, rIdx) {
                return '<article class="reg-route-card">' +
                  '<div class="reg-route-top"><div class="reg-origin-wrap"><span class="reg-route-index">' + String(rIdx + 1).padStart(2, '0') + '</span><strong class="reg-origin-name">' + escH(r.origin) + '</strong></div><span class="reg-eta-pill">' + escH(r.eta) + '</span></div>' +
                  '<div class="reg-route-details">' +
                  '<div class="reg-route-row"><span class="reg-mode-tag reg-mode-car">자가용 · IC</span><p>' + escH(r.car) + '</p></div>' +
                  '<div class="reg-route-row"><span class="reg-mode-tag reg-mode-transit">대중교통</span><p>' + escH(r.transit) + '</p></div>' +
                  '</div></article>';
              }).join('');
              return '<div class="reg-group-block" id="reg-' + gid + '" role="tabpanel" aria-labelledby="tab-reg-' + gid + '"' + (idx === 0 ? ' tabindex="0"' : ' hidden="until-found"') + '>' +
                '<div class="reg-panel-inner">' +
                '<div class="reg-group-head"><div class="reg-group-title-wrap"><span class="reg-group-badge">' + escH(g.badge) + '</span><h3 class="reg-group-title">' + escH(g.title) + '</h3></div><p class="reg-group-summary">' + escH(g.summary || '') + '</p></div>' +
                '<div class="reg-route-grid">' + cards + '</div></div></div>';
            }).join('');
          }
          initRegionalTabs();
        }
      }

      updateLiveClinicPulse(window.CLINIC_TEMPLATE_CONFIG && window.CLINIC_TEMPLATE_CONFIG.holidayNotice);
      setInterval(function () {
        updateLiveClinicPulse(window.CLINIC_TEMPLATE_CONFIG && window.CLINIC_TEMPLATE_CONFIG.holidayNotice);
      }, 60000);
      initRegionalTabs();
      initFeeFilters();
      normalizeFeeRowsDom();
      installExternalSyncGuards();

      var isLocal = (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
      var apiUrl = isLocal ? '/api/clinic-global-info' : '/wp-json/bareun/v1/clinic-info';
      fetch(apiUrl + '?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d && d.ok && d.info) applyLiveClinicInfo(d.info); })
        .catch(function () {});
    })();
  </script>
  ${(function () {
    try {
      const hsc = require('./home-story-compiler.js');
      if (hsc && typeof hsc.buildVisualOverridesBundle === 'function') {
        const vo = hsc.buildVisualOverridesBundle(info.elementOverrides, info.pageThemeOverride);
        return (vo.headHtml || '') + '\n  ' + (vo.bodyHtml || '');
      }
    } catch (e) {}
    return '';
  })()}
  <script src="visit-tracker.js"></script>
  <script src="bareun-luxury-motion.js"></script>
</body>
</html>
`;
}

function run() {
  const info = loadClinicGlobalInfo();
  syncClinicTemplateConfigJs(info);
  const html = buildLocationHtml(info);
  const outPath = path.join(dir, 'location.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log('[build-location-page] Generated location.html (' + html.length + ' bytes) & synced clinic-template-config.js');
}

if (require.main === module) {
  run();
}

module.exports = { loadClinicGlobalInfo, syncClinicTemplateConfigJs, buildLocationHtml, run };
