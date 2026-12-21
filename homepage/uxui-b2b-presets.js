/* ============================================================================
   BAREUN FLAGSHIP UX/UI — SHARED B2B WHITE-LABEL SPECIALTY PRESETS
   Default: 바른한의원 대전본점 (hanbang)
   Live B2B Swappable: derma · dental · ortho · plastic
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
    },
    derma: {
      key: 'derma',
      badge: 'DERMATOLOGY · B2B DEMO',
      clinicName: '바른피부과의원',
      clinicSub: 'CHEONGDAM FLAGSHIP',
      clinicFull: '바른피부과의원 청담본점 (B2B 데모)',
      director: '안정위 피부과 전문의',
      directorEn: 'Dr. Ahn · Board-Certified Dermatologist',
      address: '서울특별시 강남구 압구정로 420, 3층 (B2B 데모 프리셋)',
      phone: '010-5631-1275',
      bizNo: 'B2B-TEMPLATE-DEMO',
      hours: '평일 10:00–20:00 · 토요일 10:00–16:00',
      heroKicker: 'B2B LIVE PREVIEW · PRECISION DERMATOLOGY',
      heroTitle1: '피부 층위 깊이를 읽는',
      heroTitle2: '정밀 리프팅 아틀리에',
      heroSub: '3D 마크뷰 피부 분석과 초음파 근막(SMAS) 심도 측정을 결합해, 과도한 볼륨 대신 본연의 윤곽과 진피 밀도를 복원하는 1:1 프라이빗 피부과 템플릿 데모입니다.',
      loupeTags: ['SMAS 4.5mm 초음파 가이드', '3D 마크뷰 색소·모공 분석', '전문의 1:1 맞춤 샷 설계'],
      sealText: '전문의 인',
      sealSub: '피부과 전문의 정밀 처방',
      stats: [
        { k: 'IMAGING DIAGNOSTICS', v: '09', u: '단계 피부·근막 분석 (데모)' },
        { k: 'CLINICAL PROTOCOL', v: '1:1', u: '전문의 책임 시술 구성' },
        { k: 'GENUINE TIPS', v: '정품', u: '팁 개봉 확인 절차 안내' },
        { k: 'VERIFIED VISITS', v: '예시', u: '실측 후기 연동 영역' }
      ],
      exams: [
        { id: '01', code: 'SMAS · 12MHz', name: '초음파 근막 심도계측', metric: 'DEPTH 1.5–4.5mm · LIVE', desc: '개인의 피부 두께와 SMAS 근막 깊이를 실시간 초음파로 확인해 샷 깊이를 정밀 설계합니다.', img: 'director_exam_card1_ultrasound.jpg', mode: 'sono' },
        { id: '02', code: 'THERMAL · RF', name: '진피 열분포 매핑', metric: 'DELTA-T 0.05°C SAFE ZONE', desc: '고주파·레이저 시술 전후 표피 보호와 진피 콜라겐 자극 온도 균형을 측정합니다.', img: 'director_exam_card2_thermography.jpg', mode: 'diti' },
        { id: '03', code: 'OPTIC · 200X', name: '고배율 모공·장벽 스캔', metric: 'OPTICAL 4K DERMOSCOPY', desc: '표피 장벽 손상도와 피지선·홍조 모세혈관 분포를 초고배율 광학으로 판독합니다.', img: 'director_exam_card3_ent_endoscope.jpg', mode: 'ent' },
        { id: '04', code: 'SKIN · 4-AXIS', name: '피부 노화 4축 분석', metric: 'ELASTICITY · TONE · BARRIER · CONTOUR', desc: '탄력·색소·수분장벽·윤곽 처짐을 4축 지수로 수치화해 복합 시술 순서를 결정합니다.', img: 'director_exam_card4_sasang_constitution.jpg', mode: 'sasang' },
        { id: '05', code: 'CONTOUR · 3D', name: '안면 볼륨·지방층 분석', metric: 'FAT PAD / VECTOR MAP', desc: '심부볼·이중턱·광대 하부 지방 분포를 계측해 패임 없는 리프팅 벡터를 설계합니다.', img: 'director_exam_card5_bodyfat_inbody.jpg', mode: 'inbody' },
        { id: '06', code: 'STRESS · CORTISOL', name: '자율신경·홍조 반응검사', metric: 'AUTONOMIC FLUSH INDEX', desc: '열감·안면홍조와 피부 재생력 저하를 유발하는 자율신경 스트레스 반응을 확인합니다.', img: 'director_exam_card6_autonomic_hrv.jpg', mode: 'hrv' },
        { id: '07', code: 'REGEN · BIO', name: '항산화·재생 지표 점검', metric: 'COLLAGEN RECOVERY BIO', desc: '시술 후 색소침착(PIH) 예방과 빠른 진피 재생을 위한 스킨부스터 배합을 설계합니다.', img: 'director_exam_card7_endocrine_liver_glucose.jpg', mode: 'bio' },
        { id: '08', code: 'MICRO · VASCULAR', name: '미세혈관·홍조 탄성 스캔', metric: 'CAPILLARY FLOW INDEX', desc: '확장된 모세혈관과 만성 홍조 깊이를 구분해 저자극 혈관 레이저 파장을 매칭합니다.', img: 'director_exam_card8_vascular_toxin.jpg', mode: 'apg' },
        { id: '09', code: 'VECTOR · LIFT', name: '동적 표정선 벡터 분석', metric: 'DYNAMIC LIFTING CALIPER', desc: '웃을 때와 무표정 시의 근막 이동 경로를 계산해 어색함 없는 자연 윤곽을 완성합니다.', img: 'director_exam_growth_clean.jpg', mode: 'growth' }
      ],
      clinics: [
        { id: '01', slug: 'director.html', tag: 'CHIEF · 1:1 DESIGN', name: '전문의 · 1:1 윤곽설계', sub: '초음파 심도 측정 × 맞춤 리프팅', desc: '공장형 샷 수 경쟁 대신 피부 두께와 근막 위치에 맞춘 정밀 에너지 분배로 자연스러운 탄력을 설계합니다.', img: 'card_1_director.jpg', seq: 'ba_director_after.jpg', exams: ['01', '02', '04', '05'], note: '1:1 프라이빗 룸 · 정품 팁 실시간 인증', cta: '전문의 시술철학 보기' },
        { id: '02', slug: 'hifu-lifting.html', tag: 'ULTRASOUND · SMAS', name: '초음파 하이푸 리프팅', sub: '1.5 · 3.0 · 4.5mm 다층 근막 리프팅', desc: '이중턱·불독살·턱선 무너짐을 실시간 초음파 가이드로 정밀 타겟팅해 볼 패임 우려를 줄입니다.', img: 'spec_hifu_hero.jpg', seq: 'bareun_seq_04_pain_chuna_9joints.jpg', exams: ['01', '05', '09'], note: '실시간 근막 시각화 · 통증 경감 프로토콜', cta: '하이푸 리프팅 보기' },
        { id: '03', slug: 'hairloss.html', tag: 'SCALP · REGEN', name: '두피·모낭 재생 부스터', sub: '고배율 모낭 스캔 × 엑소좀·약침 케어', desc: '열성·스트레스성 모낭 위축을 정밀 광학 판독 후 모유두 활성 스킨부스터로 밀도를 회복합니다.', img: 'hairloss_hub_4type_overview.jpg', seq: 'bareun_seq_03_scalp_cooling.jpg', exams: ['02', '03', '06'], note: '200× 두피 광학 기록 · 주기별 밀도 추적', cta: '모낭 재생 프로그램 보기' },
        { id: '04', slug: 'diet-zero.html', tag: 'BODY · CONTOUR', name: '비수술 바디 타이트닝', sub: '고주파 심부열 × 탄력 윤곽 관리', desc: '무리한 지방흡입 없이 처진 복부·팔뚝·허벅지 탄력과 림프 순환을 정교하게 정돈합니다.', img: 'diet_minimal_card7_custom_herb_pulse.jpg', seq: 'bareun_seq_02_fat_dissolve.jpg', exams: ['02', '05', '08'], note: '체성분 정량 추적 · 다운타임 최소화', cta: '바디 타이트닝 보기' },
        { id: '05', slug: 'tmj-asymmetry.html', tag: 'SYMMETRY · VECTOR', name: '안면 비대칭 · 턱선 교정', sub: '저작근·근막 밸런스 × 윤곽 정돈', desc: '한쪽으로 치우친 턱선과 광대 긴장을 비수술 근막 이완과 정밀 윤곽 케어로 균형 있게 맞춥니다.', img: 'spec_tmj_hero.jpg', seq: 'bareun_seq_01_womb_spine.jpg', exams: ['01', '05', '09'], note: '3D 대칭 비교 스캔 · 1:1 전담 케어', cta: '윤곽 비대칭 케어 보기' },
        { id: '06', slug: 'gongjindan.html', tag: 'INNER · LONGEVITY', name: '이너 안티에이징 수액·처방', sub: '항산화·수면·세포 활력 통합 클리닉', desc: '겉으로 보이는 피부 광채를 넘어 수면·자율신경·항산화 대사까지 함께 끌어올리는 하이엔드 이너케어입니다.', img: 'bareun_real_kyungokgo.jpg', seq: 'bareun_seq_05_gongjindan_aura.jpg', exams: ['06', '07', '08'], note: '개인별 대사 지표 기반 맞춤 포뮬러', cta: '안티에이징 프로그램 보기' },
        { id: '07', slug: 'prostate.html', tag: 'MEN · PRIVATE', name: '남성 프라이빗 안티에이징', sub: '남성 전용 1인실 · 모공·탄력·활력', desc: '동선 노출 없는 프라이빗 룸에서 중장년 남성의 피부 탄력·인상 개선과 피로 회복을 동시에 관리합니다.', img: 'card_7_prostate.jpg', seq: 'prostate_minimal_card7_pulse_custom_herb.jpg', exams: ['03', '06', '07'], note: '100% 예약제 1인 프라이빗 동선', cta: '남성 클리닉 보기' }
      ]
    },
    dental: {
      key: 'dental',
      badge: 'DENTAL · B2B DEMO',
      clinicName: '바른치과의원',
      clinicSub: 'DIGITAL IMPLANT LAB',
      clinicFull: '바른치과의원 디지털 임플란트 센터 (B2B 데모)',
      director: '안정위 통합치의학 전문의',
      directorEn: 'Dr. Ahn · Digital Prosthodontics & Implant Director',
      address: '서울특별시 서초구 서초대로 310, 4층 (B2B 데모 프리셋)',
      phone: '010-5631-1275',
      bizNo: 'B2B-TEMPLATE-DEMO',
      hours: '평일 09:30–18:30 · 토요일 09:30–14:00',
      heroKicker: 'B2B LIVE PREVIEW · PRECISION DENTAL ARCHITECTURE',
      heroTitle1: '0.01mm 오차까지 계산하는',
      heroTitle2: '디지털 네비게이션 치과',
      heroSub: '3D 구강스캐너와 저선량 CBCT 정밀 데이터를 결합해 자연 치아를 최대한 보존하고, 원내 기공소에서 1:1 맞춤 보철을 완성하는 프리미엄 치과 템플릿 데모입니다.',
      loupeTags: ['3D 구강스캐너 정밀채득', '저선량 CBCT 신경관 매핑', '원내 1:1 디지털 기공소'],
      sealText: '원장 검수',
      sealSub: '디지털 보철 책임진료',
      stats: [
        { k: 'DIGITAL SCAN', v: '09', u: '단계 구강·교합 분석 (데모)' },
        { k: 'CLINICAL PROTOCOL', v: '1:1', u: '자연치아 보존 중심 설계' },
        { k: 'STERILIZATION', v: '1인', u: '1기구 멸균 프로토콜 안내' },
        { k: 'VERIFIED REVIEWS', v: '예시', u: '실측 후기 연동 영역' }
      ],
      exams: [
        { id: '01', code: 'CBCT · 3D', name: '저선량 3D CT 골질분석', metric: 'VOXEL 0.08mm · NERVE MAP', desc: '잇몸뼈 밀도와 하치조 신경관 경로를 3차원으로 파악해 안전한 식립 각도를 설계합니다.', img: 'director_exam_card1_ultrasound.jpg', mode: 'sono' },
        { id: '02', code: 'TMJ · THERMAL', name: '턱관절·저작근 체열진단', metric: 'DELTA-T 0.05°C TMJ', desc: '이갈이·턱관절 장애로 인한 저작근 과긴장과 염증 열분포를 정밀 측정합니다.', img: 'director_exam_card2_thermography.jpg', mode: 'diti' },
        { id: '03', code: 'IOS · 4K SCAN', name: '3D 디지털 구강스캔', metric: 'OPTICAL 20μm ACCURACY', desc: '불편한 본뜨기 없이 초고속 광학 스캐너로 치열과 잇몸 라인을 20마이크론 단위로 채득합니다.', img: 'director_exam_card3_ent_endoscope.jpg', mode: 'ent' },
        { id: '04', code: 'OCCLUSION · 4D', name: '4D 디지털 교합력 분석', metric: 'BITE FORCE DISTRIBUTION', desc: '좌우 치아에 가해지는 저작 압력을 실시간 분산 분석해 보철 파절을 예방합니다.', img: 'director_exam_card4_sasang_constitution.jpg', mode: 'sasang' },
        { id: '05', code: 'SMILE · DESIGN', name: '디지털 스마일 디자인(DSD)', metric: 'FACIAL MIDLINE VECTOR', desc: '시술 전 입술선과 안면 중심축에 맞춘 이상적인 치아 비율을 미리 시뮬레이션합니다.', img: 'director_exam_card5_bodyfat_inbody.jpg', mode: 'inbody' },
        { id: '06', code: 'SEDATION · HRV', name: '의식하진정 자율신경 감시', metric: 'SAFE ANXIETY CONTROL', desc: '치과 공포증이 큰 환자분도 편안히 치료받도록 심박·자율신경 안정도를 실시간 모니터링합니다.', img: 'director_exam_card6_autonomic_hrv.jpg', mode: 'hrv' },
        { id: '07', code: 'SYSTEMIC · BIO', name: '전신질환·당뇨 안전점검', metric: 'HbA1c · COAGULATION', desc: '고혈압·당뇨·골다공증 복용 약물과 혈당 수치를 확인해 안전한 수술 계획을 수립합니다.', img: 'director_exam_card7_endocrine_liver_glucose.jpg', mode: 'bio' },
        { id: '08', code: 'PERIO · MICRO', name: '치주 미세혈류·염증검사', metric: 'GINGIVAL MICRO-FLOW', desc: '잇몸 퇴축과 치주염 진행도를 조기 포착해 자연 치아 수명을 최대한 연장합니다.', img: 'director_exam_card8_vascular_toxin.jpg', mode: 'apg' },
        { id: '09', code: 'GROWTH · ORTHO', name: '소아 턱성장 교정계측', metric: 'AIRWAY & ARCH CALIPER', desc: '성장기 아이의 턱뼈 발달과 비강 기도 폭을 함께 분석해 비발치 교정 골든타임을 지킵니다.', img: 'director_exam_growth_clean.jpg', mode: 'growth' }
      ],
      clinics: [
        { id: '01', slug: 'director.html', tag: 'CHIEF · PRESERVATION', name: '자연치아 보존 · 대표원장', sub: '과잉진료 0% × 미세현미경 정밀진료', desc: '무조건 발치하지 않고 치아 본연의 수명을 지키는 보존 치료 원칙과 투명한 3D 데이터 설명을 실천합니다.', img: 'card_1_director.jpg', seq: 'ba_director_after.jpg', exams: ['01', '03', '04', '08'], note: '대표원장 1:1 책임 진료 · 투명 영상 브리핑', cta: '진료철학 자세히 보기' },
        { id: '02', slug: 'tmj-asymmetry.html', tag: 'TMJ · OCCLUSION', name: '턱관절 · 교합 균형 클리닉', sub: '3D 턱관절 분석 × 스플린트·근막치료', desc: '턱 소리, 개구장애, 만성 편두통을 동반한 턱관절 불균형을 정밀 교합 데이터로 근본 교정합니다.', img: 'spec_tmj_hero.jpg', seq: 'bareun_seq_04_pain_chuna_9joints.jpg', exams: ['01', '02', '04'], note: '턱관절 체열·교합 통합 분석', cta: '턱관절 클리닉 보기' },
        { id: '03', slug: 'growth.html', tag: 'JUNIOR · ARCH', name: '소아·청소년 턱성장 교정', sub: '기도 확장 × 주걱턱·무턱 조기 예방', desc: '구강호흡과 좁은 악궁을 성장기에 바로잡아 발치 부담을 줄이고 건강한 안모 성장을 유도합니다.', img: 'growth_hero_father_son_16x9.jpg', seq: 'bareun_seq_01_womb_spine.jpg', exams: ['01', '03', '09'], note: '성장기 비발치 우선 프로토콜', cta: '성장기 교정 보기' },
        { id: '04', slug: 'chuna.html', tag: 'NAVIGATION · 0.01mm', name: '디지털 네비게이션 임플란트', sub: '최소절개 가이드 × 원내 맞춤 지대주', desc: '3D 모의수술 가이드를 통해 출혈과 붓기를 최소화하고 당일 임시치아까지 정교하게 연결합니다.', img: 'card_2_chuna.jpg', seq: 'bareun_seq_02_fat_dissolve.jpg', exams: ['01', '03', '06', '07'], note: '정품 픽스처 보증서 · 원내 기공실 직제작', cta: '디지털 임플란트 보기' },
        { id: '05', slug: 'hifu-lifting.html', tag: 'ESTHETIC · DSD', name: '무삭제 미니멀 심미보철', sub: '자연치아 삭제 최소화 × 세라믹 라미네이트', desc: '인위적으로 하얗기만 한 치아가 아닌, 자연 법랑질의 투명도와 질감을 재현하는 아틀리에 보철입니다.', img: 'spec_hifu_hero.jpg', seq: 'bareun_seq_03_scalp_cooling.jpg', exams: ['03', '04', '05'], note: '디지털 스마일 사전 시뮬레이션', cta: '심미보철 아카이브 보기' },
        { id: '06', slug: 'gongjindan.html', tag: 'CARE · MAINTENANCE', name: '임플란트·잇몸 평생관리', sub: 'EMS 에어플로우 × 정기 치주 케어', desc: '치료 후가 진짜 시작입니다. 주기적 미세염증 검사와 통증 없는 바이오필름 관리로 보철 수명을 지킵니다.', img: 'bareun_real_kyungokgo.jpg', seq: 'bareun_seq_05_gongjindan_aura.jpg', exams: ['03', '08'], note: '전담 치과위생사 정기 리콜 시스템', cta: '평생 잇몸관리 보기' },
        { id: '07', slug: 'prostate.html', tag: 'VIP · SEDATION', name: '수면 · 프라이빗 집중진료', sub: '1인 독립 수술실 × 고령·공포증 맞춤', desc: '전신질환이 있는 시니어 환자나 치과 공포가 심한 분을 위한 1:1 의식하진정 단기 집중 프로그램입니다.', img: 'card_7_prostate.jpg', seq: 'prostate_minimal_card7_pulse_custom_herb.jpg', exams: ['06', '07'], note: '1인 독립 회복실 · 생체신호 실시간 모니터링', cta: '프라이빗 수면진료 보기' }
      ]
    },
    ortho: {
      key: 'ortho',
      badge: 'SPINE & ORTHO · B2B DEMO',
      clinicName: '바른척추관절의원',
      clinicSub: 'NON-SURGICAL SPINE CENTER',
      clinicFull: '바른척추관절의원 본점 (B2B 데모)',
      director: '안정위 정형외과 전문의',
      directorEn: 'Dr. Ahn · Spine & Joint Non-Surgical Director',
      address: '대전광역시 서구 둔산로 120, 5층 (B2B 데모 프리셋)',
      phone: '010-5631-1275',
      bizNo: 'B2B-TEMPLATE-DEMO',
      hours: '평일 09:00–19:00 · 토요일 09:00–14:00',
      heroKicker: 'B2B LIVE PREVIEW · NON-SURGICAL SPINE & JOINT',
      heroTitle1: '수술 칼을 들기 전',
      heroTitle2: '정밀 정렬과 재생으로',
      heroSub: '고해상도 근골격 초음파와 적외선 체열·보행 체형 분석으로 통증의 기계적 원인을 찾아내고, 초음파 유도하 시술과 1:1 도수 정렬로 재발을 막는 척추·관절 템플릿 데모입니다.',
      loupeTags: ['12MHz 근골격 초음파 유도', '척추·골반 3D 정렬 평가', '비수술 통증·재활 원스톱'],
      sealText: '전문의 인',
      sealSub: '척추·관절 비수술 센터',
      stats: [
        { k: 'DIAGNOSTIC SUITE', v: '09', u: '종 근골격·신경 검진 (데모)' },
        { k: 'CLINICAL PROTOCOL', v: '1:1', u: '비수술 척추·관절 진료' },
        { k: 'PRECISION GUIDE', v: '실시간', u: '초음파 유도 시술 구성' },
        { k: 'PATIENT RECORDS', v: '예시', u: '실측 리뷰 연동 영역' }
      ],
      exams: [
        { id: '01', code: 'MSK · 12MHz', name: '고해상도 근골격 초음파', metric: 'TENDON · LIGAMENT · NERVE', desc: 'MRI로 놓치기 쉬운 움직이는 관절·힘줄 파열과 신경 포착 부위를 실시간 동적 영상으로 확인합니다.', img: 'director_exam_card1_ultrasound.jpg', mode: 'sono' },
        { id: '02', code: 'DITI · NERVE', name: '신경근 적외선 체열검사', metric: 'DELTA-T 0.05°C DERMATOME', desc: '디스크·협착증으로 인한 신경 압박과 방사통 분포를 적외선 체표 열지도로 객관화합니다.', img: 'director_exam_card2_thermography.jpg', mode: 'diti' },
        { id: '03', code: 'GAIT · OPTIC', name: '동적 자세·보행 밸런스', metric: '3D POSTURE AXIS', desc: '거북목·라운드숄더·골반 경사 각도와 보행 시 좌우 체중 부하 불균형을 정밀 측정합니다.', img: 'director_exam_card3_ent_endoscope.jpg', mode: 'ent' },
        { id: '04', code: 'SPINE · 4-AXIS', name: '척추 4구간 정렬평가', metric: 'CERVICAL · THORACIC · LUMBAR · PELVIS', desc: '경추부터 천장관절까지 연쇄적인 보상 정렬 틀어짐을 4축 리포트로 분석합니다.', img: 'director_exam_card4_sasang_constitution.jpg', mode: 'sasang' },
        { id: '05', code: 'MUSCLE · SEG', name: '심부 코어근·근감소 분석', metric: 'CORE / ASYMMETRY RATIO', desc: '통증 재발의 핵심인 좌우 근력 비대칭과 심부 코어 근육량 저하를 정량 추적합니다.', img: 'director_exam_card5_bodyfat_inbody.jpg', mode: 'inbody' },
        { id: '06', code: 'PAIN · HRV', name: '만성통증 자율신경 평가', metric: 'CENTRAL SENSITIZATION', desc: '장기 통증으로 예민해진 신경계 과흥분과 수면 회복력을 HRV 데이터로 확인합니다.', img: 'director_exam_card6_autonomic_hrv.jpg', mode: 'hrv' },
        { id: '07', code: 'BONE · BIO', name: '골밀도·염증 대사 점검', metric: 'INFLAMMATION & BONE SAFE', desc: '반복 관절염과 골다공증 위험 인자를 혈액·대사 수치와 함께 점검합니다.', img: 'director_exam_card7_endocrine_liver_glucose.jpg', mode: 'bio' },
        { id: '08', code: 'VASCULAR · PERIPH', name: '하지 혈류·저림 감별검사', metric: 'NEURO vs VASCULAR', desc: '다리 저림이 척추 협착증 때문인지 말초혈관 순환장애인지 정확히 감별 진단합니다.', img: 'director_exam_card8_vascular_toxin.jpg', mode: 'apg' },
        { id: '09', code: 'SCOLIOSIS · 0mSv', name: '청소년 측만·성장판 평가', metric: 'ZERO-RADIATION FOLLOW-UP', desc: '방사선 걱정 없이 성장기 척추측만 진행도와 무릎 성장판 상태를 정기 추적합니다.', img: 'director_exam_growth_clean.jpg', mode: 'growth' }
      ],
      clinics: [
        { id: '01', slug: 'director.html', tag: 'CHIEF · NON-SURGICAL', name: '전문의 · 비수술 진단센터', sub: '과잉 수술 없는 정밀 원인 판독', desc: '영상 소견과 실제 통증 유발점을 1:1 촉진으로 대조해 꼭 필요한 비수술 단계부터 정직하게 처방합니다.', img: 'card_1_director.jpg', seq: 'ba_director_after.jpg', exams: ['01', '02', '04', '08'], note: '1:1 전문의 직접 초음파 판독', cta: '비수술 진료철학 보기' },
        { id: '02', slug: 'chuna.html', tag: 'SPINE · MANUAL', name: '척추·골반 3D 도수정렬', sub: '허리·목 디스크 × 신경 감압 수기', desc: '틀어진 분절을 정밀 수기 정렬과 심부 코어 재활로 바로잡아 디스크 압력을 구조적으로 낮춥니다.', img: 'card_2_chuna.jpg', seq: 'bareun_seq_04_pain_chuna_9joints.jpg', exams: ['01', '02', '03', '04'], note: '1:1 전담 도수·운동 재활 연계', cta: '척추 정렬센터 보기' },
        { id: '03', slug: 'ultrasound-yakchim.html', tag: 'SONO · GUIDED', name: '초음파 유도하 정밀 주사·약침', sub: '병변 1mm 타겟팅 × 조직 재생', desc: '오십견·회전근개·테니스엘보 병변을 실시간 초음파로 보며 정확히 약물을 주입합니다.', img: 'spec_sono_yakchim_hero.jpg', seq: 'bareun_seq_01_womb_spine.jpg', exams: ['01', '02'], note: '무방사선 실시간 영상 유도', cta: '초음파 시술 보기' },
        { id: '04', slug: 'knee-joint.html', tag: 'KNEE · JOINT', name: '무릎 연골·관절 보존 클리닉', sub: '퇴행성 관절염 × 연골 주사·근력 재활', desc: '인공관절 수술을 미루고 내 무릎을 오래 쓰도록 활막 염증 제어와 하체 축 정렬을 함께 시행합니다.', img: 'spec_knee_hero.jpg', seq: 'bareun_seq_02_fat_dissolve.jpg', exams: ['01', '05', '07'], note: '보행 축 정렬 · 맞춤형 재활 처방', cta: '무릎 관절센터 보기' },
        { id: '05', slug: 'traffic-accident.html', tag: 'TRAUMA · RECOVERY', name: '교통사고·스포츠 손상 재활', sub: '편타성 경추 손상 × 미세 인대 회복', desc: '엑스레이에 보이지 않는 미세 인대·근막 손상을 조기에 잡아 만성 후유증을 예방합니다.', img: 'spec_traffic_hero.jpg', seq: 'bareun_seq_03_scalp_cooling.jpg', exams: ['01', '02', '06'], note: '자동차보험 전액 적용 · 야간/토요 진료', cta: '손상 재활 프로그램 보기' },
        { id: '06', slug: 'growth.html', tag: 'JUNIOR · SCOLIOSIS', name: '청소년 척추측만·자세 교정', sub: '무방사선 추적 × 바른 성장 축', desc: '학업으로 굳은 거북목과 척추측만을 성장판 시기에 맞춰 부드럽게 바로잡습니다.', img: 'growth_hero_father_son_16x9.jpg', seq: 'bareun_seq_05_gongjindan_aura.jpg', exams: ['03', '04', '09'], note: '방사선 노출 0 · 정기 체형 리포트', cta: '청소년 자세교정 보기' },
        { id: '07', slug: 'headache-dizziness.html', tag: 'NEURO · CERVICAL', name: '경추성 두통·신경통 클리닉', sub: '상부 경추 감압 × 자율신경 안정', desc: '원인 모를 만성 두통과 어지럼증을 유발하는 상부 경추 긴장과 후두신경 압박을 해결합니다.', img: 'spec_headache_hero.jpg', seq: 'prostate_minimal_card7_pulse_custom_herb.jpg', exams: ['02', '04', '06'], note: '경추-신경 연동 정밀 평가', cta: '경추 신경통 보기' }
      ]
    },
    plastic: {
      key: 'plastic',
      badge: 'PLASTIC SURGERY · B2B DEMO',
      clinicName: '바른성형외과',
      clinicSub: 'ARCHITECTURAL CONTOUR ATELIER',
      clinicFull: '바른성형외과 아틀리에 (B2B 데모)',
      director: '안정위 성형외과 전문의',
      directorEn: 'Dr. Ahn · Facial Architecture & Contouring Director',
      address: '서울특별시 강남구 도산대로 210, 6층 (B2B 데모 프리셋)',
      phone: '010-5631-1275',
      bizNo: 'B2B-TEMPLATE-DEMO',
      hours: '평일 10:00–19:00 · 토요일 10:00–16:00',
      heroKicker: 'B2B LIVE PREVIEW · ARCHITECTURAL CONTOURING',
      heroTitle1: '과장된 변화가 아닌',
      heroTitle2: '타고난 듯한 황금 비율',
      heroSub: '3D 안면 윤곽 계측과 초음파 연부조직 두께 분석을 바탕으로, 유행하는 공장형 얼굴이 아닌 본인 골격의 품격을 극대화하는 하이엔드 성형외과 템플릿 데모입니다.',
      loupeTags: ['3D 안면 중심축 정밀계측', '초음파 연부조직·혈관 매핑', '1일 소수 정예 책임집도'],
      sealText: '집도의 인',
      sealSub: '성형외과 전문의 1:1 집도',
      stats: [
        { k: '3D PROPORTION', v: '09', u: '단계 윤곽 계측 (데모)' },
        { k: 'CLINICAL PROTOCOL', v: '1:1', u: '전문의 책임 집도 구성' },
        { k: 'SAFETY PROTOCOL', v: '상시', u: '안전 모니터링 안내 영역' },
        { k: 'VERIFIED STORIES', v: '예시', u: '실측 후기 연동 영역' }
      ],
      exams: [
        { id: '01', code: 'SONO · VESSEL', name: '초음파 혈관·연부조직 매핑', metric: 'SAFE PLANE DEPTH MAP', desc: '안면 주요 혈관 주행과 피하지방·근막 두께를 사전 초음파로 확인해 안전한 박리층을 확보합니다.', img: 'director_exam_card1_ultrasound.jpg', mode: 'sono' },
        { id: '02', code: 'RECOVERY · DITI', name: '부기·미세순환 체열 추적', metric: 'POST-OP RECOVERY INDEX', desc: '수술·시술 후 회복 경과와 미세 혈류 순환을 체열 데이터로 추적해 빠른 일상 복귀를 돕습니다.', img: 'director_exam_card2_thermography.jpg', mode: 'diti' },
        { id: '03', code: 'NASAL · ENDOSCOPE', name: '비강·비중격 기능 내시경', metric: 'FUNCTION + AESTHETIC', desc: '코성형 전 비중격 만곡과 비밸브 호흡 기능을 정밀 진단해 미용과 호흡을 동시에 설계합니다.', img: 'director_exam_card3_ent_endoscope.jpg', mode: 'ent' },
        { id: '04', code: 'RATIO · 4-AXIS', name: '안면 4축 황금비율 분석', metric: 'UPPER · MID · LOWER · PROFILE', desc: '정면·45도·측면 3각도에서 이목구비와 윤곽의 조화 비율을 수학적으로 설계합니다.', img: 'director_exam_card4_sasang_constitution.jpg', mode: 'sasang' },
        { id: '05', code: 'VECTOR · 3D', name: '3D 윤곽 볼륨 시뮬레이션', metric: 'SUB-MILLIMETER VECTOR', desc: '시술 전 예상 라인을 3D 데이터로 비교하며 집도의와 함께 미세 디테일을 합의합니다.', img: 'director_exam_card5_bodyfat_inbody.jpg', mode: 'inbody' },
        { id: '06', code: 'ANESTH · HRV', name: '안전 마취 생체신호 분석', metric: 'REAL-TIME VITAL GUARD', desc: '수술 전 심폐·자율신경 안전도를 정밀 평가해 마취 리스크를 원천 차단합니다.', img: 'director_exam_card6_autonomic_hrv.jpg', mode: 'hrv' },
        { id: '07', code: 'LAB · SAFETY', name: '수술 전 종합 혈액안전검사', metric: 'COAGULATION · LIVER SAFE', desc: '지혈 능력과 회복 대사 지표를 사전 점검해 안전한 수술 컨디션을 확인합니다.', img: 'director_exam_card7_endocrine_liver_glucose.jpg', mode: 'bio' },
        { id: '08', code: 'SCAR · MICRO', name: '피부 탄력·흉터 미세분석', metric: 'MINIMAL SCAR VECTOR', desc: '피부 장력선(RSTL)을 분석해 절개 흔적이 눈에 띄지 않는 최적의 미세 봉합선을 계획합니다.', img: 'director_exam_card8_vascular_toxin.jpg', mode: 'apg' },
        { id: '09', code: 'LIFT · COMPARE', name: '전·후 윤곽선 3점 중심축 비교', metric: 'CONTOUR DELTA CALIPER', desc: '시술 전·후 턱선과 중안면 리프팅 변화를 객관적 윤곽선 비교 스튜디오로 투명하게 확인합니다.', img: 'director_exam_growth_clean.jpg', mode: 'growth' }
      ],
      clinics: [
        { id: '01', slug: 'director.html', tag: 'CHIEF · BESPOKE', name: '대표원장 · 1일 소수정예 집도', sub: '대리수술 0% × 상담부터 경과까지', desc: '하루 소수 정예 예약만을 원칙으로 상담·디자인·집도·애프터케어 전 과정을 대표원장이 직접 책임집니다.', img: 'card_1_director.jpg', seq: 'ba_director_after.jpg', exams: ['01', '04', '05', '06'], note: '1:1 전담 책임집도 · 수술실 안심 시스템', cta: '대표원장 철학 보기' },
        { id: '02', slug: 'hifu-lifting.html', tag: 'LIFTING · SMAS', name: '딥플레인 안면거상 · 하이푸', sub: '근막층 리포지셔닝 × 자연 회춘', desc: '피부만 당기지 않고 깊은 유지인대와 SMAS 근막층을 정교하게 재배치해 오래가는 자연 윤곽을 만듭니다.', img: 'spec_hifu_hero.jpg', seq: 'bareun_seq_04_pain_chuna_9joints.jpg', exams: ['01', '05', '08', '09'], note: '미세 절개 흉터 케어 · 3D 윤곽 비교', cta: '리프팅 아틀리에 보기' },
        { id: '03', slug: 'tmj-asymmetry.html', tag: 'CONTOUR · BALANCE', name: '안면 윤곽 · 비대칭 밸런스', sub: '광대·턱선 3D 조화 × 처짐 예방', desc: '과도한 절골 대신 본인 골격의 입체감을 살리면서 매끄러운 옆선과 45도 윤곽을 완성합니다.', img: 'spec_tmj_hero.jpg', seq: 'bareun_seq_01_womb_spine.jpg', exams: ['04', '05', '09'], note: '3D 비율 사전 시뮬레이션', cta: '윤곽 밸런스 보기' },
        { id: '04', slug: 'diet-zero.html', tag: 'BODY · SCULPT', name: '미세 윤곽 지방조각·리모델링', sub: '얼굴·바디 탄력 라인 정밀 디자인', desc: '불필요한 심부 지방은 정교하게 비우고, 필요한 부위는 생착률 높게 채워 입체적인 실루엣을 완성합니다.', img: 'diet_minimal_card7_custom_herb_pulse.jpg', seq: 'bareun_seq_02_fat_dissolve.jpg', exams: ['01', '02', '05'], note: '초음파 지방층 계측 · 부기 집중 회복', cta: '윤곽 조각 클리닉 보기' },
        { id: '05', slug: 'hairloss.html', tag: 'HAIRLINE · ART', name: '헤어라인 · 눈썹 미세 디자인', sub: '얼굴형 비율 교정 × 자연 잔머리 결', desc: '이마 라인을 자연스럽게 정돈해 얼굴이 작고 부드러워 보이는 비수술·미세 이식 솔루션을 제공합니다.', img: 'hairloss_hub_4type_overview.jpg', seq: 'bareun_seq_03_scalp_cooling.jpg', exams: ['04', '08'], note: '얼굴 3분할 비율 정밀 디자인', cta: '헤어라인 디자인 보기' },
        { id: '06', slug: 'gongjindan.html', tag: 'RECOVERY · SPA', name: '프라이빗 수술 후 회복센터', sub: '고압산소·체열 순환·림프 붓기 케어', desc: '수술 결과의 완성은 회복입니다. 1인 프라이빗 회복 라운지에서 과학적 부기·멍 케어를 제공합니다.', img: 'bareun_real_kyungokgo.jpg', seq: 'bareun_seq_05_gongjindan_aura.jpg', exams: ['02', '06', '07'], note: '1인 회복 라운지 · 체열 추적 관리', cta: '회복 프로그램 보기' },
        { id: '07', slug: 'prostate.html', tag: 'MEN · PRESTIGE', name: '남성 중년 눈·윤곽 안티에이징', sub: '티 나지 않는 품격 있는 인상 개선', desc: '수술 티를 최소화해 중년 CEO·전문직 남성의 처진 눈매와 턱선을 자연스럽고 신뢰감 있게 회복합니다.', img: 'card_7_prostate.jpg', seq: 'prostate_minimal_card7_pulse_custom_herb.jpg', exams: ['04', '05', '09'], note: '프라이빗 전용 동선 · 빠른 일상 복귀', cta: '남성 안티에이징 보기' }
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
    try {
      const p = new URLSearchParams(window.location.search).get('specialty');
      if (p && PRESETS[p]) return p;
    } catch (_) {}
    return 'hanbang';
  }

  window.BAREUN_B2B = {
    PRESETS,
    SPEC11,
    LIFECYCLE,
    getInitialKey,
    getPreset(k) { return PRESETS[k] || PRESETS.hanbang; },
    listen(onChange) {
      window.addEventListener('message', (ev) => {
        if (ev && ev.data && ev.data.type === 'BAREUN_SET_SPECIALTY' && PRESETS[ev.data.specialty]) {
          onChange(PRESETS[ev.data.specialty]);
        }
      });
    }
  };
})();
