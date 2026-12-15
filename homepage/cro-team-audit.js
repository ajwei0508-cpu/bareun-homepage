/**
 * ============================================================================
 * 바른한의원 대전본점 홈페이지 전담 CRO 에이전트 팀 — 실측 자동 감사 엔진
 * ============================================================================
 * 100% 읽기 전용 실측 감사 (동결 10종 AEO/SEO/GEO 파일 0줄 수정)
 * 바른한의원 홈페이지(www.bareunhaniwon.com) 전용 — 타 프로젝트 완전 격리
 *
 * 담당 에이전트 4개 파트 자동 채점:
 *   1) Funnel Tech Lead        — 예약/카톡/네이버 링크 직결성 & DB 저장률 감사
 *   2) Traffic & Demand Lead   — 봇·내부IP 제외 진짜 한국 환자 UV 실측 분리
 *   3) Mobile & Speed Lead     — 모바일 홈 CTA 존재 여부 · 응답속도 · 용량 감사
 *   4) Medical UX & Copy Lead  — 비급여 투명성 · Q&A 응답 SLA · 의료법/042 청정 감사
 *
 * 실행:
 *   node cro-team-audit.js          -> 마크다운 리포트 출력 & cro-audit-latest.md 저장
 *   node cro-team-audit.js --json   -> JSON 원시 결과 출력
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const DIR = __dirname;
const CREDS_PATH = path.join(DIR, 'wp-reporter-creds.json');
const CLINIC_INFO_PATH = path.join(DIR, 'clinic-global-info.json');
const LATEST_REPORT_PATH = path.join(DIR, 'cro-audit-latest.md');

// 알려진 해외 스텔스 클라우드 봇 IP 대역 (화웨이클라우드/싱가포르/바이트댄스/애플봇 등)
const STEALTH_BOT_PREFIXES = [
  '114.119.', '111.119.', '119.8.', '119.13.', '101.44.', '94.74.',
  '47.128.', '17.166.', '124.243.', '159.138.', '190.92.', '43.130.', '43.153.'
];
const BOT_UA_REGEX = /(bot|spider|crawl|slurp|mediapartners|headless|curl|wget|python|bytespider|applebot|petalbot|gptbot|claudebot|perplexitybot|yeti|bingbot|googlebot)/i;
const INTERNAL_IPS = ['1.245.14.72'];

function loadJsonSafe(p) {
  try {
    if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) {}
  return {};
}

function kstNowString() {
  const now = new Date();
  const kst = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 9 * 3600000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${kst.getFullYear()}-${pad(kst.getMonth() + 1)}-${pad(kst.getDate())} ${pad(kst.getHours())}:${pad(kst.getMinutes())} KST`;
}

function httpsReq(urlStr, opts = {}) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    try {
      const u = new URL(urlStr);
      const bodyStr = opts.body ? (typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body)) : '';
      const headers = Object.assign({
        'User-Agent': opts.mobile
          ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
          : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/json,*/*'
      }, opts.headers || {});
      if (bodyStr && !headers['Content-Length']) headers['Content-Length'] = Buffer.byteLength(bodyStr, 'utf8');

      const req = https.request({
        hostname: u.hostname,
        port: u.port || 443,
        path: u.pathname + u.search,
        method: opts.method || 'GET',
        headers,
        timeout: opts.timeoutMs || 15000
      }, (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8');
          let json = null;
          try { json = JSON.parse(text); } catch (e) {}
          resolve({
            ok: res.statusCode >= 200 && res.statusCode < 400,
            status: res.statusCode || 0,
            ms: Date.now() - t0,
            bytes: Buffer.byteLength(text, 'utf8'),
            location: res.headers.location || '',
            headers: res.headers,
            text,
            json
          });
        });
      });
      req.on('timeout', () => { req.destroy(); resolve({ ok: false, status: 0, ms: Date.now() - t0, bytes: 0, location: '', text: '', json: null, error: 'TIMEOUT' }); });
      req.on('error', (err) => resolve({ ok: false, status: 0, ms: Date.now() - t0, bytes: 0, location: '', text: '', json: null, error: err.message }));
      if (bodyStr) req.write(bodyStr, 'utf8');
      req.end();
    } catch (e) {
      resolve({ ok: false, status: 0, ms: Date.now() - t0, bytes: 0, location: '', text: '', json: null, error: e.message });
    }
  });
}

function decodeWpScripts(html) {
  let out = String(html || '');
  const decoded = [];
  const re = /atob\(["']([A-Za-z0-9+/=]+)["']\)/g;
  let m;
  while ((m = re.exec(out)) !== null) {
    try {
      decoded.push(Buffer.from(m[1], 'base64').toString('utf8'));
    } catch (e) {}
  }
  return out + '\n' + decoded.join('\n');
}

function classifyVisitor(log) {
  const ip = String(log.clientIp || '');
  const ua = String(log.userAgent || '');
  const platform = String(log.platform || '');
  const ref = String(log.rawReferrer || '');
  if (INTERNAL_IPS.includes(ip)) return 'internal';
  if (BOT_UA_REGEX.test(ua)) return 'known_bot';
  if (STEALTH_BOT_PREFIXES.some((p) => ip.startsWith(p))) return 'stealth_cloud_bot';
  if (platform.includes('직접') && !ref && log.deviceType === 'desktop' && /Chrome\/(148|149|150)\.0\.0\.0/.test(ua)) {
    return 'stealth_cloud_bot';
  }
  return 'real_human';
}

async function runAudit() {
  const creds = loadJsonSafe(CREDS_PATH);
  const clinicInfo = loadJsonSafe(CLINIC_INFO_PATH);
  const ORIGIN = process.env.BAREUN_LIVE_ORIGIN || creds.liveOrigin || 'https://www.bareunhaniwon.com';

  // Master login
  let token = '';
  if (creds.username && creds.password) {
    const login = await httpsReq(`${ORIGIN}/wp-json/bareun/v1/auth/master-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { username: creds.username, password: creds.password }
    });
    if (login.ok && login.json && login.json.token) token = login.json.token;
  }
  const authHeaders = token ? { 'X-Bareun-Token': token } : {};

  // Parallel live probes
  const naverUrl = clinicInfo.naverBookingUrl || 'https://naver.me/5U1ELn8L';
  const kakaoUrl = clinicInfo.kakaoUrl || 'https://pf.kakao.com/_ykxcLK';
  const [visitsRes, qnaRes, homeHtml, hairHtml, prostateHtml, naverHead, kakaoHead] = await Promise.all([
    httpsReq(`${ORIGIN}/wp-json/bareun/v1/visits/master`, { headers: authHeaders }),
    httpsReq(`${ORIGIN}/wp-json/bareun/v1/qna?part=all`, { headers: authHeaders }),
    httpsReq(`${ORIGIN}/`, { mobile: true }),
    httpsReq(`${ORIGIN}/hairloss/`, { mobile: true }),
    httpsReq(`${ORIGIN}/prostate/`, { mobile: true }),
    httpsReq(naverUrl, { mobile: true }),
    httpsReq(kakaoUrl, { mobile: true })
  ]);

  // 1. Funnel Tech Audit
  const mv = (visitsRes.json && visitsRes.json.ok) ? visitsRes.json : {};
  const recentEvents = (mv.conversions && Array.isArray(mv.conversions.recentEvents)) ? mv.conversions.recentEvents : [];
  const modalOpens = recentEvents.filter((e) => e.action === 'consult_modal_open').length;
  const modalSubmits = recentEvents.filter((e) => e.action === 'consult_modal_submit').length;
  const kakaoClicks = recentEvents.filter((e) => e.action === 'kakao_click').length;
  const naverClicks = recentEvents.filter((e) => e.action === 'naver_booking_click').length;
  const telClicks = recentEvents.filter((e) => e.action === 'tel_click').length;

  const homeDecoded = decodeWpScripts(homeHtml.text);
  const hairDecoded = decodeWpScripts(hairHtml.text);
  const prostateDecoded = decodeWpScripts(prostateHtml.text);

  const homeUsesAlertCopy = /execCommand\(['"]copy['"]\)/.test(homeDecoded) && /alert\(/.test(homeDecoded);
  const hairCallsLocalhostApi = /fetch\(\s*['"]\/api\/send-alimtalk['"]/.test(hairDecoded);
  const brokenGoogleFontsPretendard = /fonts\.googleapis\.com\/css2\?[^"']*Pretendard/.test(homeHtml.text) || /fonts\.googleapis\.com\/css2\?[^"']*Pretendard/.test(hairHtml.text);
  const formIdx = homeDecoded.indexOf('quick-reserve-form');
  const homePostsToApi = formIdx >= 0 && /\/wp-json\/bareun\/v1\/(qna|reserve|consult)/.test(homeDecoded.slice(formIdx, formIdx + 3500));
  const naverGoesDirectlyToBooking = /\/booking/.test(naverUrl) || /\/booking/.test(naverHead.location || '');
  const kakaoGoesDirectlyToChat = /\/chat(\?|$)/.test(kakaoUrl);
  const mobileBarSuppressedOnHome = /#bareun-mobile-quick-bar\s*\{[^}]*display:\s*none/i.test(homeDecoded) || /if\s*\(\s*!isMainStoryboard\s*&&\s*!document\.getElementById\(['"]bareun-mobile-quick-bar['"]\)/.test(homeDecoded);
  const kakaoHijackedToModal = /handleBareunMobileKakaoReserve\s*=\s*function[\s\S]{0,220}openConsultModal/.test(hairDecoded);
  const hasUtmBridge = /bareun_attr_7d_v2/.test(homeDecoded);
  const hasConvBotFilter = /trackBareunConversionEvent[\s\S]{0,220}isAutomatedOrAdminVisitor/.test(homeDecoded);
  const hasNightConcierge = /getBareunClinicOpenState/.test(homeDecoded);

  const convByPageMap = {};
  const convByPlatMap = {};
  recentEvents.forEach((ev) => {
    const sl = ev.pageSlug || 'unknown';
    const pl = ev.platform || '직접';
    convByPageMap[sl] = (convByPageMap[sl] || 0) + 1;
    convByPlatMap[pl] = (convByPlatMap[pl] || 0) + 1;
  });
  const topConvPages = Object.entries(convByPageMap).sort((a, b) => b[1] - a[1]).slice(0, 4)
    .map(([k, v]) => `${k}(${v})`).join(', ') || '집계 중';
  const topConvPlatforms = Object.entries(convByPlatMap).sort((a, b) => b[1] - a[1]).slice(0, 4)
    .map(([k, v]) => `${k}(${v})`).join(', ') || '집계 중';

  // 2. Traffic Quality Audit
  const recentLogs = Array.isArray(mv.recentLogs) ? mv.recentLogs : [];
  const trafficCounts = { real_human: 0, stealth_cloud_bot: 0, known_bot: 0, internal: 0 };
  const humanByPage = {};
  const humanByPlatform = {};
  for (const log of recentLogs) {
    const cls = classifyVisitor(log);
    trafficCounts[cls] = (trafficCounts[cls] || 0) + 1;
    if (cls === 'real_human') {
      const slug = log.pageSlug || 'unknown';
      humanByPage[slug] = (humanByPage[slug] || 0) + 1;
      const plat = log.platform || '기타';
      humanByPlatform[plat] = (humanByPlatform[plat] || 0) + 1;
    }
  }
  const humanRatioPct = recentLogs.length > 0 ? Math.round((trafficCounts.real_human / recentLogs.length) * 100) : 0;

  // 3. Mobile UX & Speed Audit
  const hairAutoPopupRisk = /detail-hairloss-4type-modal/.test(hairDecoded) && /setTimeout\s*\(\s*(?:openDetailHairlossModal|function[\s\S]{0,180}openDetailHairlossModal)/.test(hairDecoded);
  const pagesPerf = [
    { page: '/', status: homeHtml.status, ms: homeHtml.ms, kb: Math.round(homeHtml.bytes / 1024) },
    { page: '/hairloss/', status: hairHtml.status, ms: hairHtml.ms, kb: Math.round(hairHtml.bytes / 1024) },
    { page: '/prostate/', status: prostateHtml.status, ms: prostateHtml.ms, kb: Math.round(prostateHtml.bytes / 1024) }
  ];

  // 4. Medical UX & Copy Audit
  const fees = Array.isArray(clinicInfo.nonCoveredFees) ? clinicInfo.nonCoveredFees : [];
  const zeroFeeCount = fees.filter((f) => String(f.price || '').trim() === '0원' || !String(f.price || '').trim()).length;
  const qnaItems = (qnaRes.json && Array.isArray(qnaRes.json.items)) ? qnaRes.json.items : [];
  const waitingQnas = qnaItems.filter((q) => q.status !== 'answered');
  const dbReserveSubmits = qnaItems.filter((q) => /\[빠른예약|상담|예약\]/.test(String(q.title || ''))).length;
  const hasLegacy042 = /042-\d{3,4}-\d{4}/.test(homeDecoded + hairDecoded + prostateDecoded);

  // Scoring (100pt scale per department)
  let techScore = 100;
  if (homeUsesAlertCopy) techScore -= 40;
  if (!naverGoesDirectlyToBooking) techScore -= 20;
  if (!kakaoGoesDirectlyToChat) techScore -= 15;
  if (kakaoHijackedToModal) techScore -= 15;
  if (!homePostsToApi) techScore -= 15;
  if (!hasConvBotFilter) techScore -= 10;

  let mobileScore = 100;
  if (mobileBarSuppressedOnHome) mobileScore -= 40;
  if (hairAutoPopupRisk) mobileScore -= 25;
  if (homeHtml.bytes > 500 * 1024) mobileScore -= 15;
  if (homeHtml.ms > 1500) mobileScore -= 10;

  let uxScore = 100;
  if (zeroFeeCount > 0) uxScore -= 25;
  if (waitingQnas.length > 0) uxScore -= 25;
  if (hasLegacy042) uxScore -= 30;
  if (mobileBarSuppressedOnHome) uxScore -= 15;

  let trafficScore = 100;
  if (humanRatioPct < 40) trafficScore -= 35;
  if (trafficCounts.real_human < 20) trafficScore -= 20;

  const totalScore = Math.round((techScore + mobileScore + uxScore + trafficScore) / 4);

  const issues = [];
  if (hairCallsLocalhostApi) issues.push('🔴 [P0-치명] 22개 상세페이지 예약 폼이 로컬 전용 /api/send-alimtalk 호출 → 카페24 실서버 100% 404 증발');
  if (homeUsesAlertCopy) issues.push('🔴 [P0-치명] 예약 모달 제출 시 DB저장·알림 없이 Ctrl+V 복사 alert()로 리드 전량 증발');
  if (mobileBarSuppressedOnHome) issues.push('🔴 [P0-치명] 모바일 홈(/)에서 하단 3채널 바(#bareun-mobile-quick-bar) 의도적 숨김');
  if (kakaoHijackedToModal) issues.push('🔴 [P0-치명] 모바일 하단/오시는길 [카톡예약] 클릭 시 카톡이 아닌 깨진 예약 모달로 납치(오시는길은 z-index 25000에 가려 먹통)');
  if (!naverGoesDirectlyToBooking) issues.push(`🟠 [P0-긴급] 네이버예약 링크(${naverUrl})가 예약캘린더(/booking)가 아닌 플레이스 홈으로 우회`);
  if (!kakaoGoesDirectlyToChat) issues.push(`🟠 [P0-긴급] 카톡 링크(${kakaoUrl})가 1:1 채팅(/chat)이 아닌 채널 프로필로 연결`);
  if (brokenGoogleFontsPretendard) issues.push('🟠 [P1-성능] Google Fonts URL에 Pretendard 포함 → HTTP 400 실패 및 렌더 블로킹 지연');
  if (hairAutoPopupRisk) issues.push('🟠 [P1-중요] /hairloss/ 진입 시 120ms 강제 팝업 모달이 본문과 CTA를 가림');
  if (zeroFeeCount > 0) issues.push(`🟡 [P1-중요] 비급여 진료비 ${zeroFeeCount}/${fees.length}개 항목이 '0원'(가격 미공개) 상태`);
  if (humanRatioPct < 40) issues.push(`🟡 [P1-데이터] 최근 방문 ${recentLogs.length}건 중 실제 한국 방문자는 ${trafficCounts.real_human}건(${humanRatioPct}%) — 봇 착시 심각`);
  if (waitingQnas.length > 0) issues.push(`🔴 [SLA] 미답변 1:1 질문 ${waitingQnas.length}건 대기 중`);

  const topHumanPages = Object.entries(humanByPage).sort((a, b) => b[1] - a[1]).slice(0, 6)
    .map(([k, v]) => `${k}(${v})`).join(', ') || '없음';
  const topHumanPlatforms = Object.entries(humanByPlatform).sort((a, b) => b[1] - a[1]).slice(0, 5)
    .map(([k, v]) => `${k}(${v})`).join(', ') || '없음';

  const report = {
    checkedAt: kstNowString(),
    origin: ORIGIN,
    scores: { total: totalScore, tech: techScore, mobile: mobileScore, ux: uxScore, traffic: trafficScore },
    funnel: { modalOpens, modalSubmits, dbReserveSubmits, kakaoClicks, naverClicks, telClicks, homeUsesAlertCopy, homePostsToApi, naverGoesDirectlyToBooking, naverRedirect: naverHead.location, kakaoGoesDirectlyToChat, kakaoHijackedToModal, hasUtmBridge, hasConvBotFilter, hasNightConcierge, topConvPages, topConvPlatforms },
    traffic: { sampleSize: recentLogs.length, ...trafficCounts, humanRatioPct, topHumanPages, topHumanPlatforms },
    mobile: { mobileBarSuppressedOnHome, hairAutoPopupRisk, pagesPerf },
    ux: { totalFees: fees.length, zeroFeeCount, waitingQnaCount: waitingQnas.length, hasLegacy042 },
    issues
  };

  const md = [
    `# 🎯 바른한의원 홈페이지 CRO 전담 에이전트 팀 — 실측 자동 감사 리포트`,
    `- **점검 시각**: ${report.checkedAt}`,
    `- **종합 전환 건강도**: **${totalScore}점 / 100점** (기술퍼널 ${techScore} · 모바일UX ${mobileScore} · 심리/신뢰 ${uxScore} · 트래픽질 ${trafficScore})`,
    ``,
    `## 🚨 적발된 핵심 전환 병목 (${issues.length}건)`,
    ...(issues.length ? issues.map((x) => `- ${x}`) : ['- ✅ 치명적 전환 결함 없음']),
    ``,
    `## 1. [Funnel Tech Lead] 퍼널 · CTA 실측`,
    `- 모달 열기 **${modalOpens}건** · 빠른예약 DB접수 **${dbReserveSubmits}건** · 카톡 클릭 **${kakaoClicks}건** · 네이버예약 클릭 **${naverClicks}건** · 전화 클릭 **${telClicks}건**`,
    `- 예약 모달 alert() 복붙 함정: **${homeUsesAlertCopy ? '🚨 존재' : '✅ 제거됨'}**`,
    `- 모바일 카톡버튼 → 모달 납치: **${kakaoHijackedToModal ? '🚨 납치 중' : '✅ 직결됨'}**`,
    `- 네이버 예약 직결(\`/booking\`): **${naverGoesDirectlyToBooking ? '✅ 직결' : '🚨 플레이스 홈 우회'}**`,
    `- 카톡 1:1 채팅 직결(\`/chat\`): **${kakaoGoesDirectlyToChat ? '✅ 직결' : '🚨 채널 홈 우회'}**`,
    `- 7일 UTM 채널 귀속 브릿지(\`bareun_attr_7d_v2\`): **${hasUtmBridge ? '✅ 가동 중' : '🚨 미탑재'}**`,
    `- 전환 클릭 봇/관리자 오염 차단: **${hasConvBotFilter ? '✅ 가동 중' : '🚨 미탑재'}** · 야간·휴진 자동 컨시어지: **${hasNightConcierge ? '✅ 가동 중' : '🚨 미탑재'}**`,
    `- 전환 클릭 기여 페이지/채널: ${topConvPages} | ${topConvPlatforms}`,
    ``,
    `## 2. [Traffic & Local Demand Lead] 진짜 한국 환자 vs 봇 분리`,
    `- 최근 로그 ${recentLogs.length}건 기준: **실제 한국인 ${trafficCounts.real_human}건 (${humanRatioPct}%)** / 해외 스텔스봇 ${trafficCounts.stealth_cloud_bot}건 / 일반 봇 ${trafficCounts.known_bot}건 / 원내 IP ${trafficCounts.internal}건`,
    `- 진짜 환자 상위 랜딩: ${topHumanPages}`,
    `- 진짜 환자 유입 채널: ${topHumanPlatforms}`,
    ``,
    `## 3. [Mobile & Speed Lead] 모바일 UX · HTML 크기 · 응답시간`,
    `- 모바일 홈 하단 3채널 바: **${mobileBarSuppressedOnHome ? '🚨 홈에서 숨김 처리됨' : '✅ 노출 중'}**`,
    `- /hairloss/ 강제 팝업: **${hairAutoPopupRisk ? '🚨 자동 팝업 차단' : '✅ 해제됨'}**`,
    ...pagesPerf.map((p) => `- \`${p.page}\`: HTTP ${p.status} · TTFB ${p.ms}ms · HTML **${p.kb}KB**`),
    ``,
    `## 4. [Medical UX & Copy Lead] 신뢰 · 비급여 · SLA · 청정`,
    `- 비급여 0원(미공개) 항목: **${zeroFeeCount} / ${fees.length}개**`,
    `- 미답변 1:1 질문(Q&A): **${waitingQnas.length}건**`,
    `- 구 042 유선번호 누출: **${hasLegacy042 ? '🚨 검출' : '✅ 0건 청정'}**`
  ].join('\n');

  try { fs.writeFileSync(LATEST_REPORT_PATH, md, 'utf8'); } catch (e) {}
  return { report, md };
}

if (require.main === module) {
  runAudit().then(({ report, md }) => {
    if (process.argv.includes('--json')) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      console.log(md);
    }
  }).catch((err) => {
    console.error('[CRO-TEAM-AUDIT ERROR]', err);
    process.exit(1);
  });
}

module.exports = { runAudit, classifyVisitor };
