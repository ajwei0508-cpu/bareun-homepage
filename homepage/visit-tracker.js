/**
 * ============================================================================
 * 📊 BAREUN KOREAN MEDICINE — VISITOR COUNTER (CONSUMER 2-METRIC / MASTER FULL)
 * 📍 GLOBAL LOCATION · GREETING · 4-APP AUTO-NAVIGATION · NON-COVERED FEES
 * 📱 MOBILE 3-CHANNEL QUICK RESERVATION BAR (전화 · 카톡 · 네이버예약 ONLY)
 * ============================================================================
 */
(function () {
  if (window.__BAREUN_VISIT_TRACKER_LOADED__) return;
  window.__BAREUN_VISIT_TRACKER_LOADED__ = true;

  // Skip Studio editor environment
  const pathLower = (window.location.pathname || '').toLowerCase();
  const isStudioEditor =
    pathLower.includes('detail-pages-editor') ||
    pathLower.includes('custom-studio');

  const TOKEN_KEY = 'bareun_member_token_v5';
  const VISITOR_ID_KEY = 'bareun_visitor_uid_v2';
  const LOCAL_CACHE_KEY = 'bareun_visit_public_cache_v3';

  let latestStats = null;
  let isMasterAuthenticated = false;
  let activeLocationTab = 'location';
  let activeMasterTab = 'overview';
  let healthReportCache = null;
  let healthReportLoading = false;
  const ATTR_SESSION_KEY = 'bareun_session_attr_v2';
  const ATTR_7D_KEY = 'bareun_attr_7d_v2';
  const ATTR_7D_TTL_MS = 7 * 24 * 60 * 60 * 1000;

  let sessionAttribution = {
    referrer: '',
    landingSearch: '',
    landingSlug: '',
    aiHint: '',
    platform: '',
    aiEngine: '',
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    utmContent: '',
    utmTerm: '',
    capturedAt: 0
  };

  function isSelfHostRef(ref) {
    if (!ref) return false;
    const low = String(ref).toLowerCase();
    return (
      low.includes('bareunhaniwon.com') ||
      low.includes('localhost') ||
      low.includes('127.0.0.1')
    );
  }

  function detectAttrPlatformAndAi(ref, lsearch, landingSlug) {
    const lowRef = String(ref || '').toLowerCase();
    const lowSearch = String(lsearch || '').toLowerCase();
    const ua = String(navigator.userAgent || '').toLowerCase();
    let params = null;
    try {
      params = new URLSearchParams(lsearch || '');
    } catch (e) {
      params = null;
    }
    const getP = (k) => (params ? String(params.get(k) || '').trim() : '');
    const utmSource = getP('utm_source').toLowerCase();
    const utmMedium = getP('utm_medium').toLowerCase();
    const utmCampaign = getP('utm_campaign');
    const utmContent = getP('utm_content');
    const utmTerm = getP('utm_term') || getP('bk_query') || getP('query') || getP('q');

    const aiHay = lowRef + ' ' + utmSource + ' ' + utmMedium + ' ' + lowSearch;
    let aiHint = '';
    let aiEngine = '';
    if (aiHay.includes('chatgpt.com') || aiHay.includes('chat.openai.com') || aiHay.includes('searchgpt') || utmSource === 'chatgpt') {
      aiHint = 'chatgpt.com'; aiEngine = 'ChatGPT (OpenAI)';
    } else if (aiHay.includes('perplexity.ai') || utmSource === 'perplexity') {
      aiHint = 'perplexity.ai'; aiEngine = 'Perplexity AI';
    } else if (aiHay.includes('gemini.google.com') || aiHay.includes('bard.google.com') || utmSource === 'gemini') {
      aiHint = 'gemini.google.com'; aiEngine = 'Google Gemini';
    } else if (aiHay.includes('claude.ai') || utmSource === 'claude') {
      aiHint = 'claude.ai'; aiEngine = 'Claude AI';
    } else if (aiHay.includes('copilot.microsoft.com') || aiHay.includes('edgeservices.bing.com') || utmSource === 'copilot') {
      aiHint = 'copilot.microsoft.com'; aiEngine = 'Microsoft Copilot';
    } else if (aiHay.includes('cue.search.naver.com') || aiHay.includes('clova-x.naver.com')) {
      aiHint = 'cue.search.naver.com'; aiEngine = '네이버 Cue: · CLOVA X';
    } else if (aiHay.includes('wrtn.ai') || utmSource === 'wrtn') {
      aiHint = 'wrtn.ai'; aiEngine = '뤼튼 (Wrtn AI)';
    } else if (aiHay.includes('getliner.com') || aiHay.includes('liner.ai') || utmSource === 'liner') {
      aiHint = 'getliner.com'; aiEngine = '라이너 (Liner AI)';
    } else if (aiHay.includes('grok.com') || aiHay.includes('x.ai') || utmSource === 'grok') {
      aiHint = 'grok.com'; aiEngine = 'Grok (xAI)';
    }

    let basePlat = '';
    if (aiEngine) {
      basePlat = '🤖 GEO AI 검색';
    } else if (utmSource === 'naver_blog' || utmSource === 'naver_cafe' || lowRef.includes('blog.naver.') || lowRef.includes('cafe.naver.') || lowRef.includes('in.naver.') || lowRef.includes('post.naver.')) {
      basePlat = '📝 네이버 블로그 · 카페';
    } else if (utmSource === 'naver_place' || utmSource === 'naver_map' || lowRef.includes('place.naver.') || lowRef.includes('map.naver.') || lowRef.includes('naver.me') || lowRef.includes('booking.naver.')) {
      basePlat = '📍 네이버 플레이스 · 지도';
    } else if (utmSource === 'naver' || lowRef.includes('naver.')) {
      basePlat = '🟢 네이버 통합검색';
    } else if (ua.includes('naver(inapp')) {
      basePlat = '📱 네이버 앱 (인앱·피드)';
    } else if (utmSource === 'youtube' || lowRef.includes('youtube.') || lowRef.includes('youtu.be')) {
      basePlat = '▶️ 유튜브';
    } else if (utmSource === 'threads' || lowRef.includes('threads.')) {
      basePlat = '🧵 스레드 (Threads)';
    } else if (utmSource === 'instagram' || lowRef.includes('instagram.')) {
      basePlat = '📸 인스타그램';
    } else if (utmSource === 'daangn' || utmSource === 'karrot' || lowRef.includes('daangn.') || lowRef.includes('karrot')) {
      basePlat = '🥕 당근 · 지역커뮤니티';
    } else if (utmSource === 'kakao' || utmSource === 'kakaotalk' || ua.includes('kakaotalk') || lowRef.includes('kakao.')) {
      basePlat = '💬 카카오톡 채팅 · 채널';
    } else if (utmSource === 'google' || lowRef.includes('google.')) {
      basePlat = '🔍 구글 검색';
    } else if (utmSource) {
      basePlat = '🌐 캠페인(' + utmSource + ')';
    } else if (lowRef && !isSelfHostRef(lowRef)) {
      basePlat = '🌐 외부 웹사이트 링크';
    }

    let fullPlatform = basePlat;
    const tagParts = [utmCampaign, utmContent].filter(Boolean);
    if (basePlat && tagParts.length > 0) {
      fullPlatform = basePlat + ' [' + tagParts.join(' / ') + ']';
    } else if (basePlat && landingSlug && landingSlug !== 'home') {
      fullPlatform = basePlat + ' (착지:/' + landingSlug + '/)';
    } else if (!basePlat && landingSlug && landingSlug !== 'home') {
      fullPlatform = '🔗 직접 접속 (착지:/' + landingSlug + '/)';
    }
    if (fullPlatform.length > 110) fullPlatform = fullPlatform.slice(0, 107) + '...';

    return {
      aiHint,
      aiEngine,
      platform: fullPlatform,
      utmSource,
      utmMedium,
      utmCampaign,
      utmContent,
      utmTerm
    };
  }

  function loadStoredAttribution() {
    const now = Date.now();
    try {
      const sRaw = sessionStorage.getItem(ATTR_SESSION_KEY);
      if (sRaw) {
        const sObj = JSON.parse(sRaw);
        if (sObj && (sObj.utmSource || sObj.referrer || sObj.platform)) return sObj;
      }
    } catch (e) {}
    try {
      const lRaw = localStorage.getItem(ATTR_7D_KEY);
      if (lRaw) {
        const lObj = JSON.parse(lRaw);
        if (lObj && (!lObj.capturedAt || (now - Number(lObj.capturedAt)) <= ATTR_7D_TTL_MS)) {
          return lObj;
        }
      }
    } catch (e) {}
    return null;
  }

  function saveStoredAttribution(obj) {
    try { sessionStorage.setItem(ATTR_SESSION_KEY, JSON.stringify(obj)); } catch (e) {}
    try { localStorage.setItem(ATTR_7D_KEY, JSON.stringify(obj)); } catch (e) {}
  }

  function initSessionAttribution() {
    const rawRef = document.referrer || '';
    const extRef = isSelfHostRef(rawRef) ? '' : rawRef;
    const lsearch = window.location.search || '';
    const slug = detectPageSlug();
    const parsed = detectAttrPlatformAndAi(extRef, lsearch, slug);
    const hasFreshTouch = Boolean(parsed.utmSource || parsed.utmCampaign || parsed.utmContent || parsed.aiHint || extRef);
    const stored = loadStoredAttribution();

    if (hasFreshTouch || !stored) {
      sessionAttribution = {
        referrer: extRef,
        landingSearch: lsearch,
        landingSlug: slug,
        aiHint: parsed.aiHint,
        platform: parsed.platform,
        aiEngine: parsed.aiEngine,
        utmSource: parsed.utmSource,
        utmMedium: parsed.utmMedium,
        utmCampaign: parsed.utmCampaign,
        utmContent: parsed.utmContent,
        utmTerm: parsed.utmTerm,
        capturedAt: Date.now()
      };
      saveStoredAttribution(sessionAttribution);
    } else {
      sessionAttribution = Object.assign({}, sessionAttribution, stored);
      saveStoredAttribution(sessionAttribution);
    }
  }
  initSessionAttribution();
  window.getBareunSessionAttribution = function () {
    return Object.assign({}, sessionAttribution);
  };

  function trackBareunConversionEvent(action) {
    if (isStudioEditor || !action || isAutomatedOrAdminVisitor()) return;
    const slug = detectPageSlug();
    const curRef = isSelfHostRef(document.referrer) ? '' : (document.referrer || '');
    const payload = JSON.stringify({
      action: action,
      pageSlug: slug,
      deviceType: detectDeviceType(),
      referrer: sessionAttribution.referrer || curRef || '',
      landingSearch: sessionAttribution.landingSearch || window.location.search || '',
      aiHint: sessionAttribution.aiHint || '',
      sessionPlatform: sessionAttribution.platform || '',
      sessionAiEngine: sessionAttribution.aiEngine || ''
    });

    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon('/wp-json/bareun/v1/visits/event?_t=' + Date.now(), blob);
      } else {
        fetch('/wp-json/bareun/v1/visits/event?_t=' + Date.now(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true
        }).catch(function () {});
      }
    } catch (e) {}

    // Fire Stage-2 GA4 custom conversion event if gtag is loaded
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'clinic_conversion_click', {
          conversion_action: action,
          page_slug: slug,
          landing_slug: sessionAttribution.landingSlug || slug,
          utm_source: sessionAttribution.utmSource || 'direct',
          utm_medium: sessionAttribution.utmMedium || 'none',
          utm_campaign: sessionAttribution.utmCampaign || 'none',
          utm_content: sessionAttribution.utmContent || 'none',
          attribution_label: sessionAttribution.platform || 'direct',
          ai_engine: sessionAttribution.aiHint || 'none'
        });
      }
    } catch (e) {}
  }
  window.trackBareunConversionEvent = trackBareunConversionEvent;

  const DEFAULT_CLINIC_INFO = {
    clinicName: '바른한의원 대전본점',
    directorName: '안정위',
    directorTitle: '대표원장',
    businessRegNo: '211-91-10479',
    greetingEyebrow: "DIRECTOR'S WARM GREETING · 대표원장 환영 인사말",
    greetingTitle: '먼 길 찾아주시는 소중한 발걸음, 내 가족을 돌보는 정직한 마음으로 맞이합니다',
    greetingBody: '바른한의원 대전본점을 찾아주셔서 진심으로 감사합니다. 통증과 불편함 너머의 일상까지 깊이 경청하며, 제 가족과 아이에게 직접 처방·시술하는 검증된 치료만으로 한 분 한 분 정성껏 진료하겠습니다.',
    greetingSign: '바른한의원 대전본점 대표원장 안정위 배상',
    phone: '010-5631-1275',
    kakaoUrl: 'https://pf.kakao.com/_ykxcLK/chat',
    naverBookingUrl: 'https://m.place.naver.com/hospital/70885113/booking',
    address: '대전광역시 대덕구 비래동로7번길 1, 2층 (비래동, 바른한의원 대전본점)',
    shortAddress: '대전 대덕구 비래동로7번길 1, 2층',
    postalCode: '34417',
    lat: 36.354682,
    lng: 127.4492455,
    hours: [
      { day: '평일 (월 ~ 금)', time: '09:00 ~ 19:00', note: '초진·재진 예약 우선 진료' },
      { day: '토요일 · 공휴일', time: '09:00 ~ 14:00', note: '점심시간 없이 연속 진료' },
      { day: '점심시간 (평일)', time: '13:00 ~ 14:00', note: '토요일·공휴일 점심시간 없음' },
      { day: '정기 휴진', time: '매주 일요일 휴진', note: '임시 휴진 시 상단 배너 사전 공지' }
    ],
    holidayNotice: {
      enabled: false,
      badge: '진료 안내',
      text: '평일 09:00~19:00 · 토요일/공휴일 09:00~14:00(점심시간 없이 연속 진료) · 매주 일요일 정기 휴진'
    },
    parkingGuide: '건물 전용 주차 공간 및 비래동로7번길 인근 노상·공영 주차 무료 이용 가능 (초진·거동 불편 환자분은 내원 전 전화 주시면 가장 편한 주차 위치를 바로 안내해 드립니다.)',
    transitGuide: '대전 복합터미널 차량 7분 거리 · 비래동 행정복지센터 및 비래삼호아파트 인근 도보 3분 (비래동로7번길 1, 2층)',
    nonCoveredUpdatedDate: '2026-12-15',
    nonCoveredFees: [
      { category: '추나요법', name: '비급여 체형·턱관절 교정 추나요법', spec: '1회 기준 (건보 연 20회 초과/비급여 대상)', price: '30,000원 ~ 50,000원', note: '연간 20회 이내 단순·복잡추나는 건강보험 급여 적용' },
      { category: '약침 시술', name: '정제 약침 (근골격·신경감압·면역)', spec: '1회 / 부위·용량별', price: '10,000원 ~ 30,000원', note: '시술 부위 및 정제 약침 성분에 따라 차등' },
      { category: '특수 약침·매선', name: '모낭재생 · 산삼비만 · 한방 리프팅 약침/매선', spec: '1회 / 집중 시술', price: '30,000원 ~ 150,000원', note: '두피·체형·윤곽 시술 범위 및 매선 수량별' },
      { category: '맞춤 탕약', name: '체질 맞춤 치료·보양 한약 (통증·소화·면역·전립선)', spec: '15일분 ~ 1개월분 (원내 직탕)', price: '220,000원 ~ 450,000원', note: '식약처 인증 GMP 한약재 · 녹용 등급 추가 시 변동' },
      { category: '특화 한약', name: '바른 소아 키성장 · 성조숙증 맞춤 한약', spec: '1개월분', price: '350,000원 ~ 550,000원', note: '초음파 성장판·체성분 분석 및 녹용 배합별' },
      { category: '특화 한약', name: '식욕ZERO 체지방 분해 다이어트 한약', spec: '1개월 프로그램', price: '250,000원 ~ 450,000원', note: '대사 단계 및 체성분 맞춤 1:1 단독 처방' },
      { category: '명품 환제', name: '식약처 CITES 인증 정품 사향 황제공진단', spec: '10환 / 30환', price: '500,000원 ~ 1,500,000원', note: '천연 사향·원용 분골 함량 및 환수별 차등' },
      { category: '제증명 수수료', name: '일반진단서 / 진료확인서·소견서 / 진료기록사본', spec: '1통 기준', price: '1,000원 ~ 20,000원', note: '보건복지부 의료기관 제증명수수료 기준 준수' }
    ]
  };

  function mergeClinicInfo(src) {
    const base = Object.assign({}, DEFAULT_CLINIC_INFO, window.CLINIC_TEMPLATE_CONFIG || {});
    if (!src || typeof src !== 'object') return base;
    const next = Object.assign({}, base, src);
    if (!Array.isArray(next.hours) || next.hours.length === 0) next.hours = base.hours;
    if (!Array.isArray(next.nonCoveredFees) || next.nonCoveredFees.length === 0) next.nonCoveredFees = base.nonCoveredFees;
    if (!next.holidayNotice || typeof next.holidayNotice !== 'object') next.holidayNotice = base.holidayNotice;
    return next;
  }

  let clinicInfo = mergeClinicInfo(null);

  /**
   * Consumer baseline contains ONLY Today & Cumulative counts.
   * Zero detailed logs, page rankings, device breakdowns, or passwords in client code.
   */
  function buildClientBaselineStats() {
    try {
      const cached = localStorage.getItem(LOCAL_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.ok && typeof parsed.totalPv === 'number') {
          return {
            ok: true,
            isMaster: false,
            todayPv: Number(parsed.todayPv) || 65,
            totalPv: Number(parsed.totalPv) || 15738,
            serverTime: parsed.serverTime || ''
          };
        }
      }
    } catch (e) {}

    const now = new Date();
    return {
      ok: true,
      isMaster: false,
      todayPv: 65,
      totalPv: 15738,
      serverTime: now.toISOString().slice(0, 19).replace('T', ' ')
    };
  }

  latestStats = buildClientBaselineStats();

  function getVisitorId() {
    try {
      let vid = localStorage.getItem(VISITOR_ID_KEY);
      if (!vid) {
        vid = 'v_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(VISITOR_ID_KEY, vid);
      }
      return vid;
    } catch (e) {
      return 'v_anon_' + Math.floor(Math.random() * 100000);
    }
  }

  function getAuthToken() {
    try {
      return localStorage.getItem(TOKEN_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  function setAuthToken(tok) {
    try {
      if (tok) localStorage.setItem(TOKEN_KEY, tok);
      else localStorage.removeItem(TOKEN_KEY);
    } catch (e) {}
  }

  function isWordPressLivePath() {
    const p = window.location.pathname || '/';
    return !/\.html$/i.test(p) && p !== '/index.html' && p !== '/story-3d.html';
  }

  function getLocationPageHref() {
    return isWordPressLivePath() ? '/location/' : 'location.html';
  }

  function detectPageSlug() {
    const rawPath = (window.location.pathname || '/').replace(/\/+$/, '');
    const lastSeg = rawPath.split('/').pop() || 'home';
    const clean = lastSeg.replace(/\.html$/i, '').toLowerCase();
    if (!clean || clean === 'index' || clean === 'story-3d' || clean === '46-2') return 'home';
    if (clean === 'gongjindan-2') return 'gongjindan';
    return clean;
  }

  function detectDeviceType() {
    const w = window.innerWidth || 1280;
    if (w <= 768) return 'mobile';
    if (w <= 1024) return 'tablet';
    return 'desktop';
  }

  function fmtNum(n) {
    const num = Number(n) || 0;
    return num.toLocaleString('ko-KR');
  }

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showBareunToast(msg) {
    let el = document.getElementById('bareun-global-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'bareun-global-toast';
      el.style.cssText =
        'position:fixed;left:50%;bottom:84px;transform:translateX(-50%) translateY(10px);z-index:32000;' +
        'background:#171614;color:#FEF08A;border:1px solid #C5A059;padding:11px 18px;border-radius:999px;' +
        'font-family:Pretendard,-apple-system,sans-serif;font-size:13px;font-weight:800;' +
        'box-shadow:0 14px 32px rgba(0,0,0,0.38);opacity:0;pointer-events:none;transition:all 0.25s ease;' +
        'max-width:92vw;text-align:center;word-break:keep-all;';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    el.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(el.__hideTimer);
    el.__hideTimer = setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-50%) translateY(10px)';
    }, 2800);
  }

  /**
   * 4-App Individual Auto-Navigation Launcher (네이버지도 · 구글지도 · 티맵 · 카카오맵)
   */
  window.launchBareunMapNav = function (provider) {
    const navActMap = { naver: 'nav_naver', google: 'nav_google', tmap: 'nav_tmap', kakao: 'nav_kakao' };
    if (navActMap[provider]) trackBareunConversionEvent(navActMap[provider]);
    const lat = Number(clinicInfo.lat) || 36.354682;
    const lng = Number(clinicInfo.lng) || 127.4492455;
    const name = clinicInfo.clinicName || '바른한의원 대전본점';
    const addr = clinicInfo.address || '대전광역시 대덕구 비래동로7번길 1, 2층';
    const encName = encodeURIComponent(name);
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');

    if (provider === 'naver') {
      const webUrl = 'https://map.naver.com/p/entry/place/70885113';
      if (isMobile) {
        const appUrl = 'nmap://route/car?dlat=' + lat + '&dlng=' + lng + '&dname=' + encName + '&appname=com.bareunhaniwon.web';
        const startedAt = Date.now();
        window.location.href = appUrl;
        setTimeout(function () {
          if (!document.hidden && Date.now() - startedAt < 2200) {
            window.open(webUrl, '_blank', 'noopener,noreferrer');
          }
        }, 1350);
      } else {
        window.open(webUrl, '_blank', 'noopener,noreferrer');
      }
      return;
    }

    if (provider === 'google') {
      const googleQuery = encodeURIComponent(name + ' ' + (clinicInfo.shortAddress || '대전 대덕구 비래동로7번길 1'));
      const googleUrl = 'https://www.google.com/maps/search/?api=1&query=' + googleQuery;
      window.open(googleUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    if (provider === 'tmap') {
      if (isMobile) {
        const tmapUrl = 'tmap://route?goalname=' + encName + '&goalx=' + lng + '&goaly=' + lat;
        const startedAt = Date.now();
        window.location.href = tmapUrl;
        setTimeout(function () {
          if (!document.hidden && Date.now() - startedAt < 2200) {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(addr).catch(function () {});
            }
            showBareunToast('티맵 앱이 설치되어 있지 않아 도로명 주소를 복사했습니다.');
          }
        }, 1400);
      } else {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).catch(function () {});
        }
        showBareunToast('티맵(모바일 전용)용 도로명 주소가 복사되었습니다! PC 경로 안내를 함께 엽니다.');
        window.open('https://map.kakao.com/link/to/' + encName + ',' + lat + ',' + lng, '_blank', 'noopener,noreferrer');
      }
      return;
    }

    if (provider === 'kakao') {
      const kakaoUrl = 'https://map.kakao.com/link/to/' + encName + ',' + lat + ',' + lng;
      window.open(kakaoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  window.copyBareunClinicAddress = function (btnEl) {
    const addr = clinicInfo.address || '대전광역시 대덕구 비래동로7번길 1, 2층';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).then(function () {
        showBareunToast('✅ 도로명 주소가 클립보드에 복사되었습니다.');
        if (btnEl) {
          const orig = btnEl.textContent;
          btnEl.textContent = '✅ 주소 복사 완료!';
          setTimeout(function () { btnEl.textContent = orig; }, 1800);
        }
      }).catch(function () {
        window.prompt('아래 도로명 주소를 복사해 주세요:', addr);
      });
    } else {
      window.prompt('아래 도로명 주소를 복사해 주세요:', addr);
    }
  };

  window.handleBareunMobileKakaoReserve = function () { return true; };

  function injectAnalyticsStyles() {
    if (document.getElementById('bareun-visit-analytics-styles')) return;
    const style = document.createElement('style');
    style.id = 'bareun-visit-analytics-styles';
    style.textContent = `
      /* TOP HEADER & FLOATING LIVE VISIT COUNTER PILL */
      .bareun-visit-pill-btn {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 7px 13px;
        border-radius: 999px;
        background: linear-gradient(135deg, #171614 0%, #2D5A43 100%) !important;
        border: 1px solid rgba(110, 231, 183, 0.55) !important;
        color: #FFFFFF !important;
        font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: -0.01em;
        cursor: pointer;
        white-space: nowrap;
        box-shadow: 0 6px 18px rgba(23, 22, 20, 0.22);
        transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        text-decoration: none !important;
        line-height: 1.2;
      }
      .bareun-visit-pill-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 24px rgba(45, 90, 67, 0.38);
        border-color: #FEF08A !important;
      }
      .bareun-loc-pill-btn {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 7px 12px;
        border-radius: 999px;
        background: #FFFFFF !important;
        border: 1px solid rgba(74, 53, 37, 0.22) !important;
        color: #171614 !important;
        font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        white-space: nowrap;
        box-shadow: 0 4px 12px rgba(23, 22, 20, 0.08);
        transition: all 0.2s ease;
        text-decoration: none !important;
        line-height: 1.2;
      }
      .bareun-loc-pill-btn:hover {
        border-color: #2D5A43 !important;
        color: #2D5A43 !important;
        transform: translateY(-1px);
      }
      .bareun-legal-utility-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 10px;
      }
      .bareun-legal-util-btn {
        appearance: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 6px 12px;
        border-radius: 999px;
        background: #FFFFFF;
        border: 1px solid rgba(74, 53, 37, 0.2);
        color: #2D5A43;
        font-family: 'Pretendard', -apple-system, sans-serif;
        font-size: 11.5px;
        font-weight: 800;
        cursor: pointer;
        text-decoration: none !important;
        transition: all 0.18s ease;
      }
      .bareun-legal-util-btn:hover {
        background: #2D5A43;
        color: #FFFFFF;
        border-color: #2D5A43;
      }

      .bareun-visit-live-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #34D399;
        box-shadow: 0 0 8px #34D399;
        animation: bareunVisitPulse 1.5s infinite ease-in-out;
        flex-shrink: 0;
      }
      @keyframes bareunVisitPulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.42; transform: scale(1.38); }
      }
      .bareun-visit-pill-sep {
        opacity: 0.4;
        font-weight: 400;
      }
      .bareun-visit-pill-num {
        color: #FEF08A;
        font-weight: 900;
        font-variant-numeric: tabular-nums;
      }

      /* FLOATING BOTTOM-RIGHT COMPACT COUNTER BADGE */
      .spatial-top-nav .bareun-visit-pill-btn,
      #header .bareun-visit-pill-btn,
      .vibrant-header .bareun-visit-pill-btn,
      .journal-gnb .bareun-visit-pill-btn,
      .app-header .bareun-visit-pill-btn {
        display: none !important;
      }
      .spatial-top-nav .nav-right-actions > a,
      .spatial-top-nav .nav-right-actions > button,
      .spatial-top-nav .bareun-loc-pill-btn {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 5px !important;
        height: 36px !important;
        padding: 0 15px !important;
        border-radius: 999px !important;
        font-size: 12.5px !important;
        font-weight: 800 !important;
        line-height: 1 !important;
        white-space: nowrap !important;
        flex-shrink: 0 !important;
        box-sizing: border-box !important;
      }
      @media (max-width: 1180px) {
        .spatial-top-nav .nav-right-actions > a,
        .spatial-top-nav .nav-right-actions > button,
        .spatial-top-nav .bareun-loc-pill-btn {
          height: 33px !important;
          padding: 0 11px !important;
          font-size: 11.5px !important;
        }
      }
      @media (max-width: 900px) {
        .spatial-top-nav .nav-right-actions {
          display: flex !important;
          flex-wrap: wrap !important;
          justify-content: center !important;
          align-items: center !important;
          gap: 5px !important;
          overflow: visible !important;
          width: 100% !important;
          max-width: 100% !important;
          padding: 0 !important;
        }
        .spatial-top-nav .nav-right-actions > a,
        .spatial-top-nav .nav-right-actions > button,
        .spatial-top-nav .bareun-loc-pill-btn {
          height: 29px !important;
          padding: 0 10px !important;
          font-size: 10.5px !important;
          gap: 4px !important;
        }
      }
      /* STANDALONE FLOATING DOCK ONLY ON HOME 3D CINEMA — HIDDEN ON DETAIL PAGES */
      body:not(.is-home-3d) #bareun-floating-visit-dock {
        display: none !important;
      }
      #bareun-floating-visit-dock {
        position: fixed;
        right: 20px;
        left: auto;
        bottom: 18px;
        z-index: 9990;
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: auto;
      }
      body.is-body-explorer-page #bareun-floating-visit-dock {
        display: none !important;
      }
      #header .bareun-loc-pill-btn {
        height: 36px !important;
        min-height: 36px !important;
        max-height: 36px !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        padding: 0 12px !important;
        border-radius: 999px !important;
        font-size: 12px !important;
        font-weight: 700 !important;
        line-height: 1 !important;
        box-sizing: border-box !important;
        background: rgba(255, 255, 255, 0.08) !important;
        border: 1px solid rgba(255, 255, 255, 0.16) !important;
        color: #FAF7F2 !important;
        white-space: nowrap !important;
        flex-shrink: 0 !important;
        cursor: pointer !important;
        transition: all 0.2s ease !important;
      }
      body.theme-hanji #header .bareun-loc-pill-btn {
        background: #FAF7F2 !important;
        border: 1px solid rgba(94, 71, 54, 0.22) !important;
        color: #171614 !important;
      }
      @media (max-width: 1024px) {
        #header .bareun-loc-pill-btn {
          height: 32px !important;
          min-height: 32px !important;
          max-height: 32px !important;
          padding: 0 8px !important;
          font-size: 10.5px !important;
          gap: 3px !important;
        }
      }
      @media (max-width: 1024px) {
        .bareun-visit-pill-btn {
          padding: 5px 10px;
          font-size: 10.5px;
          gap: 5px;
          flex-shrink: 0;
        }
        .bareun-loc-pill-btn {
          padding: 5px 10px;
          font-size: 10.5px;
          flex-shrink: 0;
        }
        #bareun-floating-visit-dock {
          right: 12px;
          left: auto;
          bottom: 72px;
        }
        body.is-home-3d #bareun-floating-visit-dock {
          bottom: 68px;
        }
      }
      @media (max-width: 520px) {
        .bareun-visit-pill-total-wrap {
          display: inline;
        }
      }

      /* HOLIDAY TOP FLOATING BANNER WHEN ENABLED */
      #bareun-global-holiday-strip {
        background: linear-gradient(90deg, #78350F 0%, #92400E 100%);
        color: #FEF3C7;
        font-family: 'Pretendard', -apple-system, sans-serif;
        font-size: 12.5px;
        font-weight: 800;
        padding: 8px 16px;
        text-align: center;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        flex-wrap: wrap;
        z-index: 1250;
        position: relative;
      }

      /* MOBILE STICKY 3-BUTTON QUICK BAR (전화 / 카톡 / 네이버예약 ONLY — ZERO TALKTALK) */
      @media (min-width: 901px) {
        #bareun-mobile-quick-bar[aria-label] {
          display: none;
        }
      }
      @media (max-width: 900px) {
        #bareun-mobile-quick-bar {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 14000;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 6px;
          padding: 8px 10px calc(8px + env(safe-area-inset-bottom, 0px));
          background: rgba(23, 22, 20, 0.96);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-top: 1px solid rgba(197, 160, 89, 0.38);
          box-shadow: 0 -10px 28px rgba(0, 0, 0, 0.28);
          font-family: 'Pretendard', -apple-system, sans-serif;
        }
        .bmqb-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          height: 42px;
          border-radius: 11px;
          font-size: 12.5px;
          font-weight: 900;
          letter-spacing: -0.02em;
          text-decoration: none !important;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .bmqb-tel {
          background: #FFFFFF;
          color: #171614 !important;
        }
        .bmqb-kakao {
          background: #FEE500;
          color: #191919 !important;
        }
        .bmqb-naver {
          background: #03C75A;
          color: #FFFFFF !important;
        }
        /* Prevent overlap with bottom timelines / drawers on mobile */
        .minimal-bottom-timeline {
          bottom: 68px !important;
        }
        .story-dialogue-stage {
          bottom: 98px !important;
        }
        .skt-finale-stage {
          padding-bottom: 84px !important;
        }
        body:not(.is-home-3d):not(.is-body-explorer-page) {
          padding-bottom: 72px !important;
        }
        #bareun-mobile-quick-bar.is-night-mode {
          grid-template-areas: "strip strip strip" "naver kakao tel";
          grid-template-rows: auto auto;
          row-gap: 5px;
          padding-top: 6px;
        }
        .bmqb-night-strip {
          grid-area: strip;
          font-size: 10.5px;
          font-weight: 800;
          color: #FDE68A;
          text-align: center;
          letter-spacing: -0.02em;
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        #bareun-mobile-quick-bar.is-night-mode .bmqb-naver { grid-area: naver; }
        #bareun-mobile-quick-bar.is-night-mode .bmqb-kakao { grid-area: kakao; }
        #bareun-mobile-quick-bar.is-night-mode a.bmqb-tel {
          grid-area: tel;
          background: rgba(255, 255, 255, 0.18);
          color: #F8FAFC !important;
          border: 1px solid rgba(245, 211, 108, 0.42);
          font-weight: 800;
          font-size: 11.5px;
        }
        #bareun-mobile-quick-bar.is-night-mode a.bmqb-tel:link,
        #bareun-mobile-quick-bar.is-night-mode a.bmqb-tel:visited,
        #bareun-mobile-quick-bar.is-night-mode a.bmqb-tel span {
          color: #F8FAFC !important;
        }
        #bareun-mobile-quick-bar.is-night-mode .bmqb-tel svg {
          flex-shrink: 0;
          stroke: #FDE68A;
        }
      }
      .bareun-night-reassurance-banner {
        margin: 8px 0 10px;
        padding: 10px 13px;
        border-radius: 12px;
        background: linear-gradient(135deg, #171614 0%, #1F2937 100%);
        border: 1px solid rgba(245, 211, 108, 0.48);
        color: #F8FAFC;
        font-family: 'Pretendard', -apple-system, sans-serif;
        font-size: 12px;
        line-height: 1.5;
        font-weight: 600;
        word-break: keep-all;
      }
      .bareun-night-reassurance-banner strong {
        color: #FEF08A;
      }

      /* VISIT ANALYTICS MODAL */
      #bareun-visit-modal-backdrop,
      #bareun-location-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 25000;
        background: rgba(12, 16, 23, 0.72);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 18px;
        font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
        color: #0F172A;
        user-select: text;
      }
      #bareun-visit-modal-backdrop.open,
      #bareun-location-modal-backdrop.open {
        display: flex;
      }
      .bv-modal-dialog {
        width: min(1140px, 100%);
        max-height: 92vh;
        overflow-y: auto;
        background: #F8FAFC;
        border: 1.5px solid rgba(148, 163, 184, 0.35);
        border-radius: 26px;
        box-shadow: 0 32px 90px rgba(0, 0, 0, 0.55);
        display: flex;
        flex-direction: column;
        overflow-x: hidden;
        animation: bvModalPop 0.26s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .bv-modal-dialog.is-consumer-compact {
        width: min(640px, 100%);
      }
      @keyframes bvModalPop {
        from { opacity: 0; transform: translateY(16px) scale(0.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .bv-modal-header {
        background: linear-gradient(135deg, #171614 0%, #233329 55%, #2D5A43 100%);
        color: #FFFFFF;
        padding: 22px 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        flex-wrap: wrap;
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      }
      .bv-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 11px;
        border-radius: 999px;
        background: rgba(16, 185, 129, 0.22);
        border: 1px solid rgba(52, 211, 153, 0.5);
        color: #A7F3D0;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.04em;
        margin-bottom: 6px;
      }
      .bv-title {
        font-size: clamp(1.15rem, 2vw, 1.44rem);
        font-weight: 800;
        color: #FFFFFF;
        margin: 0;
        letter-spacing: -0.02em;
      }
      .bv-sub {
        font-size: 12.5px;
        color: #D1FAE5;
        margin-top: 3px;
      }
      .bv-header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .bv-btn {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.24);
        background: rgba(255, 255, 255, 0.1);
        color: #FFFFFF;
        padding: 8px 14px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        transition: all 0.18s ease;
      }
      .bv-btn:hover { background: rgba(255, 255, 255, 0.22); }
      .bv-btn.gold { background: #FEF3C7; border-color: #F59E0B; color: #78350F; }
      .bv-btn.close { background: #FFFFFF; border-color: #FFFFFF; color: #0F172A; }

      .bv-modal-body {
        padding: 22px 26px 28px;
        display: flex;
        flex-direction: column;
        gap: 18px;
      }

      /* CONSUMER 2-CARD SUMMARY GRID */
      .bv-consumer-two-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }
      @media (max-width: 560px) {
        .bv-consumer-two-grid { grid-template-columns: 1fr; }
      }
      .bv-consumer-card {
        border-radius: 20px;
        padding: 22px 22px;
        border: 1px solid #E2E8F0;
        background: #FFFFFF;
        display: flex;
        flex-direction: column;
        gap: 8px;
        box-shadow: 0 8px 22px rgba(15, 23, 42, 0.05);
      }
      .bv-consumer-card.is-today {
        background: linear-gradient(135deg, #171614 0%, #2D5A43 100%);
        color: #FFFFFF;
        border-color: #2D5A43;
      }
      .bv-consumer-label {
        font-size: 12.5px;
        font-weight: 800;
        opacity: 0.88;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .bv-consumer-val {
        font-size: clamp(1.85rem, 3vw, 2.35rem);
        font-weight: 900;
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.02em;
      }
      .bv-consumer-card.is-today .bv-consumer-val {
        color: #FEF08A;
      }
      .bv-consumer-LockNote {
        background: #F1F5F9;
        border: 1px dashed #CBD5E1;
        border-radius: 14px;
        padding: 13px 16px;
        font-size: 12.5px;
        color: #475569;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      /* MASTER 6 KPI SUMMARY CARDS & 5 SUB-TABS */
      .bv-kpi-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 10px;
      }
      @media (max-width: 1020px) {
        .bv-kpi-grid { grid-template-columns: repeat(3, 1fr); }
      }
      @media (max-width: 600px) {
        .bv-kpi-grid { grid-template-columns: repeat(2, 1fr); }
      }
      .bv-kpi-card {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        padding: 13px 14px;
        box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 5px;
      }
      .bv-kpi-card.highlight {
        background: linear-gradient(135deg, #171614 0%, #2D5A43 100%);
        color: #FFFFFF;
        border-color: #2D5A43;
      }
      .bv-kpi-card.geo-highlight {
        background: linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%);
        color: #FFFFFF;
        border-color: #3B82F6;
      }
      .bv-kpi-label {
        font-size: 11px;
        font-weight: 800;
        color: #64748B;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .bv-kpi-card.highlight .bv-kpi-label { color: #A7F3D0; }
      .bv-kpi-card.geo-highlight .bv-kpi-label { color: #93C5FD; }
      .bv-kpi-value {
        font-size: clamp(1.22rem, 1.9vw, 1.56rem);
        font-weight: 900;
        color: #0F172A;
        font-variant-numeric: tabular-nums;
      }
      .bv-kpi-card.highlight .bv-kpi-value { color: #FEF08A; }
      .bv-kpi-card.geo-highlight .bv-kpi-value { color: #FDE68A; }
      .bv-kpi-foot { font-size: 11px; font-weight: 600; color: #475569; }
      .bv-kpi-card.highlight .bv-kpi-foot, .bv-kpi-card.geo-highlight .bv-kpi-foot { color: #E2E8F0; }

      .bv-master-tabs {
        display: flex;
        gap: 7px;
        flex-wrap: wrap;
        background: #EEF2F6;
        padding: 6px;
        border-radius: 16px;
        border: 1px solid #CBD5E1;
      }
      .bv-mtab-btn {
        appearance: none;
        flex: 1 1 auto;
        padding: 9px 13px;
        border-radius: 11px;
        border: 1px solid transparent;
        background: transparent;
        color: #334155;
        font-size: 12.5px;
        font-weight: 800;
        cursor: pointer;
        transition: all 0.18s ease;
        white-space: nowrap;
      }
      .bv-mtab-btn:hover { background: rgba(255,255,255,0.7); }
      .bv-mtab-btn.active {
        background: #171614;
        color: #FEF08A;
        border-color: #2D5A43;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.18);
      }

      .bv-health-table-wrap {
        overflow: auto;
        max-inline-size: 100%;
        max-block-size: min(400px, 60vh);
        container-type: inline-size;
        border: 1px solid #E2E8F0;
        border-radius: 12px;
        background: #FFFFFF;
      }
      .bv-health-table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        font-size: 12px;
        --label-2: "발행일";
        --label-3: "분량";
        --label-4: "검수";
      }
      .bv-health-table caption {
        text-align: left;
        padding: 10px 12px 6px;
        font-size: 12px;
        font-weight: 800;
        color: #334155;
      }
      .bv-health-table thead {
        position: sticky;
        inset-block-start: 0;
        z-index: 1;
        background: #F8FAFC;
      }
      .bv-health-table th, .bv-health-table td {
        padding: 9px 11px;
        border-bottom: 1px solid #E2E8F0;
        text-align: left;
        vertical-align: middle;
      }
      .bv-health-table tbody th {
        position: sticky;
        inset-inline-start: 0;
        background: #FFFFFF;
        font-weight: 700;
        color: #0F172A;
      }
      @container (width < 580px) {
        .bv-health-table, .bv-health-table thead, .bv-health-table tbody,
        .bv-health-table tr, .bv-health-table th, .bv-health-table td {
          display: block;
        }
        .bv-health-table thead {
          display: none;
        }
        .bv-health-table tr {
          margin-block-end: 10px;
          border: 1px solid #CBD5E1;
          border-radius: 10px;
          overflow: hidden;
        }
        .bv-health-table tbody th {
          position: sticky;
          inset-block-start: 0;
          z-index: 2;
          background: #F1F5F9;
        }
        .bv-health-table td:nth-child(2)::before {
          content: var(--label-2) ": ";
          font-weight: 800;
          color: #475569;
        }
        .bv-health-table td:nth-child(3)::before {
          content: var(--label-3) ": ";
          font-weight: 800;
          color: #475569;
        }
        .bv-health-table td:nth-child(4)::before {
          content: var(--label-4) ": ";
          font-weight: 800;
          color: #475569;
        }
      }

      .bv-hour-bars {
        display: grid;
        grid-template-columns: repeat(24, 1fr);
        align-items: end;
        gap: 4px;
        height: 148px;
        padding-top: 16px;
        border-bottom: 1px solid #E2E8F0;
      }
      @media (max-width: 720px) {
        .bv-hour-bars { overflow-x: auto; min-width: 560px; }
      }
      .bv-hbar-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        height: 100%;
        gap: 3px;
      }
      .bv-hbar-fill {
        width: 100%;
        max-width: 18px;
        border-radius: 5px 5px 2px 2px;
        background: linear-gradient(180deg, #64748B 0%, #334155 100%);
        min-height: 4px;
      }
      .bv-hbar-col.is-peak .bv-hbar-fill {
        background: linear-gradient(180deg, #F59E0B 0%, #D97706 100%);
        box-shadow: 0 0 10px rgba(245, 158, 11, 0.5);
      }
      .bv-hbar-lbl { font-size: 9.5px; font-weight: 700; color: #64748B; margin-top: 3px; }
      .bv-data-table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: left; }
      .bv-data-table th { background: #F1F5F9; color: #334155; padding: 8px 10px; font-weight: 800; border-bottom: 1px solid #CBD5E1; }
      .bv-data-table td { padding: 8px 10px; border-bottom: 1px solid #F1F5F9; color: #0F172A; }
      .bv-form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
      @media (max-width: 760px) { .bv-form-grid { grid-template-columns: 1fr; } }
      .bv-form-input {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid #CBD5E1;
        background: #FFFFFF;
        font-size: 12.5px;
        font-family: inherit;
        color: #0F172A;
      }

      .bv-mid-grid {
        display: grid;
        grid-template-columns: 1.25fr 1fr;
        gap: 16px;
      }
      @media (max-width: 900px) { .bv-mid-grid { grid-template-columns: 1fr; } }
      .bv-panel {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 18px;
        padding: 18px 20px;
      }
      .bv-panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 14px;
      }
      .bv-panel-title { font-size: 14px; font-weight: 800; color: #0F172A; }
      .bv-panel-badge {
        font-size: 11px;
        font-weight: 700;
        color: #2D5A43;
        background: #E8F2EC;
        padding: 3px 9px;
        border-radius: 999px;
      }
      .bv-chart-bars {
        display: grid;
        grid-template-columns: repeat(14, 1fr);
        align-items: end;
        gap: 6px;
        height: 168px;
        padding-top: 18px;
        border-bottom: 1px solid #E2E8F0;
      }
      .bv-bar-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        height: 100%;
        gap: 4px;
      }
      .bv-bar-num { font-size: 10px; font-weight: 800; color: #475569; font-variant-numeric: tabular-nums; }
      .bv-bar-fill {
        width: 100%;
        max-width: 24px;
        border-radius: 6px 6px 2px 2px;
        background: linear-gradient(180deg, #3D7357 0%, #2D5A43 100%);
        min-height: 6px;
      }
      .bv-bar-col.is-today .bv-bar-fill {
        background: linear-gradient(180deg, #10B981 0%, #047857 100%);
        box-shadow: 0 0 12px rgba(16, 185, 129, 0.45);
      }
      .bv-bar-date { font-size: 10px; font-weight: 700; color: #64748B; margin-top: 5px; }
      .bv-page-list { display: flex; flex-direction: column; gap: 9px; max-height: 220px; overflow-y: auto; }
      .bv-page-row { display: flex; flex-direction: column; gap: 4px; }
      .bv-page-top { display: flex; align-items: center; justify-content: space-between; font-size: 12.5px; font-weight: 700; color: #1E293B; }
      .bv-page-track { width: 100%; height: 7px; background: #F1F5F9; border-radius: 999px; overflow: hidden; }
      .bv-page-bar { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #2D5A43 0%, #10B981 100%); }
      .bv-bot-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      @media (max-width: 768px) { .bv-bot-grid { grid-template-columns: 1fr; } }
      .bv-chip-list { display: flex; flex-wrap: wrap; gap: 8px; }
      .bv-stat-chip {
        flex: 1 1 calc(50% - 8px);
        min-width: 130px;
        background: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 12px;
        padding: 10px 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 12.5px;
        font-weight: 700;
      }
      .bv-master-box {
        background: #0F172A;
        color: #F8FAFC;
        border: 1.5px solid #F59E0B;
        border-radius: 18px;
        padding: 18px 20px;
      }
      .bv-log-table-wrap {
        max-height: 240px;
        overflow-y: auto;
        margin-top: 12px;
        border-radius: 12px;
        border: 1px solid #334155;
      }
      .bv-log-table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: left; }
      .bv-log-table th { position: sticky; top: 0; background: #1E293B; color: #FDE68A; padding: 9px 10px; font-weight: 800; }
      .bv-log-table td { padding: 8px 10px; border-top: 1px solid #1E293B; color: #E2E8F0; }

      /* LOCATION & NON-COVERED FEES MODAL */
      .bloc-dialog {
        width: min(980px, 100%);
        max-height: 91vh;
        overflow-y: auto;
        background: #F5F1E8;
        border: 1.5px solid rgba(74, 53, 37, 0.22);
        border-radius: 26px;
        box-shadow: 0 32px 90px rgba(0, 0, 0, 0.55);
        display: flex;
        flex-direction: column;
        animation: bvModalPop 0.25s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .bloc-tabs {
        display: flex;
        gap: 8px;
        padding: 14px 24px 0;
        flex-wrap: wrap;
      }
      .bloc-tab-btn {
        appearance: none;
        padding: 10px 18px;
        border-radius: 999px;
        border: 1px solid rgba(74, 53, 37, 0.18);
        background: #FFFFFF;
        color: #4A3525;
        font-size: 13px;
        font-weight: 900;
        cursor: pointer;
      }
      .bloc-tab-btn.active {
        background: #2D5A43;
        color: #FFFFFF;
        border-color: #2D5A43;
      }
      .bloc-nav-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
      }
      @media (max-width: 820px) {
        .bloc-nav-grid { grid-template-columns: repeat(2, 1fr); }
      }
      .bloc-nav-btn {
        appearance: none;
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 13px 14px;
        border-radius: 16px;
        border: 1.5px solid rgba(74, 53, 37, 0.14);
        background: #FFFFFF;
        cursor: pointer;
        text-align: left;
        transition: all 0.2s ease;
      }
      .bloc-nav-btn:hover {
        transform: translateY(-2px);
        border-color: #2D5A43;
        box-shadow: 0 10px 22px rgba(23, 22, 20, 0.09);
      }
      .bloc-nav-ico {
        width: 42px;
        height: 42px;
        border-radius: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .bloc-two-col {
        display: grid;
        grid-template-columns: 1.15fr 0.85fr;
        gap: 16px;
      }
      @media (max-width: 820px) {
        .bloc-two-col { grid-template-columns: 1fr; }
      }
      .bloc-3ch-row {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      @media (max-width: 640px) {
        .bloc-3ch-row { grid-template-columns: 1fr; }
      }
      html body #bareun-geo-ssr-top-dossier.bareun-geo-docked-inline,
      html body.bareun-location-page #bareun-geo-ssr-top-dossier.bareun-geo-docked-inline:not(.is-open),
      html body.is-spec11-page #bareun-geo-ssr-top-dossier.bareun-geo-docked-inline {
        position: static !important;
        left: auto !important;
        right: auto !important;
        bottom: auto !important;
        top: auto !important;
        z-index: 10 !important;
        opacity: 1 !important;
        pointer-events: auto !important;
        width: 100% !important;
        max-width: 100% !important;
        margin: 18px auto 8px !important;
        display: flex !important;
        justify-content: center !important;
      }
      html body.skt-cards-open #bareun-geo-ssr-top-dossier,
      html body.mobile-story-mode #bareun-geo-ssr-top-dossier {
        opacity: 0 !important;
        pointer-events: none !important;
      }
      #bareun-geo-ssr-top-dossier.bareun-geo-docked-inline .bareun-geo-ssr-details {
        display: block;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
        text-align: center;
      }
      #bareun-geo-ssr-top-dossier.bareun-geo-docked-inline .bareun-geo-ssr-panel {
        width: 100% !important;
        max-width: min(100%, 760px) !important;
        max-height: 55vh !important;
        margin: 8px auto 0 !important;
        text-align: left !important;
        overflow-x: auto !important;
        box-sizing: border-box !important;
      }
      body.is-body-explorer-page.popup-open-mode #bareun-geo-ssr-top-dossier {
        opacity: 0 !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
      @media (min-width: 901px) {
        body.is-body-explorer-page #bareun-geo-ssr-top-dossier:not(.is-open) {
          left: 18px !important;
          bottom: 58px !important;
          z-index: 111 !important;
        }
      }
      @media (max-width: 900px) {
        body.is-body-explorer-page #bareun-geo-ssr-top-dossier:not(.is-open) {
          left: 8px !important;
          bottom: calc(144px + env(safe-area-inset-bottom, 0px)) !important;
          z-index: 212 !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function createCounterButtonHtml(stats) {
    const todayPv = stats ? fmtNum(stats.todayPv) : '...';
    const totalPv = stats ? fmtNum(stats.totalPv) : '...';
    return (
      '<span class="bareun-visit-live-dot"></span>' +
      '<span>📊 조회수</span>' +
      '<span>오늘 <strong class="bareun-visit-pill-num" data-bv-today>' + todayPv + '</strong></span>' +
      '<span class="bareun-visit-pill-total-wrap">' +
        '<span class="bareun-visit-pill-sep">·</span> ' +
        '<span>누적 <strong class="bareun-visit-pill-num" data-bv-total>' + totalPv + '</strong></span>' +
      '</span>'
    );
  }

  function updateAllCounterPills(stats) {
    if (!stats) return;
    latestStats = stats;
    // Persist ONLY Today & Cumulative counts in localStorage (zero detailed analytics cached)
    try {
      localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify({
        ok: true,
        todayPv: Number(stats.todayPv) || 0,
        totalPv: Number(stats.totalPv) || 0,
        serverTime: stats.serverTime || ''
      }));
    } catch (e) {}

    document.querySelectorAll('[data-bv-today]').forEach(function (el) {
      el.textContent = fmtNum(stats.todayPv);
    });
    document.querySelectorAll('[data-bv-total]').forEach(function (el) {
      el.textContent = fmtNum(stats.totalPv);
    });
    document.querySelectorAll('[data-bv-active]').forEach(function (el) {
      el.textContent = fmtNum(stats.activeNow || 1);
    });
  }

  function hydrateLocationPageDomIfPresent() {
    const gEyebrow = document.getElementById('loc-greeting-eyebrow');
    if (gEyebrow) gEyebrow.textContent = clinicInfo.greetingEyebrow || '';
    const gTitle = document.getElementById('loc-greeting-title');
    if (gTitle) gTitle.textContent = clinicInfo.greetingTitle || '';
    const gBody = document.getElementById('loc-greeting-body');
    if (gBody) gBody.textContent = clinicInfo.greetingBody || '';
    const gSign = document.getElementById('loc-greeting-sign');
    if (gSign) gSign.textContent = clinicInfo.greetingSign || '';

    const hBanner = document.getElementById('loc-holiday-banner');
    const hBadge = document.getElementById('loc-holiday-badge');
    const hText = document.getElementById('loc-holiday-text');
    if (hBanner && clinicInfo.holidayNotice) {
      if (hBadge) hBadge.textContent = clinicInfo.holidayNotice.badge || '진료 안내';
      if (hText) hText.textContent = clinicInfo.holidayNotice.text || '';
      if (clinicInfo.holidayNotice.enabled) {
        hBanner.style.background = '#FEF3C7';
        hBanner.style.borderColor = '#F59E0B';
      }
    }

    const addrEl = document.getElementById('loc-address-text');
    if (addrEl) addrEl.textContent = clinicInfo.address || '';

    const mapIframe = document.getElementById('loc-google-map-iframe');
    if (mapIframe && clinicInfo.lat && clinicInfo.lng) {
      const targetSrc = 'https://maps.google.com/maps?q=' + clinicInfo.lat + ',' + clinicInfo.lng + '&z=17&hl=ko&output=embed';
      if (mapIframe.getAttribute('src') !== targetSrc) {
        mapIframe.setAttribute('src', targetSrc);
      }
    }

    const hoursList = document.getElementById('loc-hours-list');
    if (hoursList && Array.isArray(clinicInfo.hours)) {
      hoursList.innerHTML = clinicInfo.hours.map(function (h) {
        return (
          '<div class="loc-hour-row">' +
            '<div class="loc-hour-day">' + escHtml(h.day) + '</div>' +
            '<div class="loc-hour-right">' +
              '<strong class="loc-hour-time">' + escHtml(h.time) + '</strong>' +
              (h.note ? '<span class="loc-hour-note">' + escHtml(h.note) + '</span>' : '') +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    const pGuide = document.getElementById('loc-parking-guide');
    if (pGuide) pGuide.textContent = clinicInfo.parkingGuide || '';
    const tGuide = document.getElementById('loc-transit-guide');
    if (tGuide) tGuide.textContent = clinicInfo.transitGuide || '';

    const feeUpd = document.getElementById('loc-fee-updated');
    if (feeUpd && clinicInfo.nonCoveredUpdatedDate) {
      feeUpd.textContent = '최종 고지 기준일: ' + clinicInfo.nonCoveredUpdatedDate;
    }
    const feeTbody = document.getElementById('loc-fee-tbody');
    if (feeTbody && Array.isArray(clinicInfo.nonCoveredFees)) {
      feeTbody.innerHTML = clinicInfo.nonCoveredFees.map(function (f) {
        return (
          '<tr>' +
            '<td><span class="fee-cat-pill">' + escHtml(f.category) + '</span></td>' +
            '<td><strong>' + escHtml(f.name) + '</strong></td>' +
            '<td>' + escHtml(f.spec || '-') + '</td>' +
            '<td class="fee-price-cell">' + escHtml(f.price) + '</td>' +
            '<td class="fee-note-cell">' + escHtml(f.note || '') + '</td>' +
          '</tr>'
        );
      }).join('');
    }

    // Update mobile quick bar links dynamically
    const mobBar = document.getElementById('bareun-mobile-quick-bar');
    if (mobBar) {
      const telA = mobBar.querySelector('.bmqb-tel');
      const kakaoA = mobBar.querySelector('.bmqb-kakao');
      const naverA = mobBar.querySelector('.bmqb-naver');
      const cleanTel = 'tel:' + String(clinicInfo.phone || '010-5631-1275').replace(/[^0-9+]/g, '');
      if (telA) telA.setAttribute('href', cleanTel);
      if (kakaoA) kakaoA.setAttribute('href', clinicInfo.kakaoUrl || 'https://pf.kakao.com/_ykxcLK/chat');
      if (naverA) naverA.setAttribute('href', clinicInfo.naverBookingUrl || 'https://m.place.naver.com/hospital/70885113/booking');
    }

    // Global Holiday Notice Strip (when temporary holiday notice is enabled by Master in Studio)
    const existingStrip = document.getElementById('bareun-global-holiday-strip');
    if (clinicInfo.holidayNotice && clinicInfo.holidayNotice.enabled && clinicInfo.holidayNotice.text && detectPageSlug() !== 'location') {
      if (!existingStrip && !isStudioEditor) {
        const strip = document.createElement('div');
        strip.id = 'bareun-global-holiday-strip';
        strip.innerHTML =
          '<span style="background:#FDE68A;color:#78350F;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:900;">' +
            escHtml(clinicInfo.holidayNotice.badge || '휴진·진료 공지') +
          '</span>' +
          '<span>' + escHtml(clinicInfo.holidayNotice.text) + '</span>' +
          '<button type="button" onclick="window.openBareunLocationModal(\'location\')" style="background:transparent;border:1px solid rgba(254,243,199,0.5);color:#FEF3C7;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:800;cursor:pointer;">진료시간 상세 →</button>';
        document.body.insertBefore(strip, document.body.firstChild);
      }
    } else if (existingStrip) {
      existingStrip.remove();
    }
  }

  async function fetchLiveClinicInfo() {
    try {
      const res = await fetch('/wp-json/bareun/v1/clinic-info?_t=' + Date.now(), {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        credentials: 'same-origin'
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok && data.info) {
        clinicInfo = mergeClinicInfo(data.info);
        hydrateLocationPageDomIfPresent();
      }
    } catch (e) {}
  }

  function mountHeaderAndFloatingButtons() {
    injectAnalyticsStyles();
    if (isStudioEditor) return;

    const currentSlug = detectPageSlug();
    if (currentSlug === 'home') {
      document.body.classList.add('is-home-3d');
    }
    if (window.location.pathname.includes('body-explorer') || document.getElementById('vibrant-3d-stage')) {
      document.body.classList.add('is-body-explorer-page');
    }

    // 1) Inject Counter + Location Pill into top navigation bar if present
    const navTargets = [
      document.querySelector('.spatial-top-nav .nav-right-actions'),
      document.querySelector('.journal-gnb .gnb-actions'),
      document.querySelector('.vibrant-header .vh-right-actions'),
      document.querySelector('.vibrant-top-bar .vtb-right'),
      document.querySelector('#header .header-right'),
      document.querySelector('.app-header .header-actions')
    ];

    navTargets.forEach(function (container) {
      if (!container) return;
      const isSpatialMobile = (window.innerWidth <= 900) && container.closest && Boolean(container.closest('.spatial-top-nav'));
      if (currentSlug !== 'location' && !container.querySelector('.bareun-loc-pill-btn')) {
        const locBtn = document.createElement('button');
        locBtn.type = 'button';
        locBtn.className = 'bareun-loc-pill-btn';
        locBtn.title = '오시는길 · 자동 길안내(네이버/구글/티맵/카카오) · 진료시간 · 비급여 안내';
        locBtn.innerHTML = '📍 오시는길';
        locBtn.onclick = function () { window.openBareunLocationModal('location'); };
        if (isSpatialMobile) container.appendChild(locBtn);
        else container.insertBefore(locBtn, container.firstChild);
      }
    });

    // 2) Inject [📍 오시는길 · 진료시간] & [📋 비급여 진료비 안내] into detail legal footers & main finale
    document.querySelectorAll('.bareun-detail-legal-info').forEach(function (el) {
      if (el.querySelector('.bareun-legal-utility-row')) return;
      const row = document.createElement('div');
      row.className = 'bareun-legal-utility-row';
      row.innerHTML =
        '<button type="button" class="bareun-legal-util-btn" onclick="window.openBareunLocationModal(\'location\')">📍 오시는길 · 자동 길안내 · 진료시간</button>' +
        '<button type="button" class="bareun-legal-util-btn" onclick="window.openBareunLocationModal(\'fees\')">📋 비급여 진료비용 안내표</button>';
      el.appendChild(row);
    });

    // 6대 카드 진료 섹션(.skt-finale-controls) 상단에는 불필요한 컨트롤을 추가하지 않고 본질인 카드 모션만 유지

    // 3) Compact floating bottom-right counter badge
    if (currentSlug === 'home' && !document.getElementById('bareun-floating-visit-dock')) {
      const dock = document.createElement('div');
      dock.id = 'bareun-floating-visit-dock';
      if (document.getElementById('floating-hanji-mode-btn')) {
        dock.style.right = '74px';
        dock.style.bottom = window.innerWidth <= 1024 ? '72px' : '26px';
      }
      const fbtn = document.createElement('button');
      fbtn.type = 'button';
      fbtn.className = 'bareun-visit-pill-btn';
      fbtn.title = '홈페이지 방문 조회수 확인';
      fbtn.innerHTML = createCounterButtonHtml(latestStats);
      fbtn.onclick = function () { window.openBareunVisitModal(); };
      dock.appendChild(fbtn);
      document.body.appendChild(dock);
    }

    // 4) Mobile Sticky 3-Button Quick Reservation Bar (전화 / 카톡 / 네이버예약 ONLY — ZERO TalkTalk)
    if (!document.getElementById('bareun-mobile-quick-bar')) {
      const cleanTel = 'tel:' + String(clinicInfo.phone || '010-5631-1275').replace(/[^0-9+]/g, '');
      const bar = document.createElement('nav');
      bar.id = 'bareun-mobile-quick-bar';
      bar.setAttribute('aria-label', '모바일 빠른 상담 및 예약 바');
      bar.innerHTML =
        '<a class="bmqb-btn bmqb-tel" href="' + escHtml(cleanTel) + '">📞 전화상담</a>' +
        '<a class="bmqb-btn bmqb-kakao" href="' + escHtml(clinicInfo.kakaoUrl || 'https://pf.kakao.com/_ykxcLK/chat') + '" target="_blank" rel="noopener noreferrer">💬 카톡예약</a>' +
        '<a class="bmqb-btn bmqb-naver" href="' + escHtml(clinicInfo.naverBookingUrl || 'https://m.place.naver.com/hospital/70885113/booking') + '" target="_blank" rel="noopener noreferrer">📍 네이버예약</a>';
      document.body.appendChild(bar);
    }

    // 5) Visit Modal Container
    if (!document.getElementById('bareun-visit-modal-backdrop')) {
      const modal = document.createElement('div');
      modal.id = 'bareun-visit-modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', '바른한의원 홈페이지 방문 조회수 현황');
      modal.onclick = function (e) {
        if (e.target === modal) window.closeBareunVisitModal();
      };
      modal.innerHTML = '<div class="bv-modal-dialog is-consumer-compact" id="bareun-visit-modal-dialog"></div>';
      document.body.appendChild(modal);
    }

    // 6) Location & Non-Covered Fees Modal Container
    if (!document.getElementById('bareun-location-modal-backdrop')) {
      const locModal = document.createElement('div');
      locModal.id = 'bareun-location-modal-backdrop';
      locModal.setAttribute('role', 'dialog');
      locModal.setAttribute('aria-modal', 'true');
      locModal.setAttribute('aria-label', '바른한의원 오시는길 · 진료시간 · 비급여 진료비 안내');
      locModal.onclick = function (e) {
        if (e.target === locModal) window.closeBareunLocationModal();
      };
      locModal.innerHTML = '<div class="bloc-dialog" id="bareun-location-modal-dialog"></div>';
      document.body.appendChild(locModal);
    }

    hydrateLocationPageDomIfPresent();
    applyNightConciergeUi();
  }

  function getBareunClinicOpenState() {
    let forcedNight = false;
    try {
      const q = new URLSearchParams(window.location.search || '');
      forcedNight = q.get('bareun_night') === '1';
    } catch (e) {}
    const now = new Date();
    const kst = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 9 * 3600000);
    const day = kst.getDay();
    const hour = kst.getHours();
    if (forcedNight) {
      return { isClosed: true, isLunch: false, label: '야간 진료 마감', nextOpen: '내일 오전 09:00', forced: true };
    }
    if (day === 0) {
      return { isClosed: true, isLunch: false, label: '일요일 정기휴진', nextOpen: '월요일 오전 09:00' };
    }
    if (day === 6) {
      if (hour < 9) return { isClosed: true, isLunch: false, label: '진료 시작 전', nextOpen: '오늘 오전 09:00' };
      if (hour >= 14) return { isClosed: true, isLunch: false, label: '토요일 진료 마감', nextOpen: '월요일 오전 09:00' };
      return { isClosed: false, isLunch: false, label: '토요일·공휴일 연속진료 중', nextOpen: '지금 진료 중' };
    }
    if (hour < 9) {
      return { isClosed: true, isLunch: false, label: '진료 시작 전', nextOpen: '오늘 오전 09:00' };
    }
    if (hour >= 19) {
      const nextOpen = day === 5 ? '토요일 오전 09:00' : '내일 오전 09:00';
      return { isClosed: true, isLunch: false, label: '야간 진료 마감', nextOpen: nextOpen };
    }
    if (hour === 13) {
      return { isClosed: false, isLunch: true, label: '평일 점심시간 (13~14시)', nextOpen: '오후 14:00' };
    }
    return { isClosed: false, isLunch: false, label: '진료 중', nextOpen: '지금 진료 중' };
  }
  window.getBareunClinicOpenState = getBareunClinicOpenState;

  function makeNightBannerHtml(st) {
    return '🌙 지금은 <strong>' + escHtml(st.label) + '</strong> 시간입니다. 네이버 10초 예약이나 카톡 1줄을 남겨두시면 <strong>' + escHtml(st.nextOpen) + '</strong> 원장실에서 가장 먼저 확인해 드립니다.';
  }

  function applyNightConciergeUi() {
    if (isStudioEditor) return;
    const st = getBareunClinicOpenState();
    if (!st.isClosed) return;

    const mobBar = document.getElementById('bareun-mobile-quick-bar');
    if (mobBar && !mobBar.classList.contains('is-night-mode')) {
      mobBar.classList.add('is-night-mode');
      const strip = document.createElement('div');
      strip.className = 'bmqb-night-strip';
      strip.textContent = '🌙 ' + st.label + ' · 지금 남기시면 ' + st.nextOpen + ' 우선 확정';
      mobBar.insertBefore(strip, mobBar.firstChild);
      const naverA = mobBar.querySelector('.bmqb-naver');
      const kakaoA = mobBar.querySelector('.bmqb-kakao');
      const telA = mobBar.querySelector('.bmqb-tel');
      if (naverA) naverA.textContent = '🌙 야간 10초예약';
      if (kakaoA) kakaoA.textContent = '💬 카톡 남기기';
      if (telA) telA.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>09시 전화</span>';
    }

    const mftCtaRow = document.querySelector('#mobile-fasttrack-home .mft-cta-row');
    if (mftCtaRow && mftCtaRow.parentNode && !mftCtaRow.parentNode.querySelector('.bareun-night-reassurance-banner')) {
      const b1 = document.createElement('div');
      b1.className = 'bareun-night-reassurance-banner';
      b1.innerHTML = makeNightBannerHtml(st);
      mftCtaRow.parentNode.insertBefore(b1, mftCtaRow);
    }

    const drawerBadge = document.querySelector('#reserve-drawer-overlay .drawer-concierge-badge');
    if (drawerBadge && !drawerBadge.parentNode.querySelector('.bareun-night-reassurance-banner')) {
      const b2 = document.createElement('div');
      b2.className = 'bareun-night-reassurance-banner';
      b2.innerHTML = makeNightBannerHtml(st);
      drawerBadge.insertAdjacentElement('afterend', b2);
    }

    const consultHeader = document.querySelector('#consult-modal .consult-modal-card .consult-header');
    if (consultHeader && !consultHeader.parentNode.querySelector('.bareun-night-reassurance-banner')) {
      const b3 = document.createElement('div');
      b3.className = 'bareun-night-reassurance-banner';
      b3.innerHTML = makeNightBannerHtml(st);
      consultHeader.insertAdjacentElement('afterend', b3);
    }
  }

  function renderLocationModalContent() {
    const dialog = document.getElementById('bareun-location-modal-dialog');
    if (!dialog) return;

    const lat = Number(clinicInfo.lat) || 36.354682;
    const lng = Number(clinicInfo.lng) || 127.4492455;
    const phone = clinicInfo.phone || '010-5631-1275';
    const cleanTel = 'tel:' + String(phone).replace(/[^0-9+]/g, '');
    const hours = Array.isArray(clinicInfo.hours) ? clinicInfo.hours : [];
    const fees = Array.isArray(clinicInfo.nonCoveredFees) ? clinicInfo.nonCoveredFees : [];
    const hn = clinicInfo.holidayNotice || {};

    const hoursHtml = hours.map(function (h) {
      return (
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:9px 0;border-bottom:1px dashed rgba(74,53,37,0.14);font-size:13px;">' +
          '<span style="font-weight:800;color:#171614;">' + escHtml(h.day) + '</span>' +
          '<div style="text-align:right;">' +
            '<strong style="color:#2D5A43;font-size:13.5px;">' + escHtml(h.time) + '</strong>' +
            (h.note ? '<div style="font-size:11.5px;color:#6B7280;">' + escHtml(h.note) + '</div>' : '') +
          '</div>' +
        '</div>'
      );
    }).join('');

    const feeRowsHtml = fees.map(function (f) {
      return (
        '<tr>' +
          '<td style="padding:10px 12px;border-top:1px solid #E5E7EB;"><span style="display:inline-block;padding:3px 8px;border-radius:999px;background:#E8F2EC;color:#2D5A43;font-size:11px;font-weight:800;">' + escHtml(f.category) + '</span></td>' +
          '<td style="padding:10px 12px;border-top:1px solid #E5E7EB;font-weight:800;color:#171614;">' + escHtml(f.name) + '</td>' +
          '<td style="padding:10px 12px;border-top:1px solid #E5E7EB;color:#4B5563;">' + escHtml(f.spec || '-') + '</td>' +
          '<td style="padding:10px 12px;border-top:1px solid #E5E7EB;font-weight:900;color:#2D5A43;white-space:nowrap;">' + escHtml(f.price) + '</td>' +
          '<td style="padding:10px 12px;border-top:1px solid #E5E7EB;font-size:12px;color:#6B7280;">' + escHtml(f.note || '') + '</td>' +
        '</tr>'
      );
    }).join('');

    const tabBodyHtml = activeLocationTab === 'fees'
      ? (
        '<div style="padding:20px 24px 26px;display:flex;flex-direction:column;gap:14px;">' +
          '<div style="background:#FFFFFF;border-radius:18px;padding:18px 20px;border:1px solid rgba(74,53,37,0.14);">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
              '<div>' +
                '<div style="font-size:11px;font-weight:900;color:#2D5A43;letter-spacing:0.06em;">MEDICAL LAW ARTICLE 45 · 의료법 제45조 비급여 고지</div>' +
                '<h3 style="font-size:17px;font-weight:900;color:#171614;margin:2px 0 0;">비급여 진료비용 및 제증명 수수료 안내표</h3>' +
              '</div>' +
              '<span style="font-size:12px;font-weight:700;color:#6B7280;">고지 기준일: ' + escHtml(clinicInfo.nonCoveredUpdatedDate || '2026-11-15') + '</span>' +
            '</div>' +
            '<p style="font-size:12.5px;color:#4B5563;margin-bottom:12px;">의료법 제45조 및 시행규칙 제42조의2에 따라 비급여 진료비용을 투명하게 고지합니다. 환자분의 증상·체질·약재 구성에 따라 1:1 진찰 후 상세 안내해 드립니다.</p>' +
            '<div style="overflow-x:auto;border-radius:14px;border:1px solid #E5E7EB;">' +
              '<table style="width:100%;min-width:600px;border-collapse:collapse;font-size:12.5px;text-align:left;">' +
                '<thead><tr style="background:#171614;color:#F5D36C;">' +
                  '<th style="padding:10px 12px;">분류</th><th style="padding:10px 12px;">비급여 항목명</th><th style="padding:10px 12px;">기준/규격</th><th style="padding:10px 12px;">비용 안내</th><th style="padding:10px 12px;">비고</th>' +
                '</tr></thead>' +
                '<tbody>' + feeRowsHtml + '</tbody>' +
              '</table>' +
            '</div>' +
          '</div>' +
        '</div>'
      )
      : (
        '<div style="padding:18px 24px 26px;display:flex;flex-direction:column;gap:16px;">' +
          /* Warm Greeting Box */
          '<div style="background:linear-gradient(135deg,#171614 0%,#233329 58%,#2D5A43 100%);color:#FFFFFF;border-radius:20px;padding:20px 22px;">' +
            '<div style="font-size:11px;font-weight:800;color:#A7F3D0;letter-spacing:0.05em;margin-bottom:6px;">' + escHtml(clinicInfo.greetingEyebrow) + '</div>' +
            '<div style="font-size:16.5px;font-weight:900;line-height:1.4;margin-bottom:8px;">' + escHtml(clinicInfo.greetingTitle) + '</div>' +
            '<div style="font-size:13px;color:rgba(255,255,255,0.88);line-height:1.68;">' + escHtml(clinicInfo.greetingBody) + '</div>' +
            '<div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.14);font-size:12.5px;color:#F5D36C;font-weight:800;">' +
              '<span>' + escHtml(clinicInfo.greetingSign) + '</span>' +
            '</div>' +
          '</div>' +

          /* Holiday / Operation Notice */
          (hn.text ? (
            '<div style="background:' + (hn.enabled ? '#FEF3C7' : '#E8F2EC') + ';border:1px solid ' + (hn.enabled ? '#F59E0B' : '#2D5A43') + ';border-radius:14px;padding:11px 15px;font-size:12.5px;font-weight:800;color:#171614;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span style="background:#171614;color:#FEF08A;padding:2px 9px;border-radius:999px;font-size:11px;">' + escHtml(hn.badge || '진료 안내') + '</span>' +
              '<span>' + escHtml(hn.text) + '</span>' +
            '</div>'
          ) : '') +

          /* Road Address + Copy */
          '<div style="background:#FFFFFF;border:1px solid rgba(74,53,37,0.14);border-radius:16px;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
            '<div>' +
              '<div style="font-size:11px;font-weight:800;color:#6B7280;">도로명 주소 (우편번호 ' + escHtml(clinicInfo.postalCode || '34417') + ')</div>' +
              '<strong style="font-size:14.5px;color:#171614;">' + escHtml(clinicInfo.address) + '</strong>' +
            '</div>' +
            '<button type="button" onclick="window.copyBareunClinicAddress(this)" style="background:#171614;color:#FFFFFF;border:none;border-radius:999px;padding:8px 14px;font-size:12px;font-weight:800;cursor:pointer;">📋 도로명 주소 복사</button>' +
          '</div>' +

          /* 4 Brand Auto-Navigation Buttons */
          '<div>' +
            '<div style="font-size:12px;font-weight:900;color:#2D5A43;margin-bottom:8px;">🧭 원하시는 내비게이션 아이콘 클릭 시 즉시 자동 길안내</div>' +
            '<div class="bloc-nav-grid">' +
              '<button type="button" class="bloc-nav-btn" onclick="window.launchBareunMapNav(\'naver\')">' +
                '<span class="bloc-nav-ico" style="background:#03C75A;"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 4.5h4.3l5.4 7.8V4.5H19v15h-4.3L9.3 11.7v7.8H5v-15z" fill="#FFFFFF"/></svg></span>' +
                '<span><strong style="display:block;font-size:13.5px;color:#171614;">네이버지도</strong><span style="font-size:11px;color:#6B7280;font-weight:700;">자동 길안내 →</span></span>' +
              '</button>' +
              '<button type="button" class="bloc-nav-btn" onclick="window.launchBareunMapNav(\'google\')">' +
                '<span class="bloc-nav-ico" style="background:#FFFFFF;border:1px solid #E5E7EB;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.25 7.5 12.5 7.5 12.5s7.5-7.25 7.5-12.5C19.5 5.36 16.14 2 12 2z" fill="#EA4335"/><path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 1.78.64 3.42 1.7 4.7L15.8 4.6A7.46 7.46 0 0 0 12 2z" fill="#4285F4"/><path d="M6.2 14.2C8.08 17.55 12 22 12 22s2.15-2.08 4.18-4.88L8.8 9.75l-2.6 4.45z" fill="#34A853"/><circle cx="12" cy="9.5" r="3.1" fill="#FFFFFF"/></svg></span>' +
                '<span><strong style="display:block;font-size:13.5px;color:#171614;">구글지도</strong><span style="font-size:11px;color:#6B7280;font-weight:700;">자동 길안내 →</span></span>' +
              '</button>' +
              '<button type="button" class="bloc-nav-btn" onclick="window.launchBareunMapNav(\'tmap\')">' +
                '<span class="bloc-nav-ico" style="background:linear-gradient(135deg,#FF2D55 0%,#6E3AFF 52%,#00C7BE 100%);"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4.5 6h15v3.4h-5.6V19h-3.8V9.4H4.5V6z" fill="#FFFFFF"/></svg></span>' +
                '<span><strong style="display:block;font-size:13.5px;color:#171614;">티맵 (TMAP)</strong><span style="font-size:11px;color:#6B7280;font-weight:700;">내비 즉시 출발 →</span></span>' +
              '</button>' +
              '<button type="button" class="bloc-nav-btn" onclick="window.launchBareunMapNav(\'kakao\')">' +
                '<span class="bloc-nav-ico" style="background:#FEE500;"><svg width="23" height="23" viewBox="0 0 24 24" fill="none"><path d="M12 2.5C7.58 2.5 4 6.08 4 10.5c0 5.55 8 11 8 11s8-5.45 8-11c0-4.42-3.58-8-8-8z" fill="#1866FF"/><circle cx="12" cy="10.2" r="3.2" fill="#FEE500"/></svg></span>' +
                '<span><strong style="display:block;font-size:13.5px;color:#171614;">카카오맵</strong><span style="font-size:11px;color:#6B7280;font-weight:700;">자동 길안내 →</span></span>' +
              '</button>' +
            '</div>' +
          '</div>' +

          /* Map + Hours */
          '<div class="bloc-two-col">' +
            '<div style="border-radius:16px;overflow:hidden;border:1px solid rgba(74,53,37,0.14);min-height:250px;background:#E5E7EB;">' +
              '<iframe title="바른한의원 대전본점 지도" loading="lazy" style="width:100%;height:100%;min-height:250px;border:0;display:block;" src="https://maps.google.com/maps?q=' + lat + ',' + lng + '&z=17&hl=ko&output=embed"></iframe>' +
            '</div>' +
            '<div style="background:#FFFFFF;border:1px solid rgba(74,53,37,0.14);border-radius:16px;padding:16px 18px;">' +
              '<div style="font-size:12px;font-weight:900;color:#2D5A43;margin-bottom:6px;">🕒 진료시간 · 점심시간 · 휴진일</div>' +
              hoursHtml +
              '<div style="margin-top:10px;font-size:12px;color:#4B5563;line-height:1.55;">' +
                '<strong>🚗 주차:</strong> ' + escHtml(clinicInfo.parkingGuide) + '<br>' +
                '<strong>🚌 대중교통·IC·KTX:</strong> ' + escHtml(clinicInfo.transitGuide) +
              '</div>' +
              '<div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:#FAF8F3;border:1px solid rgba(74,53,37,0.14);font-size:11.5px;color:#374151;line-height:1.55;">' +
                '<strong style="color:#2D5A43;">🚄 권역별 · 광역 오시는길 요약:</strong> 둔산동(18분)·유성(25분)·도안동(28분) / 세종·청주·계룡시·옥천·영동(경부고속도로 <strong>대전IC 진출 3분</strong> · 복합터미널 7분) / 서울역·천안아산역·대구역·부산역 KTX(<strong>대전역 동광장 택시 12분</strong>) ' +
                '<a href="' + escHtml(getLocationPageHref()) + '#regional-directions" style="font-weight:900;color:#2D5A43;text-decoration:underline;margin-left:4px;">12개 권역별 상세 노선 보기 ↗</a>' +
              '</div>' +
            '</div>' +
          '</div>' +

          /* Strictly 3 Approved Reservation Buttons ONLY (Zero Naver TalkTalk) */
          '<div class="bloc-3ch-row">' +
            '<a href="' + escHtml(cleanTel) + '" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:13px;border-radius:14px;background:#171614;color:#FFFFFF;font-weight:900;font-size:13.5px;text-decoration:none;">📞 전화상담 (' + escHtml(phone) + ')</a>' +
            '<a href="' + escHtml(clinicInfo.kakaoUrl || 'https://pf.kakao.com/_ykxcLK/chat') + '" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:13px;border-radius:14px;background:#FEE500;color:#191919;font-weight:900;font-size:13.5px;text-decoration:none;">💬 카카오톡 상담·예약</a>' +
            '<a href="' + escHtml(clinicInfo.naverBookingUrl || 'https://m.place.naver.com/hospital/70885113/booking') + '" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:13px;border-radius:14px;background:#03C75A;color:#FFFFFF;font-weight:900;font-size:13.5px;text-decoration:none;">📍 네이버 예약 바로가기</a>' +
          '</div>' +
        '</div>'
      );

    dialog.innerHTML =
      '<div class="bv-modal-header">' +
        '<div>' +
          '<div class="bv-eyebrow">📍 BAREUN CLINIC GUIDE · 오시는길 · 진료시간 · 비급여 고지</div>' +
          '<h2 class="bv-title">' + escHtml(clinicInfo.clinicName) + ' 내원 및 진료 안내</h2>' +
        '</div>' +
        '<div class="bv-header-actions">' +
          '<button type="button" class="bv-btn close" onclick="window.closeBareunLocationModal()">✕ 닫기</button>' +
        '</div>' +
      '</div>' +
      '<div class="bloc-tabs">' +
        '<button type="button" class="bloc-tab-btn' + (activeLocationTab === 'location' ? ' active' : '') + '" onclick="window.switchBareunLocationTab(\'location\')">📍 오시는길 · 4대 내비 자동길안내 · 진료시간</button>' +
        '<button type="button" class="bloc-tab-btn' + (activeLocationTab === 'fees' ? ' active' : '') + '" onclick="window.switchBareunLocationTab(\'fees\')">📋 비급여 진료비용 안내표 (의료법 제45조)</button>' +
      '</div>' +
      tabBodyHtml;
  }

  window.openBareunLocationModal = function (tab) {
    activeLocationTab = tab === 'fees' ? 'fees' : 'location';
    mountHeaderAndFloatingButtons();
    const modal = document.getElementById('bareun-location-modal-backdrop');
    if (modal) modal.classList.add('open');
    renderLocationModalContent();
    fetchLiveClinicInfo().then(function () {
      if (modal && modal.classList.contains('open')) renderLocationModalContent();
    });
  };

  window.switchBareunLocationTab = function (tab) {
    activeLocationTab = tab === 'fees' ? 'fees' : 'location';
    renderLocationModalContent();
  };

  window.closeBareunLocationModal = function () {
    const modal = document.getElementById('bareun-location-modal-backdrop');
    if (modal) modal.classList.remove('open');
  };

  async function bootExternalAnalyticsTags() {
    if (isStudioEditor) return;
    try {
      const res = await fetch('/wp-json/bareun/v1/analytics/public-config?_t=' + Math.floor(Date.now() / 60000), {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        credentials: 'same-origin'
      });
      if (!res.ok) return;
      const cfg = await res.json();
      if (!cfg || !cfg.ok) return;

      const ga4Id = String(cfg.ga4MeasurementId || '').trim();
      const naverId = String(cfg.naverAnalyticsId || '').trim();

      if (ga4Id && !window.__BAREUN_GA4_READY__) {
        window.__BAREUN_GA4_READY__ = ga4Id;
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', ga4Id, { allow_google_signals: true });
        const gs = document.createElement('script');
        gs.async = true;
        gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ga4Id);
        document.head.appendChild(gs);
      }

      if (ga4Id && sessionAttribution.aiHint && !window.__BAREUN_GEO_GA4_SENT__) {
        window.__BAREUN_GEO_GA4_SENT__ = true;
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'geo_ai_referral', {
            ai_engine: sessionAttribution.aiHint,
            landing_slug: detectPageSlug()
          });
        }
      }

      if (naverId && !window.__BAREUN_NAVER_WCS_READY__) {
        window.__BAREUN_NAVER_WCS_READY__ = naverId;
        const ns = document.createElement('script');
        ns.async = true;
        ns.src = 'https://wcs.naver.net/wcslog.js';
        ns.onload = function () {
          try {
            if (!window.wcs_add) window.wcs_add = {};
            window.wcs_add['wa'] = naverId;
            if (window.wcs && typeof window.wcs_do === 'function') window.wcs_do();
          } catch (e) {}
        };
        document.head.appendChild(ns);
      }
    } catch (e) {}
  }

  function bindGlobalConversionClickTelemetry() {
    if (isStudioEditor || window.__BAREUN_CONV_BOUND__) return;
    window.__BAREUN_CONV_BOUND__ = true;
    document.addEventListener('click', function (ev) {
      const target = ev.target && ev.target.closest ? ev.target.closest('a, button') : null;
      if (!target) return;
      const href = String(target.getAttribute('href') || '').toLowerCase();
      const id = String(target.id || '').toLowerCase();
      const onclickAttr = String(target.getAttribute('onclick') || '');

      if (href.startsWith('tel:')) {
        trackBareunConversionEvent('tel_click');
      } else if (href.includes('pf.kakao.com') || onclickAttr.includes('handleBareunMobileKakaoReserve')) {
        trackBareunConversionEvent('kakao_click');
      } else if (href.includes('m.place.naver.com/hospital/70885113/booking') || href.includes('naver.me') || href.includes('booking.naver.com')) {
        trackBareunConversionEvent('naver_booking_click');
      } else if (href.includes('m.place.naver.com/hospital/70885113') || href.includes('map.naver.com/p/entry/place/70885113')) {
        trackBareunConversionEvent('nav_naver');
      } else if (id === 'btn-open-reserve' || onclickAttr.includes('openConsultModal')) {
        trackBareunConversionEvent('consult_modal_open');
      }
    }, true);
  }

  function isAutomatedOrAdminVisitor() {
    try {
      if (navigator.webdriver === true) return true;
      const ua = navigator.userAgent || '';
      if (/Applebot|Bytespider|meta-webindexer|bot|crawl|spider|headless/i.test(ua)) return true;
      if (getAuthToken()) return true;
    } catch (e) {}
    return false;
  }

  async function recordPageVisit() {
    if (isStudioEditor) return latestStats;
    const slug = detectPageSlug();
    const sessionKey = 'bareun_visited_' + slug + '_' + new Date().toISOString().slice(0, 13);
    const isBotOrAdmin = isAutomatedOrAdminVisitor();
    const alreadyCountedThisHour = !isBotOrAdmin && sessionStorage.getItem(sessionKey) === '1';
    const useReadOnlyGet = isBotOrAdmin || alreadyCountedThisHour;

    const headers = { 'Accept': 'application/json', 'Content-Type': 'application/json' };
    const tok = getAuthToken();
    if (tok) headers['X-Bareun-Token'] = tok;

    try {
      const res = await fetch('/wp-json/bareun/v1/visits?_t=' + Date.now(), {
        method: useReadOnlyGet ? 'GET' : 'POST',
        headers: headers,
        credentials: 'same-origin',
        body: useReadOnlyGet
          ? undefined
          : JSON.stringify({
              pageSlug: slug,
              pageTitle: document.title || slug,
              deviceType: detectDeviceType(),
              referrer: (!isSelfHostRef(document.referrer) ? document.referrer : '') || sessionAttribution.referrer || '',
              landingSearch: window.location.search || sessionAttribution.landingSearch || '',
              aiHint: sessionAttribution.aiHint || '',
              visitorId: getVisitorId()
            })
      });
      const data = await res.json();
      if (data && data.ok) {
        if (!useReadOnlyGet) {
          try { sessionStorage.setItem(sessionKey, '1'); } catch (e) {}
        }
        isMasterAuthenticated = Boolean(data.isMaster || Array.isArray(data.recentLogs));
        updateAllCounterPills(data);
        return data;
      }
    } catch (err) {}

    if (!useReadOnlyGet && latestStats) {
      latestStats.todayPv = (Number(latestStats.todayPv) || 0) + 1;
      latestStats.totalPv = (Number(latestStats.totalPv) || 0) + 1;
      try { sessionStorage.setItem(sessionKey, '1'); } catch (e) {}
    }
    updateAllCounterPills(latestStats);
    return latestStats;
  }

  async function fetchLatestVisitStats(forceRefresh) {
    const tok = getAuthToken();
    const headers = { 'Accept': 'application/json' };
    if (tok) headers['X-Bareun-Token'] = tok;

    if (tok) {
      try {
        const q = forceRefresh ? '?forceRefresh=1&_t=' + Date.now() : '?_t=' + Date.now();
        const mRes = await fetch('/wp-json/bareun/v1/visits/master' + q, {
          method: 'GET',
          headers: headers,
          credentials: 'same-origin'
        });
        if (mRes.ok) {
          const mData = await mRes.json();
          if (mData && mData.ok && (mData.isMaster || Array.isArray(mData.recentLogs))) {
            isMasterAuthenticated = true;
            updateAllCounterPills(mData);
            return mData;
          }
        } else if (mRes.status === 401 || mRes.status === 403) {
          isMasterAuthenticated = false;
        }
      } catch (e) {}
    } else {
      isMasterAuthenticated = false;
    }

    try {
      const res = await fetch('/wp-json/bareun/v1/visits?_t=' + Date.now(), {
        method: 'GET',
        headers: headers,
        credentials: 'same-origin'
      });
      const data = await res.json();
      if (data && data.ok) {
        isMasterAuthenticated = Boolean(data.isMaster || Array.isArray(data.recentLogs));
        updateAllCounterPills(data);
        return data;
      }
    } catch (e) {}
    return latestStats;
  }

  let masterDashboardLoading = false;

  function loadMasterDashboardScript() {
    if (typeof window.__BAREUN_RENDER_MASTER_DASHBOARD__ === 'function' || masterDashboardLoading) return;
    masterDashboardLoading = true;
    const isLocal = isWordPressLivePath() === false;
    const scr = document.createElement('script');
    scr.src = isLocal
      ? 'visit-master-dashboard.js?v=' + Date.now()
      : 'https://cdn.jsdelivr.net/gh/ajwei0508-cpu/bareun-homepage@main/homepage/visit-master-dashboard.js?v=art2612p3';
    scr.onload = function () {
      masterDashboardLoading = false;
      if (latestStats) renderVisitModalContent(latestStats);
    };
    scr.onerror = function () {
      masterDashboardLoading = false;
      showBareunToast('마스터 대시보드 스크립트를 불러오지 못했습니다. 새로고침해 주세요.');
    };
    document.head.appendChild(scr);
  }

  window.__BAREUN_VT_CTX__ = {
    escHtml: escHtml,
    fmtNum: fmtNum,
    getAuthToken: getAuthToken,
    showBareunToast: showBareunToast,
    fetchLatestVisitStats: fetchLatestVisitStats,
    updateAllCounterPills: updateAllCounterPills,
    bootExternalAnalyticsTags: bootExternalAnalyticsTags,
    rerender: function (s) { renderVisitModalContent(s); },
    getLatestStats: function () { return latestStats; },
    getActiveTab: function () { return activeMasterTab; },
    setActiveTab: function (t) { activeMasterTab = t || 'overview'; },
    getHealthCache: function () { return healthReportCache; },
    setHealthCache: function (c) { healthReportCache = c; }
  };

  function renderVisitModalContent(stats) {
    const dialog = document.getElementById('bareun-visit-modal-dialog');
    if (!dialog) return;

    if (!stats) {
      dialog.innerHTML = '<div style="padding:48px;text-align:center;font-weight:800;">실시간 방문 조회수 데이터를 불러오는 중입니다...</div>';
      return;
    }

    const showMasterFull = Boolean(isMasterAuthenticated && (stats.isMaster || Array.isArray(stats.recentLogs)));
    dialog.classList.toggle('is-consumer-compact', !showMasterFull);

    // -------------------------------------------------------------------------
    // CONSUMER VIEW: ONLY Today Views & Cumulative Views (Zero Detailed Stats)
    // -------------------------------------------------------------------------
    if (!showMasterFull) {
      dialog.innerHTML =
        '<div class="bv-modal-header">' +
          '<div>' +
            '<div class="bv-eyebrow"><span class="bareun-visit-live-dot"></span> LIVE VIEW COUNTER · 실시간 방문 조회수</div>' +
            '<h2 class="bv-title">바른한의원 대전본점 방문 조회수 현황</h2>' +
            '<div class="bv-sub">기준 시각: ' + escHtml(stats.serverTime || '실시간 연동중') + '</div>' +
          '</div>' +
          '<div class="bv-header-actions">' +
            '<button type="button" class="bv-btn" onclick="window.refreshBareunVisitModal()">↻ 새로고침</button>' +
            '<button type="button" class="bv-btn gold" onclick="window.toggleBareunVisitMasterLogin()">👑 마스터 로그인</button>' +
            '<button type="button" class="bv-btn close" onclick="window.closeBareunVisitModal()">✕ 닫기</button>' +
          '</div>' +
        '</div>' +
        '<div class="bv-modal-body">' +
          '<div class="bv-consumer-two-grid">' +
            '<div class="bv-consumer-card is-today">' +
              '<div class="bv-consumer-label"><span>오늘 방문 조회수 (TODAY)</span><span>🔥</span></div>' +
              '<div class="bv-consumer-val">' + fmtNum(stats.todayPv) + ' <small style="font-size:15px;font-weight:800;">회</small></div>' +
              '<div style="font-size:12px;color:#A7F3D0;font-weight:700;">오늘 하루 홈페이지를 찾아주신 조회수</div>' +
            '</div>' +
            '<div class="bv-consumer-card">' +
              '<div class="bv-consumer-label" style="color:#475569;"><span>누적 총 조회수 (TOTAL)</span><span>🏛️</span></div>' +
              '<div class="bv-consumer-val" style="color:#2D5A43;">' + fmtNum(stats.totalPv) + ' <small style="font-size:15px;font-weight:800;color:#64748B;">회</small></div>' +
              '<div style="font-size:12px;color:#64748B;font-weight:700;">개원 이래 누적 홈페이지 총 방문 조회수</div>' +
            '</div>' +
          '</div>' +

          '<div class="bv-consumer-LockNote">' +
            '<span>🔒 플랫폼별 · GEO AI 검색 · 유입 키워드 · 연령/성별 · 시간대별 · 접속 IP 상세 통계는 <strong>마스터(원장님) 전용</strong>입니다.</span>' +
            '<button type="button" onclick="window.toggleBareunVisitMasterLogin()" style="background:#0F172A;color:#FDE68A;border:none;border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:800;cursor:pointer;">마스터 인증</button>' +
          '</div>' +

          '<div id="bv-master-login-drawer" style="display:none;background:#0F172A;color:#FFFFFF;border-radius:16px;padding:16px 20px;border:1px solid #F59E0B;">' +
            '<div style="font-size:13px;font-weight:800;color:#FDE68A;margin-bottom:10px;">👑 마스터 관리자 인증 (통합 상세 분석 대시보드 잠금해제)</div>' +
            '<form onsubmit="window.submitBareunVisitMasterLogin(event)" style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<input type="text" id="bv-master-id" placeholder="마스터 아이디" required autocomplete="username" style="flex:1;min-width:140px;padding:9px 12px;border-radius:10px;border:1px solid #334155;background:#1E293B;color:#FFF;font-size:12.5px;" />' +
              '<input type="password" id="bv-master-pw" placeholder="마스터 비밀번호" required autocomplete="current-password" style="flex:1;min-width:140px;padding:9px 12px;border-radius:10px;border:1px solid #334155;background:#1E293B;color:#FFF;font-size:12.5px;" />' +
              '<button type="submit" class="bv-btn gold">👑 상세 통계 잠금해제</button>' +
            '</form>' +
          '</div>' +
        '</div>';
      return;
    }

    if (typeof window.__BAREUN_RENDER_MASTER_DASHBOARD__ === 'function') {
      window.__BAREUN_RENDER_MASTER_DASHBOARD__(dialog, stats, window.__BAREUN_VT_CTX__);
      return;
    }

    dialog.innerHTML =
      '<div class="bv-modal-header">' +
        '<div><div class="bv-eyebrow"><span class="bareun-visit-live-dot"></span> 👑 MASTER ANALYTICS</div><h2 class="bv-title">마스터 통합 대시보드 불러오는 중...</h2></div>' +
        '<div class="bv-header-actions"><button type="button" class="bv-btn close" onclick="window.closeBareunVisitModal()">✕ 닫기</button></div>' +
      '</div>' +
      '<div class="bv-modal-body" style="padding:36px;text-align:center;font-weight:800;color:#475569;">⏳ 마스터 전용 6탭 분석 모듈을 안전하게 불러오고 있습니다...</div>';
    loadMasterDashboardScript();
  }

  window.openBareunVisitModal = async function () {
    mountHeaderAndFloatingButtons();
    const modal = document.getElementById('bareun-visit-modal-backdrop');
    if (modal) modal.classList.add('open');
    renderVisitModalContent(latestStats);
    const fresh = await fetchLatestVisitStats(false);
    if (fresh) renderVisitModalContent(fresh);
  };

  window.closeBareunVisitModal = function () {
    const modal = document.getElementById('bareun-visit-modal-backdrop');
    if (modal) modal.classList.remove('open');
  };

  window.refreshBareunVisitModal = async function (forceExt) {
    const fresh = await fetchLatestVisitStats(Boolean(forceExt));
    if (fresh) renderVisitModalContent(fresh);
    if (forceExt) showBareunToast('🔄 최신 방문 통계 및 외부 연동 지표를 새로고침했습니다.');
  };

  window.toggleBareunVisitMasterLogin = function () {
    const el = document.getElementById('bv-master-login-drawer');
    if (el) {
      el.style.display = el.style.display === 'none' ? 'block' : 'none';
      const idInp = document.getElementById('bv-master-id');
      if (idInp && el.style.display === 'block') idInp.focus();
    }
  };

  window.submitBareunVisitMasterLogin = async function (ev) {
    ev.preventDefault();
    const usernameEl = document.getElementById('bv-master-id');
    const passwordEl = document.getElementById('bv-master-pw');
    const username = usernameEl ? usernameEl.value.trim() : '';
    const password = passwordEl ? passwordEl.value : '';

    try {
      const res = await fetch('/wp-json/bareun/v1/auth/master-login?_t=' + Date.now(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ username: username, password: password })
      });
      const data = await res.json();
      if (data && data.ok && data.token) {
        setAuthToken(data.token);
        isMasterAuthenticated = true;
        activeMasterTab = 'overview';
        if (typeof window.reloadBareunQnaMaster === 'function') window.reloadBareunQnaMaster();
        const fresh = await fetchLatestVisitStats(false);
        renderVisitModalContent(fresh);
        showBareunToast('👑 마스터 1·2단계 통합 & GEO AI 통계 대시보드가 열렸습니다.');
        return;
      }
      alert((data && data.message) || '마스터 계정 정보를 다시 확인해 주세요.');
    } catch (e) {
      alert('서버 마스터 인증 통신 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    }
  };

  window.logoutBareunVisitMaster = async function () {
    setAuthToken('');
    isMasterAuthenticated = false;
    if (typeof window.reloadBareunQnaMaster === 'function') window.reloadBareunQnaMaster();
    latestStats = {
      ok: true,
      isMaster: false,
      todayPv: latestStats ? latestStats.todayPv : 65,
      totalPv: latestStats ? latestStats.totalPv : 15738,
      serverTime: latestStats ? latestStats.serverTime : ''
    };
    const fresh = await fetchLatestVisitStats(false);
    renderVisitModalContent(fresh);
    showBareunToast('마스터 모드에서 로그아웃되었습니다.');
  };

  let geoDossierOrigParent = null;
  let geoDossierOrigNext = null;
  let geoDossierListenersBound = false;

  function syncGeoDossierDockPlacement() {
    const dossier = document.getElementById('bareun-geo-ssr-top-dossier');
    if (!dossier || !document.body) return;

    if (!geoDossierOrigParent && dossier.parentNode) {
      geoDossierOrigParent = dossier.parentNode;
      geoDossierOrigNext = dossier.nextSibling;
    }

    const bodyCls = document.body.classList;
    const vw = window.innerWidth || document.documentElement.clientWidth || 1280;

    if (bodyCls.contains('bareun-location-page')) {
      const edContainer = document.querySelector('main.ed-container');
      if (edContainer) {
        const legalFooter = edContainer.querySelector('footer.legal-footer');
        if (legalFooter) {
          if (legalFooter.nextElementSibling !== dossier) {
            legalFooter.insertAdjacentElement('afterend', dossier);
          }
        } else if (dossier.parentNode !== edContainer || edContainer.lastElementChild !== dossier) {
          edContainer.appendChild(dossier);
        }
        dossier.classList.add('bareun-geo-docked-inline');
        return;
      }
    }

    const fastTrack = document.getElementById('mobile-fasttrack-home');
    if (vw <= 900 && fastTrack && !bodyCls.contains('mobile-story-mode')) {
      if (dossier.parentNode !== fastTrack || fastTrack.lastElementChild !== dossier) {
        fastTrack.appendChild(dossier);
      }
      dossier.classList.add('bareun-geo-docked-inline');
      return;
    }

    const projectDetails = document.getElementById('project-details');
    if (vw <= 1024 && projectDetails) {
      if (dossier.parentNode !== projectDetails || projectDetails.lastElementChild !== dossier) {
        projectDetails.appendChild(dossier);
      }
      dossier.classList.add('bareun-geo-docked-inline');
      return;
    }

    dossier.classList.remove('bareun-geo-docked-inline');
    if (geoDossierOrigParent && geoDossierOrigParent.isConnected && dossier.parentNode !== geoDossierOrigParent) {
      if (geoDossierOrigNext && geoDossierOrigNext.parentNode === geoDossierOrigParent) {
        geoDossierOrigParent.insertBefore(dossier, geoDossierOrigNext);
      } else {
        geoDossierOrigParent.insertBefore(dossier, geoDossierOrigParent.firstChild);
      }
    } else if (dossier.parentNode !== document.body) {
      document.body.insertBefore(dossier, document.body.firstChild);
    }
  }

  function bindGeoDossierDockListeners() {
    if (geoDossierListenersBound) return;
    geoDossierListenersBound = true;
    let resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(syncGeoDossierDockPlacement, 120);
    }, { passive: true });
    if (typeof MutationObserver !== 'undefined' && document.body) {
      const obs = new MutationObserver(function () {
        syncGeoDossierDockPlacement();
      });
      obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
  }

  function bootVisitAnalytics() {
    updateAllCounterPills(latestStats || buildClientBaselineStats());
    mountHeaderAndFloatingButtons();
    syncGeoDossierDockPlacement();
    bindGeoDossierDockListeners();
    bindGlobalConversionClickTelemetry();
    recordPageVisit();
    fetchLiveClinicInfo();
    bootExternalAnalyticsTags();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootVisitAnalytics);
  } else {
    bootVisitAnalytics();
  }
})();
