/**
 * (주)바른컨설팅 · 바른 메디웹 납품용 표준 진료 카탈로그 & 멀티페이지 렌더러 v2.0
 * - 의료법 제56조 안전 표현 기준 (과장/완치/100% 보장 문구 배제)
 * - 원본 한의원(바른한의원/안정위/대전) 브랜드·실적·개인 정보 0% 포함
 * - Track B Light Editorial 디자인 토큰 통일 (#ECECE7 · #F7F7F3 · #142347 · #B83022 · #146C43 · #FEE500)
 */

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

const CLINIC_CATALOG = [
  {
    slug: 'chuna',
    cat: 'pain',
    eyebrow: 'SPINE · HEALTH INS.',
    title: '맞춤 추나 · 척추교정',
    sub: '경추·요추·골반 정렬 수기 치료',
    summary: '허리·목 불편감, 거북목, 골반 틀어짐을 대표원장이 직접 수기 추나요법(건강보험 기준 연 20회 급여 적용)과 정제 약침으로 세심하게 살핍니다.',
    footLabel: '건강보험·자동차보험',
    cardImg: 'webp/card_2_chuna.webp',
    checklist: [
      '아침에 일어날 때 허리나 목이 뻣뻣하고 묵직하다',
      '책상·스마트폰 사용 후 어깨와 승모근이 자주 뭉친다',
      '다리를 꼬거나 한쪽 신발 굽이 더 빨리 닳는 편이다',
      '오래 앉아 있으면 엉덩이·허리 주변이 당기고 불편하다',
      '교통사고 이후 목·허리 통증이나 두통이 남아 있다'
    ],
    steps: [
      { no: '01', name: '체형 · 가동범위 점검', desc: '좌우 어깨·골반 높이와 경추·요추 움직임 제한 부위를 먼저 확인합니다.' },
      { no: '02', name: '1:1 수기 추나 교정', desc: '긴장된 근막과 관절을 대표원장이 직접 이완·정렬합니다(건강보험 급여 기준).' },
      { no: '03', name: '약침 · 침구 병행', desc: '국소 염증과 심부 근육 뭉침 완화를 위해 정제 약침 및 침 치료를 병행합니다.' },
      { no: '04', name: '생활 자세 코칭', desc: '재발을 줄이는 수면 자세·스트레칭 루틴을 함께 안내드립니다.' }
    ],
    faqs: [
      { q: '추나요법은 건강보험 적용이 되나요?', a: '네, 근골격계 질환 치료 목적의 추나요법은 건강보험 기준 연간 20회까지 급여가 적용되며, 본인부담률은 시술 유형에 따라 다릅니다.' },
      { q: '교통사고 후유증 추나도 가능한가요?', a: '자동차보험 절차에 따라 사고접수번호 또는 담당자 확인 후 본인부담금 없이 진료·추나·약침·한약 치료를 받으실 수 있습니다.' },
      { q: '시술 시간과 주기는 어느 정도인가요?', a: '초진 검진을 포함해 보통 30~45분 내외가 소요되며, 급성기와 만성기에 맞춰 주 1~2회 등 개인별 계획을 안내드립니다.' }
    ]
  },
  {
    slug: 'growth',
    cat: 'family',
    eyebrow: 'PEDIATRIC · GROWTH',
    title: '소아·청소년 키성장',
    sub: '무방사선 성장판 초음파 × 비염·수면',
    summary: '방사선 노출 부담이 없는 진단 초음파로 성장판 상태를 확인하고, 식욕부진·잦은 감기·비염·수면·성조숙증 걱정까지 통합적으로 살핍니다.',
    footLabel: '무방사선 초음파 검사',
    cardImg: 'webp/card_3_growth.webp',
    checklist: [
      '최근 1년 동안 키 성장이 또래보다 느려진 것 같다',
      '밥을 잘 안 먹거나 편식이 심하고 체력이 약하다',
      '비염·코막힘 때문에 입을 벌리고 자거나 뒤척인다',
      '또래보다 2차 성징 징후가 빠른지 궁금하다',
      '밤 11시 이후 늦게 잠드는 습관이 이어지고 있다'
    ],
    steps: [
      { no: '01', name: '무방사선 초음파 점검', desc: 'X-ray 노출 부담 없이 초음파로 성장판 주변 상태를 편안하게 확인합니다.' },
      { no: '02', name: '체성분 · 생활 문진', desc: '키·체중 추이, 비염/구강호흡, 수면 시간, 식욕·배변 습관을 종합 평가합니다.' },
      { no: '03', name: '맞춤 체질 처방', desc: '식약처 인증 GMP 청정 약재로 소화기·호흡기·수면 균형을 돕는 한약을 처방합니다.' },
      { no: '04', name: '정기 성장 추적', desc: '주기적인 키·체성분 기록과 가정 내 수면·운동·영양 가이드를 함께 점검합니다.' }
    ],
    faqs: [
      { q: '성장판 검사는 방사선 노출 걱정이 없나요?', a: '초음파 방식은 방사선을 사용하지 않아 성장기 아이들이 주기적으로 상태를 점검받아도 노출 부담이 없습니다.' },
      { q: '몇 살부터 상담받는 것이 좋나요?', a: '식욕부진·비염·수면 문제는 유치원~초등 저학년부터, 성장판 추이 점검은 초등 중학년~사춘기 진입 전 상담을 많이 받으십니다.' },
      { q: '비염이 있으면 키 성장에 영향을 주나요?', a: '만성 코막힘은 수면의 질을 떨어뜨려 깊은 수면 중 성장 리듬을 방해할 수 있어 호흡기 관리와 함께 살피는 것이 도움이 됩니다.' }
    ]
  },
  {
    slug: 'diet-zero',
    cat: 'vital',
    eyebrow: 'METABOLIC · CARE',
    title: '체질 다이어트 클리닉',
    sub: '근손실 줄이는 대사·부종 체질 감량',
    summary: '무리하게 굶는 감량이 아닌 식욕 안정과 순환·대사 균형을 목표로 인바디 체성분과 간 기능 안전 지표(AST/ALT)를 함께 점검하며 진행합니다.',
    footLabel: '체성분·대사 점검',
    cardImg: 'webp/card_4_diet.webp',
    checklist: [
      '예전과 비슷하게 먹는데 체중과 뱃살이 쉽게 는다',
      '밤마다 야식·단 음식 식욕 조절이 유독 어렵다',
      '조금만 피곤해도 손발·얼굴이 잘 붓고 몸이 무겁다',
      '무리한 절식 후 요요와 어지럼증을 겪은 적이 있다',
      '건강하고 안전하게 체지방 중심으로 감량하고 싶다'
    ],
    steps: [
      { no: '01', name: '인바디 · 대사 평가', desc: '근육량·체지방·내장지방·부종 지수와 기초 생활 패턴을 측정합니다.' },
      { no: '02', name: '안전 사전 점검', desc: '복용 중인 약물, 기저 질환, 필요 시 간 기능(AST/ALT) 안전 지표를 확인합니다.' },
      { no: '03', name: '단계별 체질 처방', desc: '개인 반응에 맞춰 강도를 세밀하게 조절한 한약을 처방해 부담을 낮춥니다.' },
      { no: '04', name: '유지기 식단 코칭', desc: '감량 후 식습관 유지를 돕는 현실적인 식사·수분 루틴을 안내합니다.' }
    ],
    faqs: [
      { q: '가슴 두근거림이나 불면 같은 부작용이 걱정됩니다.', a: '초진 시 카페인 민감도·혈압·수면 패턴을 확인해 저강도부터 단계별로 조절하며, 불편 증상이 있으면 즉시 용량을 조정합니다.' },
      { q: '한약 복용 전·후 간 기능 확인이 가능한가요?', a: '원내 안내에 따라 복용 전·후 안전 지표(AST/ALT) 점검과 정기 체성분 경과 확인을 진행합니다.' },
      { q: '소아·청소년 비만 상담도 가능한가요?', a: '성장기 아이는 무리한 감량 대신 성장 균형을 해치지 않는 식습관 개선과 체성분 관리를 중심으로 상담합니다.' }
    ]
  },
  {
    slug: 'hairloss',
    cat: 'scalp',
    eyebrow: 'SCALP · MICROSCOPE',
    title: '4대 유형 탈모 · 두피 확대경 검사',
    sub: '남성·원형·여성·지루성 두피열 관리',
    summary: '고배율 두피 확대경 검사와 적외선 체열진단으로 모공·두피열·모발 굵기를 직접 확인하고, 4대 유형별 맞춤 두피·모근 관리를 설계합니다.',
    footLabel: '두피 확대경 검사',
    cardImg: 'webp/card_5_hairloss.webp',
    checklist: [
      '가르마·정수리·M자 부위 모발이 예전보다 가늘어졌다',
      '두피에 열감이 많고 기름기·각질·가려움이 반복된다',
      '감거나 말릴 때 빠지는 머리카락 양이 눈에 띄게 늘었다',
      '스트레스나 출산 이후 동전 모양 탈모가 고민이다',
      '고배율 두피 확대경으로 현재 모근 상태를 직접 보고 싶다'
    ],
    steps: [
      { no: '01', name: '두피 확대경 정밀 관찰', desc: '모공 막힘, 두피 충혈, 연모화 정도를 환자분과 화면으로 함께 확인합니다.' },
      { no: '02', name: '체열 · 자율신경 분석', desc: '두피열(상열하한)과 스트레스 누적 여부를 적외선 체열·HRV로 점검합니다.' },
      { no: '03', name: '맞춤 청열 · 약침 관리', desc: '유형(남성/여성/원형/지루성)에 맞는 한약·두피 약침·경추 순환 관리를 병행합니다.' },
      { no: '04', name: '주기별 변화 기록', desc: '정기적인 두피 확대경 촬영으로 관리 경과를 객관적으로 비교합니다.' }
    ],
    faqs: [
      { q: '두피 확대경 검사를 직접 볼 수 있나요?', a: '네, 초진 시 고배율 두피 확대경으로 모공과 모발 굵기를 환자분과 함께 확인하며 치료 방향을 설명드립니다.' },
      { q: '여성 산후 탈모나 원형 탈모도 진료하나요?', a: '네, 남성형뿐 아니라 여성 가르마·산후 탈모, 스트레스성 원형 탈모, 지루성 두피염 동반 탈모까지 유형별로 상담합니다.' },
      { q: '치료 기간은 어느 정도 잡아야 하나요?', a: '모발 성장 주기를 고려해 최소 3개월 단위로 두피열·각질·모발 변화를 점검하며 현실적인 계획을 안내드립니다.' }
    ]
  },
  {
    slug: 'gongjindan',
    cat: 'vital family',
    eyebrow: 'CITES · AUTHENTIC',
    title: '공진단 · 경옥고 · 만성피로',
    sub: '식약처 CITES 정품 사향 원내 제환',
    summary: '수험생 집중력·번아웃·만성피로·부모님 기력 저하에 식약처 정식 통관 인증 사향과 엄선 녹용을 원내에서 직접 제환하여 처방합니다.',
    footLabel: '수험생·부모님 기력',
    cardImg: 'webp/card_6_gongjindan.webp',
    checklist: [
      '충분히 자도 아침마다 몸이 무겁고 피로가 풀리지 않는다',
      '고3 수험생·직장인의 집중력과 체력 유지가 필요하다',
      '부모님 환절기 기력 저하나 식욕 감퇴가 걱정된다',
      '큰 수술·출산·병치레 이후 빠른 회복을 원한다',
      '정품 사향 원산지와 원내 조제 과정을 투명하게 확인하고 싶다'
    ],
    steps: [
      { no: '01', name: '체질 · 기력 상태 문진', desc: '연령·소화 기능·수면·복용 약물을 확인해 적합한 처방 구성을 결정합니다.' },
      { no: '02', name: '정품 약재 확인', desc: '식약처 CITES 수입 인증 사향과 엄선된 GMP 규격 약재만 선별합니다.' },
      { no: '03', name: '원내 직접 제환·포장', desc: '신선도 유지를 위해 원내에서 정성껏 조제·제환하여 복용법을 안내합니다.' },
      { no: '04', name: '복용 · 보관 안내', desc: '개인 체질에 맞는 복용 시간·용량 및 계절별 보관 방법을 상세히 드립니다.' }
    ],
    faqs: [
      { q: '공진단과 경옥고 중 무엇이 맞나요?', a: '단기 집중력·급격한 기력 저하에는 공진단을, 만성 마른기침·소화기 약화·장기 체력 보강에는 경옥고를 많이 상담받으십니다.' },
      { q: '고3 수험생이나 어르신도 복용할 수 있나요?', a: '네, 연령과 체질·기저 질환을 확인한 뒤 맞춤 용량과 처방을 안내드립니다.' },
      { q: '정품 사향 여부를 확인할 수 있나요?', a: '처방 시 식약처 정식 통관 인증 내역을 투명하게 안내드리며, 원내 직접 조제 원칙을 지킵니다.' }
    ]
  },
  {
    slug: 'prostate',
    cat: 'vital pain',
    eyebrow: 'MEN · PRIVATE 1:1',
    title: '전립선 · 남성활력',
    sub: '야간뇨·잔뇨감·골반 순환 비수술 케어',
    summary: '하복부 체열·초음파 점검과 골반 교정 추나, 맞춤 처방을 결합해 프라이빗한 1:1 진료 환경에서 배뇨 불편감 회복을 돕습니다.',
    footLabel: '1:1 프라이빗 상담',
    cardImg: 'webp/card_7_prostate.webp',
    checklist: [
      '밤에 소변 때문에 1~2회 이상 잠에서 깬다',
      '소변을 본 뒤에도 시원하지 않고 잔뇨감이 남는다',
      '소변 줄기가 예전보다 약해지거나 시간이 오래 걸린다',
      '오래 앉아 일한 뒤 회음부·하복부가 묵직하다',
      '프라이빗한 1:1 환경에서 편안하게 상담받고 싶다'
    ],
    steps: [
      { no: '01', name: '프라이빗 1:1 문진', desc: '야간뇨 횟수, 잔뇨감, 수면·음주·좌식 생활 습관을 세심하게 확인합니다.' },
      { no: '02', name: '체열 · 골반 순환 점검', desc: '하복부 냉증 및 골반 주변 긴장 상태를 적외선 체열 등으로 점검합니다.' },
      { no: '03', name: '골반 추나 · 맞춤 처방', desc: '골반 압박 완화를 위한 추나·약침과 하복부 순환 개선 한약을 병행합니다.' },
      { no: '04', name: '생활 습관 관리', desc: '저녁 수분 조절, 카페인 관리, 좌욕 등 일상 회복 가이드를 안내합니다.' }
    ],
    faqs: [
      { q: '진료 내용이 노출될까 봐 걱정됩니다.', a: '모든 상담은 1:1 독립 진료실에서 대표원장이 직접 진행하며 개인 정보는 엄격하게 보호됩니다.' },
      { q: '기존 비뇨의학과 약물을 복용 중인데 병행할 수 있나요?', a: '복용 중인 약물명을 가져오시면 상호 작용을 확인한 뒤 안전한 병행 또는 보조 관리 계획을 안내드립니다.' },
      { q: '여성 배뇨 불편감이나 과민성 방광도 진료하나요?', a: '네, 하복부 냉증과 골반 순환 저하가 동반된 배뇨 불편감도 함께 상담받으실 수 있습니다.' }
    ]
  },
  {
    slug: 'traffic-accident',
    cat: 'pain',
    eyebrow: 'TRAUMA · AUTO INS.',
    title: '교통사고 후유증',
    sub: '자동차보험 절차 · 어혈·경추 추나',
    summary: '엑스레이에 드러나지 않는 미세 인대·근막 손상과 어혈·두통·어지럼증을 조기에 살펴 만성 후유증 예방을 돕습니다.',
    footLabel: '자동차보험 적용',
    cardImg: 'webp/card_2_chuna.webp',
    checklist: [
      '사고 직후엔 괜찮았는데 며칠 뒤 목·허리가 뻐근하다',
      '두통, 어지럼증, 메스꺼움 또는 손발 저림이 있다',
      '자고 일어나도 근육이 뭉치고 잠을 잘 못 잔다',
      '접촉사고 이후 가슴 두근거림과 놀람 증상이 남았다',
      '복잡한 서류 없이 자동차보험으로 진료받고 싶다'
    ],
    steps: [
      { no: '01', name: '사고접수 · 기본 확인', desc: '보험사명과 사고접수번호만 알려주시면 절차를 신속하게 안내드립니다.' },
      { no: '02', name: '근골격 · 신경 손상 점검', desc: '편타성 경추 손상과 허리·관절 가동범위 제한을 정밀하게 확인합니다.' },
      { no: '03', name: '어혈 한약 · 추나 · 약침', desc: '초기 통증·부종 완화를 위해 개인 상태별 집중 치료를 시행합니다.' },
      { no: '04', name: '회복 경과 재평가', desc: '주간 통증 변화를 체크해 후유증 없이 일상에 복귀하시도록 돕습니다.' }
    ],
    faqs: [
      { q: '사고 접수 후 본인부담금이 있나요?', a: '자동차보험 절차에 따라 보험사 지불보증이 완료되면 관련 한방 진료비의 본인부담금 없이 치료받으실 수 있습니다.' },
      { q: '타 병원과 병행 진료가 가능한가요?', a: '동일일 동일 질환 중복 진료 제한 규정에 맞춰 정형외과 검진과 한방 치료를 안전하게 조율해 드립니다.' },
      { q: '방문 시 무엇을 준비하면 되나요?', a: '신분증과 사고접수번호(또는 보험사 담당자 연락처)만 준비하시면 됩니다.' }
    ]
  },
  {
    slug: 'rhinitis',
    cat: 'family',
    eyebrow: 'ENT · BREATHING',
    title: '만성 비염 · 구강호흡',
    sub: '비강 내시경 점막 확인 · 성장 연계',
    summary: '비염·코막힘·후비루·구강호흡의 점막 상태를 내시경으로 직접 확인하고, 소아 수면·성장 및 성인 만성피로와 함께 관리합니다.',
    footLabel: '비강 내시경 점검',
    cardImg: 'webp/card_3_growth.webp',
    checklist: [
      '환절기뿐 아니라 사계절 내내 코막힘·재채기가 반복된다',
      '잘 때 입을 벌리고 자거나 코골이가 잦다',
      '목 뒤로 콧물이 넘어가는 느낌과 잔기침이 있다',
      '집중력이 떨어지고 아침에 입이 바짝 마른다',
      '소아 비염과 키 성장을 함께 관리하고 싶다'
    ],
    steps: [
      { no: '01', name: '비강 내시경 확인', desc: '점막 부종과 비강 통기 상태를 화면으로 직접 살펴봅니다.' },
      { no: '02', name: '체질 · 면역 평가', desc: '호흡기 과민 반응과 수면·소화기 균형을 함께 분석합니다.' },
      { no: '03', name: '비강 케어 · 맞춤 처방', desc: '점막 진정 외치 관리와 면역 균형을 돕는 맞춤 한약을 병행합니다.' },
      { no: '04', name: '생활 환경 가이드', desc: '실내 습도·온도 관리와 코 세척 루틴을 안내합니다.' }
    ],
    faqs: [
      { q: '어린이도 비강 내시경 검사가 가능한가요?', a: '네, 통증 부담이 적은 얇은 내시경으로 아이도 편안하게 점막 상태를 확인할 수 있습니다.' },
      { q: '이비인후과 약과 함께 복용해도 되나요?', a: '복용 중인 약물을 알려주시면 안전하게 조율해 점막 회복을 돕습니다.' },
      { q: '만성 비염이 수면과 성장에도 영향을 주나요?', a: '코막힘으로 인한 구강호흡은 깊은 수면을 방해할 수 있어 조기에 호흡 환경을 개선하는 것이 좋습니다.' }
    ]
  },
  {
    slug: 'infertility',
    cat: 'family vital',
    eyebrow: 'WOMEN · FERTILITY',
    title: '난임 · 착상 · 여성순환',
    sub: '하복부 온기 · 생리주기 · 부부 맞춤',
    summary: '불규칙한 생리주기, 하복부 냉증, 시험관·인공수정 준비 과정에서 부부의 체질 균형과 자궁 환경 회복을 세심히 돕습니다.',
    footLabel: '부부 1:1 맞춤 상담',
    cardImg: 'webp/card_1_director.webp',
    checklist: [
      '생리주기가 불규칙하거나 생리통·냉증이 심하다',
      '자연임신을 준비하며 몸 상태를 체계적으로 점검하고 싶다',
      '시험관(IVF)·인공수정 전·후 컨디션 관리를 고민 중이다',
      '손발과 아랫배가 유독 차고 피로가 누적되어 있다',
      '부부가 함께 체질 상담을 받고 싶다'
    ],
    steps: [
      { no: '01', name: '주기 · 체질 심층 문진', desc: '기초 건강·생리 양상·수면·스트레스를 1:1로 꼼꼼히 살핍니다.' },
      { no: '02', name: '체열 · 자율신경 평가', desc: '상열하한과 스트레스 긴장도를 적외선 체열·HRV로 점검합니다.' },
      { no: '03', name: '단계별 착상 · 순환 처방', desc: '준비·착상·안정 단계에 맞춘 GMP 청정 한약과 온열 치료를 시행합니다.' },
      { no: '04', name: '일상 · 영양 리듬 안내', desc: '부부가 함께 실천할 수 있는 수면·온기·식습관 루틴을 안내합니다.' }
    ],
    faqs: [
      { q: '시험관 시술을 준비 중인데 한방 관리가 가능한가요?', a: '산부인과 시술 일정에 맞춰 복용 시점을 조율하여 안전하게 컨디션 관리를 돕습니다.' },
      { q: '남편도 함께 진료받을 수 있나요?', a: '네, 부부가 함께 체질과 피로·순환 상태를 점검받고 맞춤 관리를 시작하실 수 있습니다.' },
      { q: '생리통이나 수족냉증만 있어도 상담되나요?', a: '물론입니다. 하복부 순환과 자율신경 균형 개선을 중심으로 상담해 드립니다.' }
    ]
  },
  {
    slug: 'tmj-asymmetry',
    cat: 'pain',
    eyebrow: 'TMJ · BALANCE',
    title: '턱관절 · 안면비대칭',
    sub: '경추-턱관절 연동 정렬 관리',
    summary: '입 벌릴 때 나는 턱 소리, 턱 통증, 편두통과 동반된 좌우 턱·경추 불균형을 수기 정렬과 근막 이완으로 살핍니다.',
    footLabel: '턱관절·경추 균형',
    cardImg: 'webp/card_2_chuna.webp',
    checklist: [
      '입을 벌릴 때 딱 소리가 나거나 뻑뻑한 느낌이 든다',
      '아침에 일어나면 턱과 관자놀이가 뻐근하다',
      '한쪽으로만 씹는 습관이 있고 얼굴 비대칭이 신경 쓰인다',
      '거북목과 목·어깨 결림, 편두통이 함께 나타난다',
      '비수술로 편안한 턱 움직임을 회복하고 싶다'
    ],
    steps: [
      { no: '01', name: '개구 · 대칭 점검', desc: '턱 움직임 궤적, 좌우 저작근 긴장도, 경추 정렬을 함께 확인합니다.' },
      { no: '02', name: '경추 · 턱관절 수기 정렬', desc: '상부 경추와 턱 주변 근막 긴장을 부드럽게 이완합니다.' },
      { no: '03', name: '약침 · 침구 집중 관리', desc: '긴장된 저작근·측두근의 통증 완화를 돕습니다.' },
      { no: '04', name: '습관 교정 코칭', desc: '이 악물기·편측 저작·턱 괴기 등 생활 습관을 점검합니다.' }
    ],
    faqs: [
      { q: '턱관절 치료도 건강보험 적용이 되나요?', a: '치료 목적의 추나요법·침 치료 등 급여 항목은 건강보험 기준에 따라 적용됩니다.' },
      { q: '턱 소리만 나고 안 아픈데도 진료가 필요한가요?', a: '지속되는 소리나 개구 편차는 진행성 불편감으로 이어질 수 있어 조기 상태 점검이 도움됩니다.' },
      { q: '두통이나 이명이 턱관절과 관련 있나요?', a: '저작근과 상부 경추의 과긴장이 두통·귀 주변 불편감에 영향을 주는 경우가 있어 함께 살핍니다.' }
    ]
  },
  {
    slug: 'headache-dizziness',
    cat: 'pain vital',
    eyebrow: 'NEURO · HRV',
    title: '만성 두통 · 어지럼증',
    sub: '경추 혈류 · 자율신경(HRV) 안정',
    summary: '진통제로만 버티던 만성 두통, 경추성 두통, 스트레스성 어지럼증의 원인을 경추 정렬과 자율신경 균형 관점에서 살핍니다.',
    footLabel: '자율신경·경추 점검',
    cardImg: 'webp/card_1_director.webp',
    checklist: [
      '뒷목이 뻣뻣해지며 눈 뒤와 관자놀이로 두통이 번진다',
      '머리가 맑지 않고 핑 도는 듯한 어지럼증이 반복된다',
      '신경 쓰거나 잠을 못 자면 증상이 심해진다',
      '검사상 큰 이상은 없는데 불편감이 오래 이어진다',
      '근본적인 긴장·순환 원인을 함께 살펴보고 싶다'
    ],
    steps: [
      { no: '01', name: '자율신경 · 체열 평가', desc: 'HRV와 적외선 체열로 긴장도와 상열 분포를 확인합니다.' },
      { no: '02', name: '상부 경추 · 근막 점검', desc: '후두하근 긴장과 경추 가동범위 제한을 확인합니다.' },
      { no: '03', name: '경추 추나 · 맞춤 처방', desc: '목 긴장을 완화하는 수기 치료와 자율신경 안정 처방을 병행합니다.' },
      { no: '04', name: '수면 · 호흡 루틴', desc: '증상 재발을 줄이는 수면·스트레스 관리법을 안내합니다.' }
    ],
    faqs: [
      { q: '응급 질환 감별도 고려하나요?', a: '네, 갑작스러운 극심한 두통이나 신경학적 이상 징후가 보이면 우선 상급병원 정밀 검사를 권장드립니다.' },
      { q: '목·어깨 결림을 풀면 두통이 줄어드나요?', a: '경추성·긴장성 두통은 상부 경추와 근막 긴장 완화가 큰 도움이 되는 경우가 많습니다.' },
      { q: '소화가 안 될 때 같이 머리가 아픈데 왜 그런가요?', a: '자율신경 불균형이나 위장 기능 저하(담적 등)와 동반된 두통도 함께 살펴드립니다.' }
    ]
  }
];

function getClinicBySlug(slug) {
  return CLINIC_CATALOG.find(c => c.slug === slug) || null;
}

function resolveActiveClinics(cfg) {
  const maxDefault = cfg.tier === 'essential_99' ? 3 : 6;
  const requested = Array.isArray(cfg.selectedClinics) && cfg.selectedClinics.length
    ? cfg.selectedClinics
    : CLINIC_CATALOG.slice(0, maxDefault).map(c => c.slug);
  const extras = Array.isArray(cfg.extraClinics) ? cfg.extraClinics : [];
  const merged = [...requested.slice(0, Math.max(maxDefault, requested.length)), ...extras];
  const seen = new Set();
  const list = [];
  for (const s of merged) {
    if (seen.has(s)) continue;
    const item = getClinicBySlug(s);
    if (item) {
      seen.add(s);
      list.push(item);
    }
  }
  return list;
}

const SHARED_CSS = `
    :root {
      --canvas: #ECECE7; --paper: #F7F7F3; --white: #FFFFFF;
      --ink: #111622; --ink-soft: #3B4457; --muted: #5C6575;
      --line: rgba(20, 35, 71, 0.14); --line-strong: rgba(20, 35, 71, 0.28);
      --indigo: #142347; --indigo-deep: #0E1935; --celadon: #245966;
      --oxblood: #7A2835; --vermilion: #B83022; --naver: #146C43; --kakao: #FEE500;
      --wrap: 1200px;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background: var(--canvas); color: var(--ink);
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', sans-serif;
      line-height: 1.68; word-break: keep-all; overflow-x: clip; padding-bottom: 72px;
    }
    a { color: inherit; text-decoration: none; }
    button { font: inherit; color: inherit; background: none; border: none; cursor: pointer; }
    img { max-width: 100%; height: auto; display: block; }
    .mono { font-family: 'IBM Plex Mono', monospace; font-variant-numeric: tabular-nums; }
    .serif { font-family: 'Noto Serif KR', Georgia, serif; }
    .wrap { max-width: var(--wrap); margin: 0 auto; padding: 0 clamp(18px, 3vw, 40px); }
    .masthead {
      position: sticky; top: 0; z-index: 400;
      background: rgba(247,247,243,0.95); backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--line);
    }
    .mh-inner {
      max-width: var(--wrap); margin: 0 auto; padding: 0 clamp(18px, 3vw, 40px);
      height: 66px; display: flex; align-items: center; justify-content: space-between; gap: 16px;
    }
    .brand { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
    .brand-seal {
      width: 34px; height: 34px; background: var(--vermilion); color: #fff;
      font-family: 'Noto Serif KR', serif; font-weight: 700; font-size: 14px;
      display: inline-flex; align-items: center; justify-content: center;
    }
    .brand-text strong { display: block; font-family: 'Noto Serif KR', serif; font-size: 16.5px; line-height: 1.15; color: var(--indigo); }
    .brand-text span { display: block; font-size: 10px; letter-spacing: 0.12em; color: var(--muted); }
    .mh-nav { display: flex; align-items: center; gap: 18px; font-size: 13.5px; font-weight: 600; color: var(--ink-soft); }
    .mh-nav a:hover { color: var(--indigo); }
    .btn-call-sm { padding: 8px 14px; background: var(--indigo); color: #fff; font-size: 12.5px; font-weight: 700; white-space: nowrap; }
    .hero { background: var(--paper); border-bottom: 1px solid var(--line); padding: clamp(34px, 5vw, 60px) 0; }
    .kicker { font-size: 11px; letter-spacing: 0.14em; color: var(--celadon); font-weight: 700; margin-bottom: 10px; }
    h1 { font-family: 'Noto Serif KR', serif; font-size: clamp(26px, 3.6vw, 44px); line-height: 1.26; color: var(--indigo); margin-bottom: 14px; letter-spacing: -0.025em; }
    .lead { font-size: clamp(14.5px, 1.3vw, 16.5px); color: var(--ink-soft); max-width: 720px; line-height: 1.78; margin-bottom: 22px; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 10px; }
    .cta-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      height: 46px; padding: 0 20px; font-size: 14px; font-weight: 700;
    }
    .cta-naver { background: var(--naver); color: #fff; }
    .cta-kakao { background: var(--kakao); color: #191919; }
    .cta-phone { background: var(--indigo); color: #fff; }
    .sec { padding: clamp(40px, 5vw, 68px) 0; border-bottom: 1px solid var(--line); }
    .sec-white { background: var(--white); }
    .sec-paper { background: var(--paper); }
    .sec-title { font-family: 'Noto Serif KR', serif; font-size: clamp(21px, 2.5vw, 30px); color: var(--indigo); margin-bottom: 18px; }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
    .card { background: var(--white); border: 1px solid var(--line); padding: 22px; }
    .card h3 { font-family: 'Noto Serif KR', serif; font-size: 17px; color: var(--indigo); margin-bottom: 8px; }
    .card p, .card li { font-size: 13.8px; color: var(--ink-soft); line-height: 1.7; }
    .check-list { display: flex; flex-direction: column; gap: 10px; }
    .check-item {
      display: flex; align-items: flex-start; gap: 10px; background: var(--paper);
      border: 1px solid var(--line); padding: 13px 16px; cursor: pointer; font-size: 14px;
    }
    .check-item input { margin-top: 4px; width: 17px; height: 17px; accent-color: var(--indigo); flex-shrink: 0; }
    .check-result {
      margin-top: 14px; padding: 14px 18px; background: var(--indigo-deep); color: #fff; font-size: 14px; font-weight: 600;
    }
    .faq-list { display: flex; flex-direction: column; gap: 10px; max-width: 880px; }
    .faq-item { background: var(--white); border: 1px solid var(--line); }
    .faq-item summary {
      padding: 16px 20px; font-weight: 700; font-size: 14.5px; color: var(--indigo); cursor: pointer;
      list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 12px;
    }
    .faq-item summary::-webkit-details-marker { display: none; }
    .faq-item summary::after { content: '+'; color: var(--vermilion); font-size: 18px; font-family: 'IBM Plex Mono', monospace; }
    .faq-item[open] summary::after { content: '−'; }
    .faq-a { padding: 14px 20px 18px; border-top: 1px solid var(--line); font-size: 13.8px; color: var(--ink-soft); line-height: 1.75; }
    .fee-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
    .fee-table th, .fee-table td { padding: 11px 10px; border-bottom: 1px solid var(--line); text-align: left; }
    .fee-table th { background: var(--paper); font-size: 11.5px; color: var(--muted); }
    .fee-table td:last-child { text-align: right; font-weight: 700; color: var(--indigo); white-space: nowrap; }
    .map-btn {
      display: flex; align-items: center; justify-content: center; padding: 14px 12px;
      border: 1px solid var(--line-strong); background: var(--white); font-size: 13.5px; font-weight: 700; color: var(--indigo);
    }
    .map-btn:hover { background: var(--indigo); color: #fff; border-color: var(--indigo); }
    .sibling-link { display: block; background: var(--white); border: 1px solid var(--line); padding: 16px; transition: border-color .2s; }
    .sibling-link:hover { border-color: var(--indigo); }
    .sibling-link small { display: block; font-size: 10.5px; color: var(--celadon); font-weight: 700; margin-bottom: 4px; }
    .sibling-link strong { font-size: 14.5px; color: var(--indigo); }
    .site-footer { background: var(--indigo-deep); color: #CBD3E3; padding: 36px 0; font-size: 12.5px; line-height: 1.85; }
    .footer-grid { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 20px; }
    .footer-brand strong { font-family: 'Noto Serif KR', serif; font-size: 16px; color: #fff; display: block; margin-bottom: 4px; }
    .footer-links { display: flex; flex-wrap: wrap; gap: 14px; color: #fff; font-weight: 600; }
    .sticky-cta {
      position: fixed; left: 0; right: 0; bottom: 0; z-index: 450;
      display: grid; grid-template-columns: 1fr 1fr 1.25fr;
      border-top: 1px solid var(--line-strong); background: #fff;
      padding-bottom: env(safe-area-inset-bottom, 0px);
    }
    .sticky-cta a { height: 52px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; }
    .st-phone { background: var(--indigo); color: #fff; }
    .st-kakao { background: var(--kakao); color: #191919; }
    .st-naver { background: var(--naver); color: #fff; }
    @media (min-width: 960px) { .sticky-cta { display: none; } body { padding-bottom: 0; } }
    @media (max-width: 960px) { .mh-nav { display: none; } .grid-3, .grid-4 { grid-template-columns: repeat(2, 1fr); } .grid-2 { grid-template-columns: 1fr; } }
    @media (max-width: 600px) { .grid-3, .grid-4 { grid-template-columns: 1fr; } .cta-btn { width: 100%; } }
`;

function renderShell(cfg, activeClinics, opts) {
  const seal = deriveSeal(cfg.clinicShort || cfg.clinicFull);
  const phoneDigits = String(cfg.phone || '').replace(/[^0-9+]/g, '');
  const directorLabel = `${cfg.directorName} ${cfg.directorTitle || '대표원장'}`;
  const jsonLdScript = opts.jsonLd ? `<script type="application/ld+json">${JSON.stringify(opts.jsonLd)}</script>` : '';
  const navLinks = [
    `<a href="index.html">홈</a>`,
    `<a href="director.html">대표원장</a>`,
    ...activeClinics.slice(0, 4).map(c => `<a href="${c.slug}.html">${escapeHtml(c.title.split('·')[0].trim())}</a>`),
    `<a href="location.html">오시는길·비급여</a>`
  ].join('');
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="index, follow">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23142347'/%3E%3Crect x='4' y='4' width='8' height='8' fill='%23B83022'/%3E%3C/svg%3E">
  <title>${escapeHtml(opts.title)}</title>
  <meta name="description" content="${escapeHtml(opts.description)}">
  <link rel="canonical" href="${escapeHtml(String(cfg.domain || '').replace(/\/+$/, '') + '/' + opts.pagePath)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ko_KR">
  <meta property="og:site_name" content="${escapeHtml(cfg.clinicFull)}">
  <meta property="og:title" content="${escapeHtml(opts.title)}">
  <meta property="og:description" content="${escapeHtml(opts.description)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Serif+KR:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">
  ${jsonLdScript}
  <style>${SHARED_CSS}</style>
</head>
<body>
  <header class="masthead">
    <div class="mh-inner">
      <a href="index.html" class="brand">
        <span class="brand-seal">${escapeHtml(seal)}</span>
        <span class="brand-text">
          <strong>${escapeHtml(cfg.clinicShort)}</strong>
          <span class="mono">${escapeHtml(cfg.clinicSub || 'MAIN CLINIC')}</span>
        </span>
      </a>
      <nav class="mh-nav" aria-label="주요 메뉴">${navLinks}</nav>
      <a class="btn-call-sm" href="tel:${phoneDigits}">전화 ${escapeHtml(cfg.phone)}</a>
    </div>
  </header>
  <main>${opts.body}</main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <strong>${escapeHtml(cfg.clinicFull)}</strong>
        <div>${escapeHtml(directorLabel)} · 사업자등록번호: <span class="mono">${escapeHtml(cfg.bizNo)}</span></div>
        <div>주소: ${escapeHtml(cfg.address)}</div>
        <div>대표전화: <a href="tel:${phoneDigits}" style="color:#fff;font-weight:700">${escapeHtml(cfg.phone)}</a> · 평일 ${escapeHtml(cfg.hoursWeekday)} · 토 ${escapeHtml(cfg.hoursSat)} · ${escapeHtml(cfg.closedDay)} 휴진</div>
      </div>
      <div class="footer-links">
        <a href="index.html">홈</a>
        <a href="director.html">대표원장</a>
        <a href="location.html">오시는길·비급여</a>
        <a href="${escapeHtml(cfg.naverPlaceUrl)}" target="_blank" rel="noopener">네이버 플레이스</a>
      </div>
    </div>
  </footer>
  <nav class="sticky-cta" aria-label="모바일 빠른 예약 및 상담">
    <a class="st-phone" href="tel:${phoneDigits}">📞 전화</a>
    <a class="st-kakao" href="${escapeHtml(cfg.kakaoUrl)}" target="_blank" rel="noopener">💬 카톡상담</a>
    <a class="st-naver" href="${escapeHtml(cfg.naverPlaceUrl)}" target="_blank" rel="noopener">네이버 예약</a>
  </nav>
  ${opts.script || ''}
</body>
</html>`;
}

function renderDirectorPage(cfg, activeClinics) {
  const directorLabel = `${cfg.directorName} ${cfg.directorTitle || '대표원장'}`;
  const phoneDigits = String(cfg.phone || '').replace(/[^0-9+]/g, '');
  const creds = (Array.isArray(cfg.directorCredentials) && cfg.directorCredentials.length
    ? cfg.directorCredentials
    : [`${cfg.careerYears || ''} 한의사 1:1 직접 진료`, '대한한의사협회 정회원']
  ).map(c => `<li>${escapeHtml(c)}</li>`).join('');
  const mediaHtml = cfg.images && cfg.images.directorProfile
    ? `<img src="${escapeHtml(cfg.images.directorProfile)}" alt="${escapeHtml(cfg.clinicFull)} ${escapeHtml(directorLabel)} 프로필" style="width:100%;max-height:420px;object-fit:contain;background:#ECE7DE;border:1px solid var(--line);">`
    : `<div style="aspect-ratio:4/3;background:linear-gradient(155deg,#142347,#245966);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;border:1px solid var(--line);">
         <div class="mono" style="font-size:11px;letter-spacing:.16em;color:#CBD3E3;margin-bottom:8px;">CHIEF DIRECTOR</div>
         <div class="serif" style="font-size:28px;font-weight:700;margin-bottom:6px;">${escapeHtml(directorLabel)}</div>
         <div style="font-size:13.5px;color:#E2E8F5;">${escapeHtml(cfg.clinicFull)} · ${escapeHtml(cfg.careerYears || '')}</div>
         <div style="margin-top:12px;font-size:11.5px;color:#BAC5DC;">※ 원장님 실사 프로필 사진 교체 영역</div>
       </div>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: `${cfg.clinicFull} 대표원장 소개`,
    about: { '@type': 'Person', name: cfg.directorName, jobTitle: cfg.directorTitle || '대표원장' },
    publisher: { '@type': 'MedicalClinic', name: cfg.clinicFull, telephone: cfg.phone }
  };

  const body = `
    <section class="hero">
      <div class="wrap grid-2" style="align-items:center;">
        <div>
          <div class="kicker mono">DIRECTOR · 1:1 CARE PHILOSOPHY</div>
          <h1>${escapeHtml(directorLabel)}<br>${escapeHtml(cfg.clinicShort)} 진료 원칙</h1>
          <p class="lead">${escapeHtml(cfg.directorPhilosophy || '객관적인 검진과 1:1 진맥을 바탕으로 환자분께 꼭 필요한 치료만 정직하게 안내합니다.')}</p>
          <div class="cta-row">
            <a class="cta-btn cta-naver" href="${escapeHtml(cfg.naverPlaceUrl)}" target="_blank" rel="noopener">네이버 예약 ↗</a>
            <a class="cta-btn cta-kakao" href="${escapeHtml(cfg.kakaoUrl)}" target="_blank" rel="noopener">카카오톡 상담 ↗</a>
            <a class="cta-btn cta-phone" href="tel:${phoneDigits}">📞 ${escapeHtml(cfg.phone)}</a>
          </div>
        </div>
        <div>${mediaHtml}</div>
      </div>
    </section>
    <section class="sec sec-white">
      <div class="wrap grid-2">
        <div class="card">
          <h3>주요 약력 및 학회 활동</h3>
          <ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;">${creds}</ul>
        </div>
        <div class="card">
          <h3>중점 진료 분야 및 원칙</h3>
          <p style="margin-bottom:10px;"><b>중점 진료:</b> ${escapeHtml(cfg.focusAreas || activeClinics.map(c => c.title).join(' · '))}</p>
          <p>모든 초진과 재진은 대표원장이 직접 경과를 확인하며, 식약처 인증 GMP 규격 약재 사용과 투명한 비급여 고지 원칙을 지킵니다.</p>
        </div>
      </div>
    </section>
    <section class="sec sec-paper">
      <div class="wrap">
        <h2 class="sec-title">운영 중인 중점 클리닉</h2>
        <div class="grid-3">
          ${activeClinics.map(c => `<a class="sibling-link" href="${c.slug}.html"><small>${escapeHtml(c.eyebrow)}</small><strong>${escapeHtml(c.title)} →</strong></a>`).join('')}
        </div>
      </div>
    </section>`;

  return renderShell(cfg, activeClinics, {
    title: `${cfg.clinicFull} | ${directorLabel} 소개 · 진료철학`,
    description: `${cfg.clinicFull} ${directorLabel} (${cfg.careerYears || ''}) 약력 및 진료 원칙 안내.`,
    pagePath: 'director.html',
    jsonLd,
    body
  });
}

function renderLocationPage(cfg, activeClinics) {
  const phoneDigits = String(cfg.phone || '').replace(/[^0-9+]/g, '');
  const mapQuery = encodeURIComponent(cfg.naverMapQuery || cfg.address || cfg.clinicFull);
  const feeRows = (Array.isArray(cfg.fees) && cfg.fees.length ? cfg.fees : [
    { item: '추나요법 (건강보험 급여 기준)', price: '연 20회 급여 적용' },
    { item: '맞춤 치료 한약 · 약침 · 공진단', price: '원내 고지표 확인' }
  ]).map(f => `<tr><td>${escapeHtml(f.item)}</td><td>${escapeHtml(f.price)}</td></tr>`).join('');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: cfg.clinicFull,
    telephone: cfg.phone,
    url: cfg.domain,
    address: { '@type': 'PostalAddress', streetAddress: cfg.address, addressCountry: 'KR' },
    openingHours: [`Mo-Fr ${cfg.hoursWeekday}`, `Sa ${cfg.hoursSat}`]
  };

  const body = `
    <section class="hero">
      <div class="wrap">
        <div class="kicker mono">LOCATION · HOURS · NON-COVERED FEES</div>
        <h1>오시는길 · 진료시간 · 비급여 안내</h1>
        <p class="lead">${escapeHtml(cfg.clinicFull)} — ${escapeHtml(cfg.address)}</p>
        <div class="grid-4" style="margin-top:20px;">
          <a class="map-btn" href="https://map.naver.com/p/search/${mapQuery}" target="_blank" rel="noopener">네이버 지도 길찾기 ↗</a>
          <a class="map-btn" href="https://map.kakao.com/link/search/${mapQuery}" target="_blank" rel="noopener">카카오맵 길찾기 ↗</a>
          <a class="map-btn" href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener">구글 지도 보기 ↗</a>
          <a class="map-btn" href="${escapeHtml(cfg.naverPlaceUrl)}" target="_blank" rel="noopener">네이버 플레이스·예약 ↗</a>
        </div>
      </div>
    </section>
    <section class="sec sec-white">
      <div class="wrap grid-2">
        <div class="card">
          <h3>진료시간 및 방문 안내</h3>
          <ul style="list-style:none;display:flex;flex-direction:column;gap:9px;">
            <li><b>평일:</b> ${escapeHtml(cfg.hoursWeekday)}</li>
            <li><b>토요일:</b> ${escapeHtml(cfg.hoursSat)}</li>
            <li><b>정기 휴진:</b> ${escapeHtml(cfg.closedDay)}</li>
            <li><b>주차:</b> ${escapeHtml(cfg.parkingShort || '방문 전 문의')}</li>
            <li><b>주소:</b> ${escapeHtml(cfg.address)}</li>
            <li><b>전화:</b> <a href="tel:${phoneDigits}" style="color:var(--vermilion);font-weight:700">${escapeHtml(cfg.phone)}</a></li>
            <li><b>사업자등록번호:</b> <span class="mono">${escapeHtml(cfg.bizNo)}</span></li>
          </ul>
          <div class="cta-row" style="margin-top:18px;">
            <a class="cta-btn cta-phone" href="tel:${phoneDigits}">📞 전화 문의</a>
            <a class="cta-btn cta-kakao" href="${escapeHtml(cfg.kakaoUrl)}" target="_blank" rel="noopener">💬 카톡 상담</a>
          </div>
        </div>
        <div class="card">
          <h3>비급여 진료비용 투명 고지 (의료법 제45조)</h3>
          <table class="fee-table">
            <thead><tr><th>항목</th><th>안내 기준</th></tr></thead>
            <tbody>${feeRows}</tbody>
          </table>
          <p style="margin-top:12px;font-size:12px;color:var(--muted);">※ 실제 금액은 체질·처방 구성에 따라 진료 후 투명하게 안내드립니다.</p>
        </div>
      </div>
    </section>`;

  return renderShell(cfg, activeClinics, {
    title: `${cfg.clinicFull} | 오시는길 · 진료시간 · 비급여 고지`,
    description: `${cfg.clinicFull} 주소(${cfg.address}), 진료시간, 네이버/카카오/구글 지도 길찾기 및 비급여 진료비용 안내.`,
    pagePath: 'location.html',
    jsonLd,
    body
  });
}

function renderClinicSubpage(cfg, clinic, activeClinics) {
  const phoneDigits = String(cfg.phone || '').replace(/[^0-9+]/g, '');
  const siblings = activeClinics.filter(c => c.slug !== clinic.slug);
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: clinic.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };

  const body = `
    <section class="hero">
      <div class="wrap grid-2" style="align-items:center;">
        <div>
          <div class="kicker mono">${escapeHtml(clinic.eyebrow)} · ${escapeHtml(cfg.clinicShort)}</div>
          <h1>${escapeHtml(clinic.title)}</h1>
          <p class="lead">${escapeHtml(clinic.summary)}</p>
          <div class="cta-row">
            <a class="cta-btn cta-naver" href="${escapeHtml(cfg.naverPlaceUrl)}" target="_blank" rel="noopener">네이버 예약 ↗</a>
            <a class="cta-btn cta-kakao" href="${escapeHtml(cfg.kakaoUrl)}" target="_blank" rel="noopener">카카오톡 상담 ↗</a>
            <a class="cta-btn cta-phone" href="tel:${phoneDigits}">📞 ${escapeHtml(cfg.phone)}</a>
          </div>
        </div>
        <div style="border:1px solid var(--line);background:#fff;padding:10px;">
          <img src="${clinic.cardImg}" width="1280" height="714" alt="${escapeHtml(cfg.clinicFull)} ${escapeHtml(clinic.title)}" style="width:100%;aspect-ratio:1280/714;object-fit:cover;">
        </div>
      </div>
    </section>
    <section class="sec sec-white">
      <div class="wrap">
        <h2 class="sec-title">5문항 자가 체크리스트</h2>
        <p style="font-size:14px;color:var(--ink-soft);margin-bottom:14px;">해당되는 항목을 눌러보세요. 의학적 진단을 대신하지 않으며, 내원 상담 시 참고 자료로 활용하실 수 있습니다.</p>
        <div class="check-list" id="chkBox">
          ${clinic.checklist.map((q, i) => `<label class="check-item"><input type="checkbox" value="${i}"><span>${escapeHtml(q)}</span></label>`).join('')}
        </div>
        <div class="check-result" id="chkRes">항목에 체크하시면 상담 참고 안내를 표시합니다.</div>
      </div>
    </section>
    <section class="sec sec-paper">
      <div class="wrap">
        <h2 class="sec-title">진료 진행 순서</h2>
        <div class="grid-4">
          ${clinic.steps.map(s => `<div class="card"><div class="mono" style="font-size:11px;color:var(--vermilion);font-weight:700;margin-bottom:6px;">STEP ${s.no}</div><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.desc)}</p></div>`).join('')}
        </div>
      </div>
    </section>
    <section class="sec sec-white">
      <div class="wrap">
        <h2 class="sec-title">자주 묻는 질문</h2>
        <div class="faq-list">
          ${clinic.faqs.map((f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary>Q. ${escapeHtml(f.q)}</summary><div class="faq-a">${escapeHtml(f.a)}</div></details>`).join('')}
        </div>
      </div>
    </section>
    <section class="sec sec-paper">
      <div class="wrap">
        <h2 class="sec-title">다른 중점 클리닉 보기</h2>
        <div class="grid-3">
          ${siblings.map(s => `<a class="sibling-link" href="${s.slug}.html"><small>${escapeHtml(s.eyebrow)}</small><strong>${escapeHtml(s.title)} →</strong></a>`).join('')}
          <a class="sibling-link" href="location.html"><small>LOCATION &amp; FEES</small><strong>오시는길 · 비급여 안내 →</strong></a>
        </div>
      </div>
    </section>`;

  const script = `<script>
    (function(){
      const boxes = document.querySelectorAll('#chkBox input[type="checkbox"]');
      const out = document.getElementById('chkRes');
      function upd(){
        const n = Array.from(boxes).filter(b => b.checked).length;
        if (n === 0) out.textContent = '항목에 체크하시면 상담 참고 안내를 표시합니다.';
        else if (n <= 2) out.textContent = n + '개 항목 해당 — 생활 관리와 함께 불편이 지속되면 대표원장 상담을 권장드립니다.';
        else out.textContent = n + '개 항목 해당 — 정확한 원인 확인을 위해 1:1 검진 및 대면 상담을 받아보시길 권장드립니다.';
      }
      boxes.forEach(b => b.addEventListener('change', upd));
    })();
  </script>`;

  return renderShell(cfg, activeClinics, {
    title: `${cfg.clinicFull} | ${clinic.title}`,
    description: `${cfg.clinicFull} ${clinic.title} — ${clinic.summary}`,
    pagePath: `${clinic.slug}.html`,
    jsonLd: faqLd,
    body,
    script
  });
}

function renderWpBlock(fullHtml, assetBase, jsonLd) {
  const styleMatch = fullHtml.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
  const bodyMatch = fullHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyInner = (bodyMatch ? bodyMatch[1] : fullHtml).replace(
    /src="(?!(?:https?:|data:|\/\/))([^"]+)"/g,
    (_, rel) => `src="${assetBase}${rel.replace(/^\/+/, '')}"`
  );
  const astraReset = [
    '.site-header,.site-footer,#masthead,#colophon,.entry-header,.ast-mobile-header-wrap,.ast-main-header-wrap,.ast-breadcrumbs-wrapper{display:none!important;height:0!important;margin:0!important;padding:0!important;}',
    '#page,#content,#primary,#main,.entry-content,.ast-container,.site-content,article.page{padding:0!important;margin:0!important;max-width:100vw!important;width:100%!important;overflow-x:clip!important;}'
  ].join('\n');
  return [
    '<!-- (주)바른컨설팅 · 바른 메디웹 WordPress / Cafe24 납품용 HTML 블록 -->',
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Noto+Serif+KR:wght@400;600;700&display=swap" rel="stylesheet">',
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">',
    jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : '',
    `<style>\n${astraReset}\n${styleMatch ? styleMatch[1] : ''}\n</style>`,
    bodyInner
  ].filter(Boolean).join('\n');
}

module.exports = {
  CLINIC_CATALOG,
  getClinicBySlug,
  resolveActiveClinics,
  escapeHtml,
  deriveSeal,
  renderDirectorPage,
  renderLocationPage,
  renderClinicSubpage,
  renderWpBlock
};
