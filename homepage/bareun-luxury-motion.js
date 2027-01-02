(function () {
  'use strict';

  if (window.__BAREUN_LUXURY_MOTION_V1__) return;

  // 1. Studio / Iframe / B2B Isolation Guard
  var pathname = String(window.location.pathname || '');
  var searchStr = String(window.location.search || '');
  var lowerPath = pathname.toLowerCase();
  if (
    window.self !== window.top ||
    lowerPath.indexOf('detail-pages-editor') !== -1 ||
    lowerPath.indexOf('custom-studio') !== -1 ||
    lowerPath.indexOf('b2b-landing') !== -1 ||
    lowerPath.indexOf('sample.html') !== -1 ||
    lowerPath.indexOf('sales-pitch') !== -1 ||
    searchStr.indexOf('bareun_studio=1') !== -1
  ) {
    return;
  }

  window.__BAREUN_LUXURY_MOTION_V1__ = true;

  var NAVER_BOOKING_URL = 'https://m.place.naver.com/hospital/70885113/booking';
  var KAKAO_CHAT_URL = 'https://pf.kakao.com/_ykxcLK/chat';
  var CLINIC_PHONE = '010-5631-1275';
  var CLINIC_TEL_HREF = 'tel:01056311275';

  var prefersReducedMotion = false;
  try {
    prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}

  var isFinePointer = false;
  try {
    isFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  } catch (e) {}

  function isLocalHtmlEnv() {
    var host = String(window.location.hostname || '').toLowerCase();
    return (
      lowerPath.slice(-5) === '.html' ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      window.location.protocol === 'file:'
    );
  }

  function resolveClinicHref(slug) {
    var clean = String(slug || 'home').replace(/^\/+|\/+$/g, '');
    if (isLocalHtmlEnv()) {
      return clean === 'home' ? 'story-3d.html' : clean + '.html';
    }
    return clean === 'home' ? '/' : '/' + clean + '/';
  }

  function detectPageMode() {
    var b = document.body;
    if (!b) return 'vertical';
    if (
      b.classList.contains('is-home-3d') ||
      document.querySelector('.fullscroll-virtual-track') ||
      lowerPath.indexOf('story-3d') !== -1
    ) {
      return 'home3d';
    }
    if (
      b.classList.contains('is-body-explorer-page') ||
      document.getElementById('vibrant-body-canvas') ||
      lowerPath.indexOf('body-explorer') !== -1
    ) {
      return 'body-explorer';
    }
    if (document.getElementById('project-details')) {
      if (lowerPath.indexOf('director') !== -1 || String(document.title || '').indexOf('안정위 대표원장') !== -1) {
        return 'director';
      }
      return 'detail';
    }
    if (b.classList.contains('bareun-location-page') || lowerPath.indexOf('location') !== -1) {
      return 'location';
    }
    return 'vertical';
  }

  function isLightSurfaceMode() {
    var b = document.body;
    if (!b) return false;
    return (
      b.classList.contains('theme-hanji') ||
      b.classList.contains('is-body-explorer-page') ||
      Boolean(document.getElementById('vibrant-body-canvas'))
    );
  }

  function trackEvent(eventName, label) {
    try {
      if (String(eventName || '').indexOf('concierge_') === 0) {
        if (typeof window.gtag === 'function') {
          window.gtag('event', eventName, {
            event_category: 'bareun_concierge',
            event_label: String(label || ''),
            page_path: window.location.pathname || '/'
          });
        }
        return;
      }
      if (typeof window.trackBareunConversionEvent === 'function') {
        window.trackBareunConversionEvent(eventName, label);
      }
    } catch (e) {}
  }

  // =========================================================================
  // DATA: 3-SECOND SYMPTOM CONCIERGE (MAPS CLEANLY TO ALL 17 CLINICS)
  // =========================================================================
  var CONCIERGE_CLUSTERS = [
    {
      id: 'pain',
      icon: '🦴',
      title: '척추 · 관절 · 통증 · 교통사고',
      sub: '허리·목·어깨·무릎 통증, 골반 틀어짐, 사고 후유증',
      items: [
        {
          id: 'chuna',
          slug: 'chuna',
          label: '허리디스크 · 목·골반 교정',
          clinicName: '바른 추나요법 · 척추·골반 교정 클리닉',
          summary: '대표원장 1:1 수기 추나로 틀어진 척추·골반 중심축을 정렬하고, 신경 압박과 반복되는 통증의 구조적 원인을 살핍니다.',
          exams: ['모아레 등고선 체형측정', '적외선 체열진단(DITI)', '근골격 무방사선 초음파'],
          examKeys: ['moire', 'diti', 'ultrasound'],
          duration: '초진 약 40~50분 (검사 · 상담 · 1:1 수기 추나)',
          note: '건강보험 적용 추나요법(연간 20회) · 안정위 대표원장 직접 시술'
        },
        {
          id: 'chuna-yakchim',
          slug: 'chuna-yakchim',
          label: '수기 추나 × 심부 약침 병행',
          clinicName: '추나 · 약침 2중 집중 치료 클리닉',
          summary: '척추·관절 정렬을 돕는 수기 추나와 깊은 인대·근막 염증 진정을 돕는 정제 약침을 결합하여 회복 시너지를 설계합니다.',
          exams: ['모아레 체형측정', '근골격 초음파', '적외선 체열진단(DITI)'],
          examKeys: ['moire', 'ultrasound', 'diti'],
          duration: '초진 약 45~55분 (정렬 평가 · 약침 · 추나)',
          note: '급성 염좌 · 만성 허리·목 결림 동시 관리'
        },
        {
          id: 'ultrasound-yakchim',
          slug: 'ultrasound-yakchim',
          label: '어깨·팔꿈치·힘줄 초음파 약침',
          clinicName: '실시간 초음파 유도 정밀 약침 클리닉',
          summary: '진단용 초음파 화면으로 혈관과 신경을 확인하며, 겉에서 만져지지 않는 깊은 힘줄·점액낭 병변을 정밀하게 살피고 시술합니다.',
          exams: ['고해상도 근골격 초음파', '적외선 체열진단(DITI)', '관절 가동범위 평가'],
          examKeys: ['ultrasound', 'diti', 'moire'],
          duration: '초진 약 40~50분 (초음파 판독 · 표적 시술)',
          note: '회전근개 · 오십견 · 테니스엘보 · 손목 건초염 맞춤'
        },
        {
          id: 'knee-joint',
          slug: 'knee-joint',
          label: '무릎 시큰거림 · 물 참 · 계단 통증',
          clinicName: '비수술 무릎 관절 · 연골 보존 클리닉',
          summary: '계단을 오르내릴 때 시큰거리거나 붓는 무릎 관절을 초음파로 살피고, 하체 정렬 추나와 관절 감압·약침으로 편안한 보행을 돕습니다.',
          exams: ['무릎 관절 초음파', '적외선 체열진단(DITI)', '모아레 하체 정렬'],
          examKeys: ['ultrasound', 'diti', 'moire'],
          duration: '초진 약 45~55분 (삼출물 확인 · 정렬 · 감압)',
          note: '퇴행성 관절 불편 · 연골연화증 · 인대 약화 맞춤'
        },
        {
          id: 'traffic-accident',
          slug: 'traffic-accident',
          label: '교통사고 후유증 · 편타 손상',
          clinicName: '교통사고 후유증 · 어혈 집중 클리닉',
          summary: '사고 직후 X-ray에 잘 보이지 않는 경추 편타 충격과 미세 어혈, 지연성 통증·불면을 자동차보험 진료로 체계적으로 돌봅니다.',
          exams: ['적외선 체열진단(DITI)', '자율신경 변이도(HRV)', '모아레 경추·척추 정렬'],
          examKeys: ['diti', 'hrv', 'moire'],
          duration: '초진 약 40~50분 (접수 확인 · 검진 · 추나·약침)',
          note: '자동차보험 본인부담금 0원 기준 안내 · 평일 19시·토·공휴일 14시'
        }
      ]
    },
    {
      id: 'kids',
      icon: '🌱',
      title: '아이 키 성장 · 성조숙증 · 비염',
      sub: '성장판 개방도, 뼈나이 예측, 잦은 코막힘·구강호흡',
      items: [
        {
          id: 'growth',
          slug: 'growth',
          label: '아이 키성장 · 성장판 초음파',
          clinicName: '바른 소아 키성장 · 성조숙증 클리닉',
          summary: '방사선 노출 걱정 없는 무방사선 초음파로 성장판 개방도와 골연령을 확인하고, 아이 체질·수면·식습관에 맞춘 성장 설계를 돕습니다.',
          exams: ['무방사선 성장판 초음파', '인바디 체성분 분석', '모아레 성장 체형측정'],
          examKeys: ['ultrasound', 'inbody', 'moire'],
          duration: '초진 약 50~60분 (성장판 초음파 · 최종예상키 브리핑)',
          note: '방사선 0 mSv 안심 검진 · 식약처 GMP 원내 직탕 맞춤 한약'
        },
        {
          id: 'rhinitis',
          slug: 'rhinitis',
          label: '만성 비염 · 밤 코막힘 · 입호흡',
          clinicName: '비염 · 비강 점막 면역 클리닉',
          summary: '이비인후 비강 내시경으로 부어오른 점막 상태를 직접 확인하고, 졸림 부담이 적은 점막 진정과 호흡기 체질 면역 관리를 돕습니다.',
          exams: ['이비인후 비강 내시경', '자율신경 변이도(HRV)', '적외선 체열진단(DITI)'],
          examKeys: ['endoscope', 'hrv', 'diti'],
          duration: '초진 약 40~50분 (비강 내시경 확인 · 점막 케어)',
          note: '소아 구강호흡 · 알레르기 비염 · 환절기 코막힘 맞춤'
        }
      ]
    },
    {
      id: 'diet',
      icon: '⚖️',
      title: '다이어트 · 내장지방 · 산후 부종',
      sub: '가짜 식욕, 복부 내장지방, 요요 없는 대사 회복',
      items: [
        {
          id: 'diet-zero',
          slug: 'diet-zero',
          label: '식욕ZERO · 내장지방 · 요요 예방',
          clinicName: '바른 식욕ZERO · 내장지방 대사 다이어트',
          summary: '무리한 굶기 대신 인바디와 간·혈당 안전성 검사를 바탕으로 식욕 호르몬 안정과 기초대사 균형을 맞추는 3단계 체질 감량을 설계합니다.',
          exams: ['인바디(InBody) 체성분', '원내 간·혈당 안전성 검사', '자율신경(HRV)·대사 평가'],
          examKeys: ['inbody', 'liver', 'hrv'],
          duration: '초진 약 45~55분 (체성분 · 간 안전성 · 1:1 처방)',
          note: '식약처 GMP 인증 약재 · 복용 전후 간 수치 안전 점검'
        },
        {
          id: 'diet-postpartum',
          slug: 'diet-zero',
          label: '산후 부종 · 하체 순환 정체',
          clinicName: '산후 순환 회복 · 체질 다이어트 프로그램',
          summary: '출산 후 무너진 골반 순환과 정체된 수분 부종, 떨어진 기력을 함께 살피며 관절 무리 없이 건강한 체형 회복을 돕습니다.',
          exams: ['인바디 수분·부종 지수', '적외선 체열진단(DITI)', '원내 간·혈당 검사'],
          examKeys: ['inbody', 'diti', 'liver'],
          duration: '초진 약 45~55분 (부종·순환 분석 · 체질 맞춤 설계)',
          note: '기력 저하를 고려한 순한 원내 직탕 맞춤 설계'
        }
      ]
    },
    {
      id: 'hair',
      icon: '🌿',
      title: '탈모 · 두피열 · 지루성 두피',
      sub: 'M자·정수리·원형·여성 가르마·두피 가려움 4대 유형',
      items: [
        {
          id: 'hairloss-male',
          slug: 'hairloss-male',
          label: '남성 M자 · 정수리 모발 가늘어짐',
          clinicName: '남성형 탈모 · 두피열·모근 강화 클리닉',
          summary: '고배율 두피 확대경 검사(두피현미경)와 적외선 체열검사로 두피 열독과 모낭 밀도를 정밀 확인하고, 수승화강 순환과 모근 환경 개선을 돕습니다.',
          exams: ['두피 확대경 검사(두피현미경)', '적외선 체열진단(DITI)', '자율신경 변이도(HRV)'],
          examKeys: ['scalp', 'diti', 'hrv'],
          duration: '초진 약 45~55분 (두피 촬영 · 체열 판독 · 맞춤 처방)',
          note: '두피열 완화 · 모낭 순환 관리 · 생활 루틴 코칭 포함'
        },
        {
          id: 'hairloss-alopecia',
          slug: 'hairloss-alopecia',
          label: '갑작스러운 원형 · 다발성 탈모',
          clinicName: '원형 탈모 · 자율신경 면역 안정 클리닉',
          summary: '스트레스와 면역 불균형으로 예민해진 모낭 주변을 HRV 자율신경 검사와 두피 확대경 검사(두피현미경)로 살피고, 안정적인 모근 회복 환경을 돕습니다.',
          exams: ['자율신경 변이도(HRV)', '두피 확대경 검사(두피현미경)', '혈관노화도·말초순환'],
          examKeys: ['hrv', 'scalp', 'vascular'],
          duration: '초진 약 45~55분 (면역·스트레스 평가 · 두피 검진)',
          note: '초기 골든타임 정밀 관찰 및 스트레스 축 안정 설계'
        },
        {
          id: 'hairloss-female',
          slug: 'hairloss-female',
          label: '여성 가르마 넓어짐 · 산후 탈모',
          clinicName: '여성·산후 탈모 · 기혈 보충 클리닉',
          summary: '빈혈감·수족냉증·출산·다이어트 후 약해진 여성 모근의 기혈 균형과 두피 혈류를 두피 확대경 검사로 살피며 건강한 모발 성장 주기를 돕습니다.',
          exams: ['두피 확대경 검사(두피현미경)', '적외선 체열진단(DITI)', '인바디 영양·체성분'],
          examKeys: ['scalp', 'diti', 'inbody'],
          duration: '초진 약 45~55분 (모발 밀도 · 순환·영양 평가)',
          note: '부드러운 체질 보혈 처방 및 두피 약침 케어'
        },
        {
          id: 'hairloss-seborrheic',
          slug: 'hairloss-seborrheic',
          label: '두피 붉음 · 가려움 · 지루성 두피염',
          clinicName: '지루성 두피염 · 청열 진정 클리닉',
          summary: '피지 과다·각질·화끈거리는 두피 염증의 상열(上熱) 원인을 DITI 체열과 두피 확대경 검사(두피현미경)로 파악해 두피 장벽 진정을 돕습니다.',
          exams: ['두피 확대경 검사(두피현미경)', '적외선 체열진단(DITI)', '자율신경(HRV)'],
          examKeys: ['scalp', 'diti', 'hrv'],
          duration: '초진 약 45~55분 (두피 염증 판독 · 열 밸런스 분석)',
          note: '반복되는 붉은 두피·비듬·가려움 근본 순환 관리'
        }
      ]
    },
    {
      id: 'vitality',
      icon: '✨',
      title: '만성피로 · 공진단 · 두통 · 냉증',
      sub: '기력 저하, 편두통·어지럼, 손발 시림, 사상체질 정밀진단',
      items: [
        {
          id: 'gongjindan',
          slug: 'gongjindan',
          label: '만성피로 · 정품 사향 황제공진단',
          clinicName: '식약처 CITES 인증 정품 사향 황제공진단',
          summary: '수면 부족·번아웃·집중력 저하와 기력 소진을 HRV·혈관 검사로 평가하고, 대표원장이 원내 직접 제환·검수한 정품 사향 공진단을 처방합니다.',
          exams: ['자율신경 변이도(HRV)', '혈관노화도·말초순환', '원내 간·혈당 안전성 검사'],
          examKeys: ['hrv', 'vascular', 'liver'],
          duration: '초진 약 35~45분 (체질 맥진 · 기력 검진 · 맞춤 처방)',
          note: 'CITES 수입인증 정품 사향 · 원내 직접 제환 및 개별 검수'
        },
        {
          id: 'headache-dizziness',
          slug: 'headache-dizziness',
          label: '반복 편두통 · 어지럼증 · 브레인포그',
          clinicName: '두통 · 어지럼증 · 자율신경 혈류 클리닉',
          summary: '영상 검사상 뚜렷한 이상이 없는데 반복되는 두통과 빙글 도는 어지럼증을 경추 혈류·자율신경·전정 균형 관점에서 세심하게 살핍니다.',
          exams: ['자율신경 변이도(HRV)', '적외선 체열진단(DITI)', '혈관노화도 검사'],
          examKeys: ['hrv', 'diti', 'vascular'],
          duration: '초진 약 45~55분 (뇌혈류·경추·자율신경 종합 평가)',
          note: '진통제 반복 복용 부담을 줄이는 원인 맞춤 진료'
        },
        {
          id: 'cold-hands-feet',
          slug: 'cold-hands-feet',
          label: '손발·아랫배 시림 · 상열하한 냉증',
          clinicName: '수족냉증 · 말초 혈류 순환 클리닉',
          summary: '얼굴은 화끈거리는데 손발과 아랫배만 차가운 상열하한 상태를 적외선 체열과 혈관 검사로 시각화하여 심부 온기 순환을 돕습니다.',
          exams: ['적외선 체열진단(DITI)', '혈관노화도·말초순환', '자율신경 변이도(HRV)'],
          examKeys: ['diti', 'vascular', 'hrv'],
          duration: '초진 약 45~55분 (열화상 온도차 확인 · 체질 온보 처방)',
          note: '말초 미세혈류 개선 및 생활 보온 루틴 설계'
        },
        {
          id: 'director',
          slug: 'director',
          label: '복합 증상 · 사상체질 9대 정밀검진',
          clinicName: '안정위 대표원장 · 9대 과학 정밀검진 진료',
          summary: '원인이 뚜렷하지 않은 복합 불편감이나 내 타고난 사상체질이 궁금할 때, 9대 과학 검진과 맥진으로 전신 균형을 한눈에 점검합니다.',
          exams: ['적외선 체열진단(DITI)', '자율신경 변이도(HRV)', '무방사선 초음파 · 인바디'],
          examKeys: ['diti', 'hrv', 'ultrasound', 'inbody'],
          duration: '초진 약 50~60분 (9대 검진 맞춤 조합 · 대표원장 심층 브리핑)',
          note: '안정위 대표원장 처음부터 끝까지 1:1 단독 책임 진료'
        }
      ]
    },
    {
      id: 'special',
      icon: '🩺',
      title: '전립선 · 위장/역류 · 난임 · 턱/리프팅',
      sub: '야간뇨·방광, 만성 위염·담적, 착상 환경, 턱관절·얼굴 탄력',
      items: [
        {
          id: 'prostate',
          slug: 'prostate',
          label: '전립선 불편 · 야간뇨 · 과민성방광',
          clinicName: '만성 전립선 · 배뇨 · 골반 활력 클리닉',
          summary: '밤마다 깨는 야간뇨, 잔뇨감, 회음부 묵직함을 골반 혈류 순환과 자율신경 안정 관점에서 정밀 진단하여 편안한 배뇨와 숙면을 돕습니다.',
          exams: ['적외선 체열진단(DITI)', '자율신경 변이도(HRV)', '혈관노화도 · 복부 진찰'],
          examKeys: ['diti', 'hrv', 'vascular'],
          duration: '초진 약 45~55분 (프라이빗 1:1 문진 · 골반 순환 평가)',
          note: '안정위 대표원장 단독 프라이빗 상담 · 체질 맞춤 직탕'
        },
        {
          id: 'gastritis-reflux',
          slug: 'gastritis-reflux',
          label: '속쓰림 · 신물 역류 · 명치 담적',
          clinicName: '만성 위염 · 역류성식도염 · 담적 클리닉',
          summary: '내시경상 큰 이상이 없어도 반복되는 명치 답답함, 목 이물감, 야간 역류를 위장 운동성과 자율신경 축 회복으로 부드럽게 돌봅니다.',
          exams: ['자율신경 변이도(HRV)', '적외선 체열진단(DITI)', '원내 간·혈당 안전성 검사'],
          examKeys: ['hrv', 'diti', 'liver'],
          duration: '초진 약 45~55분 (복진 · 자율신경 위장축 분석)',
          note: '점막 보호와 소화 운동성 균형 회복 중심 설계'
        },
        {
          id: 'infertility',
          slug: 'infertility',
          label: '임신 준비 · 착상 환경 · 부부 가임력',
          clinicName: '난임 · 자궁 온기 · 부부 착상 클리닉',
          summary: '아랫배 냉증과 자궁·골반 순환 저하, 수면·스트레스 호르몬 균형을 과학적 검진으로 살피고 따뜻한 착상 환경 조성을 돕습니다.',
          exams: ['적외선 체열진단(DITI)', '자율신경 변이도(HRV)', '혈관노화도 · 인바디'],
          examKeys: ['diti', 'hrv', 'vascular', 'inbody'],
          duration: '초진 약 50~60분 (골반 온도·순환 평가 · 부부 맞춤 상담)',
          note: '식약처 GMP 청정 약재 · 난임 시술 병행 시 시기별 세심 조율'
        },
        {
          id: 'tmj-asymmetry',
          slug: 'tmj-asymmetry',
          label: '턱관절 소리 · 개구 불편 · 안면비대칭',
          clinicName: '턱관절 · 경추 1-2번 · 안면비대칭 클리닉',
          summary: '입을 벌릴 때 나는 턱 소리, 뻐근함, 사진 속 좌우 틀어짐을 턱관절과 경추 중심축의 연동 구조부터 부드럽게 바로잡아 갑니다.',
          exams: ['모아레 안면·체형 대칭 분석', '적외선 체열진단(DITI)', '턱관절 가동 평가'],
          examKeys: ['moire', 'diti', 'ultrasound'],
          duration: '초진 약 45~55분 (대칭 계측 · 턱·경추 수기 교정)',
          note: '비수술 턱·경추 동시 교정 및 저작근 긴장 이완'
        },
        {
          id: 'hifu-lifting',
          slug: 'hifu-lifting',
          label: '턱선 처짐 · 탄력 저하 · 하이푸 리프팅',
          clinicName: '얼굴 하이푸 리프팅 · 한방 순환 윤곽 클리닉',
          summary: '비절개 초음파 SMAS 근막 탄력 케어와 한방 안면 순환·부종 관리를 결합해 자연스럽고 또렷한 윤곽 균형을 디자인합니다.',
          exams: ['안면 순환 체열(DITI)', '모아레 좌우 윤곽 균형', '초음파 피부층 확인'],
          examKeys: ['diti', 'moire', 'ultrasound'],
          duration: '초진 약 40~50분 (윤곽·탄력 진단 · 맞춤 에너지 설계)',
          note: '일상 복귀 부담을 줄인 비절개 근막·순환 복합 디자인'
        }
      ]
    }
  ];

  // =========================================================================
  // DATA: PHASE 3 — 9-EXAM BIO-HUD BENTO SPECS
  // =========================================================================
  var SECONDARY_EXAMS = [
    {
      key: 'moire',
      num: '04',
      code: 'MOIRÉ TOPOGRAPHY',
      title: '모아레 등고선 체형측정',
      metric: '등고선 비대칭 계측',
      desc: '등·어깨·골반의 미세한 높낮이와 척추 측만·회전 편차를 빛의 등고선 지도로 시각화합니다.',
      badge: '척추·골반·턱관절',
      svg:
        '<svg viewBox="0 0 120 44" fill="none" aria-hidden="true">' +
        '<path class="blm-contour-line" d="M8 34 Q35 12 60 22 T112 14" stroke="currentColor" stroke-width="1.4"/>' +
        '<path class="blm-contour-line blm-delay-1" d="M8 26 Q35 6 60 16 T112 8" stroke="currentColor" stroke-width="1.1" opacity="0.65"/>' +
        '<path class="blm-contour-line blm-delay-2" d="M8 40 Q35 20 60 29 T112 22" stroke="currentColor" stroke-width="1.1" opacity="0.45"/>' +
        '<line x1="60" y1="4" x2="60" y2="41" stroke="#C5A059" stroke-width="1" stroke-dasharray="2 3" opacity="0.75"/>' +
        '</svg>'
    },
    {
      key: 'inbody',
      num: '05',
      code: 'INBODY BIO-IMPEDANCE',
      title: '인바디 체성분 분석',
      metric: '내장지방 · 부종 지수',
      desc: '단순 체중이 아닌 골격근량·내장지방 단면적·부위별 수분 부종을 수치화해 대사 처방에 반영합니다.',
      badge: '다이어트·소아성장',
      svg:
        '<svg viewBox="0 0 120 44" fill="none" aria-hidden="true">' +
        '<rect x="10" y="24" width="16" height="14" rx="3" fill="currentColor" opacity="0.35"/>' +
        '<rect x="34" y="16" width="16" height="22" rx="3" fill="currentColor" opacity="0.58"/>' +
        '<rect x="58" y="8" width="16" height="30" rx="3" fill="#C5A059"/>' +
        '<rect x="82" y="14" width="16" height="24" rx="3" fill="#6EE7B7" opacity="0.85"/>' +
        '</svg>'
    },
    {
      key: 'scalp',
      num: '06',
      code: 'HIGH-MAG TRICHOSCOPY',
      title: '두피 확대경 검사 (고배율 현미경)',
      metric: '200× 모낭 밀도',
      desc: '모공당 모발 개수, 연모화 비율, 두피 미세 염증과 피지 산화를 고배율 렌즈로 직접 확인합니다.',
      badge: '4대 유형 탈모',
      svg:
        '<svg viewBox="0 0 120 44" fill="none" aria-hidden="true">' +
        '<circle cx="60" cy="22" r="15" stroke="#C5A059" stroke-width="1.4" stroke-dasharray="3 2"/>' +
        '<circle cx="60" cy="22" r="7" stroke="currentColor" stroke-width="1.2" opacity="0.75"/>' +
        '<circle cx="60" cy="22" r="2.2" fill="#6EE7B7"/>' +
        '<line x1="34" y1="22" x2="43" y2="22" stroke="currentColor" stroke-width="1.1" opacity="0.55"/>' +
        '<line x1="77" y1="22" x2="86" y2="22" stroke="currentColor" stroke-width="1.1" opacity="0.55"/>' +
        '</svg>'
    },
    {
      key: 'endoscope',
      num: '07',
      code: 'NASAL ENDOSCOPY',
      title: '이비인후 비강 내시경',
      metric: '점막 부종 · 통기 확인',
      desc: '하비갑개 부종과 비강 점막 충혈·분비물 상태를 화면으로 직접 보며 비염 회복 경과를 살핍니다.',
      badge: '비염·구강호흡',
      svg:
        '<svg viewBox="0 0 120 44" fill="none" aria-hidden="true">' +
        '<path d="M18 22 C36 8, 84 8, 102 22 C84 36, 36 36, 18 22Z" stroke="currentColor" stroke-width="1.3" opacity="0.65"/>' +
        '<circle cx="60" cy="22" r="6" stroke="#C5A059" stroke-width="1.5"/>' +
        '<circle cx="60" cy="22" r="2" fill="#C5A059"/>' +
        '</svg>'
    },
    {
      key: 'liver',
      num: '08',
      code: 'CLINICAL SAFETY LAB',
      title: '원내 간·혈당 안전성 검사',
      metric: '320종 GMP · AST/ALT',
      desc: '복용 전후 간 효소(AST/ALT)와 혈당 지표를 원내에서 신속 점검해 안심할 수 있는 한약 처방을 지킵니다.',
      badge: '한약 안전 검증',
      svg:
        '<svg viewBox="0 0 120 44" fill="none" aria-hidden="true">' +
        '<path d="M60 6 L80 13 V23 C80 32 71 37 60 40 C49 37 40 32 40 23 V13 L60 6Z" stroke="#6EE7B7" stroke-width="1.4" fill="rgba(110,231,183,0.1)"/>' +
        '<path d="M52 22 L58 28 L69 17" stroke="#C5A059" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>'
    },
    {
      key: 'vascular',
      num: '09',
      code: 'APG VASCULAR AGE',
      title: '혈관노화도 · 말초순환',
      metric: '말초 탄성 · 혈류 파형',
      desc: '가속도 맥파(APG)로 손끝 말초 혈관 탄성과 혈액순환 저항을 분석해 냉증·만성피로 원인을 짚습니다.',
      badge: '공진단·냉증·두통',
      svg:
        '<svg viewBox="0 0 120 44" fill="none" aria-hidden="true">' +
        '<path class="blm-pulse-mini" d="M8 28 H28 L36 12 L46 34 L56 18 L66 28 H84 L92 14 L100 30 L112 24" stroke="#C5A059" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>'
    }
  ];

  // =========================================================================
  // CSS INJECTION (PHASE 1 + PHASE 2 + PHASE 3 + MOBILE 390x844 OPTIMIZATION)
  // =========================================================================
  function injectStyles() {
    if (document.getElementById('bareun-luxury-motion-css')) return;
    var style = document.createElement('style');
    style.id = 'bareun-luxury-motion-css';
    style.textContent = [
      /* Hide internal Custom Studio menu button across local preview & live clinic pages */
      '#btn-open-detail-studio, #header a#btn-open-detail-studio, #header .header-studio-btn, .header-studio-btn { display: none !important; visibility: hidden !important; pointer-events: none !important; }',
      /* Keep bottom-left GEO summary pill clear of left sidebar HUD widget on Desktop detail pages */
      '@media (min-width: 1025px) { body:has(#project-details-meta) #bareun-geo-ssr-top-dossier:not(.is-open) { left: calc(var(--left-col-width, 455px) + 18px) !important; bottom: 10px !important; } }',

      /* PHASE 1: Cross-Document View Transitions (Zero-JS MPA Silk Dissolve) */
      '@view-transition { navigation: auto; }',
      '::view-transition-old(root), ::view-transition-new(root) { animation-duration: 0.34s; animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1); }',
      'html.blm-page-leaving body { opacity: 0.88; transition: opacity 0.16s cubic-bezier(0.22, 1, 0.36, 1); }',

      /* PHASE 1: Breathe-Synced 8s Healing Atmosphere + Ultra-Light Tactile Hanji Grain */
      '#bareun-breathe-atmosphere {',
      '  position: fixed; inset: 0; width: 100%; max-width: 100vw; pointer-events: none; z-index: 3; overflow: hidden;',
      '  contain: strict; transform: translateZ(0);',
      '}',
      '#bareun-breathe-atmosphere .blm-aura-orb {',
      '  position: absolute; border-radius: 50%; filter: blur(72px); opacity: 0.55;',
      '  animation: blmBreatheAura 8.4s ease-in-out infinite;',
      '}',
      '#bareun-breathe-atmosphere .blm-aura-gold {',
      '  width: 44vw; height: 44vw; max-width: 560px; max-height: 560px;',
      '  top: -14%; right: -10%;',
      '  background: radial-gradient(circle, rgba(197, 160, 89, 0.11) 0%, rgba(197, 160, 89, 0.02) 56%, transparent 72%);',
      '}',
      '#bareun-breathe-atmosphere .blm-aura-sage {',
      '  width: 48vw; height: 48vw; max-width: 600px; max-height: 600px;',
      '  bottom: -18%; left: -12%; animation-delay: -4.2s;',
      '  background: radial-gradient(circle, rgba(45, 90, 67, 0.09) 0%, rgba(45, 90, 67, 0.02) 55%, transparent 72%);',
      '}',
      'body.theme-hanji #bareun-breathe-atmosphere .blm-aura-gold,',
      'body.is-body-explorer-page #bareun-breathe-atmosphere .blm-aura-gold {',
      '  background: radial-gradient(circle, rgba(197, 160, 89, 0.13) 0%, rgba(229, 198, 126, 0.03) 56%, transparent 72%);',
      '}',
      '#bareun-breathe-atmosphere .blm-hanji-grain {',
      '  position: absolute; inset: 0; opacity: 0.022; mix-blend-mode: overlay;',
      '  background-image: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'160\' height=\'160\' viewBox=\'0 0 160 160\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'160\' height=\'160\' filter=\'url(%23n)\' opacity=\'0.85\'/%3E%3C/svg%3E");',
      '  background-size: 160px 160px;',
      '}',
      '@keyframes blmBreatheAura {',
      '  0%, 100% { transform: scale(0.95) translate3d(0, 0, 0); opacity: 0.44; }',
      '  50% { transform: scale(1.07) translate3d(0, -10px, 0); opacity: 0.72; }',
      '}',

      /* PHASE 1: Below-the-fold Silk Reveal (Strictly never applied above initial fold) */
      '.blm-reveal-ready {',
      '  opacity: 0; transform: translate3d(0, 16px, 0);',
      '  transition: opacity 0.62s cubic-bezier(0.16, 1, 0.3, 1), transform 0.62s cubic-bezier(0.16, 1, 0.3, 1);',
      '}',
      '.blm-reveal-ready.is-revealed { opacity: 1; transform: translate3d(0, 0, 0); }',

      /* PHASE 2: Floating 3-Second Symptom Concierge Pill (Exact Collision-Free Placement) */
      '#bareun-concierge-fab {',
      '  --blm-fab-bg: rgba(15, 17, 16, 0.90);',
      '  --blm-fab-ink: #FDFBF7;',
      '  --blm-fab-sub: #E5C67E;',
      '  --blm-fab-border: rgba(197, 160, 89, 0.52);',
      '  --blm-fab-shadow: 0 12px 30px rgba(8, 10, 9, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.10);',
      '  position: fixed; right: 20px; bottom: 20px; z-index: 13500;',
      '  display: inline-flex; align-items: center; gap: 9px;',
      '  padding: 10px 16px 10px 13px; border-radius: 999px;',
      '  background: var(--blm-fab-bg); color: var(--blm-fab-ink);',
      '  border: 1px solid var(--blm-fab-border); box-shadow: var(--blm-fab-shadow);',
      '  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);',
      '  font-family: "Pretendard", -apple-system, BlinkMacSystemFont, sans-serif;',
      '  font-size: 13px; font-weight: 700; letter-spacing: -0.02em; line-height: 1;',
      '  cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;',
      '  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease, border-color 0.28s ease, opacity 0.24s ease;',
      '}',
      '#bareun-concierge-fab.is-light-surface {',
      '  --blm-fab-bg: rgba(252, 249, 242, 0.94);',
      '  --blm-fab-ink: #171512;',
      '  --blm-fab-sub: #8C6825;',
      '  --blm-fab-border: rgba(197, 160, 89, 0.62);',
      '  --blm-fab-shadow: 0 10px 28px rgba(45, 36, 22, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.9);',
      '}',
      '#bareun-concierge-fab .blm-fab-pulse {',
      '  position: relative; width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0;',
      '  background: linear-gradient(135deg, #6EE7B7 0%, #C5A059 100%);',
      '  box-shadow: 0 0 10px rgba(197, 160, 89, 0.72);',
      '}',
      '#bareun-concierge-fab .blm-fab-pulse::after {',
      '  content: ""; position: absolute; inset: -4px; border-radius: 50%;',
      '  border: 1.5px solid rgba(197, 160, 89, 0.65);',
      '  animation: blmFabPing 3.2s cubic-bezier(0, 0, 0.2, 1) infinite;',
      '}',
      '@keyframes blmFabPing {',
      '  0% { transform: scale(0.8); opacity: 0.85; }',
      '  75%, 100% { transform: scale(2.05); opacity: 0; }',
      '}',
      '#bareun-concierge-fab .blm-fab-text { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }',
      '#bareun-concierge-fab .blm-fab-kicker { font-size: 9.5px; font-weight: 800; letter-spacing: 0.08em; color: var(--blm-fab-sub); text-transform: uppercase; }',
      '#bareun-concierge-fab .blm-fab-label { font-size: 13px; font-weight: 800; color: var(--blm-fab-ink); white-space: nowrap; }',
      '#bareun-concierge-fab .blm-fab-arrow { font-size: 12px; color: var(--blm-fab-sub); transition: transform 0.25s ease; }',

      /* Desktop hover polish */
      '@media (hover: hover) and (pointer: fine) {',
      '  #bareun-concierge-fab:hover {',
      '    border-color: #E5C67E;',
      '    box-shadow: 0 16px 36px rgba(197, 160, 89, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.2);',
      '  }',
      '  #bareun-concierge-fab:hover .blm-fab-arrow { transform: translateX(3px); }',
      '}',

      /* Page-Specific Desktop Coordinates (Zero Collision) */
      '#bareun-concierge-fab.is-mode-detail, #bareun-concierge-fab.is-mode-director { right: 68px; bottom: 12px; }',
      '#bareun-concierge-fab.is-mode-home3d { right: 20px; bottom: 96px; }',
      '#bareun-concierge-fab.is-mode-body-explorer { right: 214px; bottom: 18px; }',
      '#bareun-concierge-fab.is-mode-location { right: 20px; bottom: 18px; }',

      /* Body-explorer popup-open-mode hide */
      'body.popup-open-mode #bareun-concierge-fab { opacity: 0 !important; pointer-events: none !important; transform: translateY(10px) !important; }',

      /* Mobile (<= 1024px / 390x844) Coordinates & Compact Thumb ergonomics */
      '@media (max-width: 1024px) {',
      '  #bareun-concierge-fab {',
      '    padding: 9px 13px 9px 11px; gap: 7px;',
      '    min-height: 40px;',
      '  }',
      '  #bareun-concierge-fab .blm-fab-kicker { display: none; }',
      '  #bareun-concierge-fab .blm-fab-label { font-size: 12.2px; }',
      '  #bareun-concierge-fab.is-mode-detail, #bareun-concierge-fab.is-mode-director,',
      '  #bareun-concierge-fab.is-mode-location, #bareun-concierge-fab.is-mode-vertical {',
      '    right: 12px; left: auto; bottom: calc(68px + env(safe-area-inset-bottom, 0px));',
      '  }',
      '  #bareun-concierge-fab.is-mode-home3d {',
      '    right: 12px; left: auto; top: 72px; bottom: auto;',
      '  }',
      '  #bareun-concierge-fab.is-mode-body-explorer {',
      '    right: 10px; left: auto; bottom: calc(156px + env(safe-area-inset-bottom, 0px));',
      '  }',
      '}',
      '@media (max-width: 900px) { #bareun-concierge-fab { display: none !important; } }',

      /* PHASE 2: Liquid Glass Modal (Desktop Dialog) & Native Bottom Sheet (Mobile) — Emil Kowalski 240ms ease-out + scale(0.95) */
      '#bareun-concierge-modal {',
      '  position: fixed; inset: 0; z-index: 26500;',
      '  display: flex; align-items: center; justify-content: center; padding: 20px;',
      '  background: rgba(8, 10, 9, 0.68);',
      '  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);',
      '  opacity: 0; visibility: hidden; pointer-events: none;',
      '  transition: opacity 0.22s cubic-bezier(0.23, 1, 0.32, 1), visibility 0.22s ease;',
      '  font-family: "Pretendard", -apple-system, BlinkMacSystemFont, sans-serif;',
      '  box-sizing: border-box;',
      '}',
      '#bareun-concierge-modal * { box-sizing: border-box; }',
      '#bareun-concierge-modal.is-open { opacity: 1; visibility: visible; pointer-events: auto; }',
      '.blm-modal-sheet {',
      '  position: relative; width: min(820px, 100%); max-height: 88vh;',
      '  display: flex; flex-direction: column; overflow: hidden;',
      '  border-radius: 26px;',
      '  background: linear-gradient(155deg, rgba(22, 24, 22, 0.97) 0%, rgba(13, 15, 14, 0.98) 100%);',
      '  border: 1px solid rgba(197, 160, 89, 0.38);',
      '  box-shadow: 0 32px 84px rgba(0, 0, 0, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.12);',
      '  color: #F7F4EE;',
      '  transform: translate3d(0, 14px, 0) scale(0.95);',
      '  transition: transform 0.24s cubic-bezier(0.23, 1, 0.32, 1);',
      '}',
      '#bareun-concierge-modal.is-open .blm-modal-sheet { transform: translate3d(0, 0, 0) scale(1); }',
      '.blm-sheet-drag-bar {',
      '  display: none; width: 42px; height: 4px; border-radius: 999px;',
      '  background: rgba(245, 239, 230, 0.28); margin: 10px auto 4px; flex-shrink: 0;',
      '}',
      '.blm-modal-head {',
      '  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;',
      '  padding: 20px 24px 14px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); flex-shrink: 0;',
      '}',
      '.blm-head-eyebrow {',
      '  display: inline-flex; align-items: center; gap: 6px;',
      '  font-size: 11px; font-weight: 800; letter-spacing: 0.1em; color: #E5C67E; text-transform: uppercase;',
      '}',
      '.blm-head-title {',
      '  margin: 5px 0 0; font-family: "Noto Serif KR", Georgia, serif;',
      '  font-size: clamp(18px, 2.2vw, 22px); font-weight: 700; color: #FDFBF7; line-height: 1.3; word-break: keep-all;',
      '}',
      '.blm-head-close {',
      '  width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0;',
      '  border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(255, 255, 255, 0.06);',
      '  color: #F7F4EE; font-size: 16px; cursor: pointer;',
      '  display: inline-flex; align-items: center; justify-content: center;',
      '  transition: background 0.2s ease, border-color 0.2s ease;',
      '}',
      '.blm-head-close:hover { background: rgba(197, 160, 89, 0.2); border-color: rgba(229, 198, 126, 0.55); }',

      /* Modal Mode Switcher Tabs */
      '.blm-mode-tabs {',
      '  display: grid; grid-template-columns: 1fr 1fr; gap: 8px;',
      '  padding: 12px 24px 0; flex-shrink: 0;',
      '}',
      '.blm-mode-tab {',
      '  appearance: none; min-height: 42px; padding: 9px 12px; border-radius: 12px;',
      '  border: 1px solid rgba(255, 255, 255, 0.11); background: rgba(255, 255, 255, 0.04);',
      '  color: rgba(247, 244, 238, 0.72); font-family: inherit; font-size: 13px; font-weight: 700;',
      '  cursor: pointer; transition: all 0.2s ease;',
      '  display: inline-flex; align-items: center; justify-content: center; gap: 6px; white-space: nowrap;',
      '}',
      '.blm-mode-tab.is-active {',
      '  background: linear-gradient(135deg, rgba(197, 160, 89, 0.24) 0%, rgba(45, 90, 67, 0.26) 100%);',
      '  border-color: rgba(229, 198, 126, 0.65); color: #FDFBF7;',
      '  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.24);',
      '}',

      /* Modal Scroll Body */
      '.blm-modal-body {',
      '  padding: 16px 24px 24px; overflow-y: auto; overscroll-behavior: contain;',
      '  -webkit-overflow-scrolling: touch; flex: 1 1 auto;',
      '}',
      '.blm-panel { display: none; }',
      '.blm-panel.is-active { display: block; animation: blmFadeUp 0.28s cubic-bezier(0.16, 1, 0.3, 1); }',
      '@keyframes blmFadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }',

      /* Step Indicator & Back Button */
      '.blm-step-bar {',
      '  display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px;',
      '}',
      '.blm-step-pills { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 700; color: rgba(247, 244, 238, 0.56); }',
      '.blm-step-pill { padding: 4px 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08); }',
      '.blm-step-pill.is-cur { background: rgba(197, 160, 89, 0.22); border-color: rgba(229, 198, 126, 0.55); color: #F5E6C4; }',
      '.blm-step-back {',
      '  appearance: none; padding: 6px 12px; border-radius: 999px; min-height: 34px;',
      '  border: 1px solid rgba(255, 255, 255, 0.16); background: rgba(255, 255, 255, 0.05);',
      '  color: #E5C67E; font-family: inherit; font-size: 12px; font-weight: 700; cursor: pointer;',
      '}',

      /* Step 1: 6 Symptom Cluster Cards */
      '.blm-cluster-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }',
      '.blm-cluster-card {',
      '  appearance: none; text-align: left; width: 100%; padding: 14px 15px; border-radius: 16px;',
      '  border: 1px solid rgba(255, 255, 255, 0.10); background: rgba(255, 255, 255, 0.035);',
      '  color: #FDFBF7; cursor: pointer; font-family: inherit;',
      '  display: flex; align-items: flex-start; gap: 12px; min-height: 76px;',
      '  transition: transform 0.22s ease, border-color 0.22s ease, background 0.22s ease;',
      '}',
      '.blm-cluster-card:hover, .blm-cluster-card:focus-visible {',
      '  border-color: rgba(229, 198, 126, 0.65); background: rgba(197, 160, 89, 0.10); outline: none;',
      '  transform: translateY(-2px);',
      '}',
      '.blm-cluster-ico {',
      '  width: 38px; height: 38px; border-radius: 12px; flex-shrink: 0;',
      '  background: rgba(197, 160, 89, 0.14); border: 1px solid rgba(197, 160, 89, 0.28);',
      '  display: inline-flex; align-items: center; justify-content: center; font-size: 18px;',
      '}',
      '.blm-cluster-title { display: block; font-size: 14px; font-weight: 800; color: #FDFBF7; line-height: 1.35; word-break: keep-all; }',
      '.blm-cluster-sub { display: block; margin-top: 4px; font-size: 12px; color: rgba(245, 239, 230, 0.68); line-height: 1.45; word-break: keep-all; }',

      /* Step 2: Sub-symptom Chips */
      '.blm-sub-heading { margin: 0 0 12px; font-size: 14px; color: rgba(245, 239, 230, 0.84); line-height: 1.5; word-break: keep-all; }',
      '.blm-sub-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }',
      '.blm-sub-btn {',
      '  appearance: none; text-align: left; width: 100%; min-height: 54px; padding: 13px 15px;',
      '  border-radius: 14px; border: 1px solid rgba(197, 160, 89, 0.28);',
      '  background: rgba(255, 255, 255, 0.04); color: #FDFBF7; font-family: inherit;',
      '  display: flex; align-items: center; justify-content: space-between; gap: 10px; cursor: pointer;',
      '  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;',
      '}',
      '.blm-sub-btn:hover { border-color: #E5C67E; background: rgba(197, 160, 89, 0.14); transform: translateY(-1px); }',
      '.blm-sub-btn-title { font-size: 13.5px; font-weight: 800; line-height: 1.35; word-break: keep-all; }',
      '.blm-sub-btn-arrow { color: #E5C67E; font-size: 14px; flex-shrink: 0; }',

      /* Step 3: Prescription Result Card */
      '.blm-result-card {',
      '  padding: 18px; border-radius: 18px;',
      '  background: linear-gradient(150deg, rgba(45, 90, 67, 0.22) 0%, rgba(197, 160, 89, 0.10) 100%);',
      '  border: 1px solid rgba(229, 198, 126, 0.42);',
      '}',
      '.blm-result-kicker { font-size: 11px; font-weight: 800; letter-spacing: 0.08em; color: #6EE7B7; }',
      '.blm-result-title { margin: 6px 0 8px; font-family: "Noto Serif KR", serif; font-size: clamp(17px, 2.2vw, 20px); font-weight: 700; color: #FDFBF7; line-height: 1.35; word-break: keep-all; }',
      '.blm-result-desc { margin: 0 0 14px; font-size: 13.5px; line-height: 1.68; color: rgba(247, 244, 238, 0.86); word-break: keep-all; }',
      '.blm-exam-box { padding: 12px 14px; border-radius: 14px; background: rgba(10, 12, 11, 0.45); border: 1px solid rgba(255, 255, 255, 0.08); margin-bottom: 12px; }',
      '.blm-exam-box-label { display: block; font-size: 11px; font-weight: 800; color: #E5C67E; margin-bottom: 8px; }',
      '.blm-exam-chips { display: flex; flex-wrap: wrap; gap: 6px; }',
      '.blm-exam-chip { padding: 5px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: rgba(197, 160, 89, 0.16); border: 1px solid rgba(229, 198, 126, 0.35); color: #F7EFDD; }',
      '.blm-meta-lines { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }',
      '.blm-meta-pill { padding: 9px 11px; border-radius: 11px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); font-size: 11.8px; line-height: 1.45; color: rgba(245, 239, 230, 0.84); word-break: keep-all; }',
      '.blm-meta-pill strong { display: block; font-size: 10.5px; color: #E5C67E; margin-bottom: 2px; }',
      '.blm-cta-primary {',
      '  display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 48px;',
      '  padding: 12px 16px; border-radius: 14px; text-decoration: none;',
      '  background: linear-gradient(135deg, #D4AF37 0%, #B48A36 100%); color: #11110E;',
      '  font-size: 14.5px; font-weight: 800; letter-spacing: -0.02em;',
      '  box-shadow: 0 10px 24px rgba(197, 160, 89, 0.28); transition: transform 0.2s ease, filter 0.2s ease;',
      '}',
      '.blm-cta-primary:hover { filter: brightness(1.06); transform: translateY(-1px); }',
      '.blm-cta-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 9px; }',
      '.blm-cta-sub {',
      '  display: flex; align-items: center; justify-content: center; gap: 5px; min-height: 44px; padding: 9px 8px;',
      '  border-radius: 12px; text-decoration: none; font-size: 12.5px; font-weight: 700;',
      '  background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.12); color: #F7F4EE;',
      '  transition: background 0.2s ease, border-color 0.2s ease; white-space: nowrap;',
      '}',
      '.blm-cta-sub:hover { background: rgba(255, 255, 255, 0.12); border-color: rgba(229, 198, 126, 0.5); }',
      '.blm-cta-hud-link {',
      '  appearance: none; width: 100%; margin-top: 10px; min-height: 42px; padding: 9px 14px;',
      '  border-radius: 12px; border: 1px dashed rgba(110, 231, 183, 0.44);',
      '  background: rgba(16, 185, 129, 0.08); color: #A7F3D0; font-family: inherit;',
      '  font-size: 12.5px; font-weight: 700; cursor: pointer;',
      '}',
      '.blm-legal-foot { margin-top: 12px; font-size: 11px; line-height: 1.5; color: rgba(245, 239, 230, 0.52); word-break: keep-all; }',

      /* PHASE 3: 9-Exam Interactive Bio-HUD Bento Grid */
      '.blm-hud-wrap { display: flex; flex-direction: column; gap: 12px; }',
      '.blm-hud-intro { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; flex-wrap: wrap; }',
      '.blm-hud-intro p { margin: 0; font-size: 12.8px; line-height: 1.55; color: rgba(245, 239, 230, 0.78); word-break: keep-all; }',
      '.blm-hud-hero-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }',
      '.blm-hud-card {',
      '  position: relative; overflow: hidden; border-radius: 18px; padding: 14px;',
      '  background: linear-gradient(160deg, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.02) 100%);',
      '  border: 1px solid rgba(255, 255, 255, 0.10); color: #F7F4EE;',
      '  display: flex; flex-direction: column; gap: 9px;',
      '  transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;',
      '}',
      '.blm-hud-card.is-highlighted { border-color: #E5C67E; box-shadow: 0 0 0 1px rgba(229, 198, 126, 0.35), 0 12px 26px rgba(197, 160, 89, 0.16); }',
      '.blm-hud-card-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }',
      '.blm-hud-code { font-size: 10px; font-weight: 800; letter-spacing: 0.09em; color: #E5C67E; }',
      '.blm-hud-badge { padding: 3px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 700; background: rgba(110, 231, 183, 0.13); color: #6EE7B7; border: 1px solid rgba(110, 231, 183, 0.28); white-space: nowrap; }',
      '.blm-hud-title { margin: 0; font-size: 14.5px; font-weight: 800; color: #FDFBF7; line-height: 1.3; word-break: keep-all; }',
      '.blm-hud-desc { margin: 0; font-size: 12px; line-height: 1.52; color: rgba(245, 239, 230, 0.74); word-break: keep-all; }',

      /* Bio-HUD Card 01: Interactive DITI Thermal Morph */
      '.blm-diti-stage {',
      '  position: relative; height: 106px; border-radius: 13px; overflow: hidden;',
      '  background: radial-gradient(circle at 50% 24%, rgba(239, 68, 68, 0.72) 0%, rgba(245, 158, 11, 0.34) 36%, rgba(30, 58, 138, 0.56) 82%, #0C1018 100%);',
      '  border: 1px solid rgba(255, 255, 255, 0.10);',
      '  display: flex; align-items: center; justify-content: space-between; padding: 10px 12px;',
      '  cursor: pointer; transition: background 0.65s ease, border-color 0.3s ease;',
      '}',
      '.blm-diti-stage.is-balanced {',
      '  background: radial-gradient(circle at 50% 62%, rgba(245, 158, 11, 0.42) 0%, rgba(16, 185, 129, 0.44) 48%, rgba(15, 36, 32, 0.85) 100%);',
      '  border-color: rgba(110, 231, 183, 0.45);',
      '}',
      '.blm-diti-readout { display: flex; flex-direction: column; gap: 4px; z-index: 2; }',
      '.blm-diti-state { font-size: 11px; font-weight: 800; color: #FDFBF7; }',
      '.blm-diti-temp { font-size: 11px; color: rgba(255, 255, 255, 0.86); font-variant-numeric: tabular-nums; }',
      '.blm-diti-toggle {',
      '  appearance: none; align-self: flex-start; margin-top: 2px; padding: 4px 9px; border-radius: 999px;',
      '  border: 1px solid rgba(255, 255, 255, 0.28); background: rgba(10, 12, 11, 0.52);',
      '  color: #FDFBF7; font-family: inherit; font-size: 10.5px; font-weight: 700; cursor: pointer;',
      '}',
      '.blm-diti-silhouette { width: 46px; height: 84px; flex-shrink: 0; opacity: 0.92; filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.28)); }',

      /* Bio-HUD Card 02: Live 60fps SVG HRV Pulse */
      '.blm-hrv-stage {',
      '  position: relative; height: 106px; border-radius: 13px; overflow: hidden;',
      '  background: linear-gradient(180deg, rgba(16, 28, 24, 0.95) 0%, rgba(9, 14, 13, 0.98) 100%);',
      '  border: 1px solid rgba(110, 231, 183, 0.22); padding: 10px 11px;',
      '  display: flex; flex-direction: column; justify-content: space-between;',
      '}',
      '.blm-hrv-svg { width: 100%; height: 52px; display: block; }',
      '.blm-hrv-wave {',
      '  stroke-dasharray: 280; stroke-dashoffset: 280;',
      '  animation: blmHrvFlow 2.6s linear infinite;',
      '}',
      '@keyframes blmHrvFlow {',
      '  0% { stroke-dashoffset: 280; }',
      '  100% { stroke-dashoffset: 0; }',
      '}',
      '.blm-hrv-bar-row { display: flex; align-items: center; justify-content: space-between; font-size: 10.5px; color: rgba(245, 239, 230, 0.78); }',
      '.blm-hrv-track { height: 5px; border-radius: 999px; background: rgba(255, 255, 255, 0.10); overflow: hidden; margin-top: 4px; }',
      '.blm-hrv-fill { width: 62%; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #6EE7B7, #E5C67E); animation: blmBreatheWidth 5.5s ease-in-out infinite; }',
      '@keyframes blmBreatheWidth { 0%, 100% { width: 54%; } 50% { width: 70%; } }',

      /* Bio-HUD Card 03: Live Gold Ultrasound Scanline */
      '.blm-us-stage {',
      '  position: relative; height: 106px; border-radius: 13px; overflow: hidden;',
      '  background: radial-gradient(ellipse at 50% 0%, rgba(197, 160, 89, 0.26) 0%, rgba(17, 20, 19, 0.96) 72%);',
      '  border: 1px solid rgba(197, 160, 89, 0.28); padding: 10px 11px;',
      '  display: flex; flex-direction: column; justify-content: space-between;',
      '}',
      '.blm-us-beam {',
      '  position: absolute; top: 0; bottom: 0; width: 34%; left: -35%;',
      '  background: linear-gradient(90deg, transparent, rgba(229, 198, 126, 0.36), transparent);',
      '  animation: blmScanSweep 3.4s cubic-bezier(0.4, 0, 0.2, 1) infinite; pointer-events: none;',
      '}',
      '@keyframes blmScanSweep { 0% { left: -35%; } 100% { left: 105%; } }',
      '.blm-us-svg { width: 100%; height: 54px; display: block; position: relative; z-index: 2; }',
      '.blm-us-meta { position: relative; z-index: 2; display: flex; justify-content: space-between; font-size: 10.5px; color: #F5E6C4; font-weight: 700; }',

      /* Bio-HUD Secondary 6-Exam Grid */
      '.blm-hud-sub-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; }',
      '.blm-hud-mini {',
      '  border-radius: 14px; padding: 11px 12px;',
      '  background: rgba(255, 255, 255, 0.035); border: 1px solid rgba(255, 255, 255, 0.09);',
      '  display: flex; flex-direction: column; gap: 6px; transition: border-color 0.22s ease, background 0.22s ease;',
      '}',
      '.blm-hud-mini:hover { border-color: rgba(229, 198, 126, 0.5); background: rgba(197, 160, 89, 0.07); }',
      '.blm-hud-mini.is-highlighted { border-color: #E5C67E; background: rgba(197, 160, 89, 0.13); }',
      '.blm-hud-mini-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }',
      '.blm-hud-mini-num { font-size: 10px; font-weight: 800; color: #E5C67E; letter-spacing: 0.06em; }',
      '.blm-hud-mini-tag { font-size: 10px; color: rgba(245, 239, 230, 0.62); }',
      '.blm-hud-mini-svg { height: 34px; color: #E5C67E; }',
      '.blm-hud-mini-svg svg { width: 100%; height: 100%; display: block; }',
      '.blm-hud-mini-title { margin: 0; font-size: 13px; font-weight: 800; color: #FDFBF7; line-height: 1.3; word-break: keep-all; }',
      '.blm-hud-mini-desc { margin: 0; font-size: 11.4px; line-height: 1.48; color: rgba(245, 239, 230, 0.68); word-break: keep-all; }',

      /* Bio-HUD Precision Count-Up Trust Strip */
      '.blm-trust-strip {',
      '  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px;',
      '  padding: 12px; border-radius: 15px;',
      '  background: rgba(197, 160, 89, 0.09); border: 1px solid rgba(197, 160, 89, 0.26);',
      '}',
      '.blm-trust-cell { text-align: center; }',
      '.blm-trust-val { display: block; font-family: "Noto Serif KR", serif; font-size: 18px; font-weight: 700; color: #F5E6C4; font-variant-numeric: tabular-nums; }',
      '.blm-trust-lbl { display: block; margin-top: 2px; font-size: 10.8px; color: rgba(245, 239, 230, 0.72); word-break: keep-all; }',

      /* Director Page Left-Panel Mini Bio-HUD Trigger Card */
      '#bareun-director-hud-widget {',
      '  margin-top: 12px; padding: 13px 14px; border-radius: 16px;',
      '  background: linear-gradient(145deg, rgba(16, 22, 19, 0.94) 0%, rgba(25, 22, 18, 0.94) 100%);',
      '  border: 1px solid rgba(197, 160, 89, 0.42);',
      '  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.22);',
      '  color: #FDFBF7; cursor: pointer; text-align: left; width: 100%;',
      '  font-family: "Pretendard", -apple-system, BlinkMacSystemFont, sans-serif;',
      '  display: flex; flex-direction: column; gap: 8px;',
      '  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;',
      '}',
      '#bareun-director-hud-widget:hover { border-color: #E5C67E; transform: translateY(-2px); box-shadow: 0 14px 32px rgba(197, 160, 89, 0.22); }',
      'body.theme-hanji #bareun-director-hud-widget {',
      '  background: linear-gradient(145deg, #1A1917 0%, #24201B 100%);',
      '  border-color: rgba(197, 160, 89, 0.58);',
      '}',
      '.blm-dir-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
      '.blm-dir-kicker { font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; color: #6EE7B7; }',
      '.blm-dir-open { font-size: 11px; font-weight: 800; color: #E5C67E; }',
      '.blm-dir-title { font-size: 13.5px; font-weight: 800; color: #FDFBF7; line-height: 1.35; word-break: keep-all; }',
      '.blm-dir-wave { width: 100%; height: 26px; display: block; }',
      '.blm-dir-metrics { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 11px; color: rgba(245, 239, 230, 0.78); }',
      '.blm-dir-metrics strong { color: #F5E6C4; }',

      /* Director Mobile Inline Full Bio-HUD Section (Strictly Mobile <=1024px so Desktop 17-plate runway stays 100% untouched) */
      '#bareun-bio-hud-bento {',
      '  display: none; width: 100%; margin: 16px 0; padding: 18px 15px; border-radius: 20px;',
      '  scroll-margin-top: 66px;',
      '  background: linear-gradient(160deg, #131615 0%, #191714 100%);',
      '  border: 1px solid rgba(197, 160, 89, 0.40); color: #FDFBF7;',
      '  font-family: "Pretendard", -apple-system, BlinkMacSystemFont, sans-serif;',
      '}',
      '#bareun-bio-hud-bento .blm-inline-kicker { font-size: 10.5px; font-weight: 800; letter-spacing: 0.09em; color: #E5C67E; }',
      '#bareun-bio-hud-bento .blm-inline-h2 { margin: 5px 0 6px; font-family: "Noto Serif KR", serif; font-size: 18px; font-weight: 700; color: #FDFBF7; line-height: 1.35; word-break: keep-all; }',

      /* Mobile Bottom-Sheet Responsive Rules (<= 900px / 390x844) */
      '@media (max-width: 1024px) {',
      '  #bareun-bio-hud-bento { display: block; }',
      '}',
      '@media (max-width: 900px) {',
      '  #bareun-breathe-atmosphere { width: 100%; max-width: 100vw; overflow: hidden; }',
      '  #bareun-breathe-atmosphere .blm-aura-orb { right: 0 !important; left: 0 !important; margin-inline: auto !important; width: 82vw !important; max-width: 320px !important; height: 82vw !important; max-height: 320px !important; }',
      '  #bareun-concierge-modal { align-items: flex-end; padding: 0; }',
      '  .blm-modal-sheet {',
      '    width: 100%; max-width: 100vw; max-height: 87dvh;',
      '    border-radius: 24px 24px 0 0; border-bottom: none;',
      '    transform: translate3d(0, 100%, 0);',
      '  }',
      '  #bareun-concierge-modal.is-open .blm-modal-sheet { transform: translate3d(0, 0, 0); }',
      '  .blm-sheet-drag-bar { display: block; }',
      '  .blm-modal-head { padding: 10px 16px 12px; }',
      '  .blm-head-title { font-size: 17px; }',
      '  .blm-mode-tabs { padding: 10px 16px 0; gap: 6px; }',
      '  .blm-mode-tab { font-size: 12.2px; padding: 8px 8px; }',
      '  .blm-modal-body { padding: 14px 16px calc(22px + env(safe-area-inset-bottom, 0px)); }',
      '  .blm-step-bar { gap: 6px; flex-wrap: nowrap; }',
      '  .blm-step-pills { gap: 4px; font-size: 10.5px; min-width: 0; }',
      '  .blm-step-pill { padding: 4px 7px; white-space: nowrap; }',
      '  .blm-step-back { padding: 5px 9px; font-size: 11px; white-space: nowrap; flex-shrink: 0; min-height: 30px; }',
      '  .blm-cluster-grid, .blm-sub-list, .blm-meta-lines { grid-template-columns: 1fr; }',
      '  .blm-hud-hero-grid { grid-template-columns: 1fr; }',
      '  .blm-hud-sub-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }',
      '  .blm-trust-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }',
      '  .blm-cta-row { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }',
      '  .blm-cta-sub { font-size: 11.5px; padding: 9px 4px; }',
      '}',

      /* CRAFT DESIGN & TASTE LAYER: Emil Kowalski Tactile Motion + Korean Editorial Typography + Impeccable Specular Hairlines */
      'html { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; }',
      'h1, h2, h3, .blm-head-title, .blm-result-title, .blm-inline-h2 { text-wrap: balance; word-break: keep-all; }',
      'p, .blm-cluster-sub, .blm-hud-mini-desc { text-wrap: pretty; word-break: keep-all; }',
      'a[href^="tel:"], .blm-trust-val, .blm-dir-metrics strong { font-variant-numeric: tabular-nums; }',
      '.blm-cluster-card, .blm-sub-btn, .blm-mode-tab, .blm-hud-mini, #bareun-director-hud-widget {',
      '  transition: transform 0.2s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;',
      '  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);',
      '}',
      '#bareun-concierge-fab:active, .blm-cluster-card:active, .blm-sub-btn:active, .blm-mode-tab:active,',
      '.blm-step-back:active, .blm-head-close:active, #bareun-director-hud-widget:active,',
      '#project-details-launch-cta:active, .blm-cta-primary:active, .blm-cta-sub:active {',
      '  transform: scale(0.97) !important;',
      '}',
      '#bareun-concierge-fab:focus-visible, .blm-cluster-card:focus-visible, .blm-sub-btn:focus-visible,',
      '.blm-mode-tab:focus-visible, .blm-head-close:focus-visible, #bareun-director-hud-widget:focus-visible {',
      '  outline: 2px solid #E5C67E; outline-offset: 3px;',
      '}',

      /* Strict prefers-reduced-motion accessibility guard */
      '@media (prefers-reduced-motion: reduce) {',
      '  #bareun-breathe-atmosphere .blm-aura-orb,',
      '  #bareun-concierge-fab .blm-fab-pulse::after,',
      '  .blm-hrv-wave, .blm-hrv-fill, .blm-us-beam { animation: none !important; }',
      '  .blm-reveal-ready { opacity: 1 !important; transform: none !important; transition: none !important; }',
      '  ::view-transition-old(root), ::view-transition-new(root) { animation: none !important; }',
      '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  // =========================================================================
  // MODULE 1: BREATHE ATMOSPHERE, VIEW TRANSITION FALLBACK, REVEAL & COUNT-UP
  // =========================================================================
  function mountAtmosphere() {
    if (document.getElementById('bareun-breathe-atmosphere')) return;
    var wrap = document.createElement('div');
    wrap.id = 'bareun-breathe-atmosphere';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML =
      '<div class="blm-aura-orb blm-aura-gold"></div>' +
      '<div class="blm-aura-orb blm-aura-sage"></div>' +
      '<div class="blm-hanji-grain"></div>';
    document.body.appendChild(wrap);
  }

  function setupSilkNavigationFallback() {
    if (prefersReducedMotion) return;
    window.addEventListener('pageshow', function () {
      document.documentElement.classList.remove('blm-page-leaving');
    });
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (
        !href ||
        href.charAt(0) === '#' ||
        href.indexOf('tel:') === 0 ||
        href.indexOf('mailto:') === 0 ||
        href.indexOf('javascript:') === 0 ||
        a.getAttribute('target') === '_blank' ||
        a.hasAttribute('download')
      ) {
        return;
      }
      try {
        var url = new URL(a.href, window.location.href);
        if (url.origin !== window.location.origin || url.pathname === window.location.pathname && url.hash) return;
      } catch (err) {
        return;
      }
      document.documentElement.classList.add('blm-page-leaving');
      setTimeout(function () {
        document.documentElement.classList.remove('blm-page-leaving');
      }, 900);
    }, { passive: true });
  }

  function animateCountUp(container) {
    if (!container) return;
    var nodes = container.querySelectorAll('[data-blm-count]');
    nodes.forEach(function (el) {
      if (el.dataset.blmCounted === '1') return;
      el.dataset.blmCounted = '1';
      var target = parseFloat(el.getAttribute('data-blm-count') || '0');
      var decimals = parseInt(el.getAttribute('data-blm-dec') || '0', 10);
      var suffix = el.getAttribute('data-blm-suffix') || '';
      if (prefersReducedMotion || isNaN(target)) {
        el.textContent = target.toFixed(decimals) + suffix;
        return;
      }
      var start = performance.now();
      var dur = 920;
      function tick(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function setupBelowFoldReveal(mode) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;
    if (mode === 'home3d' || mode === 'body-explorer') return;
    // Strictly only observe elements below the initial viewport fold so Hero LCP is 100% immediate
    var vh = window.innerHeight || 800;
    var candidates = [];
    if (mode === 'vertical' || mode === 'location') {
      candidates = Array.from(document.querySelectorAll('section, article, .clinic-faq-item, .loc-card, .compare-card'));
    } else if (window.innerWidth <= 1024) {
      candidates = Array.from(document.querySelectorAll('#bareun-bio-hud-bento, #clinic-faq-card, .clinic-faq-item'));
    }
    var toObserve = candidates.filter(function (el) {
      if (!el || el.id === 'bareun-geo-ssr-top-dossier') return false;
      var r = el.getBoundingClientRect();
      return r.height > 0 && r.top > vh * 0.96;
    });
    if (!toObserve.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (ent.isIntersecting) {
          ent.target.classList.add('is-revealed');
          animateCountUp(ent.target);
          io.unobserve(ent.target);
        }
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.04 });
    toObserve.forEach(function (el) {
      el.classList.add('blm-reveal-ready');
      io.observe(el);
    });
  }

  function setupDesktopMagnetic(el) {
    if (!isFinePointer || prefersReducedMotion || !el) return;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var dx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 6;
      var dy = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 4;
      el.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
    }, { passive: true });
    el.addEventListener('pointerleave', function () {
      el.style.transform = '';
    }, { passive: true });
  }

  // =========================================================================
  // MODULE 3A: PHASE 3 — 9-EXAM BIO-HUD BENTO HTML BUILDER & INTERACTION
  // =========================================================================
  function buildBioHudBentoHtml(highlightKeys) {
    var hl = Array.isArray(highlightKeys) ? highlightKeys : [];
    function hlClass(key) {
      return hl.indexOf(key) !== -1 ? ' is-highlighted' : '';
    }

    var secondaryCardsHtml = SECONDARY_EXAMS.map(function (ex) {
      return (
        '<div class="blm-hud-mini' + hlClass(ex.key) + '" data-blm-exam="' + ex.key + '">' +
          '<div class="blm-hud-mini-top">' +
            '<span class="blm-hud-mini-num">' + ex.num + ' · ' + ex.metric + '</span>' +
            '<span class="blm-hud-mini-tag">' + ex.badge + '</span>' +
          '</div>' +
          '<div class="blm-hud-mini-svg">' + ex.svg + '</div>' +
          '<h4 class="blm-hud-mini-title">' + ex.title + '</h4>' +
          '<p class="blm-hud-mini-desc">' + ex.desc + '</p>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="blm-hud-wrap">' +
        '<div class="blm-hud-intro">' +
          '<p>감에 의존하지 않고 원내 9대 과학 정밀검진으로 체온·자율신경·초음파·체형을 객관적으로 확인한 뒤 안정위 대표원장이 1:1 맞춤 처방을 설계합니다.</p>' +
        '</div>' +

        '<div class="blm-hud-hero-grid">' +
          /* Card 01: DITI Thermal Morph */
          '<div class="blm-hud-card' + hlClass('diti') + '" data-blm-exam="diti">' +
            '<div class="blm-hud-card-top">' +
              '<span class="blm-hud-code">01 · DITI THERMAL</span>' +
              '<span class="blm-hud-badge">방사선 0 · 열분포 예시</span>' +
            '</div>' +
            '<div class="blm-diti-stage" data-blm-diti-stage role="button" tabindex="0" aria-label="적외선 체열진단 열분포 이해 예시 전환">' +
              '<div class="blm-diti-readout">' +
                '<span class="blm-diti-state" data-blm-diti-state>상열하한 · 순환 정체 (이해 예시)</span>' +
                '<span class="blm-diti-temp" data-blm-diti-temp>예시 편차: 상부 36.8°C · 말초 31.4°C</span>' +
                '<button type="button" class="blm-diti-toggle" data-blm-diti-btn>수승화강 균형 예시 ↻</button>' +
              '</div>' +
              '<svg class="blm-diti-silhouette" viewBox="0 0 48 88" fill="none" aria-hidden="true">' +
                '<circle cx="24" cy="13" r="8" stroke="rgba(255,255,255,0.85)" stroke-width="1.6" fill="rgba(255,255,255,0.12)"/>' +
                '<path d="M12 31 C12 24 36 24 36 31 L38 52 L32 54 L30 82 H18 L16 54 L10 52 Z" stroke="rgba(255,255,255,0.82)" stroke-width="1.5" fill="rgba(255,255,255,0.10)"/>' +
              '</svg>' +
            '</div>' +
            '<h4 class="blm-hud-title">적외선 체열진단 (DITI)</h4>' +
            '<p class="blm-hud-desc">보이지 않는 염증·신경통·수족냉증·두피열의 미세 온도 편차를 실시간 열화상으로 시각화합니다.</p>' +
          '</div>' +

          /* Card 02: Illustrative HRV Waveform */
          '<div class="blm-hud-card' + hlClass('hrv') + '" data-blm-exam="hrv">' +
            '<div class="blm-hud-card-top">' +
              '<span class="blm-hud-code">02 · AUTONOMIC HRV</span>' +
              '<span class="blm-hud-badge">맥파 원리 모형</span>' +
            '</div>' +
            '<div class="blm-hrv-stage">' +
              '<svg class="blm-hrv-svg" viewBox="0 0 240 56" fill="none" aria-hidden="true">' +
                '<path d="M0 32 H34 L44 10 L54 46 L64 24 L74 32 H118 L128 8 L138 48 L148 22 L158 32 H202 L212 12 L222 44 L232 26 L240 32" stroke="rgba(110,231,183,0.22)" stroke-width="1.5"/>' +
                '<path class="blm-hrv-wave" d="M0 32 H34 L44 10 L54 46 L64 24 L74 32 H118 L128 8 L138 48 L148 22 L158 32 H202 L212 12 L222 44 L232 26 L240 32" stroke="#6EE7B7" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
              '</svg>' +
              '<div>' +
                '<div class="blm-hrv-bar-row"><span>교감 · 부교감 밸런스</span><strong>자율신경 활성 분석</strong></div>' +
                '<div class="blm-hrv-track"><div class="blm-hrv-fill"></div></div>' +
              '</div>' +
            '</div>' +
            '<h4 class="blm-hud-title">자율신경 변이도 (HRV)</h4>' +
            '<p class="blm-hud-desc">만성피로·불면·어지럼·담적·원형탈모의 배경이 되는 스트레스 저항도와 자율신경 균형을 측정합니다.</p>' +
          '</div>' +

          /* Card 03: Radiation-Free Ultrasound */
          '<div class="blm-hud-card' + hlClass('ultrasound') + '" data-blm-exam="ultrasound">' +
            '<div class="blm-hud-card-top">' +
              '<span class="blm-hud-code">03 · ULTRASOUND</span>' +
              '<span class="blm-hud-badge">무방사선 0 mSv</span>' +
            '</div>' +
            '<div class="blm-us-stage">' +
              '<div class="blm-us-beam"></div>' +
              '<svg class="blm-us-svg" viewBox="0 0 220 58" fill="none" aria-hidden="true">' +
                '<path d="M110 4 L20 54 H200 L110 4Z" stroke="rgba(229,198,126,0.38)" stroke-width="1.2" fill="rgba(197,160,89,0.08)"/>' +
                '<path d="M62 32 Q110 20 158 32" stroke="#E5C67E" stroke-width="1.6" stroke-dasharray="3 3"/>' +
                '<path d="M44 44 Q110 32 176 44" stroke="#6EE7B7" stroke-width="1.3" opacity="0.75"/>' +
                '<circle cx="110" cy="27" r="4" fill="#E5C67E"/>' +
              '</svg>' +
              '<div class="blm-us-meta"><span>성장판 · 근골격 실시간 스캔</span><span>1mm 표적 확인</span></div>' +
            '</div>' +
            '<h4 class="blm-hud-title">무방사선 진단 초음파</h4>' +
            '<p class="blm-hud-desc">소아 성장판 개방도와 관절 삼출물·힘줄 병변을 방사선 노출 없이 실시간 화면으로 정밀 확인합니다.</p>' +
          '</div>' +
        '</div>' +

        '<div class="blm-hud-sub-grid">' + secondaryCardsHtml + '</div>' +

        '<div class="blm-trust-strip">' +
          '<div class="blm-trust-cell"><span class="blm-trust-val" data-blm-count="15" data-blm-suffix="년+">15년+</span><span class="blm-trust-lbl">안정위 대표원장 임상</span></div>' +
          '<div class="blm-trust-cell"><span class="blm-trust-val" data-blm-count="9" data-blm-suffix="대">9대</span><span class="blm-trust-lbl">원내 과학 정밀검진</span></div>' +
          '<div class="blm-trust-cell"><span class="blm-trust-val" data-blm-count="320" data-blm-suffix="종">320종</span><span class="blm-trust-lbl">식약처 GMP 원내 직탕</span></div>' +
          '<div class="blm-trust-cell"><span class="blm-trust-val" data-blm-count="' + liveVerifiedPostCount + '" data-blm-suffix="편" data-blm-live-posts="1">' + liveVerifiedPostCount + '편</span><span class="blm-trust-lbl">대표원장 검수 건강글</span></div>' +
        '</div>' +
      '</div>'
    );
  }

  function bindBioHudInteractions(root) {
    if (!root) return;
    root.querySelectorAll('[data-blm-diti-stage]').forEach(function (stage) {
      if (stage.dataset.blmBound === '1') return;
      stage.dataset.blmBound = '1';
      function toggleDiti(e) {
        if (e) e.stopPropagation();
        var balanced = stage.classList.toggle('is-balanced');
        var st = stage.querySelector('[data-blm-diti-state]');
        var tp = stage.querySelector('[data-blm-diti-temp]');
        var bt = stage.querySelector('[data-blm-diti-btn]');
        if (st) st.textContent = balanced ? '수승화강 · 순환 균형 (이해 예시)' : '상열하한 · 순환 정체 (이해 예시)';
        if (tp) tp.textContent = balanced ? '예시 균형: 상부 36.3°C · 말초 35.1°C' : '예시 편차: 상부 36.8°C · 말초 31.4°C';
        if (bt) bt.textContent = balanced ? '정체 상태 예시 보기 ↻' : '수승화강 균형 예시 ↻';
      }
      stage.addEventListener('click', toggleDiti);
      stage.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleDiti(e);
        }
      });
    });
  }

  // =========================================================================
  // MODULE 2: 3-SECOND CONCIERGE FAB + LIQUID GLASS MODAL / MOBILE BOTTOM SHEET
  // =========================================================================
  var activeModalTab = 'triage';
  var selectedCluster = null;
  var selectedItem = null;

  function renderTriageView() {
    var container = document.getElementById('blm-triage-panel');
    if (!container) return;

    if (!selectedCluster) {
      var cardsHtml = CONCIERGE_CLUSTERS.map(function (c) {
        return (
          '<button type="button" class="blm-cluster-card" data-blm-cluster="' + c.id + '">' +
            '<span class="blm-cluster-ico" aria-hidden="true">' + c.icon + '</span>' +
            '<span>' +
              '<span class="blm-cluster-title">' + c.title + '</span>' +
              '<span class="blm-cluster-sub">' + c.sub + '</span>' +
            '</span>' +
          '</button>'
        );
      }).join('');

      container.innerHTML =
        '<div class="blm-step-bar">' +
          '<div class="blm-step-pills">' +
            '<span class="blm-step-pill is-cur">1. 고민 분야</span>' +
            '<span class="blm-step-pill">2. 세부 증상</span>' +
            '<span class="blm-step-pill">3. 맞춤 안내</span>' +
          '</div>' +
        '</div>' +
        '<div class="blm-cluster-grid">' + cardsHtml + '</div>' +
        '<p class="blm-legal-foot">※ 본 안내는 바른한의원 대전본점(안정위 대표원장 단독 진료 · 대덕구 비래동)의 17개 전문 클리닉 및 9대 검진 구성을 쉽고 빠르게 찾으실 수 있도록 돕는 참고 가이드이며, 정확한 진단은 내원 시 대표원장 대면 진료를 통해 이루어집니다.</p>';
      return;
    }

    if (!selectedItem) {
      var subHtml = selectedCluster.items.map(function (it) {
        return (
          '<button type="button" class="blm-sub-btn" data-blm-item="' + it.id + '">' +
            '<span class="blm-sub-btn-title">' + it.label + '</span>' +
            '<span class="blm-sub-btn-arrow" aria-hidden="true">→</span>' +
          '</button>'
        );
      }).join('');

      container.innerHTML =
        '<div class="blm-step-bar">' +
          '<div class="blm-step-pills">' +
            '<span class="blm-step-pill">1. ' + selectedCluster.icon + '</span>' +
            '<span class="blm-step-pill is-cur">2. 세부 증상 선택</span>' +
            '<span class="blm-step-pill">3. 맞춤 안내</span>' +
          '</div>' +
          '<button type="button" class="blm-step-back" data-blm-back="1">← 이전 단계</button>' +
        '</div>' +
        '<p class="blm-sub-heading"><strong>' + selectedCluster.title + '</strong> 중 현재 가장 불편하시거나 궁금한 항목을 선택해 주세요.</p>' +
        '<div class="blm-sub-list">' + subHtml + '</div>';
      return;
    }

    var clinicHref = resolveClinicHref(selectedItem.slug);
    var examChips = selectedItem.exams.map(function (ex) {
      return '<span class="blm-exam-chip">✦ ' + ex + '</span>';
    }).join('');

    container.innerHTML =
      '<div class="blm-step-bar">' +
        '<div class="blm-step-pills">' +
          '<span class="blm-step-pill">1. 분야</span>' +
          '<span class="blm-step-pill">2. 증상</span>' +
          '<span class="blm-step-pill is-cur">3. 맞춤 진료 가이드</span>' +
        '</div>' +
        '<button type="button" class="blm-step-back" data-blm-back="2">← 다른 증상 보기</button>' +
      '</div>' +
      '<div class="blm-result-card">' +
        '<span class="blm-result-kicker">✦ RECOMMENDED CLINIC · 안정위 대표원장 1:1 단독 진료</span>' +
        '<h4 class="blm-result-title">' + selectedItem.clinicName + '</h4>' +
        '<p class="blm-result-desc">' + selectedItem.summary + '</p>' +
        '<div class="blm-exam-box">' +
          '<span class="blm-exam-box-label">추천 9대 정밀검진 우선 조합</span>' +
          '<div class="blm-exam-chips">' + examChips + '</div>' +
        '</div>' +
        '<div class="blm-meta-lines">' +
          '<div class="blm-meta-pill"><strong>예상 초진 소요 · 안내</strong>' + selectedItem.duration + '</div>' +
          '<div class="blm-meta-pill"><strong>오시는 길 · 무료 주차</strong>대전 IC 차량 3분 · 대덕구 비래동 · 평일 19시 / 토·공휴일 14시</div>' +
        '</div>' +
        '<a class="blm-cta-primary" href="' + clinicHref + '" data-blm-track="concierge_clinic">' +
          '<span>해당 클리닉 상세 보기</span><span aria-hidden="true">→</span>' +
        '</a>' +
        '<div class="blm-cta-row">' +
          '<a class="blm-cta-sub" href="' + NAVER_BOOKING_URL + '" target="_blank" rel="noopener noreferrer" data-blm-track="concierge_naver">📅 네이버 예약</a>' +
          '<a class="blm-cta-sub" href="' + KAKAO_CHAT_URL + '" target="_blank" rel="noopener noreferrer" data-blm-track="concierge_kakao">💬 카톡 상담</a>' +
          '<a class="blm-cta-sub" href="' + CLINIC_TEL_HREF + '" data-blm-track="concierge_tel">📞 ' + CLINIC_PHONE + '</a>' +
        '</div>' +
        '<button type="button" class="blm-cta-hud-link" data-blm-open-hud="1">🔬 추천된 9대 정밀검진 생체 HUD 미리보기 →</button>' +
      '</div>' +
      '<p class="blm-legal-foot">' + selectedItem.note + ' · 개인의 체질과 상태에 따라 검사 항목 및 치료 계획은 달라질 수 있습니다.</p>';
  }

  function renderHudTab(highlightKeys) {
    var hudPanel = document.getElementById('blm-hud-panel');
    if (!hudPanel) return;
    hudPanel.innerHTML = buildBioHudBentoHtml(highlightKeys);
    bindBioHudInteractions(hudPanel);
    animateCountUp(hudPanel);
  }

  function switchModalTab(tab, highlightKeys) {
    activeModalTab = tab === 'hud' ? 'hud' : 'triage';
    var modal = document.getElementById('bareun-concierge-modal');
    if (!modal) return;
    modal.querySelectorAll('.blm-mode-tab').forEach(function (btn) {
      var isAct = btn.getAttribute('data-blm-tab') === activeModalTab;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    var tPanel = document.getElementById('blm-triage-panel');
    var hPanel = document.getElementById('blm-hud-panel');
    if (tPanel) tPanel.classList.toggle('is-active', activeModalTab === 'triage');
    if (hPanel) hPanel.classList.toggle('is-active', activeModalTab === 'hud');
    if (activeModalTab === 'hud') {
      renderHudTab(highlightKeys || (selectedItem ? selectedItem.examKeys : []));
    } else {
      renderTriageView();
    }
  }

  function openConciergeModal(initialTab) {
    var modal = document.getElementById('bareun-concierge-modal');
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    switchModalTab(initialTab || 'triage');
    trackEvent('concierge_open', initialTab || 'triage');
  }

  function closeConciergeModal() {
    var modal = document.getElementById('bareun-concierge-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function mountConciergeUI(mode) {
    if (document.getElementById('bareun-concierge-fab')) return;

    // 1) Floating Concierge Pill Button
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'bareun-concierge-fab';
    fab.className = 'is-mode-' + mode + (isLightSurfaceMode() ? ' is-light-surface' : '');
    fab.setAttribute('aria-label', '3초 맞춤 진료 찾기 및 9대 정밀검진 안내 열기');
    fab.innerHTML =
      '<span class="blm-fab-pulse" aria-hidden="true"></span>' +
      '<span class="blm-fab-text">' +
        '<span class="blm-fab-kicker">BAREUN CONCIERGE</span>' +
        '<span class="blm-fab-label">3초 맞춤 진료 찾기</span>' +
      '</span>' +
      '<span class="blm-fab-arrow" aria-hidden="true">→</span>';
    fab.addEventListener('click', function () {
      openConciergeModal('triage');
    });
    document.body.appendChild(fab);
    setupDesktopMagnetic(fab);

    // Keep surface polarity & mode synced if theme-hanji / is-home-3d toggles dynamically
    if (typeof MutationObserver === 'function') {
      var mo = new MutationObserver(function () {
        var curMode = detectPageMode();
        fab.className = 'is-mode-' + curMode + (isLightSurfaceMode() ? ' is-light-surface' : '');
      });
      mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }

    // 2) Liquid Glass Modal / Mobile Native Bottom Sheet
    var modal = document.createElement('div');
    modal.id = 'bareun-concierge-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('aria-labelledby', 'blm-modal-heading');
    modal.innerHTML =
      '<div class="blm-modal-sheet" id="blm-modal-sheet">' +
        '<div class="blm-sheet-drag-bar" id="blm-sheet-drag-bar" aria-hidden="true"></div>' +
        '<header class="blm-modal-head">' +
          '<div>' +
            '<span class="blm-head-eyebrow">✦ BAREUN DAEJEON · 1:1 PRIVATE CONCIERGE</span>' +
            '<h3 class="blm-head-title" id="blm-modal-heading">지금 가장 불편한 증상부터 골라보세요</h3>' +
          '</div>' +
          '<button type="button" class="blm-head-close" id="blm-modal-close" aria-label="창 닫기">✕</button>' +
        '</header>' +
        '<div class="blm-mode-tabs" role="tablist" aria-label="컨시어지 기능 전환">' +
          '<button type="button" class="blm-mode-tab is-active" role="tab" aria-selected="true" data-blm-tab="triage">✦ 3초 맞춤 진료 찾기</button>' +
          '<button type="button" class="blm-mode-tab" role="tab" aria-selected="false" data-blm-tab="hud">🔬 9대 정밀검진 생체 HUD</button>' +
        '</div>' +
        '<div class="blm-modal-body" id="blm-modal-body">' +
          '<div class="blm-panel is-active" id="blm-triage-panel"></div>' +
          '<div class="blm-panel" id="blm-hud-panel"></div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);

    // Close handlers
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeConciergeModal();
    });
    var closeBtn = document.getElementById('blm-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeConciergeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeConciergeModal();
      }
    });

    // Touch swipe-down to dismiss mobile bottom sheet
    var sheet = document.getElementById('blm-modal-sheet');
    var dragBar = document.getElementById('blm-sheet-drag-bar');
    var modalHead = modal.querySelector('.blm-modal-head');
    var touchStartY = 0;
    var touchDeltaY = 0;
    function onSheetTouchStart(e) {
      if (!e.touches || !e.touches.length) return;
      touchStartY = e.touches[0].clientY;
      touchDeltaY = 0;
    }
    function onSheetTouchMove(e) {
      if (!e.touches || !e.touches.length || !touchStartY) return;
      var dy = e.touches[0].clientY - touchStartY;
      if (dy > 0) {
        touchDeltaY = dy;
        if (sheet) sheet.style.transform = 'translate3d(0,' + Math.min(dy, 220) + 'px,0)';
      }
    }
    function onSheetTouchEnd() {
      if (sheet) sheet.style.transform = '';
      if (touchDeltaY > 82) closeConciergeModal();
      touchStartY = 0;
      touchDeltaY = 0;
    }
    [dragBar, modalHead].forEach(function (handle) {
      if (!handle) return;
      handle.addEventListener('touchstart', onSheetTouchStart, { passive: true });
      handle.addEventListener('touchmove', onSheetTouchMove, { passive: true });
      handle.addEventListener('touchend', onSheetTouchEnd, { passive: true });
    });

    // Delegated clicks inside modal
    modal.addEventListener('click', function (e) {
      var tabBtn = e.target.closest ? e.target.closest('[data-blm-tab]') : null;
      if (tabBtn) {
        switchModalTab(tabBtn.getAttribute('data-blm-tab'));
        return;
      }
      var clusterBtn = e.target.closest ? e.target.closest('[data-blm-cluster]') : null;
      if (clusterBtn) {
        var cid = clusterBtn.getAttribute('data-blm-cluster');
        selectedCluster = CONCIERGE_CLUSTERS.find(function (c) { return c.id === cid; }) || null;
        selectedItem = null;
        renderTriageView();
        return;
      }
      var itemBtn = e.target.closest ? e.target.closest('[data-blm-item]') : null;
      if (itemBtn && selectedCluster) {
        var iid = itemBtn.getAttribute('data-blm-item');
        selectedItem = selectedCluster.items.find(function (it) { return it.id === iid; }) || null;
        renderTriageView();
        if (selectedItem) trackEvent('concierge_match', selectedItem.slug);
        return;
      }
      var backBtn = e.target.closest ? e.target.closest('[data-blm-back]') : null;
      if (backBtn) {
        var step = backBtn.getAttribute('data-blm-back');
        if (step === '1') {
          selectedCluster = null;
          selectedItem = null;
        } else {
          selectedItem = null;
        }
        renderTriageView();
        return;
      }
      var hudOpen = e.target.closest ? e.target.closest('[data-blm-open-hud]') : null;
      if (hudOpen) {
        switchModalTab('hud', selectedItem ? selectedItem.examKeys : []);
        return;
      }
      var trackLink = e.target.closest ? e.target.closest('[data-blm-track]') : null;
      if (trackLink) {
        trackEvent(trackLink.getAttribute('data-blm-track'), selectedItem ? selectedItem.slug : 'direct');
      }
    });

    // Global helper API
    window.openBareunConcierge = openConciergeModal;
    window.openBareunBioHud = function () { openConciergeModal('hud'); };
  }

  // =========================================================================
  // MODULE 3B: DIRECTOR PAGE IN-PAGE BIO-HUD WIDGET (PC + MOBILE INLINE BENTO)
  // =========================================================================
  function mountDirectorBioHud(mode) {
    if (mode !== 'director') return;

    // 1) Compact Live-Pulse Bio-HUD Launcher inside #project-details-meta (Visible PC & Mobile!)
    var metaInner = document.querySelector('#project-details-meta > div') || document.getElementById('project-details-meta');
    if (metaInner && !document.getElementById('bareun-director-hud-widget')) {
      var widget = document.createElement('button');
      widget.type = 'button';
      widget.id = 'bareun-director-hud-widget';
      widget.setAttribute('aria-label', '9대 과학 정밀검진 원리 안내 모형 열기');
      widget.innerHTML =
        '<div class="blm-dir-top">' +
          '<span class="blm-dir-kicker">● 9-EXAM DIAGNOSTIC GUIDE</span>' +
          '<span class="blm-dir-open">9대 검진 원리 보기 ↗</span>' +
        '</div>' +
        '<div class="blm-dir-title">적외선 체열 · 자율신경 HRV · 무방사선 초음파 원리 도해 보기</div>' +
        '<svg class="blm-dir-wave" viewBox="0 0 260 28" fill="none" aria-hidden="true">' +
          '<path d="M0 16 H48 L56 4 L64 25 L72 12 L80 16 H148 L156 3 L164 26 L172 11 L180 16 H260" stroke="rgba(110,231,183,0.24)" stroke-width="1.4"/>' +
          '<path class="blm-hrv-wave" d="M0 16 H48 L56 4 L64 25 L72 12 L80 16 H148 L156 3 L164 26 L172 11 L180 16 H260" stroke="#6EE7B7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
        '<div class="blm-dir-metrics">' +
          '<span><strong>9대</strong> 과학검진</span>' +
          '<span><strong>320종</strong> GMP 직탕</span>' +
          '<span><strong>0 mSv</strong> 무방사선</span>' +
        '</div>';
      widget.addEventListener('click', function () {
        openConciergeModal('hud');
      });
      metaInner.appendChild(widget);
      setupDesktopMagnetic(widget);
    }

    // 2) Mobile-only Inline Full 9-Exam Bio-HUD Bento right before #clinic-faq-card
    //    (CSS hides this on >1024px so Desktop 17-plate horizontal runway bounds stay 100% intact)
    var faqCard = document.getElementById('clinic-faq-card');
    if (faqCard && faqCard.parentNode && !document.getElementById('bareun-bio-hud-bento')) {
      var section = document.createElement('section');
      section.id = 'bareun-bio-hud-bento';
      section.setAttribute('aria-label', '바른한의원 9대 정밀검진 원리 도해 안내');
      section.innerHTML =
        '<span class="blm-inline-kicker">✦ 9-EXAM DIAGNOSTIC GUIDE · 대전 본점 과학 정밀검진 원리</span>' +
        '<h2 class="blm-inline-h2">안정위 대표원장 9대 정밀검진 원리 안내</h2>' +
        buildBioHudBentoHtml([]);
      faqCard.parentNode.insertBefore(section, faqCard);
      bindBioHudInteractions(section);
      animateCountUp(section);
    }
  }

  // =========================================================================
  // MODULE 3C: DESKTOP-ONLY GENTLE WHEEL INERTIA (VERTICAL PAGES ONLY)
  // =========================================================================
  function setupDesktopGentleWheel(mode) {
    // Strictly skip touch/mobile devices, reduced-motion, 3D cinema, 3D explorer, and horizontal detail runways
    if (!isFinePointer || prefersReducedMotion || (mode !== 'vertical' && mode !== 'location')) return;
    if ('ontouchstart' in window && navigator.maxTouchPoints > 0) return;

    var targetY = window.scrollY || 0;
    var currentY = targetY;
    var rafId = 0;

    function maxScrollY() {
      return Math.max(0, (document.documentElement.scrollHeight || 0) - window.innerHeight);
    }

    function step() {
      currentY += (targetY - currentY) * 0.14;
      if (Math.abs(targetY - currentY) < 0.6) {
        window.scrollTo(0, targetY);
        rafId = 0;
        return;
      }
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(step);
    }

    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.metaKey) return;
      var modal = document.getElementById('bareun-concierge-modal');
      if (modal && modal.classList.contains('is-open')) return;
      // Skip if wheel is inside a nested scrollable container
      var node = e.target;
      while (node && node !== document.body && node !== document.documentElement) {
        var st = window.getComputedStyle(node);
        if ((st.overflowY === 'auto' || st.overflowY === 'scroll') && node.scrollHeight > node.clientHeight + 4) {
          return;
        }
        node = node.parentElement;
      }
      e.preventDefault();
      if (!rafId) currentY = window.scrollY || 0;
      targetY = Math.max(0, Math.min(maxScrollY(), targetY + e.deltaY * 0.92));
      if (!rafId) rafId = requestAnimationFrame(step);
    }, { passive: false });

    window.addEventListener('pointerdown', function () {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      targetY = window.scrollY || 0;
      currentY = targetY;
    }, { passive: true });
  }

  var liveVerifiedPostCount = 127;

  function syncLiveVerifiedPostCount() {
    try {
      var host = String((window.location && window.location.hostname) || '').toLowerCase();
      var apiUrl = host.indexOf('bareunhaniwon.com') !== -1
        ? '/wp-json/wp/v2/posts?per_page=1&_fields=id'
        : 'https://www.bareunhaniwon.com/wp-json/wp/v2/posts?per_page=1&_fields=id';
      if (typeof window.fetch !== 'function') return;
      window.fetch(apiUrl, { method: 'GET', credentials: 'omit' }).then(function (res) {
        if (!res || !res.ok || !res.headers) return;
        var raw = Number(res.headers.get('X-WP-Total') || res.headers.get('x-wp-total') || 0);
        if (!raw || !isFinite(raw) || raw < 72) return;
        liveVerifiedPostCount = Math.round(raw);
        document.querySelectorAll('[data-blm-live-posts]').forEach(function (el) {
          el.setAttribute('data-blm-count', String(liveVerifiedPostCount));
          el.textContent = String(liveVerifiedPostCount) + '편';
        });
      }).catch(function () {});
    } catch (e) {}
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  function boot() {
    var mode = detectPageMode();
    injectStyles();
    mountAtmosphere();
    setupSilkNavigationFallback();
    mountConciergeUI(mode);
    mountDirectorBioHud(mode);
    setupBelowFoldReveal(mode);
    setupDesktopGentleWheel(mode);
    syncLiveVerifiedPostCount();

    // Subtle desktop magnetic touch on primary detail launch CTA
    var launchCta = document.getElementById('project-details-launch-cta');
    if (launchCta) setupDesktopMagnetic(launchCta);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
