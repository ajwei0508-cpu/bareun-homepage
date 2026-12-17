/**
 * Builds standalone `location.html` (/location/) from `clinic-global-info.json`
 * Also syncs `clinic-template-config.js` with the latest `clinic-global-info.json` values.
 *
 * Design Architecture: Concept B — "Monocle Sticky Concierge Split"
 * - Left 41% Sticky Deep Botanical Forest Rail (#1B2B23): Live KST telemetry, warm-toned map,
 *   street address copy, monochrome 4-app nav dock, consultation timetable, pinned 3-channel booking.
 * - Right 59% Warm Ivory Magazine Column (#FAF7F1): Ultra-slim sticky nav, Director welcome letter,
 *   dual archival diptych (Director portrait + Hanji tea sanctuary), 03/07/12 min hub monograph,
 *   100% visible semantic regional access index (Zero hidden text — preserves GEO formula 100%),
 *   and container-query Medical Law Art. 45 non-covered fee ledger.
 * - Strictly preserves GEO/AEO/SEO formula & all Custom Studio live-sync IDs/classes.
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
    kakaoUrl: info.kakaoUrl || 'https://pf.kakao.com/_ykxcLK/chat',
    naverBookingUrl: info.naverBookingUrl || 'https://m.place.naver.com/hospital/70885113/booking',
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
        badge: 'CERTIFIED 03 · 간 기능 사전·사후 점검',
        value: 'AST/ALT',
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
  const kakaoUrl = info.kakaoUrl || 'https://pf.kakao.com/_ykxcLK/chat';
  const naverBookingUrl = info.naverBookingUrl || 'https://m.place.naver.com/hospital/70885113/booking';
  const hours = Array.isArray(info.hours) ? info.hours : [];
  const fees = Array.isArray(info.nonCoveredFees) ? info.nonCoveredFees : [];
  const regionalGroups = Array.isArray(info.regionalDirections) ? info.regionalDirections : [];
  const hn = info.holidayNotice || { enabled: false, badge: '진료 안내', text: '' };

  const groupShortNames = {
    'daedeok-donggu-core': '대덕·동구 5분권',
    'daejeon-city': '대전 시내권',
    'chungcheong-ic': '충청 · 광역 IC',
    'ktx-national': '전국 KTX · SRT'
  };

  /* 100% Visible Semantic Multi-Origin Index (Zero Hidden Text — Preserves GEO Formula 100%) */
  const regionalJumpHtml = regionalGroups.map((g, idx) => {
    const gid = esc(g.groupId || ('group-' + idx));
    const count = Array.isArray(g.routes) ? g.routes.length : 0;
    const label = groupShortNames[g.groupId] || g.badge || g.title || ('권역 ' + (idx + 1));
    const num = String(idx + 1).padStart(2, '0');
    return `<a class="reg-jump-link${idx === 0 ? ' is-active' : ''}" href="#reg-${gid}" data-reg-jump="reg-${gid}">` +
      `<span class="reg-jump-num">${num}</span>` +
      `<span class="reg-jump-label">${esc(label)}</span>` +
      `<span class="reg-jump-cnt">${count}</span>` +
    `</a>`;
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
      <div class="reg-group-block" id="reg-${gid}">
        <div class="reg-group-head">
          <div class="reg-group-title-wrap">
            <span class="reg-group-badge">${esc(g.badge)}</span>
            <h3 class="reg-group-title">${esc(g.title)}</h3>
          </div>
          <p class="reg-group-summary">${esc(g.summary || '')}</p>
        </div>
        <div class="reg-route-grid">${cardsHtml}</div>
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
      /* Left Deep Botanical Forest Concierge Rail */
      --rail-bg: #1B2B23;
      --rail-surface: #22352B;
      --rail-ink: #F5F1E8;
      --rail-muted: rgba(245, 241, 232, 0.68);
      --rail-rule: rgba(245, 241, 232, 0.14);
      --rail-rule-strong: rgba(200, 167, 102, 0.34);
      --gold: #C8A766;
      --gold-bright: #D6B97D;

      /* Right Warm Ivory Hanji Magazine Canvas */
      --cream: #FAF7F1;
      --cream-deep: #EFE9DC;
      --cream-paper: #FFFFFF;
      --ink: #171614;
      --ink-body: #3A342E;
      --ink-muted: #6C6258;
      --forest: #234736;
      --amber-ink: #845214;
      --amber-tint: rgba(132, 82, 20, 0.08);
      --rule: rgba(23, 22, 20, 0.12);
      --rule-strong: rgba(23, 22, 20, 0.28);

      --rail-width: clamp(390px, 40vw, 540px);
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
      background-color: var(--cream);
      max-width: 100%;
      overflow-x: clip;
    }

    body.theme-hanji,
    body.bareun-location-page {
      font-family: var(--font-sans);
      background-color: var(--cream) !important;
      color: var(--ink) !important;
      line-height: 1.7;
      word-break: keep-all;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      max-width: 100%;
      overflow-x: clip;
      margin: 0 !important;
      padding: 0 !important;
    }

    /* Keep existing GEO summary pill 100% visible & untouched, seated cleanly in right pane on desktop */
    @media (min-width: 1080px) {
      body.bareun-location-page #bareun-geo-ssr-top-dossier:not(.is-open) {
        left: calc(var(--rail-width) + 20px) !important;
        bottom: 12px !important;
      }
    }

    .bareun-loc-shell {
      display: grid;
      grid-template-columns: var(--rail-width) minmax(0, 1fr);
      min-height: 100vh;
      min-width: 0;
      max-width: 100%;
      background: var(--cream);
      color: var(--ink);
    }

    .bareun-loc-shell,
    .concierge-rail,
    .editorial-pane,
    .ed-container {
      min-width: 0;
      max-width: 100%;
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
       LEFT STICKY CONCIERGE RAIL (40% · DEEP BOTANICAL FOREST)
       ========================================================================= */
    .concierge-rail {
      position: sticky;
      top: 0;
      height: 100dvh;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: rgba(200, 167, 102, 0.35) transparent;
      background: var(--rail-bg);
      color: var(--rail-ink);
      border-right: 1px solid rgba(200, 167, 102, 0.22);
      padding: 20px 32px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      z-index: 60;
    }

    .concierge-rail::-webkit-scrollbar {
      width: 5px;
    }

    .concierge-rail::-webkit-scrollbar-thumb {
      background: rgba(200, 167, 102, 0.32);
    }

    .rail-top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--rail-rule);
    }

    .brand-logo {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      font-family: var(--font-serif);
      font-weight: 500;
      font-size: 15.5px;
      letter-spacing: -0.02em;
      color: var(--rail-ink);
      white-space: nowrap;
    }

    .brand-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--gold);
      flex-shrink: 0;
    }

    .live-pulse-status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.04em;
      color: var(--gold);
      white-space: nowrap;
    }

    .live-pulse-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #7EE2A8;
      flex-shrink: 0;
    }

    .live-pulse-status.is-lunch .live-pulse-dot,
    .live-pulse-status.is-notice .live-pulse-dot {
      background: var(--gold);
    }

    .live-pulse-status.is-closed .live-pulse-dot {
      background: rgba(245, 241, 232, 0.45);
    }

    .rail-live-sub {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 6px 10px;
      padding: 10px 0 0;
      font-size: 12px;
      color: var(--rail-muted);
    }

    #loc-live-status-text {
      color: var(--rail-ink);
      font-weight: 500;
    }

    .map-frame-wrap {
      position: relative;
      margin-top: 12px;
      border: 1px solid var(--rail-rule-strong);
      height: clamp(192px, 23vh, 236px);
      background: var(--rail-surface);
      overflow: hidden;
    }

    .map-frame-wrap iframe {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
      filter: sepia(20%) saturate(70%) contrast(96%) brightness(0.94);
      transition: filter 0.45s var(--ease-atelier);
    }

    .map-frame-wrap:hover iframe,
    .map-frame-wrap:focus-within iframe {
      filter: none;
    }

    .map-frame-wrap.is-fallback iframe {
      display: none;
    }

    .loc-map-fallback {
      position: relative;
      width: 100%;
      height: 100%;
      background: #FAF7F1;
      color: #1B2B23;
      display: none;
      flex-direction: column;
      justify-content: space-between;
      opacity: 0;
      overflow: hidden;
    }

    .map-frame-wrap.is-fallback .loc-map-fallback {
      display: flex;
      opacity: 1;
    }

    .loc-map-svg {
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      display: block;
    }

    .loc-map-fallback-bar {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 6px 10px;
      background: #EFE9DC;
      border-top: 1px solid rgba(27, 43, 35, 0.16);
      font-size: 10.5px;
      line-height: 1.3;
      color: #1B2B23;
    }

    .loc-map-fallback-meta {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .loc-map-fallback-coords {
      font-family: var(--font-mono);
      font-size: 9.5px;
      color: #5E4736;
      letter-spacing: 0.03em;
    }

    .loc-map-fallback-addr {
      font-weight: 600;
      color: #1B2B23;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .bareun-loc-shell .loc-map-naver-link,
    .loc-map-naver-link {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 5px 10px;
      border-radius: 999px;
      background: #1B2B23;
      color: #FAF7F1 !important;
      border: 1px solid rgba(182, 148, 87, 0.58);
      font-size: 10.5px;
      font-weight: 600;
      white-space: nowrap;
      transition: background-color 0.2s ease, border-color 0.2s ease;
    }

    .bareun-loc-shell .loc-map-naver-link:hover,
    .loc-map-naver-link:hover {
      background: #234736;
      color: #FFFFFF !important;
      border-color: #C8A766;
    }

    .bareun-loc-shell .loc-map-mode-btn,
    .loc-map-mode-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 4;
      appearance: none;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(27, 43, 35, 0.9);
      color: #FAF7F1 !important;
      border: 1px solid rgba(200, 167, 102, 0.65);
      font-size: 10.5px;
      font-weight: 600;
      line-height: 1.2;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.22);
      transition: background-color 0.2s ease, border-color 0.2s ease;
    }

    .bareun-loc-shell .loc-map-mode-btn:hover,
    .loc-map-mode-btn:hover {
      background: #234736;
      border-color: #C8A766;
    }

    .addr-copy-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 15px 0;
      border-bottom: 1px solid var(--rail-rule);
    }

    .addr-label {
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.08em;
      color: var(--rail-muted);
      margin-bottom: 3px;
    }

    #loc-address-text {
      display: block;
      font-size: 13.5px;
      font-weight: 500;
      color: var(--rail-ink);
      line-height: 1.45;
      letter-spacing: -0.01em;
    }

    .addr-copy-btn {
      appearance: none;
      background: transparent;
      border: 1px solid var(--rail-rule-strong);
      color: var(--gold);
      padding: 7px 12px;
      font-size: 11.5px;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
      transition: background-color 0.25s var(--ease-atelier), color 0.25s ease, border-color 0.25s ease;
    }

    .addr-copy-btn:hover {
      background: var(--gold);
      border-color: var(--gold);
      color: #171614;
    }

    /* Luxury Enamel Crest 4-App Brand Icon Dock inside Rail */
    .nav-app-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      border-bottom: 1px solid var(--rail-rule);
    }

    .nav-app-btn {
      position: relative;
      appearance: none;
      border: 0;
      border-right: 1px solid var(--rail-rule);
      background: transparent;
      padding: 10px 6px 9px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
      cursor: pointer;
      text-align: center;
      transition: background-color 0.25s var(--ease-atelier), transform 0.18s ease;
    }

    .nav-app-btn:last-child {
      border-right: 0;
    }

    .nav-app-btn::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: var(--nav-accent, var(--gold));
      transform: scaleX(0);
      transition: transform 0.28s var(--ease-atelier);
    }

    .nav-app-btn:hover,
    .nav-app-btn:focus-visible {
      background: rgba(255, 255, 255, 0.06);
    }

    .nav-app-btn:hover::after,
    .nav-app-btn:focus-visible::after {
      transform: scaleX(1);
    }

    .nav-app-btn:active {
      transform: scale(0.975);
    }

    .nav-app-icon {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      border: 1px solid rgba(245, 241, 232, 0.22);
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.18);
      filter: saturate(0.92) brightness(0.97);
      transition: transform 0.25s var(--ease-atelier), filter 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    }

    .nav-app-btn:hover .nav-app-icon,
    .nav-app-btn:focus-visible .nav-app-icon {
      transform: translateY(-1px);
      filter: saturate(1.04) brightness(1.02);
      border-color: var(--gold);
      box-shadow: 0 6px 14px rgba(0, 0, 0, 0.32);
    }

    .nav-icon-naver {
      background: #03C75A;
      color: #FFFFFF;
    }

    .nav-icon-google {
      background: #FAF7F1;
    }

    .nav-icon-tmap {
      background: linear-gradient(135deg, #FF2D55 0%, #6E3AFF 54%, #00C7BE 100%);
      color: #FFFFFF;
    }

    .nav-icon-kakao {
      background: #F6DF19;
    }

    .nav-app-meta strong {
      display: block;
      font-size: 12px;
      font-weight: 500;
      color: var(--rail-ink);
      letter-spacing: -0.015em;
      line-height: 1.25;
    }

    .nav-app-meta span {
      display: block;
      font-family: var(--font-mono);
      font-size: 9px;
      letter-spacing: 0.06em;
      color: var(--gold);
      margin-top: 2px;
    }

    /* Consultation Hours inside Rail */
    .loc-hours-card {
      padding: 10px 0 2px;
    }

    .hours-kicker {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.1em;
      color: var(--rail-muted);
      margin-bottom: 4px;
      text-transform: uppercase;
    }

    .loc-hour-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 10px;
      padding: 7px 0;
      border-bottom: 1px solid var(--rail-rule);
      transition: padding-left 0.2s ease;
    }

    .loc-hour-row:last-child {
      border-bottom: 0;
    }

    .loc-hour-row.is-today {
      padding-left: 10px;
      padding-right: 10px;
      border-left: 2px solid var(--gold);
      background: rgba(200, 167, 102, 0.11);
    }

    .loc-hour-day {
      font-size: 12.5px;
      font-weight: 400;
      color: var(--rail-muted);
    }

    .loc-hour-row.is-today .loc-hour-day {
      color: var(--gold-bright);
      font-weight: 600;
    }

    .loc-hour-right {
      text-align: right;
    }

    .loc-hour-time {
      display: block;
      font-family: var(--font-mono);
      font-size: 12.5px;
      font-weight: 700;
      color: #FFFFFF;
      font-variant-numeric: tabular-nums;
    }

    .loc-hour-note {
      display: block;
      font-size: 10.5px;
      color: rgba(245, 241, 232, 0.56);
      margin-top: 1px;
    }

    /* Pinned Bottom 3-Channel Reservation Dock */
    .reserve-3btn-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
      padding-top: 8px;
      border-top: 1px solid var(--rail-rule);
    }

    .res-ch-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 12px 14px;
      font-size: 12.5px;
      font-weight: 500;
      letter-spacing: -0.01em;
      transition: background-color 0.25s var(--ease-atelier), color 0.25s ease, border-color 0.25s ease;
    }

    .res-ch-naver {
      grid-column: 1 / -1;
      background: var(--gold);
      border: 1px solid var(--gold);
      color: #171614 !important;
      padding: 14px 18px;
      font-size: 13.5px;
      font-weight: 600;
    }

    .res-ch-naver:hover {
      background: var(--gold-bright);
      border-color: var(--gold-bright);
    }

    .res-ch-tel,
    .res-ch-kakao {
      background: transparent;
      border: 1px solid var(--rail-rule);
      color: var(--rail-ink) !important;
    }

    .res-ch-tel:hover,
    .res-ch-kakao:hover {
      border-color: var(--gold);
      background: rgba(200, 167, 102, 0.1);
    }

    .res-ch-sub {
      font-family: var(--font-mono);
      font-size: 10.5px;
      opacity: 0.78;
    }

    /* =========================================================================
       RIGHT EDITORIAL MAGAZINE COLUMN (60% · WARM IVORY HANJI)
       ========================================================================= */
    .editorial-pane {
      min-width: 0;
      display: flex;
      flex-direction: column;
      background: var(--cream);
      padding-bottom: 108px;
    }

    /* Sticky Minimalist Header inside Right Column */
    #header.ed-header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(250, 247, 241, 0.92);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--rule);
    }

    .ed-header-inner {
      max-width: 820px;
      margin: 0 auto;
      padding: 16px 48px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
    }

    .ed-mobile-brand {
      display: none;
      align-items: center;
      gap: 8px;
      font-family: var(--font-serif);
      font-weight: 600;
      font-size: 15px;
      color: var(--ink);
    }

    .ed-mobile-brand-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--forest);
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
      transition: transform 0.28s var(--ease-atelier);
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

    .ed-header-stamp {
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.1em;
      color: var(--ink-muted);
      white-space: nowrap;
      flex-shrink: 0;
    }

    .ed-mobile-cta {
      display: none;
      padding: 7px 13px;
      background: var(--ink);
      color: var(--cream) !important;
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
    }

    .ed-container {
      max-width: 820px;
      width: 100%;
      margin: 0 auto;
      padding: 0 48px;
    }

    /* 01. Welcome Editorial & Dual Archival Diptych */
    .greeting-hero {
      padding: 32px 0 32px;
      border-bottom: 1px solid var(--rule);
    }

    .greeting-eyebrow {
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--forest);
      margin-bottom: 14px;
    }

    .greeting-title {
      font-family: var(--font-serif);
      font-size: clamp(1.62rem, 2.5vw, 2.24rem);
      font-weight: 400;
      line-height: 1.44;
      letter-spacing: -0.025em;
      color: var(--ink);
      margin-bottom: 22px;
    }

    .ed-photo-diptych {
      display: grid;
      grid-template-columns: 1.24fr 0.76fr;
      gap: 14px;
      margin-bottom: 22px;
    }

    .archival-mat {
      background: var(--cream-paper);
      border: 1px solid var(--rule);
      padding: 10px 10px 12px;
      display: flex;
      flex-direction: column;
    }

    .archival-photo-wrap {
      width: 100%;
      height: 214px;
      overflow: hidden;
      background: var(--cream-deep);
    }

    .archival-photo-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 22%;
      display: block;
      transition: transform 0.9s var(--ease-atelier);
    }

    .archival-mat:hover .archival-photo-wrap img {
      transform: scale(1.028);
    }

    .archival-caption {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-top: 9px;
      margin-top: 9px;
      border-top: 1px solid var(--rule);
      font-family: var(--font-mono);
      font-size: 9.5px;
      letter-spacing: 0.08em;
      color: var(--ink-muted);
      text-transform: uppercase;
    }

    .greeting-body {
      font-size: 15px;
      color: var(--ink-body);
      line-height: 1.9;
      max-width: 58ch;
      margin-bottom: 26px;
    }

    .greeting-sign {
      padding-top: 18px;
      border-top: 1px solid var(--rule);
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
    }

    .greeting-sign-name {
      font-family: var(--font-serif);
      font-size: 14.5px;
      font-weight: 500;
      color: var(--ink);
    }

    .greeting-sign-meta {
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: var(--ink-muted);
    }

    /* Quiet Operation Notice */
    .holiday-banner {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 15px 0;
      border-bottom: 1px solid var(--rule);
      font-size: 13px;
      color: var(--ink-body);
      background: transparent;
    }

    .holiday-banner.is-alert {
      background: var(--amber-tint);
      padding: 15px 18px;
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
      letter-spacing: 0.05em;
      flex-shrink: 0;
    }

    .holiday-banner.is-alert .holiday-badge {
      border-color: var(--amber-ink);
      color: var(--amber-ink);
    }

    /* Shared Editorial Section Architecture */
    .ed-section {
      padding: 54px 0;
      border-bottom: 1px solid var(--rule);
      scroll-margin-top: 66px;
    }

    .ed-section:last-of-type {
      border-bottom: 0;
    }

    .sec-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 18px;
      flex-wrap: wrap;
      margin-bottom: 28px;
    }

    .sec-head-left {
      display: flex;
      align-items: flex-end;
      gap: 18px;
    }

    .sec-num {
      font-family: var(--font-display);
      font-size: clamp(1.9rem, 3vw, 2.6rem);
      font-weight: 400;
      line-height: 0.88;
      color: #9A7839;
    }

    .sec-kicker {
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--ink-muted);
      margin-bottom: 4px;
    }

    .sec-title {
      font-family: var(--font-serif);
      font-size: clamp(1.26rem, 1.9vw, 1.62rem);
      font-weight: 400;
      line-height: 1.35;
      letter-spacing: -0.025em;
      color: var(--ink);
    }

    .sec-aside {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--ink-muted);
    }

    /* 02. 03/07/12 min Proximity Monograph + Parking & Landmark */
    .hub-highlight-strip {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border-top: 1px solid var(--ink);
      border-bottom: 1px solid var(--rule);
      margin-bottom: 28px;
    }

    .hub-highlight-item {
      padding: 22px 16px 22px 0;
      border-right: 1px solid var(--rule);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .hub-highlight-item:not(:first-child) {
      padding-left: 18px;
    }

    .hub-highlight-item:last-child {
      border-right: 0;
      padding-right: 0;
    }

    .hub-highlight-num {
      display: flex;
      align-items: baseline;
      gap: 4px;
    }

    .hub-num-big {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 3.4vw, 3rem);
      font-weight: 400;
      line-height: 0.9;
      color: var(--ink);
    }

    .hub-num-unit {
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.1em;
      color: var(--forest);
      text-transform: uppercase;
    }

    .hub-highlight-copy strong {
      display: block;
      font-family: var(--font-serif);
      font-size: 14px;
      font-weight: 500;
      color: var(--ink);
      margin-bottom: 3px;
    }

    .hub-highlight-copy span {
      display: block;
      font-size: 12px;
      color: var(--ink-muted);
      line-height: 1.55;
    }

    .guide-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 28px;
    }

    .guide-box {
      padding-top: 16px;
      border-top: 1px solid var(--rule);
    }

    .guide-box-num {
      display: block;
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.14em;
      color: #9A7839;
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

    .arrival-ritual {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      margin-top: 26px;
      padding-top: 22px;
      border-top: 1px solid var(--rule);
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
      color: var(--forest);
    }

    .ritual-step strong {
      font-size: 13px;
      font-weight: 600;
      color: var(--ink);
    }

    .ritual-step span {
      font-size: 12px;
      color: var(--ink-muted);
      line-height: 1.55;
    }

    /* 03. Regional & KTX Index — 100% Visible Semantic Multi-Origin Directory */
    .reg-jump-bar {
      display: flex;
      align-items: stretch;
      gap: 24px;
      border-bottom: 1px solid var(--rule);
      margin-bottom: 30px;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .reg-jump-bar::-webkit-scrollbar {
      display: none;
    }

    .reg-jump-link {
      position: relative;
      display: inline-flex;
      align-items: baseline;
      gap: 7px;
      padding: 11px 0 13px;
      flex: none;
      color: var(--ink-muted);
      transition: color 0.25s ease;
    }

    .reg-jump-link::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;
      border-bottom: 2px solid transparent;
      transition: border-color 0.25s ease;
    }

    .reg-jump-link:hover,
    .reg-jump-link.is-active {
      color: var(--ink);
    }

    .reg-jump-link.is-active::after {
      border-bottom-color: var(--ink);
    }

    .reg-jump-num {
      font-family: var(--font-mono);
      font-size: 10.5px;
      color: #9A7839;
    }

    .reg-jump-label {
      font-family: var(--font-serif);
      font-size: 14.5px;
      font-weight: 500;
    }

    .reg-jump-cnt {
      font-family: var(--font-mono);
      font-size: 10.5px;
      color: var(--ink-muted);
    }

    .reg-group-block {
      margin-bottom: 38px;
      scroll-margin-top: 76px;
    }

    .reg-group-block:last-child {
      margin-bottom: 0;
    }

    .reg-group-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--ink);
      margin-bottom: 2px;
    }

    .reg-group-badge {
      display: block;
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.1em;
      color: var(--forest);
      margin-bottom: 4px;
    }

    .reg-group-title {
      font-family: var(--font-serif);
      font-size: 1.12rem;
      font-weight: 500;
      color: var(--ink);
      letter-spacing: -0.02em;
    }

    .reg-group-summary {
      font-size: 12.5px;
      color: var(--ink-muted);
      max-width: 46ch;
      line-height: 1.6;
    }

    .reg-route-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 30px;
    }

    .reg-route-card {
      padding: 18px 0;
      border-bottom: 1px solid var(--rule);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .reg-route-top {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }

    .reg-origin-wrap {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
    }

    .reg-route-index {
      font-family: var(--font-mono);
      font-size: 10px;
      color: #9A7839;
    }

    .reg-origin-name {
      font-family: var(--font-serif);
      font-size: 15px;
      font-weight: 500;
      color: var(--ink);
    }

    .reg-eta-pill {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--forest);
      font-variant-numeric: tabular-nums;
    }

    .reg-route-details {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .reg-route-row {
      display: grid;
      grid-template-columns: 68px 1fr;
      gap: 10px;
      align-items: baseline;
      font-size: 12.5px;
      color: var(--ink-body);
      line-height: 1.6;
    }

    .reg-mode-tag {
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 500;
      color: var(--ink-muted);
      white-space: nowrap;
    }

    /* Real Clinic Gallery & Official Naver Place Review Card (P1 Trust Upgrade) */
    .real-clinic-gallery-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
      margin-top: 22px;
    }
    .real-clinic-photo-card {
      margin: 0;
      border-radius: 14px;
      overflow: hidden;
      background: #FFFFFF;
      border: 1px solid var(--rule);
      box-shadow: 0 8px 20px rgba(23, 22, 20, 0.05);
      display: flex;
      flex-direction: column;
    }
    .real-clinic-photo-box {
      position: relative;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background: #EAE4D7;
    }
    .real-clinic-photo-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .real-clinic-photo-cap {
      padding: 10px 12px 11px;
      font-size: 11.8px;
      line-height: 1.45;
      color: var(--ink-body);
    }
    .real-clinic-photo-cap strong {
      display: block;
      font-size: 12.5px;
      color: var(--ink);
      margin-bottom: 2px;
    }
    .naver-review-trust-card {
      margin-top: 18px;
      padding: 16px 18px;
      border-radius: 14px;
      background: linear-gradient(135deg, rgba(45, 90, 67, 0.07) 0%, rgba(200, 167, 102, 0.09) 100%);
      border: 1px solid rgba(45, 90, 67, 0.25);
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }
    .naver-review-trust-copy strong {
      display: block;
      font-family: var(--font-serif);
      font-size: 14.5px;
      color: var(--ink);
      margin-bottom: 3px;
    }
    .naver-review-trust-copy span {
      font-size: 12.2px;
      color: var(--ink-muted);
    }
    .bareun-loc-shell .naver-review-trust-btn,
    .naver-review-trust-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 16px;
      border-radius: 999px;
      background: #1B2B23;
      color: #FAF7F1 !important;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      border: 1px solid rgba(200, 167, 102, 0.55);
      transition: background-color 0.25s var(--ease-atelier), color 0.25s ease, border-color 0.25s ease;
    }
    .bareun-loc-shell .naver-review-trust-btn:hover,
    .naver-review-trust-btn:hover,
    .bareun-loc-shell .naver-review-trust-btn:focus-visible,
    .naver-review-trust-btn:focus-visible {
      background: #234736;
      color: #FFFFFF !important;
      border-color: #C8A766;
    }
    .insurance-benefit-banner {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 0 0 16px;
      padding: 13px 15px;
      border-radius: 12px;
      background: rgba(45, 90, 67, 0.08);
      border: 1px solid rgba(45, 90, 67, 0.22);
      font-size: 12px;
      color: var(--ink);
      line-height: 1.55;
    }
    .insurance-benefit-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: 999px;
      background: #FFFFFF;
      border: 1px solid rgba(45, 90, 67, 0.22);
      font-weight: 600;
      color: var(--forest);
      font-size: 11.5px;
    }
    @media (max-width: 720px) {
      .real-clinic-gallery-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
    }

    /* 04. Medical Law Art. 45 Editorial Treatment Ledger (Container Query Responsive Table) */
    .fee-intro {
      font-size: 13px;
      color: var(--ink-muted);
      line-height: 1.75;
      margin-bottom: 20px;
    }

    .fee-filter-bar {
      display: flex;
      align-items: center;
      gap: 18px;
      overflow-x: auto;
      scrollbar-width: none;
      border-bottom: 1px solid var(--rule);
      margin-bottom: 20px;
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
      padding: 9px 0 11px;
      font-size: 12.5px;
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
      font-size: 10px;
      color: var(--ink-muted);
      margin-left: 2px;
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
      font-size: 13px;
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
      background: var(--cream-deep);
      color: var(--ink-muted);
      padding: 12px 12px;
      font-family: var(--font-sans);
      font-weight: 600;
      font-size: 11.5px;
      letter-spacing: 0.03em;
      border-bottom: 1px solid var(--rule-strong);
      white-space: nowrap;
    }

    .fee-table tbody th,
    .fee-table tbody td {
      background: transparent;
      padding: 14px 12px;
      border-bottom: 1px solid var(--rule);
      vertical-align: middle;
      color: var(--ink-body);
      font-family: var(--font-sans);
      font-size: 13px;
      font-weight: 400;
      letter-spacing: -0.01em;
    }

    .fee-table tbody tr:last-child th,
    .fee-table tbody tr:last-child td {
      border-bottom: 0;
    }

    .fee-table tbody tr:hover {
      background: rgba(255, 255, 255, 0.52);
    }

    .fee-table tbody tr.is-filtered-out {
      display: none !important;
    }

    .fee-cat-pill {
      display: inline-block;
      font-family: var(--font-sans);
      font-size: 11.5px;
      font-weight: 600;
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
      font-size: 12px;
      color: var(--ink-muted);
    }

    .fee-table thead th.fee-th-price {
      text-align: right;
    }

    .fee-note-cell {
      font-size: 12px;
      color: var(--ink-muted);
      line-height: 1.55;
    }

    @container (width < 600px) {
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
        padding: 16px 0;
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

      .fee-col-name {
        font-size: 14.5px;
        margin-bottom: 6px;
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

    /* Colophon Footer */
    .legal-footer {
      border-top: 1px solid var(--ink);
      padding: 28px 0 12px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 18px;
      flex-wrap: wrap;
      font-size: 12px;
      color: var(--ink-muted);
      line-height: 1.8;
    }

    .footer-brand-name {
      font-family: var(--font-serif);
      font-size: 14.5px;
      font-weight: 500;
      color: var(--ink);
      display: block;
      margin-bottom: 4px;
    }

    .footer-right-meta {
      text-align: right;
      font-family: var(--font-mono);
      font-size: 11px;
    }

    /* Progressive Scroll-Driven Editorial Reveal */
    @media (prefers-reduced-motion: no-preference) {
      @supports ((animation-timeline: view()) and (animation-range: entry)) {
        @keyframes monocle-reveal {
          from {
            opacity: 0.84;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .reveal-on-scroll {
          animation: monocle-reveal linear both;
          animation-timeline: view();
          animation-range: entry 0% entry 18%;
        }
      }
    }

    /* =========================================================================
       TABLET & MOBILE RESPONSIVE ADAPTATION (<= 1079px)
       ========================================================================= */
    @media (max-width: 1079px) {
      .bareun-loc-shell {
        grid-template-columns: minmax(0, 1fr);
      }

      .concierge-rail {
        position: static;
        height: auto;
        overflow: visible;
        border-right: 0;
        border-bottom: 1px solid rgba(200, 167, 102, 0.25);
        padding: 18px 18px 22px;
        gap: 14px;
      }

      .map-frame-wrap {
        height: 224px;
      }

      .ed-header-inner {
        padding: 13px 20px;
        max-width: 100%;
      }

      .ed-header-stamp {
        display: none;
      }

      .ed-container {
        padding: 0 20px;
      }

      .editorial-pane {
        padding-bottom: 124px;
      }
    }

    @media (max-width: 720px) {
      .ed-header .header-nav {
        flex-wrap: wrap;
        gap: 6px 14px;
        max-width: 100%;
        overflow-x: visible;
      }

      .reg-jump-bar {
        flex-wrap: wrap;
        gap: 6px 14px;
        max-width: 100%;
        overflow-x: visible;
      }

      .reg-jump-link {
        padding: 8px 0;
        min-width: 0;
      }

      .fee-filter-bar {
        flex-wrap: wrap;
        gap: 6px 14px;
        max-width: 100%;
        overflow-x: visible;
      }

      .fee-filter-btn {
        padding: 7px 0 9px;
        min-width: 0;
      }

      .addr-copy-bar {
        flex-wrap: wrap;
      }

      .addr-copy-bar > div {
        min-width: 0;
        flex: 1 1 200px;
      }

      .ed-photo-diptych,
      .guide-grid,
      .reg-route-grid,
      .arrival-ritual {
        grid-template-columns: minmax(0, 1fr);
      }

      .real-clinic-photo-card,
      .reg-route-card,
      .archival-mat,
      .guide-box {
        min-width: 0;
        max-width: 100%;
      }

      .archival-photo-wrap {
        height: 210px;
      }

      .hub-highlight-strip {
        grid-template-columns: minmax(0, 1fr);
      }

      .hub-highlight-item {
        border-right: 0;
        border-bottom: 1px solid var(--rule);
        padding: 16px 0 !important;
        flex-direction: row;
        align-items: baseline;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px 14px;
        min-width: 0;
        max-width: 100%;
      }

      .hub-highlight-item:last-child {
        border-bottom: 0;
      }

      .hub-highlight-copy {
        text-align: right;
        min-width: 0;
      }

      .nav-app-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        padding: 12px 0;
        border-bottom: 1px solid var(--rail-rule);
      }

      .nav-app-btn {
        min-width: 0;
        max-width: 100%;
        flex-direction: row;
        justify-content: flex-start;
        text-align: left;
        gap: 10px;
        min-height: 58px;
        padding: 10px 10px;
        border: 1px solid var(--rail-rule);
        border-right: 1px solid var(--rail-rule) !important;
        border-bottom: 1px solid var(--rail-rule) !important;
        background: rgba(255, 255, 255, 0.04);
      }

      .nav-app-meta {
        min-width: 0;
      }

      .nav-app-btn:active {
        border-color: var(--gold) !important;
        background: rgba(200, 167, 102, 0.14);
      }

      .nav-app-icon {
        width: 36px;
        height: 36px;
        border-radius: 10px;
      }

      .nav-app-meta strong {
        font-size: 13px;
        font-weight: 600;
      }

      .nav-app-meta span {
        font-size: 9.5px;
      }

      .reserve-3btn-grid {
        grid-template-columns: minmax(0, 1fr);
      }

      .footer-right-meta {
        text-align: left;
      }
    }

    @media (max-width: 480px) {
      .rail-top-bar {
        flex-wrap: wrap;
        gap: 8px;
      }

      .brand-logo {
        font-size: 14.5px;
      }

      .ed-header-inner {
        padding: 11px 16px;
      }

      .ed-header .header-nav {
        gap: 6px 12px;
      }

      .nav-pill {
        font-size: 12.5px;
      }

      .greeting-hero {
        padding: 32px 0 30px;
      }

      .ed-section {
        padding: 40px 0;
      }

      .reg-route-row {
        grid-template-columns: 60px minmax(0, 1fr);
      }
    }
  </style>
</head>
<body class="theme-hanji bareun-location-page">
  <div class="bareun-loc-shell">
    <!-- =======================================================================
         LEFT STICKY CONCIERGE RAIL (40% · DEEP BOTANICAL FOREST)
         ======================================================================= -->
    <aside class="concierge-rail" aria-label="바른한의원 위치 지도 · 자동 길안내 · 진료시간 · 빠른 예약">
      <div>
        <div class="rail-top-bar">
          <a class="brand-logo" href="index.html">
            <span class="brand-dot" aria-hidden="true"></span>
            <span data-clinic-field="clinicName">${esc(info.clinicName)}</span>
          </a>
          <span class="live-pulse-status" id="loc-live-pulse">
            <span class="live-pulse-dot" aria-hidden="true"></span>
            <span id="loc-live-clock">DAEJEON KST</span>
          </span>
        </div>

        <div class="rail-live-sub">
          <span id="loc-live-status-text">평일 09:00–19:00 · 토·공휴일 09:00–14:00</span>
          <a href="${esc(telHref)}" style="font-family:var(--font-mono);font-size:11px;color:var(--gold);">${esc(phone)}</a>
        </div>

        <div class="map-frame-wrap" id="loc-map-frame-wrap">
          <button type="button" id="loc-map-mode-btn" class="loc-map-mode-btn" aria-pressed="false">약도 보기</button>
          <iframe
            id="loc-google-map-iframe"
            title="바른한의원 대전본점 위치 지도"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=${lat},${lng}&z=17&hl=ko&output=embed"></iframe>
          <div id="loc-map-fallback" class="loc-map-fallback" aria-label="바른한의원 대전본점 찾아오시는 길 약도">
            <svg class="loc-map-svg" viewBox="0 0 460 164" preserveAspectRatio="xMidYMid slice" role="img" aria-label="경부고속도로 대전IC 3분, 대전복합터미널 7분, 비래동로 및 비래동로7번길 해뜰약국 2층 바른한의원 대전본점 위치 약도">
              <defs>
                <pattern id="hanjiMapGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(27,43,35,0.065)" stroke-width="0.7"/>
                </pattern>
              </defs>
              <rect width="460" height="164" fill="#FAF7F1"/>
              <rect width="460" height="164" fill="url(#hanjiMapGrid)"/>

              <!-- Subtle block geometry -->
              <rect x="26" y="48" width="112" height="58" rx="6" fill="#EFE9DC" stroke="rgba(27,43,35,0.12)" stroke-width="1"/>
              <rect x="242" y="42" width="176" height="92" rx="8" fill="#F3EFE4" stroke="rgba(27,43,35,0.14)" stroke-width="1"/>

              <!-- Arterial Roads: 경부고속도로 / 비래동로 / 비래동로7번길 -->
              <path d="M 16 26 L 236 26" fill="none" stroke="#1B2B23" stroke-width="8" stroke-linecap="round" opacity="0.18"/>
              <path d="M 16 26 L 236 26" fill="none" stroke="#B69457" stroke-width="2" stroke-dasharray="6 4"/>
              <path d="M 176 12 L 176 154" fill="none" stroke="#DFD6C3" stroke-width="16" stroke-linecap="round"/>
              <path d="M 176 12 L 176 154" fill="none" stroke="#B69457" stroke-width="1.6"/>
              <path d="M 18 134 L 176 134" fill="none" stroke="#DFD6C3" stroke-width="11" stroke-linecap="round"/>
              <path d="M 176 86 L 348 86" fill="none" stroke="#E8E0CE" stroke-width="11" stroke-linecap="round"/>
              <path d="M 176 86 L 348 86" fill="none" stroke="#1B2B23" stroke-width="1.2" opacity="0.4"/>

              <!-- Highway & Terminal Direction Badges -->
              <g transform="translate(22, 13)">
                <rect width="128" height="22" rx="11" fill="#1B2B23"/>
                <circle cx="12" cy="11" r="3.5" fill="#B69457"/>
                <text x="21" y="14.5" fill="#FAF7F1" font-family="Pretendard, sans-serif" font-size="9.5" font-weight="600">경부고속도로 대전IC 3분</text>
              </g>

              <g transform="translate(22, 123)">
                <rect width="118" height="21" rx="10.5" fill="#EFE9DC" stroke="#B69457" stroke-width="1"/>
                <text x="10" y="14" fill="#1B2B23" font-family="Pretendard, sans-serif" font-size="9.5" font-weight="600">← 대전복합터미널 7분</text>
              </g>

              <!-- Road Labels -->
              <g transform="translate(148, 52)">
                <rect width="56" height="17" rx="4" fill="#FAF7F1" stroke="rgba(27,43,35,0.28)" stroke-width="0.9"/>
                <text x="28" y="11.5" text-anchor="middle" fill="#1B2B23" font-family="Pretendard, sans-serif" font-size="9" font-weight="700">비래동로</text>
              </g>
              <g transform="translate(206, 77)">
                <rect width="74" height="17" rx="4" fill="#FAF7F1" stroke="rgba(27,43,35,0.28)" stroke-width="0.9"/>
                <text x="37" y="11.5" text-anchor="middle" fill="#1B2B23" font-family="Pretendard, sans-serif" font-size="9" font-weight="600">비래동로7번길</text>
              </g>

              <!-- Landmark: 비래동 행정복지센터 -->
              <g transform="translate(46, 62)">
                <circle cx="8" cy="12" r="4" fill="#234736"/>
                <text x="16" y="15" fill="#1B2B23" font-family="Pretendard, sans-serif" font-size="9.5" font-weight="600">비래동 행정복지센터</text>
              </g>

              <!-- Landmark: 건물 뒤 무료 주차장 -->
              <g transform="translate(296, 108)">
                <rect width="112" height="20" rx="10" fill="#FAF7F1" stroke="#B69457" stroke-width="1.1"/>
                <circle cx="11" cy="10" r="6" fill="#B69457"/>
                <text x="11" y="13.2" text-anchor="middle" fill="#1B2B23" font-family="Space Mono, monospace" font-size="8.5" font-weight="700">P</text>
                <text x="22" y="13.5" fill="#1B2B23" font-family="Pretendard, sans-serif" font-size="9.5" font-weight="600">건물 뒤 무료 주차장</text>
              </g>

              <!-- Focal Clinic Pin: 해뜰약국 2층 · 바른한의원 대전본점 -->
              <g transform="translate(314, 72)">
                <circle cx="0" cy="0" r="15" fill="rgba(182,148,87,0.22)"/>
                <circle cx="0" cy="0" r="9" fill="#1B2B23" stroke="#B69457" stroke-width="2"/>
                <circle cx="0" cy="0" r="3" fill="#FAF7F1"/>
              </g>
              <g transform="translate(248, 34)">
                <rect width="164" height="26" rx="6" fill="#1B2B23" stroke="#B69457" stroke-width="1.2"/>
                <text x="82" y="16.5" text-anchor="middle" fill="#FAF7F1" font-family="Pretendard, sans-serif" font-size="9.8" font-weight="700">해뜰약국 2층 · 바른한의원 대전본점</text>
              </g>
            </svg>
            <div class="loc-map-fallback-bar">
              <div class="loc-map-fallback-meta">
                <span class="loc-map-fallback-coords">${esc(coordText)}</span>
                <span class="loc-map-fallback-addr">${esc(info.shortAddress || '대전 대덕구 비래동로7번길 1, 2층')}</span>
              </div>
              <a class="loc-map-naver-link" href="https://map.naver.com/p/entry/place/70885113" target="_blank" rel="noopener noreferrer">네이버 지도 ↗</a>
            </div>
          </div>
        </div>

        <div class="addr-copy-bar">
          <div>
            <div class="addr-label">${esc(coordText)} · 우 ${esc(info.postalCode || '34417')}</div>
            <strong id="loc-address-text">${esc(info.address)}</strong>
          </div>
          <button type="button" class="addr-copy-btn" onclick="window.copyBareunClinicAddress && window.copyBareunClinicAddress(this)">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>주소 복사</span>
          </button>
        </div>

        <!-- 4 Brand One-Click Auto-Navigation Dock (Luxury Enamel Crest SVG Icons) -->
        <div class="nav-app-grid" role="group" aria-label="4대 지도 앱 원클릭 길안내">
          <button type="button" class="nav-app-btn" style="--nav-accent:#03C75A;" onclick="window.launchBareunMapNav && window.launchBareunMapNav('naver')" aria-label="네이버지도로 길안내 시작">
            <span class="nav-app-icon nav-icon-naver" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <path d="M5 4.5h4.3l5.4 7.8V4.5H19v15h-4.3L9.3 11.7v7.8H5v-15z" fill="#FFFFFF"/>
              </svg>
            </span>
            <span class="nav-app-meta">
              <strong>네이버지도</strong>
              <span>NAVER ↗</span>
            </span>
          </button>

          <button type="button" class="nav-app-btn" style="--nav-accent:#60A5FA;" onclick="window.launchBareunMapNav && window.launchBareunMapNav('google')" aria-label="구글지도로 길안내 시작">
            <span class="nav-app-icon nav-icon-google" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5C19.5 5.36 16.14 2 12 2z" fill="#EA4335"/>
                <path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 1.78.64 3.42 1.7 4.7L15.8 4.6A7.46 7.46 0 0 0 12 2z" fill="#4285F4"/>
                <path d="M15.8 4.6L12 9.5l5.8 4.7A7.46 7.46 0 0 0 19.5 9.5c0-1.9-.71-3.63-1.88-4.95L15.8 4.6z" fill="#FBBC05"/>
                <path d="M6.2 14.2C8.08 17.55 12 22 12 22s2.15-2.08 4.18-4.88L8.8 9.75l-2.6 4.45z" fill="#34A853"/>
                <circle cx="12" cy="9.5" r="3.1" fill="#FFFFFF"/>
              </svg>
            </span>
            <span class="nav-app-meta">
              <strong>구글지도</strong>
              <span>GOOGLE ↗</span>
            </span>
          </button>

          <button type="button" class="nav-app-btn" style="--nav-accent:#A78BFA;" onclick="window.launchBareunMapNav && window.launchBareunMapNav('tmap')" aria-label="티맵 내비게이션 시작">
            <span class="nav-app-icon nav-icon-tmap" aria-hidden="true">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <path d="M4.5 6h15v3.4h-5.6V19h-3.8V9.4H4.5V6z" fill="#FFFFFF"/>
              </svg>
            </span>
            <span class="nav-app-meta">
              <strong>티맵</strong>
              <span>TMAP ↗</span>
            </span>
          </button>

          <button type="button" class="nav-app-btn" style="--nav-accent:#F6DF19;" onclick="window.launchBareunMapNav && window.launchBareunMapNav('kakao')" aria-label="카카오맵으로 길안내 시작">
            <span class="nav-app-icon nav-icon-kakao" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 2.5C7.58 2.5 4 6.08 4 10.5c0 5.55 8 11 8 11s8-5.45 8-11c0-4.42-3.58-8-8-8z" fill="#1866FF"/>
                <circle cx="12" cy="10.2" r="3.2" fill="#F6DF19"/>
              </svg>
            </span>
            <span class="nav-app-meta">
              <strong>카카오맵</strong>
              <span>KAKAO ↗</span>
            </span>
          </button>
        </div>

        <!-- Consultation Schedule -->
        <div class="loc-hours-card">
          <div class="hours-kicker">
            <span>CONSULTATION HOURS</span>
            <span>예약 우선 진료</span>
          </div>
          <div id="loc-hours-list">${hoursRowsHtml}</div>
        </div>
      </div>

      <!-- Strictly 3 Approved Reservation Channels ONLY (Zero Naver TalkTalk) -->
      <div class="reserve-3btn-grid">
        <a class="res-ch-btn res-ch-naver" href="${esc(naverBookingUrl)}" target="_blank" rel="noopener noreferrer">
          <span>네이버 빠른 예약</span>
          <span class="res-ch-sub">BOOKING ↗</span>
        </a>
        <a class="res-ch-btn res-ch-tel" href="${esc(telHref)}">
          <span>전화 상담</span>
          <span class="res-ch-sub">${esc(phone)}</span>
        </a>
        <a class="res-ch-btn res-ch-kakao" href="${esc(kakaoUrl)}" target="_blank" rel="noopener noreferrer">
          <span>카카오톡</span>
          <span class="res-ch-sub">1:1 CHAT ↗</span>
        </a>
      </div>
    </aside>

    <!-- =======================================================================
         RIGHT EDITORIAL MAGAZINE COLUMN (60% · WARM IVORY HANJI)
         ======================================================================= -->
    <div class="editorial-pane">
      <header id="header" class="ed-header">
        <div class="ed-header-inner">
          <nav class="header-nav" aria-label="주요 메뉴">
            <a class="nav-pill" href="index.html?cards=1">전체 진료</a>
            <a class="nav-pill" href="director.html">대표원장</a>
            <a class="nav-pill nav-pill-accent" href="body-explorer.html">3D 건강백과</a>
            <a class="nav-pill" href="#arrival-guide">주차 · 거점</a>
            <a class="nav-pill" href="#regional-directions">권역 오시는길</a>
            <a class="nav-pill" href="#non-covered-fees">비급여 안내</a>
          </nav>
          <span class="ed-header-stamp">DAEJEON MAIN · 2F</span>
        </div>
      </header>

      <main class="ed-container">
        <!-- 01. Welcome Letter & Dual Archival Diptych -->
        <section class="greeting-hero" aria-label="대표원장 환영 인사말">
          <div class="greeting-eyebrow" id="loc-greeting-eyebrow">${esc(info.greetingEyebrow)}</div>
          <h1 class="greeting-title" id="loc-greeting-title">${esc(info.greetingTitle)}</h1>

          <div class="ed-photo-diptych">
            <figure class="archival-mat">
              <div class="archival-photo-wrap">
                <img src="director_hero_consult_clean.jpg" alt="바른한의원 대전본점 안정위 대표원장 진료실 맞이 모습" fetchpriority="high">
              </div>
              <figcaption class="archival-caption">
                <span>DIRECTOR AHN JEONG-WI</span>
                <span>15Y CLINICAL HERITAGE</span>
              </figcaption>
            </figure>

            <figure class="archival-mat">
              <div class="archival-photo-wrap">
                <img src="bareun_editorial_herbs.jpg" alt="바른한의원 대전본점 한지·딥 포레스트 무드 청정 한약재 및 탕전 정물 화보" width="1280" height="960">
              </div>
              <figcaption class="archival-caption">
                <span>GMP-CERTIFIED APOTHECARY</span>
                <span>DAEJEON MAIN DISPENSARY</span>
              </figcaption>
            </figure>
          </div>

          <p class="greeting-body" id="loc-greeting-body">${esc(info.greetingBody)}</p>

          <div class="greeting-sign">
            <span class="greeting-sign-name" id="loc-greeting-sign">${esc(info.greetingSign)}</span>
            <span class="greeting-sign-meta">${esc(phone)} · ${esc(info.shortAddress)}</span>
          </div>

          <div class="naver-review-trust-card" aria-label="네이버 플레이스 공식 리뷰 안내">
            <div class="naver-review-trust-copy">
              <strong>네이버 플레이스 누적 리뷰 1,784건 (방문자 리뷰 804 · 블로그 980)</strong>
              <span>과장 후기 발췌 없이, 실제 내원객 영수증·방문자 리뷰를 네이버 공식 페이지에서 직접 확인하실 수 있습니다.</span>
            </div>
            <a class="naver-review-trust-btn" href="https://m.place.naver.com/hospital/70885113/review/visitor" target="_blank" rel="noopener noreferrer">네이버 리뷰 직접 보기 ↗</a>
          </div>
        </section>

        <!-- Real Clinic Photo Proof Gallery (Naver Place Official Registered) -->
        <section class="ed-section reveal-on-scroll" id="real-clinic-photos" aria-label="실제 바른한의원 대전본점 원내·외관 실사">
          <div class="sec-head">
            <div class="sec-head-left">
              <span class="sec-num" aria-hidden="true">01</span>
              <div>
                <div class="sec-kicker">VERIFIED REAL PHOTOS · 네이버 플레이스 공식 등록 실사</div>
                <h2 class="sec-title">실제 바른한의원 대전본점 원내·외관 및 검사장비</h2>
              </div>
            </div>
            <span class="sec-aside">대전 대덕구 비래동로7번길 1, 2층 (해뜰약국 2층)</span>
          </div>

          <div class="real-clinic-gallery-grid">
            <figure class="real-clinic-photo-card">
              <div class="real-clinic-photo-box"><img src="bareun_real_exterior.jpg" alt="바른한의원 대전본점 2층 건물 외관 실사 (1층 해뜰약국 2층)" loading="lazy"></div>
              <figcaption class="real-clinic-photo-cap"><strong>건물 외관 · 간판 (2층)</strong>비래동 해뜰약국 2층 위치 · 건물 뒤 주차 가능</figcaption>
            </figure>
            <figure class="real-clinic-photo-card">
              <div class="real-clinic-photo-box"><img src="bareun_real_entrance.jpg" alt="바른한의원 대전본점 2층 원내 입구 유리문 및 원장 프로필" loading="lazy"></div>
              <figcaption class="real-clinic-photo-cap"><strong>2층 원내 입구</strong>안정위 대표원장 1:1 전담 진료 안내</figcaption>
            </figure>
            <figure class="real-clinic-photo-card">
              <div class="real-clinic-photo-box"><img src="bareun_real_herbs_plaques.jpg" alt="바른한약이야기 약재 전시 및 충남대·건양대·을지대·대전성모·선병원 협력현판" loading="lazy"></div>
              <figcaption class="real-clinic-photo-cap"><strong>5대 대학병원 협력 · 약재관</strong>학위증·정품 약재·5대 종합병원 협력현판</figcaption>
            </figure>
            <figure class="real-clinic-photo-card">
              <div class="real-clinic-photo-box"><img src="bareun_real_safety_plaques.jpg" alt="멸균 일회용침 사용 안심한의원 인증패 및 닥터키네트워크 지정한의원" loading="lazy"></div>
              <figcaption class="real-clinic-photo-cap"><strong>안심한의원 인증(2017009)</strong>GMP 멸균 일회용침·부항 및 닥터키 지정</figcaption>
            </figure>
            <figure class="real-clinic-photo-card">
              <div class="real-clinic-photo-box"><img src="bareun_real_ultrasound.jpg" alt="필립스(Philips Healthcare) MSK L12-5 실제 성장판 초음파 계측 화면" loading="lazy"></div>
              <figcaption class="real-clinic-photo-cap"><strong>Philips 초음파 검사 실사</strong>방사선 없는 성장판·근골격 정밀 계측</figcaption>
            </figure>
            <figure class="real-clinic-photo-card">
              <div class="real-clinic-photo-box"><img src="bareun_real_awards.jpg" alt="한국소비자 베스트브랜드 및 KCIA 대전 대덕구 우수 한의원 배너" loading="lazy"></div>
              <figcaption class="real-clinic-photo-cap"><strong>소비자만족 우수 한의원</strong>KCIA 대덕구 우수 · 베스트브랜드 수상</figcaption>
            </figure>
          </div>
        </section>

        <!-- Quiet Operation Notice -->
        <div class="holiday-banner${hn.enabled ? ' is-alert' : ''}" id="loc-holiday-banner">
          <span class="holiday-badge" id="loc-holiday-badge">${esc(hn.badge || '진료 안내')}</span>
          <span id="loc-holiday-text">${esc(hn.text || '평일 09:00~19:00 · 토요일/공휴일 09:00~14:00(점심시간 없이 연속 진료) · 일요일 정기 휴진')}</span>
        </div>

        <!-- 02. 03/07/12 min Hub Monograph + Parking & Landmark Guide -->
        <section class="ed-section reveal-on-scroll" id="arrival-guide" aria-label="광역 거점 · 주차 및 대중교통 안내">
          <div class="sec-head">
            <div class="sec-head-left">
              <span class="sec-num" aria-hidden="true">02</span>
              <div>
                <div class="sec-kicker">ARRIVAL &amp; PROXIMITY MONOGRAPH</div>
                <h2 class="sec-title">대전IC 3분, 전국 어디서나 편하게 닿는 진입 동선</h2>
              </div>
            </div>
            <span class="sec-aside">대전IC 3분 · 터미널 7분 · 대전역 12분</span>
          </div>

          <div class="hub-highlight-strip">
            <div class="hub-highlight-item">
              <div class="hub-highlight-num">
                <span class="hub-num-big">03</span>
                <span class="hub-num-unit">min</span>
              </div>
              <div class="hub-highlight-copy">
                <strong>경부고속도로 대전IC</strong>
                <span>톨게이트 진출 후 비래동로 1.3km 직결</span>
              </div>
            </div>

            <div class="hub-highlight-item">
              <div class="hub-highlight-num">
                <span class="hub-num-big">07</span>
                <span class="hub-num-unit">min</span>
              </div>
              <div class="hub-highlight-copy">
                <strong>대전복합터미널 · B1 BRT</strong>
                <span>시외·고속버스 및 세종 BRT 하차 2.4km</span>
              </div>
            </div>

            <div class="hub-highlight-item">
              <div class="hub-highlight-num">
                <span class="hub-num-big">12</span>
                <span class="hub-num-unit">min</span>
              </div>
              <div class="hub-highlight-copy">
                <strong>대전역 KTX · SRT</strong>
                <span>대전역 동광장 택시 승강장 기준 5.2km</span>
              </div>
            </div>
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

          <div class="arrival-ritual" aria-label="초진 내원 3단계 안내">
            <div class="ritual-step">
              <span class="ritual-step-code">STEP 01</span>
              <strong>비래동로7번길 1 진입</strong>
              <span>비래동 행정복지센터 인근, 대로 직결 동선으로 초행길도 수월합니다.</span>
            </div>
            <div class="ritual-step">
              <span class="ritual-step-code">STEP 02</span>
              <strong>편안한 무료 주차</strong>
              <span>건물 전용 및 인근 공영 주차 무료 이용. 도착 전 전화 시 가장 편한 자리를 안내해 드립니다.</span>
            </div>
            <div class="ritual-step">
              <span class="ritual-step-code">STEP 03</span>
              <strong>2층 1:1 초진 맞이</strong>
              <span>사전 예약 후 내원하시면 대기 없이 정밀 검진과 대표원장 심층 상담으로 이어집니다.</span>
            </div>
          </div>
        </section>

        <!-- 03. Regional & National KTX Access Index (100% Visible Semantic Cards, Zero Hidden Text) -->
        <section class="ed-section reveal-on-scroll" id="regional-directions" aria-label="권역별 및 광역 교통 오시는길 안내">
          <div class="sec-head">
            <div class="sec-head-left">
              <span class="sec-num" aria-hidden="true">03</span>
              <div>
                <div class="sec-kicker">REGIONAL &amp; KTX ACCESS INDEX</div>
                <h2 class="sec-title">출발 권역별 상세 오시는 길</h2>
              </div>
            </div>
            <span class="sec-aside">대전 시내 · 충청 광역 · 전국 KTX 12개 거점</span>
          </div>

          <nav class="reg-jump-bar" id="loc-regional-jump-bar" aria-label="출발 권역 바로가기">
            ${regionalJumpHtml}
          </nav>

          <div id="loc-regional-groups">${regionalGroupsHtml}</div>
        </section>

        <!-- 04. Medical Law Article 45 Non-Covered Fee Ledger -->
        <section class="ed-section reveal-on-scroll" id="non-covered-fees" aria-label="비급여 진료비용 안내">
          <div class="sec-head">
            <div class="sec-head-left">
              <span class="sec-num" aria-hidden="true">04</span>
              <div>
                <div class="sec-kicker">MEDICAL LAW ARTICLE 45 · TRANSPARENCY LEDGER</div>
                <h2 class="sec-title">비급여 진료비용 및 제증명 수수료 안내</h2>
              </div>
            </div>
            <span class="sec-aside" id="loc-fee-updated">최종 고지 기준일 ${esc(info.nonCoveredUpdatedDate || '2026-11-15')}</span>
          </div>

          <p class="fee-intro">
            의료법 제45조 및 동법 시행규칙 제42조의2에 의거하여 건강보험 비급여 대상 항목을 투명하게 고지합니다. 실제 처방 및 시술 비용은 증상의 중증도, 체질, 약재 구성(녹용·사향 등)과 치료 기간에 따라 대표원장 1:1 진찰 후 상세히 안내해 드립니다.
          </p>

          <div class="insurance-benefit-banner" aria-label="건강보험 급여 및 자동차보험 안내">
            <span class="insurance-benefit-pill">✓ 추나요법 건강보험 적용 (연 20회)</span>
            <span class="insurance-benefit-pill">✓ 침 · 부항 · 물리치료 급여 적용</span>
            <span class="insurance-benefit-pill">✓ 교통사고 자동차보험 본인부담금 0원</span>
            <span class="insurance-benefit-pill">✓ 네이버페이 실손24 · 제로페이</span>
          </div>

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

        <!-- Colophon Footer -->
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
        var day = kst.getDay();
        var h = kst.getHours();
        var m = kst.getMinutes();
        var mins = h * 60 + m;
        var hh = String(h).padStart(2, '0');
        var mm = String(m).padStart(2, '0');
        var dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        clockEl.textContent = 'LIVE · ' + dayNames[day] + ' ' + hh + ':' + mm + ' KST';

        statusWrap.classList.remove('is-lunch', 'is-closed', 'is-notice');

        if (holidayNotice && holidayNotice.enabled) {
          statusWrap.classList.add('is-notice');
          statusTxt.textContent = holidayNotice.badge ? (holidayNotice.badge + ' · 우측 공지 확인') : '임시 휴진 공지 확인';
        } else if (day === 0) {
          statusWrap.classList.add('is-closed');
          statusTxt.textContent = '일요일 정기 휴진 · 월요일 09:00 개원';
        } else if (day === 6) {
          if (mins >= 540 && mins < 840) {
            statusTxt.textContent = '현재 토요일 연속 진료 중 · 14:00 마감';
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

      /* 2. Regional Quick-Jump Active Highlight (All 12 Origins 100% Visible) */
      function initRegionalJumpSpy() {
        var bar = document.getElementById('loc-regional-jump-bar');
        if (!bar) return;
        var links = Array.prototype.slice.call(bar.querySelectorAll('.reg-jump-link'));
        if (!links.length) return;

        function setActive(id) {
          links.forEach(function (lnk) {
            lnk.classList.toggle('is-active', lnk.getAttribute('data-reg-jump') === id);
          });
        }

        links.forEach(function (lnk) {
          lnk.onclick = function () {
            setActive(lnk.getAttribute('data-reg-jump'));
          };
        });

        if (typeof IntersectionObserver === 'function') {
          var blocks = document.querySelectorAll('#loc-regional-groups .reg-group-block');
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (ent) {
              if (ent.isIntersecting && ent.target && ent.target.id) {
                setActive(ent.target.id);
              }
            });
          }, { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 });
          blocks.forEach(function (b) { io.observe(b); });
        }
      }

      /* 3. Editorial Non-Covered Fee Filter + External Hydrator Guard */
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

      /* 4. Live Clinic Info Sync (Local API / WP REST / Studio Compatible) */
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
          var jBar = document.getElementById('loc-regional-jump-bar');
          var shortMap = {
            'daedeok-donggu-core': '대덕·동구 5분권',
            'daejeon-city': '대전 시내권',
            'chungcheong-ic': '충청 · 광역 IC',
            'ktx-national': '전국 KTX · SRT'
          };
          if (jBar) {
            jBar.innerHTML = info.regionalDirections.map(function (g, idx) {
              var gid = escH(g.groupId || ('group-' + idx));
              var cnt = Array.isArray(g.routes) ? g.routes.length : 0;
              var lbl = shortMap[g.groupId] || g.badge || g.title || ('권역 ' + (idx + 1));
              var num = String(idx + 1).padStart(2, '0');
              return '<a class="reg-jump-link' + (idx === 0 ? ' is-active' : '') + '" href="#reg-' + gid + '" data-reg-jump="reg-' + gid + '">' +
                '<span class="reg-jump-num">' + num + '</span>' +
                '<span class="reg-jump-label">' + escH(lbl) + '</span>' +
                '<span class="reg-jump-cnt">' + cnt + '</span></a>';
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
              return '<div class="reg-group-block" id="reg-' + gid + '">' +
                '<div class="reg-group-head"><div class="reg-group-title-wrap"><span class="reg-group-badge">' + escH(g.badge) + '</span><h3 class="reg-group-title">' + escH(g.title) + '</h3></div><p class="reg-group-summary">' + escH(g.summary || '') + '</p></div>' +
                '<div class="reg-route-grid">' + cards + '</div></div>';
            }).join('');
          }
          initRegionalJumpSpy();
        }
      }

      /* 5. Resilient Map Fallback Detection + Corner Toggle */
      function initMapFallbackController() {
        var wrap = document.getElementById('loc-map-frame-wrap') || document.querySelector('.map-frame-wrap');
        var iframe = document.getElementById('loc-google-map-iframe');
        var toggleBtn = document.getElementById('loc-map-mode-btn');
        if (!wrap) return;

        var probeOk = false;
        var userForcedMode = null;
        var fallbackTimer = null;

        function setFallbackState(on) {
          wrap.classList.toggle('is-fallback', Boolean(on));
          if (toggleBtn) {
            toggleBtn.textContent = on ? '실시간 지도' : '약도 보기';
            toggleBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
          }
        }

        function activateFallback() {
          if (userForcedMode === 'live') return;
          setFallbackState(true);
        }

        if (toggleBtn) {
          toggleBtn.addEventListener('click', function () {
            if (wrap.classList.contains('is-fallback')) {
              userForcedMode = 'live';
              setFallbackState(false);
            } else {
              userForcedMode = 'fallback';
              setFallbackState(true);
            }
          });
        }

        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          probeOk = false;
          activateFallback();
          return;
        }

        if (iframe) {
          iframe.addEventListener('error', function () {
            probeOk = false;
            if (fallbackTimer) clearTimeout(fallbackTimer);
            activateFallback();
          });
          iframe.addEventListener('load', function () {
            // Do NOT clear fallback unless reachability probe succeeded;
            // Chromium fires onload even on blocked chrome-error://chromewebdata/ frames.
            if (probeOk === true && userForcedMode !== 'fallback') {
              setFallbackState(false);
            }
          });
        }

        fallbackTimer = setTimeout(function () {
          if (!probeOk) {
            activateFallback();
          }
        }, 2500);

        if (typeof fetch === 'function') {
          fetch('https://maps.google.com/generate_204', { mode: 'no-cors', cache: 'no-store' })
            .then(function () {
              probeOk = true;
              if (fallbackTimer) clearTimeout(fallbackTimer);
              if (userForcedMode !== 'fallback') {
                setFallbackState(false);
              }
            })
            .catch(function () {
              probeOk = false;
              if (fallbackTimer) clearTimeout(fallbackTimer);
              activateFallback();
            });
        }
      }

      updateLiveClinicPulse(window.CLINIC_TEMPLATE_CONFIG && window.CLINIC_TEMPLATE_CONFIG.holidayNotice);
      setInterval(function () {
        updateLiveClinicPulse(window.CLINIC_TEMPLATE_CONFIG && window.CLINIC_TEMPLATE_CONFIG.holidayNotice);
      }, 60000);
      initRegionalJumpSpy();
      initFeeFilters();
      normalizeFeeRowsDom();
      installExternalSyncGuards();
      initMapFallbackController();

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
  console.log('[build-location-page] Generated Concept B location.html (' + html.length + ' bytes) & synced clinic-template-config.js');
}

if (require.main === module) {
  run();
}

module.exports = { loadClinicGlobalInfo, syncClinicTemplateConfigJs, buildLocationHtml, run };
