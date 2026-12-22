/* ============================================================================
   BAREUN FLAGSHIP UX/UI — SHARED B2B WHITE-LABEL SPECIALTY PRESETS
   Default: 바른한의원 대전본점 (hanbang)
   Scope: 100% 한의원 전문 (Korean Medicine Only)
   ============================================================================ */
(function () {
  const PRESETS = {
    hanbang: {
      key: 'hanbang',
      badge: 'KOREAN MEDICINE · FLAGSHIP',
      clinicName: '바른한의원',
      clinicSub: 'DAEJEON MAIN',
      clinicFull: '바른한의원 대전본점',
      director: '안정위 대표원장',
      directorEn: 'Dr. Ahn Jung-wi · Chief Korean Medicine Physician',
      address: '대전광역시 대덕구 비래동로7번길 1, 2층 (대전IC 3분 · 무료주차)',
      phone: '010-5631-1275',
      bizNo: '211-91-10479',
      hours: '평일 09:00–19:00 (점심 13:00–14:00) · 토·공휴일 09:00–14:00 (점심 없음) · 일요일 휴진',
      heroKicker: 'BAREUN DAEJEON · INTEGRATIVE KOREAN MEDICINE',
      heroTitle1: '내 가족에게 처방한',
      heroTitle2: '치료만 합니다',
      heroSub: '무방사선 초음파·적외선 체열·두피 확대경·자율신경(HRV) 등 9대 검진 장비와 안정위 대표원장 1:1 진맥으로 원인을 투명하게 확인하고, 식약처 인증 GMP 청정 약재를 원내에서 직접 달입니다.',
      loupeTags: ['양손 촌관척 맥진', '무방사선 초음파 성장판', '16년차 1:1 단독진료'],
      sealText: '안정위 인',
      sealSub: '바른한의원 대표원장 검수',
      stats: [
        { k: 'DIAGNOSTIC PROTOCOL', v: '09', u: '종 과학 검진 장비' },
        { k: 'CLINICAL HERITAGE', v: '16년차', u: '한의사 1:1 단독 진료' },
        { k: 'HEALTH ARCHIVE', v: '127편+', u: '검수 건강 칼럼 발행' },
        { k: 'NAVER PLACE', v: '1,784건', u: '리뷰 (방문자 804건)' }
      ],
      exams: [
        { id: '01', code: 'SONO · PHILIPS', name: '무방사선 진단 초음파 (Philips)', metric: '실시간 근막·성장판 판독', desc: '방사선 노출 없이 근막·관절·하복부·소아 성장판 상태를 실시간 초음파 영상으로 확인합니다.', img: 'director_exam_card1_ultrasound.jpg', mode: 'sono' },
        { id: '02', code: 'DITI · THERMAL', name: '적외선 체열진단 (DITI)', metric: '체표 열분포 시각화', desc: '상열하한·두피열·수족냉증·신경통 부위의 좌우 체표 온도 분포 차이를 시각적으로 확인합니다.', img: 'director_exam_card2_thermography.jpg', mode: 'diti' },
        { id: '03', code: 'SCALP · MICROSCOPE', name: '두피 확대경 검사 (고배율 현미경)', metric: '모낭·두피열·각질 정밀 관찰', desc: '고배율 두피 확대경으로 모공 막힘, 두피 충혈, 연모화 진행 정도를 환자분과 함께 직접 확인합니다.', img: 'hairloss_hub_4type_overview.jpg', mode: 'ent' },
        { id: '04', code: 'MOIRÉ · CONTOUR', name: '모아레 등고선 체형측정', metric: '등고선 비대칭 계측', desc: '등고선 패턴으로 어깨·척추·골반의 좌우 높이 차이와 자세 비대칭을 정량적으로 점검합니다.', img: 'director_exam_card4_sasang_constitution.jpg', mode: 'sasang' },
        { id: '05', code: 'INBODY · SEG', name: '인바디 체성분 분석', metric: '근육량 / 체지방 / 내장지방', desc: '근손실을 줄이는 체지방 감량과 소아·청소년 골격근 발달 균형을 단계별로 추적합니다.', img: 'director_exam_card5_bodyfat_inbody.jpg', mode: 'inbody' },
        { id: '06', code: 'HRV · AUTONOMIC', name: '자율신경 변이도 (HRV)', metric: '교감·부교감 균형 점검', desc: '만성피로·불면·스트레스 누적 상태를 자율신경 변이도 맥파 분석으로 객관화합니다.', img: 'director_exam_card6_autonomic_hrv.jpg', mode: 'hrv' },
        { id: '07', code: 'ENT · ENDOSCOPE', name: '이비인후 비강 내시경', metric: '비강 점막·기도 관찰', desc: '비염·구강호흡·만성 코막힘의 점막 부종과 비강 통기 상태를 내시경 화면으로 확인합니다.', img: 'director_exam_card3_ent_endoscope.jpg', mode: 'bio' },
        { id: '08', code: 'BIO · AST/ALT', name: '원내 간·당 대사 안전 점검 (AST/ALT)', metric: '복용 전·후 안전 기준', desc: '한약 복용 전·후 간 기능(AST/ALT)과 혈당 대사 지표를 원내에서 투명하게 점검합니다.', img: 'director_exam_card7_endocrine_liver_glucose.jpg', mode: 'apg' },
        { id: '09', code: 'APG · VASCULAR', name: '혈관노화도 · 말초순환 (APG)', metric: '말초혈류 탄성 평가', desc: '모세혈관 탄성도와 말초 혈류 순환 상태를 평가해 수족냉증·어혈 치료 계획을 수립합니다.', img: 'director_exam_card8_vascular_toxin.jpg', mode: 'growth' }
      ],
      clinics: [
        { id: '01', slug: 'director.html', tag: 'FOUNDER · 1:1 PULSE', name: '대표원장 · 통합진맥', sub: '양손 촌관척 맥진 × 9대 검진 장비', desc: '단순 문진이 아닌 객관적 검진 자료와 안정위 대표원장 1:1 진맥을 결합해 병의 뿌리를 먼저 밝힙니다.', img: 'card_1_director.jpg', seq: 'ba_director_after.jpg', exams: ['01', '02', '04', '06', '08'], note: '16년차 대표원장 단독 진료 · 위임 진료 없음', cta: '대표원장 진료철학 보기' },
        { id: '02', slug: 'chuna.html', tag: 'SPINE · HEALTH INS.', name: '바른 추나 · 척추교정', sub: '경추·요추·골반 3차원 정렬 수기', desc: '허리·목 디스크, 거북목, 골반 틀어짐을 대표원장이 직접 수기 추나요법(건강보험 연 20회)과 약침으로 교정합니다.', img: 'card_2_chuna.jpg', seq: 'bareun_seq_04_pain_chuna_9joints.jpg', exams: ['01', '02', '04', '09'], note: '건강보험 추나 급여 · 자동차보험 적용', cta: '바른 추나 클리닉 보기' },
        { id: '03', slug: 'growth.html', tag: 'PEDIATRIC · GROWTH', name: '소아·청소년 키성장', sub: '무방사선 성장판 초음파 × 비염·수면', desc: '실제 두 아이 아빠인 원장님이 내 가족 기준으로 성장판·비염·구강호흡·편식을 함께 살핍니다.', img: 'life_1d_growth_clinic.jpg', seq: 'bareun_seq_01_womb_spine.jpg', exams: ['01', '05', '07'], note: '두 아이 아빠 원장 · 무방사선 초음파 검사', cta: '소아 키성장 클리닉 보기' },
        { id: '04', slug: 'diet-zero.html', tag: 'METABOLIC · ZERO', name: '식욕ZERO 다이어트', sub: '근손실 줄이는 대사·부종 체질 감량', desc: '굶기만 하는 감량이 아닌 식욕 안정과 심부 열대사 활성화를 통해 체지방 중심으로 감량합니다.', img: 'diet_minimal_card7_custom_herb_pulse.jpg', seq: 'bareun_seq_02_fat_dissolve.jpg', exams: ['05', '06', '08', '09'], note: '인바디 단계별 추적 · AST/ALT 안전 점검', cta: '식욕ZERO 다이어트 보기' },
        { id: '05', slug: 'hairloss.html', tag: 'FOLLICLE · 4 TYPES', name: '4대 유형 탈모·두피 확대경 검사', sub: '남성·원형·여성·지루성 두피열 청열', desc: '고배율 두피 확대경 검사와 적외선 체열진단으로 두피열과 모근 상태를 확인하고 4대 유형별 치료를 설계합니다.', img: 'hairloss_hub_4type_overview.jpg', seq: 'bareun_seq_03_scalp_cooling.jpg', exams: ['02', '03', '06', '09'], note: '두피 확대경 검사 가능 · 4대 유형별 맞춤 설계', cta: '4대 탈모 클리닉 보기' },
        { id: '06', slug: 'gongjindan.html', tag: 'CITES · AUTHENTIC', name: '황제공진단 · 만성피로', sub: '식약처 CITES 정품 사향 원내 직접 제환', desc: '번아웃·만성피로·수험생·부모님 기력 저하에 식약처 인증 정품 사향과 녹용을 원내에서 직접 제환합니다.', img: 'bareun_real_kyungokgo.jpg', seq: 'bareun_seq_05_gongjindan_aura.jpg', exams: ['06', '08', '09'], note: '식약처 CITES 수입필증 · 원내 직접 제환', cta: '황제공진단 안내 보기' },
        { id: '07', slug: 'prostate.html', tag: 'MEN · PRIVATE 1:1', name: '전립선 · 남성활력', sub: '새벽 야간뇨·잔뇨감·골반울혈 비수술 회복', desc: '하복부 체열·초음파 평가와 골반 교정 추나, 온양 약침·맞춤 한약으로 프라이빗한 1:1 배뇨 회복을 돕습니다.', img: 'card_7_prostate.jpg', seq: 'prostate_minimal_card7_pulse_custom_herb.jpg', exams: ['01', '02', '06', '09'], note: '1:1 프라이빗 단독 진료 · 비수술 배뇨 개선', cta: '전립선 클리닉 보기' }
      ]
    }
  };

  const SPEC11 = [
    { no: '01', cat: '여성 · 순환', name: '바른 난임 · 착상', sub: '자궁 온기 · 내막 혈류 · 부부 맞춤', img: 'spec_infertility_hero.jpg', url: 'infertility.html' },
    { no: '02', cat: '여성 · 순환', name: '바른 수족냉증', sub: '상열하한 · 모세혈관 말초순환', img: 'spec_cold_hero.jpg', url: 'cold-hands-feet.html' },
    { no: '03', cat: '통증 · 관절', name: '교통사고 후유증', sub: '자동차보험 전액 · 어혈·경추 추나', img: 'spec_traffic_hero.jpg', url: 'traffic-accident.html' },
    { no: '04', cat: '호흡 · 소화 · 신경', name: '만성 두통 · 어지럼증', sub: '경추 혈류 · 자율신경(HRV) 안정', img: 'spec_headache_hero.jpg', url: 'headache-dizziness.html' },
    { no: '05', cat: '통증 · 관절', name: '추나 · 정제 약침', sub: '건보 추나 × 디스크·협착 집중감압', img: 'spec_chuna_yakchim_hero.jpg', url: 'chuna-yakchim.html' },
    { no: '06', cat: '통증 · 관절', name: '초음파 유도 약침', sub: '무방사선 실시간 병변 1mm 타겟팅', img: 'spec_sono_yakchim_hero.jpg', url: 'ultrasound-yakchim.html' },
    { no: '07', cat: '통증 · 관절', name: '무릎 · 퇴행성 관절', sub: '연골 보존 · 활막염증·보행축 정렬', img: 'spec_knee_hero.jpg', url: 'knee-joint.html' },
    { no: '08', cat: '호흡 · 소화 · 신경', name: '만성 위염 · 역류·담적', sub: '위장 운동성 · 자율신경 소화 회복', img: 'spec_gastritis_hero.jpg', url: 'gastritis-reflux.html' },
    { no: '09', cat: '호흡 · 소화 · 신경', name: '만성 비염 · 구강호흡', sub: '내시경 점막 판독 · 소아성장 연계', img: 'spec_rhinitis_hero.jpg', url: 'rhinitis.html' },
    { no: '10', cat: '턱관절 · 리프팅', name: '턱관절 · 안면비대칭', sub: '경추-턱관절 연동 정렬 · 교합 균형', img: 'spec_tmj_hero.jpg', url: 'tmj-asymmetry.html' },
    { no: '11', cat: '턱관절 · 리프팅', name: '바른 하이푸 리프팅', sub: '비수술 근막 탄력 · 자연 윤곽선', img: 'spec_hifu_hero.jpg', url: 'hifu-lifting.html' }
  ];

  const LIFECYCLE = [
    { step: '01', stage: '기다림과 시작', title: '간절한 기다림 끝에 찾아온 새 생명', desc: '난임·착상 클리닉은 따뜻한 자궁 혈류와 부부 체질 균형에서 출발합니다.', img: 'life_1a0_infertility_before.jpg', subImg: 'life_1a1_infertility_treatment.jpg', clinic: 'infertility.html', hue: [200, 55, 40] },
    { step: '02', stage: '아이의 골든타임', title: '무방사선 초음파로 지키는 키성장', desc: '실제 원장 아들에게 먼저 처방한 동일한 GMP 기준으로 성장판과 수면·비염을 함께 봅니다.', img: 'life_1d_growth_clinic.jpg', subImg: 'growth_hero_father_son_16x9.jpg', clinic: 'growth.html', hue: [36, 89, 102] },
    { step: '03', stage: '건강한 대사 균형', title: '굶지 않고 근손실을 지키는 체질 감량', desc: '체성분(InBody)과 대사 지표를 추적하며 시상하부 식욕 안정과 순환 회복을 설계합니다.', img: 'life_2b_slim_therapy.jpg', subImg: 'diet_minimal_card7_custom_herb_pulse.jpg', clinic: 'diet-zero.html', hue: [122, 40, 53] },
    { step: '04', stage: '모근과 자신감', title: '두피열을 내려 모낭의 숨을 틔우다', desc: '적외선 체열진단과 경추 추나·정밀 발모 약침으로 4대 유형 탈모의 원인을 다스립니다.', img: 'life_3a_treatment.jpg', subImg: 'hairloss_hub_4type_overview.jpg', clinic: 'hairloss.html', hue: [27, 59, 138] },
    { step: '05', stage: '척추와 일상의 자유', title: '대표원장 1:1 수기 추나로 세우는 중심축', desc: '허리·목 디스크와 골반 틀어짐을 건강보험 수기 추나와 정밀 약침으로 부드럽게 교정합니다.', img: 'life_4a_treatment.jpg', subImg: 'card_2_chuna.jpg', clinic: 'chuna.html', hue: [220, 106, 56] },
    { step: '06', stage: '부모님과 중년의 활력', title: '식약처 CITES 정품 사향 황제공진단', desc: '만성피로·기력 저하·야간뇨까지 원내 직접 제환 공진단과 1:1 전립선 케어로 평생 활력을 지킵니다.', img: 'life_5b_gongjindan_vitality.jpg', subImg: 'bareun_real_kyungokgo.jpg', clinic: 'gongjindan.html', hue: [179, 148, 99] }
  ];

  function getInitialKey() {
    return 'hanbang';
  }

  window.BAREUN_B2B = {
    PRESETS,
    SPEC11,
    LIFECYCLE,
    getInitialKey,
    getPreset() { return PRESETS.hanbang; },
    listen(onChange) {
      window.addEventListener('message', (ev) => {
        if (ev && ev.data && ev.data.type === 'BAREUN_SET_SPECIALTY') {
          onChange(PRESETS.hanbang);
        }
      });
    }
  };
})();
