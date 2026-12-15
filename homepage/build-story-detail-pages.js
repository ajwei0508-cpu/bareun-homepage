const fs = require('fs');
const path = require('path');

const PAGES = [
  // ==========================================================================
  // 대표원장 철학 (director.html) — [실제 학술 논문 검수 기반 · 대표원장 맞춤 사상체질·통합의학]
  // ==========================================================================
  {
    file: 'director.html',
    wpFile: 'wordpress-director.html',
    tabIdx: 0,
    theme: {
      bgDark: '#1a1411',
      bgPanel: 'rgba(24, 18, 15, 0.96)',
      accent: '#D4AF37',
      accentLight: '#FFEDD7',
      secondary: '#10B981',
      glowA: 'rgba(212, 175, 55, 0.08)',
      glowB: 'rgba(220, 80, 0, 0.05)'
    },
    meta: {
      eyebrow: 'REPRESENTATIVE DIRECTOR PHILOSOPHY · 학술 논문 검증 통합 한의학',
      title: '안정위 대표원장',
      subtitleEn: 'Dr. Ahn Jung-wi · Evidence-Based Sasang & Integrative Korean Medicine',
      desc: [
        '깊이 있는 맥진과 국가인증 정품 한약으로 보이지 않는 질환의 뿌리를 다스립니다. 국내외 학술 논문을 정밀 검수하여 의학적 검사와 식약처 GMP 인증 규격 한약재 기반의 치료법만을 시행합니다.'
      ],
      ctaNudge: '📝 체크한 증상을 바탕으로 원장님이 직접 치료 계획을 브리핑해 드립니다.',
      ctaText: '내 체질에 맞는 치료 방향 상담하기',
      reserveProgram: '안정위 대표원장 사상체질·통합진료 클리닉',
      checklistTitle: '사상체질 · 맞춤 한약 핵심 체크리스트',
      checklistItems: [
        '[원인 미상 통증] 병원 검사는 정상인데 만성 통증· 피로가 반복된다.',
        '[사상체질 진단] 내 타고난 체질과 체질별 맞춤 식단을 정확히 알고 싶다.',
        '[심층 전담 진료] 내 이야기를 끝까지 듣고 원인을 쉽게 설명해 주는 주치의를 원한다.',
        '[체질 맞춤 처방] 공용 한약이 아닌 내 맥상에 맞춘 정밀 단독 처방을 원한다.',
        '[학술 안전성 검증] 간·신장 부담이나 중금속 걱정 없이 논문으로 검증된 한약을 원한다.'
      ],
      doctorAdvice: {
        caution: '장부불균형 주의',
        severe: '장부불균형 심각'
      }
    },
    plates: [
      {
        type: 'clean-image',
        fullscreen: true,
        stepLabel: 'STORY · 대표원장 심층 검사',
        indexPill: 'REPRESENTATIVE DIRECTOR · 대표원장 심층 문진',
        metricPill: '자율신경 · 수면 · 소화 · 한열 입체 스캔',
        fx: 'warm-breath-zoom',
        title: "병명 뒤에 가려진 '당신의 일상'부터 먼저 묻습니다",
        sub: '자율신경·수면·소화·스트레스까지 깊이 경청하며 영상 검사에 보이지 않는 병의 뿌리를 찾습니다.',
        caption: '[원장 임상 노트] 초진 시 자율신경·수면·소화·한열 반응을 입체 검사해 기능성 질환의 근본 원인을 파악합니다.',
        imgSrc: 'director_editorial_sanctuary.jpg',
        thumbs: [
          { img: 'director_editorial_sanctuary.jpg', label: '원내 진료 공간' },
          { img: 'bareun_editorial_herbs.jpg', label: '청정 한약재관' },
          { img: 'director_hero_consult_clean.jpg', label: '안정위 대표원장' }
        ]
      },
      {
        type: 'clean-image',
        fullscreen: true,
        stepLabel: 'STORY · 양 손목 정밀 진맥',
        title: "손끝으로 읽어내는 '오장육부와 자율신경'의 파동",
        sub: '15년 임상 맥진·복진과 9대 객관 검진을 결합한 통합 진단으로 오장육부의 기능 균형을 살핍니다.',
        caption: '[원장 임상 노트] 15년 임상 맥진·복진과 9대 객관 검진을 결합한 통합 진단으로 오장육부의 기능 균형을 살핍니다.',
        imgSrc: 'detail_director_story2_clean.jpg?v=dir1only'
      },
      {
        type: 'clean-image',
        stepLabel: 'STORY · 사상체질 & 학술 근거 로드맵',
        title: "체질 의학과 실제 학술 논문을 결합한 '맞춤 치료 지도'",
        sub: '타고난 사상체질과 현대 임상 논문 근거를 결합해 왜 아팠는지, 어떻게 회복되는지 명확히 안내합니다.',
        caption: '[원장 임상 노트] 태양·태음·소양·소음 사상체질의 장부 강약을 분석하여 학술적으로 검증된 처방을 설계합니다.',
        imgSrc: 'detail_director_story3_clean.jpg?v=dir1only'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        stepLabel: 'STORY · 압력 탕전 & 정품 약재 사용',
        title: "모든 처방을 직접 달이는 '정통 시스템'",
        sub: '국가 유해성 검사를 통과한 청정 GMP 정품 한약재만을 정성껏 달여냅니다.',
        caption: '[원장 임상 노트] 국가 유해성 검사를 통과한 청정 GMP 정품 한약재만을 원내에서 직접 달여냅니다.',
        imgSrc: 'detail_director_story4_clean.jpg?v=dir1only'
      },
      {
        type: 'clean-image',
        stepLabel: 'STORY · SCI급 학술 논문 검수 완료',
        title: "실제 논문 검수로 안전성과 기전이 입증된 '맞춤 현대 한의학'",
        sub: '학술 논문연구를 통한 식약처 GMP 인증 규격 한약재 기반의 한약만을 처방합니다.',
        caption: '[학술 논문 검수] 국제 학술지 연구를 통해 한약 투여 후 간·신장 기능 안전성 및 항산화·자율신경 회복 기전이 검증되었습니다.',
        imgSrc: 'detail_director_story5_no_director.jpg?v=dir1only',
        thumbs: [
          { img: 'detail_director_story5_no_director.jpg?v=dir1only', label: '온 가족 안심 한약' },
          { img: 'ba_director_after.jpg?v=dir1only', label: 'SCI급 안전성 입증' }
        ],
        sciStats: [
          { num: 'SCI급 국제학술지 검증', label: '한약 복용 전후 간·신장 안전성 및 항산화 활성 입증', width: '96%' },
          { num: '국제 민족약리학회지 등재', label: '체질 맞춤 처방의 자율신경 회복 기전 검증', width: '94%' }
        ]
      },
      // ====================================================================
      // 추가된 9대 정밀 검진 카드 (06 ~ 14번 카드 · Main + Sub 구성 & 하이엔드 시네마 그래픽 모션)
      // ====================================================================
      {
        type: 'director-exam-motion',
        examId: 1,
        fullscreen: true,
        fx: 'exam-retina-shader-1',
        title: "보이지 않는 통증과 오장육부 속까지 살피는 — '정밀 초음파 검사'",
        sub: '근육·인대·관절의 심부 통증 부위부터 간·담낭·위장·방광 등 오장육부의 상태까지 방사선 노출 없이 실시간 영상으로 정밀하게 확인합니다.',
        caption: '[초음파 검사 · 통증 & 오장육부] 근육·인대·관절 통증 원인과 오장육부 내부 상태를 실시간 초음파로 안전하고 정확하게 진단합니다.',
        imgSrc: 'director_exam_card1_ultrasound.jpg?v=dir1only'
      },
      {
        type: 'director-exam-motion',
        examId: 2,
        fullscreen: true,
        fx: 'exam-retina-shader-2',
        title: "면역력 · 혈액순환 · 생식기능의 온도를 읽는 — '적외선 체열진단기 검사'",
        sub: '상체로 몰린 열독과 손발·하복부의 냉증을 체표 온도 분포로 시각화하여 면역 저하, 혈액순환 정체, 자궁·전립선 생식기능 이상을 정확히 진단합니다.',
        caption: '[체열진단기 검사 · 면역·순환·생식기능] 미세한 체표 온도 차이를 적외선으로 촬영하여 면역력·혈액순환·생식기능 밸런스를 입체 판독합니다.',
        imgSrc: 'director_exam_card2_thermography.jpg?v=dir1only'
      },
      {
        type: 'director-exam-motion',
        examId: 3,
        fullscreen: true,
        fx: 'exam-retina-shader-3',
        title: "귀 · 코 · 목 점막 속 숨은 염증을 직접 확인하는 — '이비인후 내시경 검사'",
        sub: '중이염 고막 상태, 비염·축농증으로 부어오른 코 점막, 편도와 인후두 충혈까지 고화질 내시경으로 세밀하게 관찰해 호흡기 질환의 뿌리를 찾습니다.',
        caption: '[이비인후 내시경 검사 · 귀·코·목] 귀(고막)·코(비강 점막)·목(편도·인후) 상태를 내시경으로 직접 확인하여 만성 비염·감기 면역을 치료합니다.',
        imgSrc: 'director_exam_card3_ent_endoscope.jpg?v=dir1only'
      },
      {
        type: 'director-exam-motion',
        examId: 4,
        fullscreen: true,
        fx: 'exam-retina-shader-4',
        title: "타고난 장부의 강약과 평생의 체질을 판별하는 — '사상체질 정밀 검사'",
        sub: '체형·성정·체질 분석과 대표원장의 정밀 맥진·복진을 결합하여 태양·태음·소양·소음 사상체질을 진단하고 내 몸에 꼭 맞는 맞춤 한약을 설계합니다.',
        caption: '[사상체질 검사 · 맞춤 체질의학] 타고난 사상체질과 오장육부 대소(大小) 강약을 분석하여 체질별 맞춤 처방과 섭생 기준을 제시합니다.',
        imgSrc: 'director_exam_card4_sasang_constitution.jpg?v=dir1only'
      },
      {
        type: 'director-exam-motion',
        examId: 5,
        fullscreen: true,
        fx: 'exam-retina-shader-5',
        title: "소아비만부터 성인 복부비만·근육량까지 분석하는 — '체지방 · 체성분 검사'",
        sub: '체지방률과 복부 내장지방 레벨, 골격근량, 체수분 부종 밸런스를 정밀 계측하여 성장기 소아비만 관리와 근손실 없는 복부비만 감량 계획을 세웁니다.',
        caption: '[체지방 검사 · 소아 및 복부비만] 체지방·내장지방·골격근량·부종 수치를 정밀 분석하여 소아비만과 성인 복부비만을 과학적으로 관리합니다.',
        imgSrc: 'director_exam_card5_bodyfat_inbody.jpg?v=dir1only'
      },
      {
        type: 'director-exam-motion',
        examId: 6,
        fullscreen: true,
        fx: 'exam-retina-shader-6',
        title: "두통 · 어지럼증 · 불면증의 신경계 원인을 찾는 — '자율신경 · 스트레스 검사'",
        sub: '심박변이도(HRV)와 자율신경 활성도를 측정해 교감신경 과열과 부교감신경 저하를 파악하고, 만성 두통·어지럼증·불면증의 근본 원인을 다스립니다.',
        caption: '[자율신경검사 · 두통·어지럼·불면] 교감·부교감 자율신경 균형도와 스트레스 저항도를 수치로 분석하여 두통·어지럼·불면증을 치료합니다.',
        imgSrc: 'director_exam_card6_autonomic_hrv.jpg?v=dir1only'
      },
      {
        type: 'director-exam-motion',
        examId: 7,
        fullscreen: true,
        fx: 'exam-retina-shader-7',
        title: "대사질환 관리와 안전한 한약 처방을 위한 — '내분비 · 간 및 당 수치 검사'",
        sub: '한약 복용 전후 간 기능 수치(AST·ALT)와 혈당·당화혈색소·지질 대사 지표를 정밀하게 점검하여 대사질환을 관리하고 간 부담 없는 안심 처방을 시행합니다.',
        caption: '[내분비 간 및 당 수치 검사 · 대사질환] 간 수치와 혈당·당화혈색소 등 내분비 대사 지표를 확인하여 대사질환 관리와 안전한 한약 처방을 보장합니다.',
        imgSrc: 'director_exam_card7_endocrine_liver_glucose.jpg?v=dir1only'
      },
      {
        type: 'director-exam-motion',
        examId: 8,
        fullscreen: true,
        fx: 'exam-retina-shader-8',
        title: "혈관 노화도와 혈액 속 어혈 · 독소를 찾아내는 — '말초 혈관 상태 검사'",
        sub: '가속도 맥파로 혈관 탄성도와 말초 혈액순환 속도, 혈관 내 어혈·독소 정체 정도를 단계별로 분석하여 손발 저림·수족냉증·만성 피로를 조기에 다스립니다.',
        caption: '[혈관 상태 검사 · 독소 & 혈류] 말초 혈관 탄성도와 혈액 내 어혈·독소 정체를 정밀 분석하여 전신 해독과 혈관 건강을 회복시킵니다.',
        imgSrc: 'director_exam_card8_vascular_toxin.jpg?v=dir1only'
      },
      {
        type: 'director-exam-motion',
        examId: 9,
        fullscreen: true,
        fx: 'exam-retina-shader-9',
        title: "성장판 개방도부터 골연령 · 최종예상키까지 예측하는 — '소아 · 청소년 성장 검사'",
        sub: '무방사선 성장판 초음파와 뼈나이(골연령)·뼈길이 계측, 체형 불균형·성조숙증 징후를 종합 검사하여 우리 아이의 숨은 키와 성장 관리 적기를 찾아냅니다.',
        caption: '[성장 검사 · 성장판 & 최종예상키] 성장판 개방 상태, 골연령, 뼈길이, 최종예상키를 종합 검사하여 우리 아이 맞춤 성장 솔루션을 설계합니다.',
        imgSrc: 'director_exam_card9_growth_check.jpg?v=dir1only'
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=syncope',
      part: 'syncope',
      partBadge: '자율신경 · 사상체질 인체모형',
      eyebrow: 'FINAL CARD · HUMAN BODY MODEL SHOWROOM',
      title: '인체모형으로 내 체질·원인 연결하기',
      desc: '인체모형에서 부위별 질환 원인과 실제 학술 논문으로 검증된 한약·홈케어 정보를 한눈에 확인하세요.',
      bg: 'illust_syncope_autonomic.jpg'
    },
    nextClinic: {
      href: 'chuna.html',
      keyword: '추나 교정 궁금해?',
      eyebrow: 'NEXT STORY · 바른 추나 클리닉',
      title: '바른 추나 · 척추교정',
      desc: '실제 학술 논문으로 검증된 원장 수기 추나로 무너진 골반·척추 중심축을 바로 세웁니다.',
      bg: 'detail_chuna_story5_park_arms_wide.jpg?v=uniq1',
      caption: '[다음 클리닉 · 바른 추나] 학술 논문으로 검증된 원장 수기 추나로 척추·골반 중심축을 바로 세우는 스토리로 이동합니다.'
    }
  },

  // ==========================================================================
  // 바른 추나 · 척추교정 (chuna.html) — [학술 논문 검수 기반 비수술 척추·골반 교정]
  // ==========================================================================
  {
    file: 'chuna.html',
    wpFile: 'wordpress-chuna.html',
    tabIdx: 1,
    theme: {
      bgDark: '#121716',
      bgPanel: 'rgba(18, 23, 22, 0.96)',
      accent: '#10B981',
      accentLight: '#D1FAE5',
      secondary: '#D4AF37',
      glowA: 'rgba(16, 185, 129, 0.08)',
      glowB: 'rgba(212, 175, 55, 0.05)'
    },
    meta: {
      eyebrow: 'CHUNA SPINAL REALIGNMENT · 학술 논문 검증 비수술 척추 치료',
      title: '바른 추나 · 척추교정',
      subtitleEn: 'Evidence-Based Manual Chuna & Spinal Decompression Care',
      desc: [
        '진통제로 통증만 가리지 않고, 대표원장 수기 추나로 틀어진 척추·골반 중심축을 바로잡습니다. 미국의학협회지(JAMA) 등 실제 학술 논문을 검수하여 유효성이 입증된 비수술 치료법을 시행합니다.'
      ],
      ctaNudge: '📝 체크한 증상을 바탕으로 원장님이 직접 치료 계획을 브리핑해 드립니다.',
      ctaText: '내 체형에 맞는 교정 계획 원장님과 상담하기',
      reserveProgram: '추나 척추·전신통증 클리닉',
      checklistTitle: '척추 · 골반 불균형 자가 진단 체크리스트',
      checklistItems: [
        '[만성 재발 통증] 진통제·주사를 맞아도 며칠 뒤 목·허리 통증이 다시 시작된다.',
        '[체형 비대칭] 거울을 보면 양쪽 어깨 높이가 다르고 바지나 치마가 돌아간다.',
        '[디스크·방사통] 허리와 뒷목이 뻐근하고 엉덩이·다리·팔까지 저릿한 증상이 있다.',
        '[거북목·두통] 컴퓨터·스마트폰 사용 후 뒷목이 굳고 만성 두통과 눈 피로가 온다.',
        '[비수술 근본 교정] 수술 없이 학술적으로 검증된 추나와 약침으로 치료받고 싶다.'
      ],
      doctorAdvice: {
        caution: '척추불균형 주의',
        severe: '척추불균형 심각'
      }
    },
    plates: [
      {
        type: 'motion-story',
        fullscreen: true,
        indexPill: 'CORE MOTION · 바른 정밀 수기 추나',
        metricPill: '수술 없이 척추·골반 정렬 ▲ · 신경 압박 통증 해소 ▼',
        title: "수술 없이 틀어진 척추·골반 중심축을 바로잡는 교정 — '정밀 수기 추나'",
        sub: '진통제나 수술에 의존하지 않고, 대표원장의 정밀 수기(手技) 추나로 무너진 골반·척추 정렬을 바로잡아 디스크·신경 압박 통증의 뿌리를 해결합니다.',
        caption: '[정밀 수기 추나 핵심 원리] 수술 없이 무너진 골반·척추 중심축을 바로잡아 디스크·신경 압박 통증을 근본부터 해소합니다.',
        frames: [
          'chuna_minimal_card1_core_align_a.jpg',
          'chuna_minimal_card1_core_align_b.jpg',
          'chuna_minimal_card1_core_align_c.jpg'
        ],
        fx: 'sunlight-bokeh',
        durationSec: 6.0
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "진통제와 파스는 경보음만 끌 뿐, '기울어진 척추·골반'은 그대로입니다",
        sub: '일시적으로 통증 신호만 가리는 대증요법의 악순환을 끊고, 틀어진 골반과 눌린 추간판 공간을 구조적으로 복원합니다.',
        caption: '[재발 단절 핵심] 진통제로 통증 신호만 가리는 것이 아니라 기울어진 척추·골반 구조를 바로 세우는 것이 핵심입니다.',
        imgSrc: 'chuna_minimal_card2_painkiller_limit.jpg'
      },
      {
        type: 'diet-single-stage',
        stage: 3,
        fullscreen: true,
        imgSrc: 'chuna_minimal_card3_pelvis_tilted_a.jpg',
        frames: [
          'chuna_minimal_card3_pelvis_tilted_a.jpg',
          'chuna_minimal_card3_pelvis_correcting_b.jpg',
          'chuna_minimal_card3_pelvis_aligned_c.jpg'
        ],
        title: "전신 체형·어혈 부종 완화 — '틀어지고 뭉친 전신에서 어혈·수독을 배출해 바른 체형으로'",
        sub: '골반·어깨 비대칭으로 정체된 전신 어혈과 부종을 중심축 교정과 순환으로 풀어내어 가볍고 반듯한 전신 체형으로 변화시킵니다.',
        caption: '[전신 체형 & 어혈 완화] 틀어진 전신 불균형과 뭉친 어혈·부종을 배출해 바르고 늘씬한 전신 체형으로 바꿉니다.'
      },
      {
        type: 'runway-ba-scan',
        fullscreen: true,
        beforeImg: 'chuna_minimal_card4_ba_before.jpg',
        afterImg: 'chuna_minimal_card4_ba_after.jpg',
        title: "추간판 감압 & 척추 정렬 — '굽은 등·거북목·틀어진 골반에서 바르게 펴지는 중심축 정렬'",
        sub: '눌려 있던 디스크(추간판) 공간을 추나 감압으로 넓혀주고, 굽은 등·거북목·요추 틀어짐을 바른 척추 정렬로 빠르게 복원합니다.',
        caption: '[추간판 감압 & 척추 정렬] 정밀 수기 추나로 굽고 틀어진 체형을 반듯한 중심축 정렬로 복원합니다.'
      },
      {
        type: 'diet-single-stage',
        stage: 1,
        fullscreen: true,
        imgSrc: 'chuna_minimal_card5_stage1_nerve_calm.jpg',
        title: "신경 압박·방사통 진정 — '찌릿한 디스크 신경염증과 근육 경직 차단'",
        sub: '과흥분된 척추 신경근 통증 신호와 심부 근육 경직을 안정시켜 목·허리 통증과 팔·다리 저림(방사통)을 빠르게 가라앉힙니다.',
        caption: '[신경 압박·방사통 진정] 눌린 신경근 염증과 근육 경직 신호를 진정시켜 통증을 완화합니다.'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "근육·인대·관절 통증을 섬세하게 다루는 15년 임상 대표원장 1:1 직접 수기 추나 시술 영상",
        sub: '실제 원내 추나 치료실에서 대표원장이 직접 시연·집도하는 수기 추나 임상 영상입니다. · 출처: 바른한의원 대전본점 공식 유튜브 (@bareunhaniwon)',
        caption: '[대표원장 1:1 직접 수기 추나 실제 영상] 저희 가족에게 해주는 아이들 성장 추나 입니다. · 출처: 바른한의원 대전본점 공식 유튜브 (https://youtu.be/ckjSyapIUog)',
        imgSrc: 'bareun_real_chuna_yt_poster.jpg',
        youtubeId: 'ckjSyapIUog',
        youtubeUrl: 'https://youtu.be/ckjSyapIUog',
        youtubeTitle: '저희 가족에게 해주는 아이들 성장 추나 입니다.',
        youtubeSource: '바른한의원 대전본점 공식 유튜브 (@bareunhaniwon)',
        youtubeDuration: '3:05'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "기계가 대신할 수 없는 손끝 감각 — '대표원장 수기 추나 & 인대강화 한약'",
        sub: '대표원장 정밀 촉진과 맥진으로 틀어진 관절을 맞추고, 약해진 척추 인대와 디스크 주변 근육을 단단하게 보강합니다.',
        caption: '[인대·근육 보강 처방] 교정된 척추가 다시 틀어지지 않도록 인대와 심부 근육을 강화하는 맞춤 처방입니다.',
        imgSrc: 'chuna_minimal_card7_hand_palpation_herb.jpg?v=chuna7v2'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "수술 없이 되찾는 '바르고 통증 없는 척추·체형 라인'",
        sub: '골반과 척추 중심축이 바로 서고 코어 인대가 탄탄해지면 교정 후에도 통증 없이 반듯한 체형이 유지됩니다.',
        caption: '[바른 체형 완성] 척추·골반 중심축 복원과 인대 강화로 통증 없는 반듯한 체형을 유지합니다.',
        imgSrc: 'chuna_minimal_card8_upright_posture.jpg'
      },
      {
        type: 'motion-story',
        fullscreen: true,
        hideTopBar: true,
        title: "육아 · 업무 · 갱년기로 갑자기 찾아온 목·허리·골반 통증 — '일상 속 멈추고 싶은 불편함'",
        sub: '육아 중 아이를 안다 삐끗한 허리, 중요한 업무 중 굳어버린 거북목과 디스크 통증, 갱년기 갑자기 찾아온 골반·관절 통증까지 — 갑작스러운 통증으로 움직이지 못해 가장 난감하고 곤란한 순간입니다.',
        caption: '[통증으로 곤란한 3대 상황] 육아 · 업무 · 갱년기로 갑자기 찾아온 목·허리·골반 통증 때문에 움직이기 힘들어 곤란한 순간입니다.',
        frames: [
          'chuna_minimal_card9_trouble_1_childcare.jpg',
          'chuna_minimal_card9_trouble_2_office.jpg',
          'chuna_minimal_card9_trouble_3_menopause.jpg'
        ],
        fx: 'sunlight-bokeh',
        durationSec: 6.6
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=lumbar',
      part: 'lumbar',
      useOur3DBodyModel: true,
      honeyTipLabel: '추나 꿀팁',
      partBadge: '요추 · 골반 · 추간판 인체모형',
      eyebrow: '3D HUMAN BODY MODEL · CHUNA HONEY-TIP WAREHOUSE',
      title: '인체모형으로 내 척추·골반 원인 연결하기',
      desc: '인체모형에서 요추·골반·디스크 구조와 실제 학술 논문으로 검증된 추나 치료법을 한눈에 확인하세요.',
      bg: 'illust_lumbar_pelvis.jpg',
      extraInfoItems: [
        {
          badge: '꿀팁 01 · 골반 중립 착석법',
          title: '다리 꼬기 멈추고 좌골로 바르게 앉기',
          desc: '골반 비대칭과 요추 추간판 압박을 줄여 교정된 척추 정렬이 오래 유지되도록 돕습니다.'
        }
      ]
    },
    nextClinic: {
      href: 'growth.html',
      keyword: '아이 키성장 궁금해?',
      eyebrow: 'NEXT STORY · 소아 성장 클리닉',
      title: '바른 성장 · 성조숙증',
      desc: '학술 논문으로 검증된 성장기 골격 발달 처방과 호흡기 면역 치료로 아이의 건강한 성장을 돕습니다.',
      bg: 'detail_growth_portal_bg.jpg?v=uniq1',
      caption: '[다음 클리닉 · 소아 성장] 학술 논문으로 검증된 성장기 골격 발달 처방으로 아이의 건강한 성장을 돕는 스토리로 이동합니다.'
    }
  },

  // ==========================================================================
  // 바른 성장 · 성조숙증 (growth.html) — [학술 논문 검수 기반 소아 성장판·면역 치료]
  // ==========================================================================
  {
    file: 'growth.html',
    wpFile: 'wordpress-growth.html',
    tabIdx: 2,
    theme: {
      bgDark: '#0F1713',
      bgPanel: 'rgba(13, 23, 18, 0.94)',
      accent: '#C5A059',
      accentLight: '#FDE68A',
      secondary: '#10B981',
      glowA: 'rgba(197, 160, 89, 0.12)',
      glowB: 'rgba(16, 185, 129, 0.10)'
    },
    meta: {
      eyebrow: 'PEDIATRIC GROWTH CLINIC · 학술 논문 검증 소아 성장·성조숙증',
      title: '바른 성장 · 성조숙증',
      subtitleEn: 'Evidence-Based Epiphyseal Chondrocyte & Pediatric Immunity Care',
      desc: [
        '소아·청소년의 성장 발달, 연간 성장 속도, 식욕·수면·비염 및 체성분 상태를 다각도로 평가합니다. 식약처 GMP 인증 규격 한약재를 원내에서 직접 탕전하여 개인별 체질에 맞춘 한방 성장관리를 시행합니다.'
      ],
      ctaNudge: '📝 체크한 항목을 바탕으로 원장님이 직접 우리 아이의 성장 계획표를 브리핑해 드립니다.',
      ctaText: '우리 아이 맞춤 성장 계획 원장님과 상담하기',
      reserveProgram: '소아·청소년 키성장 클리닉',
      checklistTitle: '우리 아이 성장 · 성조숙증 체크리스트',
      checklistItems: [
        '[성장 속도 저하] 또래보다 작거나 최근 키가 자라는 속도가 눈에 띄게 더뎌졌다.',
        '[비염·구강호흡] 감기·비염이 잦고 밤에 코가 막혀 입을 벌리고 뒤척이며 잔다.',
        '[소화·식욕 부진] 편식이 심하거나 밥을 잘 안 먹고 배앓이·변비가 자주 있다.',
        '[조기 사춘기 우려] 체중이 늘면서 사춘기 신체 변화가 또래보다 일찍 나타나는 것 같다.',
        '[자세 불균형] 거북목·구부정한 자세로 인해 숨은 키가 손해 보는 것 같아 걱정된다.'
      ],
      doctorAdvice: {
        caution: '성장장애 주의',
        severe: '성장장애 심각'
      },
      extraLink: {
        href: 'body-explorer.html?part=knee',
        text: '📊 무릎 성장판 · 학술 논문 검증 의학백과 전체보기 ↗'
      }
    },
    plates: [
      {
        type: 'growth-son-main-hero',
        fullscreen: true,
        stepLabel: 'MAIN STORY · 대표원장 친아들 실제 성장 기록 & 친필 서약',
        title: "내 아이에게 먹이지 못할 약이라면, 세상 어떤 아이에게도 '처방하지 않습니다'",
        sub: '안정위 대표원장이 친아들에게 직접 달여 먹인 동일 기준으로 정직하게 처방하는 원내 직탕 성장 한약입니다.',
        caption: '[대표원장 친필 서약] 내 아이가 마시는 탕약과 조금의 차이도 없이 동일한 식약처 GMP 최상급 청정 규격 한약재로 정성껏 처방합니다.'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "단순 칼슘·영양제만으로는 '닫혀가는 성장판과 면역 누수'를 막지 못합니다",
        sub: '잦은 감기·비염·소화불량으로 새는 면역 에너지를 방치한 채 영양제만 먹여서는 성장기 골격 발달로 에너지가 도달하지 못합니다.',
        caption: '[에너지 누수 차단 핵심] 비염·소화불량으로 새는 면역 에너지를 막고 성장기 골격 발달에 집중시키는 것이 핵심입니다.',
        imgSrc: 'detail_growth_story2_supplements_limit.jpg?v=grw2'
      },
      {
        type: 'diet-single-stage',
        stage: 3,
        fullscreen: true,
        imgSrc: 'growth_minimal_card3_obese_to_tall_a.jpg?v=grw3v2',
        frames: [
          'growth_minimal_card3_obese_to_tall_a.jpg?v=grw3v2',
          'growth_minimal_card3_obese_to_tall_b.jpg?v=grw3v2',
          'growth_minimal_card3_obese_to_tall_c.jpg?v=grw3v2'
        ],
        title: "소아비만 체지방 감량 & 숨은 키 성장 — '살이 키로 가는 대사 전환으로 날씬해지면서 쑥쑥 크는 전신'",
        sub: '성호르몬 조기 분비를 자극하는 소아비만 체지방과 습담(노폐물)을 비워내고 성장기 골격 발달에 에너지를 집중시켜, 통통하던 소아비만 아이가 날씬해지면서 위로 훤칠하게 자라납니다.',
        caption: '[소아비만 감량 & 키 성장 모션] 성장판을 닫히게 하는 과도한 체지방은 줄이고 날씬해지면서 위로 쑥쑥 자라나게 만듭니다.'
      },
      {
        type: 'diet-single-stage',
        stage: 4,
        fullscreen: true,
        imgSrc: 'growth_minimal_card4_short_before.jpg?v=grw4v3',
        frames: [
          'growth_minimal_card4_short_before.jpg?v=grw4v3',
          'growth_minimal_card4_growing_mid.jpg?v=grw4v3',
          'growth_minimal_card4_tall_after.jpg?v=grw4v3'
        ],
        title: "성장기 골격 발달 & 바른 체형 관리 — '또래보다 작던 키에서 바르고 탄탄하게 자라나는 건강한 성장'",
        sub: '성호르몬 과자극 우려 없이 균형 잡힌 영양 흡수와 수면·체형 관리를 통해 무릎·척추 성장기 골격 발달을 도와 건강하고 탄탄한 성장을 지원합니다.',
        caption: '[성장기 골격 발달 & 바른 체형 관리] 성장 방해 요인을 줄이고 전신 영양·수면 균형을 맞춰 바르고 탄탄한 성장을 돕습니다.'
      },
      {
        type: 'diet-single-stage',
        stage: 1,
        fullscreen: true,
        imgSrc: 'growth-child-sleep.jpg',
        title: "사춘기 성숙 속도 관리 & 깊은 성장 숙면 — '조기 성숙 부담 완화와 건강한 야간 수면 리듬 조성'",
        sub: '사춘기 조기 성숙 우려 요인(소아 과체중·수면 부족 등)과 야간 구강호흡·자율신경 긴장을 완화하여 안정적인 성장 기간 확보와 깊은 숙면을 돕습니다.',
        caption: '[성조숙증 안정 & 성장 숙면] 사춘기 성호르몬 과항진을 진정시키고 깊은 숙면을 유도해 야간 성장호르몬 분비를 높입니다.'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "다양한 운동분야에서 선수 준비하는 아이들 전용 - '스포츠 성장 클리닉'",
        sub: '펜싱 · 유도 · 태권도 · 럭비 · 스키 · 축구 · 농구 등 다양한 운동분야에서 엘리트 선수를 준비하는 아이들이 균형 잡힌 키 성장과 탄탄한 피지컬 완성, 도핑 걱정 없는 맞춤 한약 처방을 위해 많이 내원하고 있습니다.',
        caption: '[선수 준비하는 아이들 전용 - 스포츠 성장 클리닉] 다양한 운동분야에서 선수를 준비하는 아이들이 키 성장과 피지컬 강화를 위해 내원합니다.',
        imgSrc: 'growth_minimal_card6_youth_athletes_v2.jpg?v=grw6v2'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "무방사선 초음파 성장판 참고 평가 & 체성분·성장속도 종합 분석",
        sub: '신장·체중 성장도표 백분위, 체성분(InBody), 무방사선 초음파 성장판 연골 상태 참고 평가 및 사춘기 성숙도 점검 (※ 초음파 검사는 X-ray 골연령 검사와 검사 목적·평가 범위가 다릅니다)',
        caption: '[방사선 노출 성장 엑스레이 검사는 이제 그만 - 안전한 초음파 검사] 신장·체중 성장도표 백분위, 체성분(InBody), 무방사선 초음파 성장판 연골 상태 참고 평가 및 사춘기 성숙도 점검 (※ 초음파 검사는 X-ray 골연령 검사와 검사 목적·평가 범위가 다릅니다)을 진행합니다.',
        imgSrc: 'bareun_real_ultrasound.jpg?v=grw7v2'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "성장 관리 적기에 돕는 '건강하고 균형 잡힌 성장 발달'",
        sub: '호흡기·소화기 기능이 안정되고 수면·영양·체형 균형이 잡히면 성장기 동안 건강하고 바른 체격으로 자라나는 데 도움이 됩니다.',
        caption: '[성장 피지컬 완성] 면역력과 성장판 활성으로 또래보다 훤칠하고 반듯한 체격을 완성합니다.',
        imgSrc: 'detail_growth_story5_tall_basketball.jpg?v=grw2'
      },
      {
        type: 'motion-story',
        fullscreen: true,
        hideTopBar: true,
        title: "교실 맨 앞줄 작은 키 · 밤새 코 막힌 구강호흡 · 밥 안 먹는 편식 — '일상 속 멈추고 싶은 불편함'",
        sub: '새 학기마다 교실 맨 앞줄에 서는 작은 키, 비염과 코막힘으로 밤새 입을 벌리고 뒤척이는 수면 부족, 아무리 챙겨줘도 입을 다무는 식욕 부진까지 — 성장 관리 적기가 흘러가 가장 애타고 곤란한 순간입니다.',
        caption: '[성장 정체로 곤란한 3대 상황] 또래보다 작은 키 · 비염 구강호흡 · 식욕 부진으로 부모님 마음이 가장 곤란한 순간입니다.',
        frames: [
          'detail_growth_story1_wall_chart.jpg?v=grw1',
          'detail_growth_story1_mouth_breathing.jpg?v=grw1',
          'growth_minimal_card9_picky_eating.jpg?v=grw9'
        ],
        fx: 'sunlight-bokeh',
        durationSec: 6.6
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=knee',
      part: 'knee',
      useOur3DBodyModel: true,
      honeyTipLabel: '성장 꿀팁',
      partBadge: '무릎 성장판 · 감기면역 인체모형',
      eyebrow: '3D HUMAN BODY MODEL · GROWTH HONEY-TIP WAREHOUSE',
      title: "알아두면 키가 더 잘 크는 '성장 꿀팁 창고'",
      desc: '성장기 골격 발달과 야간 깊은 숙면 습관 형성을 돕는 대표원장 실전 생활 관리법입니다.',
      bg: 'illust_knee_growth_care.jpg',
      extraInfoItems: [
        {
          badge: '꿀팁 01 · 밤 10시 깊은 숙면 시간대',
          title: '밤 10시~새벽 2시 깊은 숙면으로 성장호르몬 깨우기',
          desc: '성장호르몬은 깊은 비렘수면 단계에서 가장 왕성하게 분비되므로 밤 10시 이전 취침 습관이 핵심입니다.'
        },
        {
          badge: '꿀팁 02 · 비염·구강호흡 차단',
          title: '잠들기 전 코 점막 보습으로 구강호흡 막기',
          desc: '코가 막혀 입을 벌리고 자면 깊은 수면이 깨지고 성장인자(IGF-1) 분비가 저하되므로 비염 관리가 필수입니다.'
        },
        {
          badge: '꿀팁 03 · 성장판 점프 자극',
          title: '하루 15분 가벼운 줄넘기·농구로 성장판 자극',
          desc: '무릎과 발목 주변에 적당한 탄력 운동 자극을 주면 하지 혈류 순환과 건강한 골격 발달에 도움이 됩니다.'
        },
        {
          badge: '꿀팁 04 · 성조숙증 식습관 관리',
          title: '야식·액상과당 줄이고 양질의 단백질 섭취',
          desc: '소아 체지방 증가는 성호르몬 조기 분비를 촉진해 성장판 폐쇄를 앞당기므로 균형 잡힌 식단이 중요합니다.'
        }
      ]
    },
    nextClinic: {
      href: 'diet-zero.html',
      keyword: '다이어트 궁금해?',
      eyebrow: 'NEXT STORY · 바른 다이어트 클리닉',
      title: '바른 다이어트 · 대사해독',
      desc: '학술 논문으로 검증된 위장·간 대사 활성화 처방으로 무리한 절식 없이 내장지방을 비워냅니다.',
      bg: 'detail_diet_portal_bg.jpg?v=uniq1',
      caption: '[다음 클리닉 · 바른 다이어트] 학술 논문으로 검증된 대사 활성화 처방으로 내장지방을 비워내는 스토리로 이동합니다.'
    }
  },

  // ==========================================================================
  // 바른 다이어트 · 식욕ZERO (diet-zero.html) — [운동 없이 근육량을 올려 뱃살지방을 분해하는 근육다이어트]
  // ==========================================================================
  {
    file: 'diet-zero.html',
    wpFile: 'wordpress-diet.html',
    tabIdx: 3,
    theme: {
      bgDark: '#161114',
      bgPanel: 'rgba(22, 16, 19, 0.94)',
      accent: '#DF7E8E',
      accentLight: '#FBE6EA',
      secondary: '#D4AF37',
      glowA: 'rgba(223, 126, 142, 0.14)',
      glowB: 'rgba(212, 175, 55, 0.09)'
    },
    meta: {
      eyebrow: 'MUSCLE & METABOLIC DIET · 무리한 절식·근손실 부담을 줄이고 체성분 균형을 돕는 맞춤 대사 다이어트',
      title: '바른 근육다이어트 · 식욕ZERO',
      subtitleEn: 'Muscle-Up & Belly Fat Lipolysis Without Exhausting Exercise',
      desc: [
        '운동 없이 근육량을 올려 뱃살지방을 분해하는 바른 근육다이어트입니다. 무작정 굶는 요요를 끊어내고 기초대사 화로를 깨워 내장지방부터 스스로 타오르게 만듭니다.'
      ],
      ctaNudge: '📝 체크한 증상을 바탕으로 원장님이 직접 근육·대사 진단 및 감량 계획을 브리핑해 드립니다.',
      ctaText: '내 대사 상태 원장님께 진단받고 감량 계획 세우기',
      reserveProgram: '성인 비만·근육다이어트 클리닉',
      checklistTitle: '대사 저하 · 내장지방 자가 진단 체크리스트',
      checklistItems: [
        '[복부 나잇살] 예전보다 적게 먹어도 살이 안 빠지고 아랫배와 옆구리만 찐다.',
        '[가짜 배고픔] 스트레스나 피로가 쌓이면 밤마다 야식·단 음식을 참기 힘들다.',
        '[만성 부종·피로] 아침마다 얼굴·다리가 붓고 몸이 물먹은 솜처럼 무겁다.',
        '[부작용 걱정] 다이어트 약 복용 시 손 떨림·가슴 두근거림·불면증이 염려된다.',
        '[반복된 요요] 굶는 다이어트 후 근육만 빠지고 체지방이 다시 늘어났다.'
      ],
      doctorAdvice: {
        caution: '대사저하 주의',
        severe: '대사저하 심각'
      }
    },
    plates: [
      {
        type: 'motion-story',
        fullscreen: true,
        indexPill: 'CORE MOTION · 바른 근육다이어트',
        metricPill: '근손실 부담 완화 · 체성분·내장지방 균형 관리',
        title: "무리한 절식·근손실 부담을 줄여 체성분 균형을 돕는 — '맞춤 대사 다이어트'",
        sub: '억지로 굶거나 힘든 운동 없이, 체내 근육량을 끌어올려 기초대사 스스로 뱃살과 내장지방을 태우게 만드는 핵심 다이어트입니다.',
        caption: '[맞춤 대사 다이어트] 근손실 부담을 줄이고 체내 기초대사 균형을 도와 복부 체지방 관리를 지원합니다.',
        frames: [
          'diet_minimal_card1_muscle_burn_a.jpg',
          'diet_minimal_card1_muscle_burn_b.jpg',
          'diet_minimal_card1_muscle_burn_c.jpg'
        ],
        fx: 'muscle-diet-core-fx',
        durationSec: 6.0
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "무작정 굶으면 지방 대신 '근육과 수분'만 빠집니다",
        sub: '근손실로 기초대사가 무너지는 악순환을 끊고, 근육량을 지켜 요요 없는 감량을 완성합니다.',
        caption: '[요요 단절 핵심] 굶는 다이어트로 인한 근손실을 막고 기초대사를 지키는 것이 핵심입니다.',
        imgSrc: 'diet_minimal_card2_starvation_muscle_loss.jpg'
      },
      {
        type: 'diet-single-stage',
        stage: 3,
        fullscreen: true,
        imgSrc: 'diet_minimal_card3_edema_full_a.jpg',
        frames: [
          'diet_minimal_card3_edema_full_a.jpg',
          'diet_minimal_card3_edema_squeeze_b.jpg',
          'diet_minimal_card3_edema_slim_c.jpg'
        ],
        title: "붓기 & 독소 완화 — '물이 꽉 찬 전신에서 수독을 쥐어짜 배출해 늘씬한 전신으로'",
        sub: '물이 꽉 차 부어오른 전신 부종과 수독(노폐물)을 림프 순환으로 쥐어짜듯 배출하여 가볍고 늘씬한 전신 라인으로 변화시킵니다.',
        caption: '[붓기 & 독소 완화] 물이 꽉 찬 전신 부종에서 수분 독소를 쥐어짜 배출해 늘씬한 전신으로 바꿉니다.'
      },
      {
        type: 'runway-ba-scan',
        fullscreen: true,
        beforeImg: 'diet_minimal_card9_ba_before_v2.jpg',
        afterImg: 'diet_minimal_card9_ba_after.jpg',
        title: "심부 체지방 분해 — '비만형 복부에서 근육 대사열로 수축되는 늘씬한 복부'",
        sub: '근육량과 심부 대사열을 끌어올려 볼록하게 나온 비만형 복부 내장지방을 집중 연소하고 늘씬한 복부로 빠르게 수축시킵니다.',
        caption: '[심부 체지방 분해] 근육 대사열로 비만형 복부를 집중 연소하여 탄탄하고 늘씬한 복부로 수축시킵니다.'
      },
      {
        type: 'diet-single-stage',
        stage: 1,
        fullscreen: true,
        imgSrc: 'diet_minimal_card3_stage1_neuro_calm.jpg',
        title: "식욕 중추 안정 — '가짜 배고픔과 야식 본능 차단'",
        sub: '과흥분된 뇌 식욕 신호를 안정시켜 억지로 참는 고통 없이 자연스러운 포만감을 유도합니다.',
        caption: '[식욕 중추 안정] 시상하부 가짜 배고픔 신호를 진정시켜 자연스러운 소식을 돕습니다.'
      },
      {
        type: 'diet-tele-video',
        fullscreen: true,
        title: "내원 없이 집에서 받는 '1:1 대표원장 전화 진료 & 전국 직배송'",
        sub: '',
        caption: '[비대면 진료 & 배송 가이드] 전국 어디서나 대표원장 1:1 전화 상담 후 맞춤 탕전하여 직배송합니다.'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "손 떨림·불면 걱정 없는 '1:1 체질 맞춤 근육다이어트 한약'",
        sub: '대표원장 정밀 진맥과 인바디 분석으로 근육은 채우고 뱃살 체지방만 안전하게 분해합니다.',
        caption: '[체질 맞춤 처방] 심장 부담 없이 근육량은 보존하고 체지방만 골라 감량하는 안심 처방입니다.',
        imgSrc: 'diet_minimal_card7_custom_herb_pulse.jpg'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "무리한 절식 없이 되찾는 '균형 잡힌 탄탄한 바디라인'",
        sub: '근육량이 살아나 기초대사가 높아지면 감량 후에도 다시 찌지 않는 슬림한 라인이 유지됩니다.',
        caption: '[라인 회복 완성] 근육량 증가로 기초대사를 높여 감량 후에도 탄탄하고 날씬한 라인을 유지합니다.',
        imgSrc: 'diet_minimal_card8_slim_woman.jpg'
      },
      {
        type: 'motion-story',
        fullscreen: true,
        hideTopBar: true,
        title: "육아 · 결혼식 전 · 갱년기로 갑자기 불어난 체중 — '일상 속 멈추고 싶은 불편함'",
        sub: '출산·육아 중 안 잠기는 바지, 결혼식 코앞인데 끼는 웨딩드레스, 굶어도 배만 나오는 갱년기 나잇살까지 — 갑자기 늘어난 체중으로 가장 난감하고 곤란한 순간입니다.',
        caption: '[체중 증가로 곤란한 3대 상황] 육아 · 결혼식 전 · 갱년기로 체중이 늘어나 옷이 맞지 않아 곤란한 순간입니다.',
        frames: [
          'diet_minimal_card9_trouble_1_childcare.jpg',
          'diet_minimal_card9_trouble_2_wedding.jpg',
          'diet_minimal_card9_trouble_3_menopause_v2.jpg'
        ],
        fx: 'sunlight-bokeh',
        durationSec: 6.6
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=gut',
      part: 'gut',
      useOur3DBodyModel: true,
      partBadge: '바른 3D 인체모형 · 다이어트 꿀팁 창고',
      eyebrow: '3D HUMAN BODY MODEL · DIET HONEY-TIP WAREHOUSE',
      title: "알아두면 살이 더 잘 빠지는 '다이어트 꿀팁 창고'",
      desc: '근육량을 지키며 복부·내장지방 감량 관리에 도움을 주는 대표원장 실전 생활 가이드입니다.',
      bg: 'illust_gut_metabolism.jpg',
      extraInfoItems: [
        {
          badge: '꿀팁 01 · 공복 미온수 1잔',
          title: '기상 직후 따뜻한 물로 대사 스위치 켜기',
          desc: '밤새 굳은 위장·간 해독 대사와 혈액순환을 깨워 아침 기초대사량을 즉시 높여줍니다.'
        },
        {
          badge: '꿀팁 02 · 거꾸로 식사법',
          title: '채소 ➔ 단백질 ➔ 탄수화물 순서로 식사',
          desc: '식이섬유와 단백질을 먼저 드시면 혈당 스파이크와 인슐린 뱃살 축적을 막고 근합성을 돕습니다.'
        },
        {
          badge: '꿀팁 03 · 7시간 깊은 숙면 시간대',
          title: '밤 11시~새벽 3시 깊은 수면으로 지방 분해',
          desc: '숙면 중 분비되는 성장·대사 호르몬이 식욕 중추를 안정시키고 복부 내장지방을 스스로 태웁니다.'
        },
        {
          badge: '꿀팁 04 · 심부 체온 1°C 높이기',
          title: '찬 음료 대신 따뜻한 차로 근육 대사열 유지',
          desc: '기초 체온과 혈류 리듬을 따뜻하게 유지하면 대사 효율과 체지방 관리에 도움이 됩니다.'
        }
      ]
    }
  },

  // ==========================================================================
  // 바른 탈모 · 모근재생 통합 허브 (hairloss.html) & 01. 남성탈모 (hairloss-male.html)
  // ==========================================================================
  {
    file: 'hairloss.html',
    wpFile: 'wordpress-hairloss.html',
    tabIdx: 4,
    hairlossSubType: 'hub',
    theme: {
      bgDark: '#0E1318',
      bgPanel: 'rgba(13, 18, 24, 0.95)',
      accent: '#38BDF8',
      accentLight: '#BAE6FD',
      secondary: '#D4AF37',
      glowA: 'rgba(56, 189, 248, 0.12)',
      glowB: 'rgba(16, 185, 129, 0.08)'
    },
    meta: {
      eyebrow: 'SCALP & HAIR FOLLICLE REVIVAL · 아빠 한의사 학술 논문 검증 4대 탈모 통합 클리닉',
      title: '바른 탈모 · 4대 유형 모근재생',
      subtitleEn: 'Integrative Alopecia Clinic · Male, Female, Alopecia Areata & Seborrheic Scalp Care',
      desc: [
        '머리는 뜨겁고 손발은 찬 상열하한 두피 사막화를 수승화강 청열 한약과 경추 추나·정제 약침으로 다스립니다. 남성탈모·원형탈모·여성탈모·지루성두피염 4대 유형별 맞춤 모근재생 치료를 시행합니다.'
      ],
      ctaNudge: '👨‍👧‍👦 체크한 증상을 바탕으로 안정위 대표원장이 4대 탈모 유형별 진행 단계와 맞춤 치료 계획을 브리핑해 드립니다.',
      ctaText: '내 탈모 유형 · 모낭 상태 원장님께 진단받기',
      reserveProgram: '바른 탈모 4대 유형 (남성·원형·여성·지루성두피염) 통합 모근재생 클리닉',
      checklistTitle: '4대 탈모 유형 (남성·원형·여성·지루성두피염) 체크리스트',
      checklistItems: [
        '[M자·정수리·가르마 빈모] 이마 M자 라인이 깊어지거나 정수리·가르마가 훤히 비쳐 보인다.',
        '[갑작스런 원형 탈락반] 동전 모양으로 머리가 뭉텅 빠지거나 스트레스 후 탈락량이 늘었다.',
        '[두피열·홍반·각질] 머리로 열이 오르고 두피가 붉어지며 기름기·각질·가려움이 동반된다.',
        '[약물 부작용·재발 우려] 먹는 탈모약·스테로이드 부작용이나 중단 후 다시 빠질까 걱정된다.',
        '[거북목·상열하한 체질] 뒷목·어깨가 굳고 얼굴·두피는 뜨거운데 손발·아랫배는 차갑다.'
      ],
      doctorAdvice: {
        caution: '탈모·두피 주의',
        severe: '탈모·두피 심각'
      }
    },
    plates: [
      {
        type: 'motion-story',
        indexPill: 'STORY · 4대 탈모 유형별 두피 신호',
        metricPill: 'M자·정수리 / 원형 / 여성 가르마 / 지루성두피염',
        title: "남성·여성·원형·지루성두피염, '4대 탈모 신호'를 두피열과 모근에서 찾습니다",
        sub: '유전이나 나이 탓만 하기 전에, 모낭을 위축시키는 두피 열독과 면역·혈류 불균형부터 바로잡아야 합니다.',
        caption: '[4대 탈모 임상 노트] 남성 M자·정수리, 원형탈모, 여성 가르마·산후, 지루성두피염 모두 두피 열감·미세염증·혈류 정체가 모근 약화를 가속합니다.',
        frames: [
          'detail_hair_story1_30cm_tension.jpg?v=30cm1',
          'detail_hair_story1_date_bow.jpg?v=30cm1'
        ],
        thumbs: [
          { img: 'detail_hair_story1_30cm_tension.jpg?v=30cm1', label: '두피 열감 포착' },
          { img: 'detail_hair_story1_date_bow.jpg?v=30cm1', label: '가까운 시선 위축감' },
          { img: 'life_3a_hairloss.jpg', label: '모근 약화 진행' }
        ],
        fx: 'distance-30cm-tension',
        durationSec: 6.4
      },
      {
        type: 'clean-image',
        fullscreen: true,
        stepLabel: 'STORY · 탈모 샴푸와 대증 억제의 한계',
        title: "표피만 씻거나 증상만 누르면, '지친 모근 환경'은 그대로입니다",
        sub: '두피 사막화를 부르는 상열(上熱)과 염증·혈류 병목을 다스리지 않으면 관리 중단 후 다시 빠지기 쉽습니다.',
        caption: '[4대 탈모 임상 노트] 모발이 자라나는 토양인 두피의 열독·자가면역 균형·경추 혈류 병목을 함께 해결해야 모근이 건강히 버팁니다.',
        imgSrc: 'detail_hair_story2_cabinet_failure.jpg?v=30cm2',
        thumbs: [
          { img: 'detail_hair_story2_cabinet_failure.jpg?v=30cm2', label: '표피 관리의 한계' },
          { img: 'detail_hair_thermography.jpg', label: '두피 적외선 열화상' },
          { img: 'life_3a_follicle_zoom.jpg', label: '모낭 열독 확대' }
        ]
      },
      {
        type: 'clean-image',
        stepLabel: 'STORY · 수승화강(水昇火降) 두피 청열 & 4유형 맞춤 모근 보호',
        title: "두피 열독·염증은 가라앉히고 '모유두세포 성장기'를 지킵니다",
        sub: '남성탈모 청열·여성 보혈·원형 면역안정·지루성 해독까지 유형에 맞춰 모낭 미세염증과 연모화를 차단합니다.',
        caption: '[4대 탈모 임상 노트] 상열하한(上熱下寒) 불균형과 면역 과민을 바로잡아 두피 미세염증을 가라앉히고 모낭 혈류를 회복합니다.',
        imgSrc: 'detail_hair_story3_boiling_pot_cooling.jpg?v=30cm2',
        thumbs: [
          { img: 'detail_hair_story3_boiling_pot_cooling.jpg?v=30cm2', label: '수승화강 두피 청열' },
          { img: 'detail_hair_follicle_3d.jpg', label: '모유두세포 재생 3D' },
          { img: 'illust_cervical_hairloss.jpg', label: '경추·두피열 기전' }
        ]
      },
      {
        type: 'clean-image',
        fullscreen: true,
        stepLabel: 'STORY · 경추 감압 추나 & 고농축 모낭 약침',
        title: "거북목 혈류 병목을 추나로 열고, '모낭 약침'으로 뿌리를 채웁니다",
        sub: '아빠 한의사가 내 가족에게 시술하듯 경추 순환로와 모낭 진피층을 유형별로 섬세하게 다스립니다.',
        caption: '[4대 탈모 임상 노트] 내치(유형·체질별 맞춤 한약)와 외치(경추 추나·모낭 약침)를 결합하여 가늘어진 모발과 두피 장벽을 회복합니다.',
        imgSrc: 'detail_hair_story4_pulse_routine.jpg?v=30cm2',
        thumbs: [
          { img: 'detail_hair_story4_pulse_routine.jpg?v=30cm2', label: '두피열 맥진·한약' },
          { img: 'detail_hair_pharmacopuncture.jpg', label: '모낭 재생 약침' },
          { img: 'detail_chuna_cervical.jpg', label: '경추 혈류 수기추나' }
        ]
      },
      {
        type: 'clean-image',
        stepLabel: 'STORY · 내 가족에게 처방하는 학술 논문 검증 4대 탈모 치료',
        title: "실제 학술 논문 검수로 입증된 '아빠 한의사 4대 모근재생'",
        sub: '남녀노소·임신 준비 중에도 호르몬·스테로이드 부작용 부담을 덜고 모발 굵기와 두피 건강을 되살리는 안전한 한방 발모 치료입니다.',
        caption: '[학술 논문 검수] 국제 학술지(Phytotherapy Research, J Dermatol Sci) 연구를 통해 모유두세포 활성 및 성장기 연장·염증 완화 기전이 검증되었습니다.',
        imgSrc: 'detail_hair_story5_30cm_confidence.jpg?v=30cm2',
        thumbs: [
          { img: 'detail_hair_story5_30cm_confidence.jpg?v=30cm2', label: '모발 볼륨 자신감' },
          { img: 'detail_hair_story5_date_smile.jpg', label: '가까운 시선 당당함' },
          { img: 'ba_hair_after.jpg', label: '두피열·모근 회복' }
        ],
        sciStats: [
          { num: '국제 식물요법학회지(Phytother Res) 검증', label: 'Wnt/β-catenin 신호 활성화를 통한 모낭 성장기(Anagen) 연장 입증', width: '96%' },
          { num: '피부과학 저널(J Dermatol Sci) 등재', label: '두피 국소 열독 완화 및 모유두세포 사멸 억제 기전 검증', width: '94%' }
        ]
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=cervical',
      part: 'cervical',
      partBadge: '경추 · 두피열 · 모낭 인체모형',
      eyebrow: 'FINAL CARD · HUMAN BODY MODEL SHOWROOM',
      title: '인체모형으로 내 경추·두피열 원인 연결하기',
      desc: '인체모형에서 거북목·두피열과 4대 탈모 유형(남성·원형·여성·지루성두피염)의 상관관계 및 학술 논문으로 검증된 치료법을 확인하세요.',
      bg: 'illust_cervical_hairloss.jpg'
    },
    nextClinic: {
      href: 'hairloss-alopecia.html',
      keyword: '원형탈모 궁금해?',
      eyebrow: 'NEXT HAIRLOSS STORY · 원형탈모 클리닉',
      title: '원형탈모 · 자가면역 치료',
      desc: '동전 모양 탈락과 다발성 확산을 막는 자율신경·자가면역 근본 복원 스토리로 이동합니다.',
      bg: 'detail_director_story2_both_wrists_pulse.jpg',
      caption: '[다음 탈모 유형 · 원형탈모] 스트레스와 면역 교란으로 인한 원형탈모 치료 스토리로 이동합니다.'
    }
  },

  // ==========================================================================
  // 01. 남성탈모 전용 상세페이지 (hairloss-male.html)
  // ==========================================================================
  {
    file: 'hairloss-male.html',
    wpFile: 'wordpress-hairloss-male.html',
    tabIdx: 4,
    hairlossSubType: 'male',
    theme: {
      bgDark: '#0E1318',
      bgPanel: 'rgba(13, 18, 24, 0.95)',
      accent: '#38BDF8',
      accentLight: '#BAE6FD',
      secondary: '#D4AF37',
      glowA: 'rgba(56, 189, 248, 0.12)',
      glowB: 'rgba(16, 185, 129, 0.08)'
    },
    meta: {
      eyebrow: 'MALE PATTERN HAIR LOSS · 아빠 한의사 학술 논문 검증 남성탈모',
      title: '남성탈모 · M자·정수리 모근재생',
      subtitleEn: 'Male Pattern Alopecia · Scalp Thermoregulation & Dermal Papilla Revival',
      desc: [
        '남편과 아버지, 내 가족에게 직접 처방하는 안전한 치료만 시행합니다. 호르몬 억제 약물의 부작용 걱정 없이 수승화강 두피 청열 한약과 경추 추나·약침으로 M자 이마와 정수리 모근의 자생력을 깨웁니다.'
      ],
      ctaNudge: '👨‍👧‍👦 체크한 증상을 바탕으로 아빠 한의사 원장님이 직접 남성탈모 진행 단계와 치료 계획을 브리핑해 드립니다.',
      ctaText: '내 M자·정수리 모낭 상태 원장님께 진단받기',
      reserveProgram: '바른 남성탈모 (M자·정수리·두피열) 모근재생 클리닉',
      checklistTitle: '남성탈모 (M자 · 정수리 · 두피열) 체크리스트',
      checklistItems: [
        '[M자 헤어라인 후퇴] 이마 양옆 M자 라인이 점점 깊어지고 앞머리에 힘이 없다.',
        '[정수리 O자 빈모] 밝은 조명 아래나 사진에서 정수리 두피가 훤히 비쳐 보인다.',
        '[과열된 두피·피지] 머리로 열이 자주 오르고 오후만 되면 두피에 기름기가 돈다.',
        '[약물 부작용 우려] 먹는 탈모약의 부작용이나 중단 시 쉐딩·재탈모가 걱정된다.',
        '[거북목·만성 피로] 과로와 스트레스로 뒷목·어깨가 굳고 두피까지 당기는 느낌이 든다.'
      ],
      doctorAdvice: {
        caution: '남성탈모 주의',
        severe: '남성탈모 심각'
      }
    },
    plates: [
      {
        type: 'motion-story',
        indexPill: 'STORY · 고개 숙일 때 신경 쓰이는 시선',
        metricPill: 'M자 헤어라인 · 정수리 연모화 신호',
        title: "고개 숙일 때 신경 쓰이는 'M자와 정수리', 두피열이 보내는 신호입니다",
        sub: '유전 탓만 하기 전에, 모낭을 빠르게 위축시키는 두피 열독부터 잡아야 합니다.',
        caption: '[남성탈모 임상 노트] 과로와 스트레스로 상체에 몰린 열(上熱)이 DHT 민감도를 높이고 모낭 뿌리를 약화시킵니다.',
        frames: [
          'detail_hair_story1_30cm_tension.jpg?v=30cm1',
          'detail_hair_story1_date_bow.jpg?v=30cm1'
        ],
        thumbs: [
          { img: 'detail_hair_story1_30cm_tension.jpg?v=30cm1', label: '정수리·M자 비어보임' },
          { img: 'detail_hair_story1_date_bow.jpg?v=30cm1', label: '가까운 시선 위축감' },
          { img: 'life_3a_hairloss.jpg', label: '남성 탈모 진행' }
        ],
        fx: 'distance-30cm-tension',
        durationSec: 6.4
      },
      {
        type: 'clean-image',
        fullscreen: true,
        stepLabel: 'STORY · 탈모 샴푸와 단순 억제제의 한계',
        title: "표피만 씻거나 호르몬만 누르면, '불타는 모근 뿌리'는 그대로입니다",
        sub: '두피 사막화를 부르는 상열(上熱)을 끄지 않으면 약을 멈추는 순간 다시 빠집니다.',
        caption: '[남성탈모 임상 노트] 모발이 자라나는 토양인 두피의 열독과 경추 혈류 병목을 함께 해결해야 재탈모를 막습니다.',
        imgSrc: 'detail_hair_story2_cabinet_failure.jpg?v=30cm2',
        thumbs: [
          { img: 'detail_hair_story2_cabinet_failure.jpg?v=30cm2', label: '표피 관리의 한계' },
          { img: 'detail_hair_thermography.jpg', label: '두피 적외선 열화상' },
          { img: 'life_3a_follicle_zoom.jpg', label: '모낭 열독 확대' }
        ]
      },
      {
        type: 'clean-image',
        stepLabel: 'STORY · 수승화강(水昇火降) 두피 청열 & 모유두 보호',
        title: "머리의 열독은 내리고 '모유두세포 성장기'를 연장합니다",
        sub: '끓어오르는 두피 온도를 낮춰 모낭 미세염증과 모근 연모화를 동시에 차단합니다.',
        caption: '[남성탈모 임상 노트] 상열하한(上熱下寒) 불균형을 바로잡아 두피 미세염증을 가라앉히고 모낭 혈류를 회복합니다.',
        imgSrc: 'detail_hair_story3_boiling_pot_cooling.jpg?v=30cm2',
        thumbs: [
          { img: 'detail_hair_story3_boiling_pot_cooling.jpg?v=30cm2', label: '수승화강 두피 청열' },
          { img: 'detail_hair_follicle_3d.jpg', label: '모유두세포 재생 3D' },
          { img: 'illust_cervical_hairloss.jpg', label: '경추·두피열 기전' }
        ]
      },
      {
        type: 'clean-image',
        fullscreen: true,
        stepLabel: 'STORY · 경추 감압 추나 & 고농축 모낭 약침',
        title: "거북목 혈류 병목을 추나로 열고, '모낭 약침'으로 뿌리를 채웁니다",
        sub: '아빠 한의사가 내 가족에게 시술하듯 경추 순환로와 모낭 진피층을 함께 다스립니다.',
        caption: '[남성탈모 임상 노트] 내치(청열 발모 한약)와 외치(경추 추나·모낭 약침)를 결합하여 가늘어진 모발을 굵고 탄탄하게 육모합니다.',
        imgSrc: 'detail_hair_story4_pulse_routine.jpg?v=30cm2',
        thumbs: [
          { img: 'detail_hair_story4_pulse_routine.jpg?v=30cm2', label: '두피열 맥진·한약' },
          { img: 'detail_hair_pharmacopuncture.jpg', label: '모낭 재생 약침' },
          { img: 'detail_chuna_cervical.jpg', label: '경추 혈류 수기추나' }
        ]
      },
      {
        type: 'clean-image',
        stepLabel: 'STORY · 내 가족에게 처방하는 학술 논문 검증 남성탈모 치료',
        title: "실제 학술 논문 검수로 입증된 '아빠 한의사 남성 모근재생'",
        sub: '부작용 걱정 없이 모발 굵기와 정수리 볼륨을 되살리는 안전한 한방 발모 치료입니다.',
        caption: '[학술 논문 검수] 국제 학술지(Phytotherapy Research, J Dermatol Sci) 연구를 통해 모유두세포 활성 및 성장기 연장 기전이 검증되었습니다.',
        imgSrc: 'detail_hair_story5_30cm_confidence.jpg?v=30cm2',
        thumbs: [
          { img: 'detail_hair_story5_30cm_confidence.jpg?v=30cm2', label: '정수리 볼륨 자신감' },
          { img: 'detail_hair_story5_date_smile.jpg', label: '가까운 시선 당당함' },
          { img: 'ba_hair_after.jpg', label: '두피열·모근 회복' }
        ],
        sciStats: [
          { num: '국제 식물요법학회지(Phytother Res) 검증', label: 'Wnt/β-catenin 신호 활성화를 통한 모낭 성장기(Anagen) 연장 입증', width: '96%' },
          { num: '피부과학 저널(J Dermatol Sci) 등재', label: '두피 국소 열독 완화 및 남성 모유두세포 사멸 억제 검증', width: '94%' }
        ]
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=cervical',
      part: 'cervical',
      partBadge: '경추 · 두피열 · 남성 모낭 인체모형',
      eyebrow: 'FINAL CARD · HUMAN BODY MODEL SHOWROOM',
      title: '인체모형으로 내 경추·두피열 원인 연결하기',
      desc: '인체모형에서 거북목·두피열과 남성탈모의 상관관계 및 학술 논문으로 검증된 치료법을 확인하세요.',
      bg: 'illust_cervical_hairloss.jpg'
    },
    nextClinic: {
      href: 'hairloss-alopecia.html',
      keyword: '원형탈모 궁금해?',
      eyebrow: 'NEXT HAIRLOSS STORY · 원형탈모 클리닉',
      title: '원형탈모 · 자가면역 치료',
      desc: '동전 모양 탈락과 다발성 확산을 막는 자율신경·자가면역 근본 복원 스토리로 이동합니다.',
      bg: 'detail_director_story2_both_wrists_pulse.jpg',
      caption: '[다음 탈모 유형 · 원형탈모] 스트레스와 면역 교란으로 인한 원형탈모 치료 스토리로 이동합니다.'
    }
  },

  // ==========================================================================
  // 02. 원형탈모 전용 상세페이지 (hairloss-alopecia.html)
  // ==========================================================================
  {
    file: 'hairloss-alopecia.html',
    wpFile: 'wordpress-hairloss-alopecia.html',
    tabIdx: 4,
    hairlossSubType: 'alopecia',
    theme: {
      bgDark: '#0D1514',
      bgPanel: 'rgba(13, 21, 20, 0.95)',
      accent: '#10B981',
      accentLight: '#A7F3D0',
      secondary: '#D4AF37',
      glowA: 'rgba(16, 185, 129, 0.12)',
      glowB: 'rgba(212, 175, 55, 0.08)'
    },
    meta: {
      eyebrow: 'ALOPECIA AREATA IMMUNE CARE · 아빠 한의사 학술 논문 검증 원형탈모',
      title: '원형탈모 · 자가면역 신경안정 치료',
      subtitleEn: 'Alopecia Areata · Autoimmune Regulation & Neuro-Autonomic Recovery',
      desc: [
        '내 아이와 가족에게 스테로이드 과용 대신 근본 면역 치료를 처방하는 아빠 한의사의 마음으로 진료합니다. 극심한 스트레스와 자율신경 실조로 내 면역세포가 모낭을 공격하는 원형탈모의 뿌리를 바로잡아 재발을 막습니다.'
      ],
      ctaNudge: '👨‍👧‍👦 체크한 증상을 바탕으로 아빠 한의사 원장님이 직접 원형탈모 면역 단계와 치료 계획을 브리핑해 드립니다.',
      ctaText: '내 원형탈모·자율신경 상태 원장님께 진단받기',
      reserveProgram: '바른 원형탈모 (단발성·다발성·자가면역) 클리닉',
      checklistTitle: '원형탈모 · 자가면역 교란 체크리스트',
      checklistItems: [
        '[동전 모양 탈락] 머리카락이 동전 크기로 동그랗게 빠져 두피가 매끈하게 드러났다.',
        '[크기 확대·다발성] 원형탈모 부위가 점점 커지거나 2곳 이상 여러 개로 번지고 있다.',
        '[극심한 스트레스·불면] 최근 큰 스트레스나 과로를 겪은 뒤 잠들기 어렵고 가슴이 답답하다.',
        '[스테로이드 재발] 피부과 국소 주사나 연고를 써도 그때뿐이고 다른 부위에 다시 생긴다.',
        '[소아·가족 안심 치료] 전신 면역력과 자율신경을 함께 회복하는 안전한 한방 치료를 원한다.'
      ],
      doctorAdvice: {
        caution: '원형탈모 주의',
        severe: '원형탈모 심각'
      }
    },
    plates: [
      {
        type: 'motion-story',
        indexPill: 'STORY · 동전 모양 탈락 · 자가면역 경보',
        metricPill: '스트레스 교감신경 과항진 · 모낭 면역 공격',
        title: "갑자기 동전처럼 비어버린 두피, 단순 피부병이 아닌 '면역 경보'입니다",
        sub: '극심한 스트레스와 피로로 혼란에 빠진 면역세포가 내 모낭을 공격하고 있다는 신호입니다.',
        caption: '[원형탈모 임상 노트] 스트레스와 자율신경 실조로 교란된 면역세포(T세포)가 성장기 모낭을 공격해 급성 탈락을 유발합니다.',
        frames: [
          'life_3a_hairloss.jpg',
          'detail_hair_follicle_3d.jpg',
          'illust_syncope_autonomic.jpg'
        ],
        thumbs: [
          { img: 'life_3a_hairloss.jpg', label: '동전 모양 급성 탈락' },
          { img: 'detail_hair_follicle_3d.jpg', label: '자가면역 모낭 공격' },
          { img: 'illust_syncope_autonomic.jpg', label: '자율신경 과항진 경보' }
        ],
        fx: 'alopecia-immune-radar-fx',
        durationSec: 6.4
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "빠진 자리만 누르면, '교란된 자율신경과 면역 불씨'는 다른 곳으로 번집니다",
        sub: '두피 함몰 우려가 있는 잦은 염증 억제보다 무너진 전신 면역 체계를 먼저 바로잡아야 합니다.',
        imgSrc: 'detail_hair_follicle_3d.jpg'
      },
      {
        type: 'clean-image',
        title: "성난 면역세포를 진정시키고 '모낭 주변 미세혈류'를 다시 엽니다",
        sub: '심장의 울열(鬱熱)을 풀어 교감신경 과항진을 낮추고 모유두 재생 환경을 복원합니다.',
        imgSrc: 'illust_syncope_autonomic.jpg'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "내 가족에게 처방하는 '안신(安神)·면역 한약'과 모낭 재생 약침",
        sub: '양 손목 정밀 맥진으로 장부 면역력을 깨우고 탈락 부위에 정제 약침으로 새순을 틔웁니다.',
        imgSrc: 'detail_director_story2_both_wrists_pulse.jpg'
      },
      {
        type: 'clean-image',
        title: "실제 학술 논문으로 검증된 '자가면역 안정 & 신생모 발모'",
        sub: '솜털부터 검고 굵은 정상 모발까지, 재발 없는 근본 회복을 아빠 한의사가 끝까지 동행합니다.',
        imgSrc: 'life_3b_hair_restored.jpg',
        sciStats: [
          { num: '국제 민족약리학회지(J Ethnopharmacol) 검증', label: '모낭 주위 자가면역 염증(IFN-γ·JAK) 억제 및 신생모 발모 촉진 입증', width: '96%' },
          { num: '자율신경 학술지(Auton Neurosci) 등재', label: '스트레스성 교감신경 과항진 완화 및 면역 항상성 회복 검증', width: '95%' }
        ]
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=syncope',
      part: 'syncope',
      partBadge: '자율신경 · 면역 · 두피 인체모형',
      eyebrow: 'HUMAN BODY MODEL SHOWROOM',
      title: '인체모형으로 내 자율신경·면역 원인 연결하기',
      desc: '인체모형에서 스트레스 자율신경 실조와 원형탈모의 상관관계 및 학술 검증 치료법을 확인하세요.',
      bg: 'illust_syncope_autonomic.jpg'
    },
    nextClinic: {
      href: 'hairloss-female.html',
      keyword: '여성탈모 궁금해?',
      eyebrow: '여성탈모 클리닉',
      title: '여성탈모 · 가르마·산후 빈모',
      desc: '넓어진 가르마와 정수리 볼륨을 되살리는 여성 상열하한·보혈 모근재생 페이지로 이동합니다.',
      bg: 'detail_hair_story5_date_smile.jpg',
      caption: '[다음 탈모 유형 · 여성탈모] 가르마 빈모·산후·갱년기 여성탈모 치료 페이지로 이동합니다.'
    }
  },

  // ==========================================================================
  // 03. 여성탈모 전용 상세페이지 (hairloss-female.html)
  // ==========================================================================
  {
    file: 'hairloss-female.html',
    wpFile: 'wordpress-hairloss-female.html',
    tabIdx: 4,
    hairlossSubType: 'female',
    theme: {
      bgDark: '#171115',
      bgPanel: 'rgba(23, 17, 21, 0.95)',
      accent: '#F472B6',
      accentLight: '#FBCFE8',
      secondary: '#D4AF37',
      glowA: 'rgba(244, 114, 182, 0.12)',
      glowB: 'rgba(212, 175, 55, 0.08)'
    },
    meta: {
      eyebrow: 'FEMALE PATTERN & POSTPARTUM HAIR LOSS · 아빠 한의사 학술 논문 검증 여성탈모',
      title: '여성탈모 · 가르마·산후·갱년기 빈모',
      subtitleEn: 'Female Diffuse Alopecia · Blood Nourishment & Thermoregulation Care',
      desc: [
        '아내와 어머니, 딸에게 처방하는 따뜻한 보혈(補血) 치료만 시행합니다. 두피는 뜨겁고 손발·아랫배는 차가운 여성 특유의 상열하한(上熱下寒)과 호르몬·영양 고갈을 다스려 휑해진 가르마와 정수리 볼륨을 풍성하게 되살립니다.'
      ],
      ctaNudge: '👨‍👧‍👦 체크한 증상을 바탕으로 아빠 한의사 원장님이 직접 여성탈모 원인과 맞춤 보혈 치료 계획을 브리핑해 드립니다.',
      ctaText: '내 가르마·정수리 볼륨 원장님께 진단받기',
      reserveProgram: '바른 여성탈모 (가르마·산후·갱년기·빈모) 클리닉',
      checklistTitle: '여성탈모 · 상열하한 자가진단 체크리스트',
      checklistItems: [
        '[가르마·정수리 확장] 가르마 선이 크리스마스트리 모양으로 넓어지고 정수리 볼륨이 죽었다.',
        '[모발 가늘어짐] 머리카락이 솜털처럼 가늘어져 스타일링이 안 되고 배수구가 자주 막힌다.',
        '[상열하한·수족냉증] 얼굴과 두피로는 열이 오르는데 손발과 아랫배는 늘 차갑고 생리불순이 있다.',
        '[출산·다이어트·갱년기] 출산 후, 무리한 다이어트, 또는 갱년기 이후 급격히 머리숱이 줄었다.',
        '[안전한 여성 맞춤 한약] 호르몬 부작용 없이 빈혈·어지럼증·피로까지 함께 돌보는 치료를 원한다.'
      ],
      doctorAdvice: {
        caution: '여성탈모 주의',
        severe: '여성탈모 심각'
      }
    },
    plates: [
      {
        type: 'motion-story',
        indexPill: 'STORY · 넓어지는 가르마 · 상열하한 경보',
        metricPill: '여성 정수리 빈모 · 보혈(補血) 고갈 신호',
        title: "가르마를 바꿔 타도 비어 보이는 두피, '여성 상열하한'이 원인입니다",
        sub: '헤어라인은 유지되지만 정수리와 가르마 전체가 가늘어지는 여성형 빈모의 시작입니다.',
        caption: '[여성탈모 임상 노트] 두피로 열이 치솟고 아랫배·손발은 차가운 상열하한과 혈(血) 부족이 가르마 모근을 약화시킵니다.',
        frames: [
          'detail_hair_story1_date_bow.jpg?v=30cm1',
          'detail_hair_thermography.jpg',
          'detail_hair_story5_date_smile.jpg'
        ],
        thumbs: [
          { img: 'detail_hair_story1_date_bow.jpg?v=30cm1', label: '가르마·정수리 빈모' },
          { img: 'detail_hair_thermography.jpg', label: '상열하한 두피 열감' },
          { img: 'detail_hair_story5_date_smile.jpg', label: '정수리 볼륨 회복' }
        ],
        fx: 'distance-30cm-tension',
        durationSec: 6.4
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "가임기·갱년기 여성의 탈모는 '혈(血) 부족과 냉증'부터 채워야 합니다",
        sub: '출산·다이어트·폐경기로 고갈된 보혈(補血) 진액을 채우지 않으면 모근이 버티지 못합니다.',
        imgSrc: 'detail_hair_thermography.jpg'
      },
      {
        type: 'clean-image',
        title: "아랫배는 따뜻하게 데우고, '메마른 두피에 영양혈'을 공급합니다",
        sub: "한의학의 '발자혈지여(머리카락은 혈의 여분)' 원리로 모낭 뿌리에 진액을 채웁니다.",
        imgSrc: 'detail_director_story4_decoction_lab.jpg?v=dir4new'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "아내와 어머니를 진료하듯, '체질 보혈한약과 모낭 약침'을 처방합니다",
        sub: '손발 냉증·만성 피로·수면의 질을 함께 높이며 가르마 모근을 굵고 탄력 있게 깨웁니다.',
        imgSrc: 'detail_hair_pharmacopuncture.jpg'
      },
      {
        type: 'clean-image',
        title: "실제 학술 논문으로 검증된 '여성 빈모·산후탈모 모근재생'",
        sub: '사진 찍을 때도, 바람 부는 날에도 당당한 정수리 볼륨과 윤기를 되찾아 드립니다.',
        imgSrc: 'detail_hair_story5_date_smile.jpg',
        sciStats: [
          { num: '국제 식물학술지(Phytomedicine) 검증', label: '보혈 한약 복합물의 모낭 혈관내피성장인자(VEGF) 발현 및 모발 굵기 증가 입증', width: '96%' },
          { num: '국제 피부과학회지(J Dermatol) 등재', label: '출산 후·갱년기 휴지기 탈모의 성장기 전환 및 두피 열감 완화 검증', width: '94%' }
        ]
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=cervical',
      part: 'cervical',
      partBadge: '경추 · 두피열 · 여성 기혈 인체모형',
      eyebrow: 'HUMAN BODY MODEL SHOWROOM',
      title: '인체모형으로 내 상열하한·가르마 탈모 연결하기',
      desc: '인체모형에서 여성 상열하한·경추 순환과 여성탈모의 상관관계 및 학술 검증 치료법을 확인하세요.',
      bg: 'illust_cervical_hairloss.jpg'
    },
    nextClinic: {
      href: 'hairloss-seborrheic.html',
      keyword: '지루성두피염 궁금해?',
      eyebrow: '지루성두피염 클리닉',
      title: '지루성두피염 · 두피열독·모낭염',
      desc: '붉은 두피 홍반, 화농성 모낭염, 가려움과 염증성 탈모를 잠재우는 청열해독 페이지로 이동합니다.',
      bg: 'detail_hair_thermography.jpg',
      caption: '[다음 탈모 유형 · 지루성두피염] 두피 홍반·모낭염·각질을 치료하는 지루성두피염 페이지로 이동합니다.'
    }
  },

  // ==========================================================================
  // 04. 지루성두피염 전용 상세페이지 (hairloss-seborrheic.html)
  // ==========================================================================
  {
    file: 'hairloss-seborrheic.html',
    wpFile: 'wordpress-hairloss-seborrheic.html',
    tabIdx: 4,
    hairlossSubType: 'seborrheic',
    theme: {
      bgDark: '#0C1618',
      bgPanel: 'rgba(12, 22, 24, 0.95)',
      accent: '#2DD4BF',
      accentLight: '#99F6E4',
      secondary: '#38BDF8',
      glowA: 'rgba(45, 212, 191, 0.12)',
      glowB: 'rgba(56, 189, 248, 0.08)'
    },
    meta: {
      eyebrow: 'SEBORRHEIC SCALP DERMATITIS · 아빠 한의사 학술 논문 검증 지루성두피염',
      title: '지루성두피염 · 두피열독·모낭염 치료',
      subtitleEn: 'Seborrheic Scalp Dermatitis · Anti-Inflammatory Detox & Barrier Care',
      desc: [
        '내 가족의 피부에 독한 스테로이드를 반복해 바르지 않듯, 뿌리 깊은 열독과 피지 과다의 원인을 치료합니다. 붉게 달아오른 두피 홍반, 화농성 모낭염, 비듬·각질과 가려움을 가라앉혀 염증성 탈모로의 진행을 원천 차단합니다.'
      ],
      ctaNudge: '👨‍👧‍👦 체크한 증상을 바탕으로 아빠 한의사 원장님이 직접 지루성두피염·모낭염 단계와 치료 계획을 브리핑해 드립니다.',
      ctaText: '내 두피 홍반·모낭염 상태 원장님께 진단받기',
      reserveProgram: '바른 지루성두피염 · 모낭염 · 염증성탈모 클리닉',
      checklistTitle: '지루성두피염 · 두피염증 자가진단 체크리스트',
      checklistItems: [
        '[홍반·열감·통증] 두피가 늘 붉게 충혈되어 있고 만지면 열감과 따가운 통증이 느껴진다.',
        '[모낭염·뾰루지] 두피에 좁쌀이나 고름이 차는 화농성 뾰루지(모낭염)가 자꾸 올라온다.',
        '[가려움·진물·딱지] 무의식중에 두피를 긁게 되고 진물이나 노란 기름 딱지가 앉는다.',
        '[비듬·떡짐·냄새] 머리를 감아도 금세 기름지고 하얀 각질·비듬과 정수리 냄새가 심하다.',
        '[염증성 탈모 동반] 스테로이드 물약을 바를 때만 잠깐 가라앉고 염증 부위 머리카락이 함께 빠진다.'
      ],
      doctorAdvice: {
        caution: '지루성두피염 주의',
        severe: '지루성두피염 심각'
      }
    },
    plates: [
      {
        type: 'motion-story',
        indexPill: 'STORY · 두피 홍반 · 화농성 모낭염 경보',
        metricPill: '두피 습열(濕熱) 독소 · 염증성 탈모 신호',
        title: "긁을수록 번지는 '두피 홍반·각질·모낭염', 방치하면 탈모로 이어집니다",
        sub: '만성 두피 염증은 모낭 뿌리를 직접 녹여 영구적인 염증성 탈모를 유발합니다.',
        caption: '[지루성두피염 임상 노트] 상체로 치솟는 열독과 피지 과잉이 결합된 두피 습열(濕熱)을 끄지 않으면 염증과 탈모가 반복됩니다.',
        frames: [
          'detail_hair_thermography.jpg',
          'detail_hair_story3_boiling_pot_cooling.jpg?v=30cm2',
          'bareun_step3_scalp_hair_revival.jpg'
        ],
        thumbs: [
          { img: 'detail_hair_thermography.jpg', label: '두피 홍반·열독 스캔' },
          { img: 'detail_hair_story3_boiling_pot_cooling.jpg?v=30cm2', label: '습열 독소 청열 쿨링' },
          { img: 'bareun_step3_scalp_hair_revival.jpg', label: '모낭염 진정·장벽복원' }
        ],
        fx: 'thermal-cooling',
        durationSec: 6.4
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "바를 때만 가라앉고 끊으면 더 심해지는 '스테로이드 리바운드'의 덫",
        sub: '몸속에서 뿜어져 나오는 습열(濕熱)과 피지 과잉을 잡지 않으면 두피 장벽만 얇아집니다.',
        imgSrc: 'detail_hair_story2_cabinet_failure.jpg?v=30cm2'
      },
      {
        type: 'clean-image',
        title: "두피로 치솟는 '습열(濕熱) 독소'를 끄고 무너진 두피 면역장벽을 세웁니다",
        sub: '상체 열독과 소화기 습담을 함께 해독하여 피지 분비를 정상화하고 염증을 진정시킵니다.',
        imgSrc: 'detail_hair_story3_boiling_pot_cooling.jpg?v=30cm2'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "아빠 한의사가 직접 달이는 '청열해독 한약'과 두피 항염 약침",
        sub: '스테로이드 없이 천연 생약 성분의 항염 약침과 맞춤 한약으로 맑고 깨끗한 두피를 되찾습니다.',
        imgSrc: 'detail_hair_pharmacopuncture.jpg'
      },
      {
        type: 'clean-image',
        title: "실제 학술 논문으로 검증된 '두피 항염·장벽 복원 & 모근 보호'",
        sub: '붉은 홍반과 가려움에서 벗어나 깨끗한 두피와 건강한 모발을 동시에 지킵니다.',
        imgSrc: 'bareun_step3_scalp_hair_revival.jpg',
        sciStats: [
          { num: '국제 약리학술지(Front Pharmacol) 검증', label: '청열해독 생약 추출물의 두피 염증 인자(IL-1β·TNF-α) 억제 및 모낭염 완화 입증', width: '96%' },
          { num: '피부과학 학술지(Exp Dermatol) 등재', label: '피지 분비 정상화 및 두피 표피 장벽(Filaggrin) 복원으로 재발 방지 검증', width: '95%' }
        ]
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=cervical',
      part: 'cervical',
      partBadge: '경추 · 두피열독 · 피지염증 인체모형',
      eyebrow: 'FINAL CARD · HUMAN BODY MODEL SHOWROOM',
      title: '인체모형으로 내 두피열독·지루성두피염 연결하기',
      desc: '인체모형에서 상체 열독·장내 습열과 지루성두피염의 상관관계 및 학술 검증 치료법을 확인하세요.',
      bg: 'illust_cervical_hairloss.jpg'
    },
    nextClinic: {
      href: 'gongjindan.html',
      keyword: '황제공진단 궁금해?',
      eyebrow: 'NEXT STORY · 황제공진단 클리닉',
      title: '바른 황제공진단',
      desc: '학술 논문으로 뇌신경 보호와 만성피로 개선 기전이 입증된 식약처 인증 정품 사향 공진단입니다.',
      bg: 'detail_gongjindan_story5_morning_vitality.jpg?v=uniq1',
      caption: '[다음 클리닉 · 황제공진단] 학술 논문으로 검증된 식약처 정품 사향 황제공진단 스토리로 이동합니다.'
    }
  },

  // ==========================================================================
  // 바른 황제공진단 (gongjindan.html) — [학술 논문 검수 기반 뇌·심장 기혈 복원 처방]
  // ==========================================================================
  {
    file: 'gongjindan.html',
    wpFile: 'wordpress-gongjindan.html',
    tabIdx: 5,
    theme: {
      bgDark: '#14110E',
      bgPanel: 'rgba(20, 17, 14, 0.94)',
      accent: '#D4AF37',
      accentLight: '#FDE68A',
      secondary: '#F59E0B',
      glowA: 'rgba(212, 175, 55, 0.14)',
      glowB: 'rgba(245, 158, 11, 0.09)'
    },
    meta: {
      eyebrow: 'EMPEROR GONGJINDAN · 4대 명품 약재 성분 기반 13대 적응증 학술 논문 검증',
      title: '바른 황제공진단',
      subtitleEn: 'CITES-Certified Musk, Deer Antler, Angelica & Cornus — 13 Evidence-Based Indications',
      desc: [
        '식약처 CITES 인증 천연 사향(L-Muscone)·러시아산 원용 분골 녹용(IGF-1·강글리오사이드)·참당귀(데커신)·산수유(로가닌·코르누사이드) 4대 핵심 성분의 SCI급 학술 논문 연구를 바탕으로, (1)항피부노화(연예인 복용) (2)치매·뇌출혈 (3)퇴행성관절염 (4)심혈관질환 (5)면역피로 (6)자궁불임 (7)정력강화 (8)간 보호 (9)기억력저하 (10)만성스트레스 (11)불안증후군 (12)암 후유증 (13)수험생 집중력까지 체질별 맞춤 처방합니다.'
      ],
      ctaNudge: '📝 체크하신 증상과 복용 목적을 원장님께 먼저 보내고 1:1 맞춤 공진단 처방 상담을 받습니다.',
      ctaText: '내 증상에 맞는 정품 황제공진단 처방 상담하기',
      reserveProgram: '황제공진단·기력보강 클리닉',
      checklistTitle: '황제공진단 13대 적응증 자가 진단 체크리스트',
      checklistItems: [
        '[면역피로 · 간 보호 · 암 후유증] 만성 면역피로, 잦은 음주·과로로 인한 간 피로, 또는 큰 수술·항암 후유증 회복이 필요하다.',
        '[치매·뇌출혈 · 심혈관질환] 뇌혈관(치매·뇌출혈 후유증) 및 심혈관 순환을 지키고 손발 저림·흉부 답답함을 예방하고 싶다.',
        '[기억력저하 · 스트레스 · 불안 · 수험생] 기억력 감퇴, 만성스트레스·불안증후군, 또는 중요한 시험을 앞둔 수험생 체력·집중력이 절실하다.',
        '[항피부노화(연예인 관리) · 퇴행성관절염] 푸석해진 피부 탄력·안색 노화를 되돌리거나 퇴행성 관절 염증과 뼈·연골 약화가 고민이다.',
        '[자궁불임(난임) · 남성 정력강화] 여성 자궁 냉증·난임 착상 준비, 또는 남성 정력 저하와 갱년기 호르몬 활력 복원이 필요하다.'
      ],
      doctorAdvice: {
        caution: '기력·면역 저하 주의',
        severe: '전신 기능 고갈 심각'
      }
    },
    plates: [
      {
        type: 'motion-story',
        fullscreen: true,
        indexPill: '01 · 면역피로 · 간 보호 · 암 후유증 회복',
        metricPill: 'NK 면역세포·조혈 ▲ · 간세포 보호(AST/ALT) ▲',
        title: "단순 피로회복을 넘어 '면역피로 · 간 보호 · 암 후유증'까지 — '특허' 받은 황제공진단",
        sub: 'NK 면역세포 활성 및 항암·방사선 치료 후 저하된 골수 조혈 기능 회복(암 후유증 완화)을 돕고, 간 기능(AST/ALT)을 보호',
        caption: 'NK 면역세포 활성 및 항암·방사선 치료 후 저하된 골수 조혈 기능 회복(암 후유증 완화)을 돕고, 간 기능(AST/ALT)을 보호',
        frames: [
          'gongjindan_minimal_card1_vitality_core_a.jpg',
          'gongjindan_minimal_card1_vitality_core_b.jpg',
          'gongjindan_minimal_card1_vitality_core_c.jpg'
        ],
        fx: 'battery-1pct-warning-fx',
        durationSec: 6.0
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "'치매 · 뇌출혈 질환' 신경 보호부터 '심혈관질환' 예방까지 — 막힌 혈관을 여는 정품 사향(L-Muscone)",
        sub: '정품사향은 뇌혈관장벽(BBB)을 직접 투과하여 뇌출혈·뇌허혈 후 신경세포 사멸과 치매 원인 단백질 독성을 억제하며, 관상동맥 확장 및 심근 허혈(심혈관질환)을 보호합니다.',
        caption: '정품사향은 뇌혈관장벽(BBB)을 직접 투과하여 뇌출혈·뇌허혈 후 신경세포 사멸과 치매 원인 단백질 독성을 억제하며, 관상동맥 확장 및 심근 허혈(심혈관질환)을 보호합니다.',
        imgSrc: 'detail_gongjindan_story2_bottomless_glass.jpg?v=brainheart1'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        imgSrc: 'gongjindan_minimal_card3_circulation_a.jpg?v=celeb4',
        title: "왜 연예인들이 공진단을 복용할까? 비결 '피부 주름 노화 회복'",
        sub: '밤샘 촬영과 조명 노출이 잦은 연예인들이 공진단을 즐겨 복용하는 이유는 피부 콜라겐 손상을 막아 피부 탄력과 안색을 밝게 지켜주기 때문입니다.',
        caption: '밤샘 촬영과 조명 노출이 잦은 연예인들이 공진단을 즐겨 복용하는 이유는 피부 콜라겐 손상을 막아 피부 탄력과 안색을 밝게 지켜주기 때문입니다.'
      },
      {
        type: 'runway-ba-scan',
        fullscreen: true,
        beforeImg: 'gongjindan_minimal_card4_ba_before.jpg?v=couple2',
        afterImg: 'gongjindan_minimal_card4_ba_after.jpg?v=couple2',
        title: "여성 '자궁불임(난임) 착상' 강화 & 남성 '정자강화 · 호르몬 활력' 완성",
        sub: '아내의 아랫배 혈류를 열어 수정란이 편안히 뿌리내릴 따뜻한 자궁 환경을 만들고, 남편의 활력 호르몬과 순환력을 힘있게 깨웁니다. 부부의 건강한 임신 준비와 지친 생식 기력을 속부터 균형 있게 함께 채워줍니다.',
        caption: '아내의 아랫배 혈류를 열어 수정란이 편안히 뿌리내릴 따뜻한 자궁 환경을 만들고, 남편의 활력 호르몬과 순환력을 힘있게 깨웁니다. 부부의 건강한 임신 준비와 지친 생식 기력을 속부터 균형 있게 함께 채워줍니다.'
      },
      {
        type: 'diet-single-stage',
        stage: 1,
        fullscreen: true,
        imgSrc: 'gongjindan_minimal_card5_stage1_brain_calm.jpg?v=student2',
        title: "'기억력저하 · 스트레스 · 불안증후군' 케어와 '수험생' 고도 집중력 향상",
        sub: '공진단은 뇌 해마의 신경을 활성화하여 장기 기억력과 깊은 집중력을 탄탄하게 끌어올립니다. 과도한 스트레스 호르몬을 낮추고 긴장된 신경을 안정시켜, 시험 불안을 덜고 최상의 두뇌 컨디션을 지켜줍니다.',
        caption: '공진단은 뇌 해마의 신경을 활성화하여 장기 기억력과 깊은 집중력을 탄탄하게 끌어올립니다. 과도한 스트레스 호르몬을 낮추고 긴장된 신경을 안정시켜, 시험 불안을 덜고 최상의 두뇌 컨디션을 지켜줍니다.'
      },
      {
        type: 'gongjindan-panorama-archive',
        fullscreen: true,
        stepLabel: 'ARCHIVE PANORAMA · 황제공진단 공식 브로슈어 10대 화보 파노라마',
        title: "한눈에 넘겨보는 '바른 황제공진단' 특허·성분·성적서 파노라마 아카이브",
        sub: '제조특허 제10-1744704호부터 사향 씨알 단면, 러시아산 원용 분골, 유해물질 0ppm 성적서, 황실 자개함까지 꽉 찬 화면으로 넘겨보세요.',
        caption: '[황제공진단 파노라마 아카이브] 공식 브로슈어 10장(P.01~P.10)을 카드 전체 화면으로 생생하게 넘기며 확인하실 수 있습니다.'
      },
      {
        type: 'clean-video',
        fullscreen: true,
        fit: 'contain',
        hideText: true,
        indexPill: '',
        stepLabel: '',
        title: '',
        sub: '',
        caption: '[황제공진단 조제 과정 영상] 천연 사향·러시아 녹용 분골·참당귀·산수유를 원내에서 직접 정량 계량하고 수제 제환하는 실제 조제 영상입니다.',
        videoSrc: 'https://bareunhaniwon.com/wp-content/uploads/2026/10/%ED%99%A9%EC%A0%9C%EA%B3%B5%EC%A7%84%EB%8B%A8-%EC%A1%B0%EC%A0%9C-%EA%B3%BC%EC%A0%95-%EC%98%81%EC%83%81.mp4',
        poster: ''
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "시리고 닳아가는 무릎 — '퇴행성 관절 염증'을 끄고 '연골 · 뼈 재생'을 채우다",
        sub: '닳아버린 무릎 연골과 약해진 뼈를 촘촘히 보강하여 관절의 기초 체력을 단단히 세웁니다. 관절을 갉아먹는 염증과 통증을 다스려, 계단을 오르내리거나 걸을 때 가볍고 편안한 움직임을 되찾아줍니다.',
        caption: '닳아버린 무릎 연골과 약해진 뼈를 촘촘히 보강하여 관절의 기초 체력을 단단히 세웁니다. 관절을 갉아먹는 염증과 통증을 다스려, 계단을 오르내리거나 걸을 때 가볍고 편안한 움직임을 되찾아줍니다.',
        imgSrc: 'gongjindan_minimal_card8_vitality_finale.jpg?v=cartilage1'
      },
      {
        type: 'motion-story',
        fullscreen: true,
        hideTopBar: true,
        title: "지친 우리 가족 — '건강을 선물하세요'",
        sub: '잠을 자도 몸이 천근만근 무거운 아침 피로, 중요한 회의와 시험을 앞두고 머리가 멍해지는 집중력 저하, 몰라보게 기력이 쇠약해진 부모님 건강까지 — 바닥난 원기로 가장 막막하고 곤란한 순간입니다.',
        caption: '잠을 자도 몸이 천근만근 무거운 아침 피로, 중요한 회의와 시험을 앞두고 머리가 멍해지는 집중력 저하, 몰라보게 기력이 쇠약해진 부모님 건강까지 — 바닥난 원기로 가장 막막하고 곤란한 순간입니다.',
        frames: [
          'gongjindan_minimal_card9_trouble_3_parents.jpg?v=card9f1',
          'gongjindan_minimal_card9_trouble_2_brainfog.jpg?v=card9f2',
          'gongjindan_card9_frame3_pov_gift.jpg?v=card9f3'
        ],
        fx: 'sunlight-bokeh',
        durationSec: 6.6
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=gongjindan',
      part: 'gongjindan',
      useOur3DBodyModel: true,
      honeyTipLabel: '공진단 꿀팁',
      partBadge: '13대 적응증 · 4대 약재 논문 인체모형',
      eyebrow: '3D HUMAN BODY MODEL · 13 INDICATIONS & INGREDIENT RESEARCH WAREHOUSE',
      title: "목적별 약효를 200% 끌어올리는 '황제공진단 맞춤 복용 꿀팁'",
      desc: '항피부노화·수험생·치매뇌출혈·심혈관·관절염·간보호·난임·정력·암후유증 등 복용 목적에 따라 약효 흡수율을 극대화하는 대표원장 실전 가이드입니다.',
      bg: 'illust_gongjindan_heart_brain.jpg',
      extraInfoItems: [
        {
          badge: '꿀팁 01 · 연예인 항피부노화 & 수험생·기억력 복용법',
          title: '아침 기상 직후 공복 미온수 복용 (시험·촬영 전에는 1시간 전)',
          desc: '콜라겐 합성과 해마 뇌신경성장인자(BDNF) 활성화를 위해 아침 공복에 복용하시고, 수험생 시험이나 중요한 촬영·발표 날에는 시작 1시간 전에 추가 복용하시면 집중력과 안색이 살아납니다.'
        },
        {
          badge: '꿀팁 02 · 치매·뇌출혈·심혈관·불안·스트레스 개규 흡수법',
          title: '바로 삼키지 말고 1~2분간 입안에서 천천히 녹여 향 머금기',
          desc: '사향의 L-무스콘 성분은 구강 설하 점막과 후각 신경을 통해 뇌혈관장벽(BBB)과 관상동맥으로 가장 빠르게 전달되므로 오래 씹어 향을 충분히 머금으세요.'
        },
        {
          badge: '꿀팁 03 · 간 보호·암 후유증·면역피로·퇴행성관절염 맞춤 수칙',
          title: '약효 중화 식품(녹두·숙주·찬물) 차단 & 체온 유지',
          desc: '항암 후 조혈·면역 회복이나 간 해독, 퇴행성 관절 염증 치료 중에는 녹두·숙주나물·알코올·찬 음료를 피하시고 따뜻한 미온수와 함께 복용하세요.'
        },
        {
          badge: '꿀팁 04 · 자궁불임(난임 착상) & 남성 정력강화 시너지 루틴',
          title: '저녁 족욕·하복부 보온 병행 & 서늘한 상온 밀폐 보관',
          desc: '당귀·녹용·산수유의 자궁내막 혈류 및 남성 호르몬(테스토스테론) 활성 효과를 높이려면 하복부를 따뜻하게 유지하시고, 공진단은 냉동 대신 서늘한 상온에 밀폐 보관하세요.'
        }
      ]
    },
    nextClinic: {
      href: 'prostate.html',
      keyword: '전립선 · 야간뇨 궁금해?',
      eyebrow: 'NEXT STORY · 전립선 · 남성활력 클리닉',
      title: '바른 전립선 · 남성활력',
      desc: '학술 논문으로 검증된 전립선 울혈 감압 및 신장·방광 온양 치료로 시원한 배뇨와 숙면을 되찾아 드립니다.',
      bg: 'illust_prostate_care.jpg',
      caption: '[다음 클리닉 · 전립선 클리닉] 학술 논문으로 검증된 전립선 감압 치료로 배뇨와 활력을 되찾는 스토리로 이동합니다.'
    }
  },

  // ==========================================================================
  // 바른 전립선 · 남성활력 (prostate.html) — [학술 논문 검수 기반 전립선·배뇨 치료]
  // ==========================================================================
  {
    file: 'prostate.html',
    wpFile: 'wordpress-prostate.html',
    tabIdx: 6,
    theme: {
      bgDark: '#171310',
      bgPanel: 'rgba(23, 19, 16, 0.96)',
      accent: '#C89B5B',
      accentLight: '#F5E1C0',
      secondary: '#2D5A43',
      glowA: 'rgba(200, 155, 91, 0.12)',
      glowB: 'rgba(45, 90, 67, 0.08)'
    },
    meta: {
      eyebrow: 'PROSTATE & URINARY CLINIC · 학술 논문 검증 전립선·남성활력',
      title: '바른 전립선 · 남성활력',
      subtitleEn: 'Evidence-Based Prostate Decongestion, Bladder Control & Male Vitality',
      desc: [
        '전립선 울혈 압박으로 부어오른 조직을 감압하고 차가운 방광과 신장 원기를 따뜻하게 데워 시원한 배뇨와 남성 활력을 되찾아 드립니다. 국제 비뇨의학 학술 논문을 정밀 검수하여 재발 없는 근본 치료를 시행합니다.'
      ],
      ctaNudge: '📝 체크하신 전립선·배뇨 증상을 바탕으로 원장님과 1:1 프라이빗 상담을 받습니다.',
      ctaText: '내 전립선·배뇨 상태 원장님과 프라이빗 상담하기',
      reserveProgram: '바른 남성 · 전립선 · 배뇨활력 클리닉',
      checklistTitle: '빈뇨 · 야간뇨 · 만성 전립선 자가 진단 체크리스트',
      checklistItems: [
        '[잔뇨감·세뇨] 소변 줄기가 가늘어지고 화장실을 다녀와도 시원하지 않고 잔뇨가 남는다.',
        '[야간뇨·수면분절] 밤에 소변 때문에 1~2회 이상 깨어나 아침까지 깊은 숙면을 취하기 어렵다.',
        '[빈뇨·절박뇨] 소변이 자주 마렵거나 한 번 요의가 느껴지면 참기가 힘들다.',
        '[만성 골반통증] 항생제를 먹어도 회음부·고환·아랫배가 묵직하고 뻐근하다.',
        '[남성 발기 저하] 배뇨 불편감과 함께 만성 피로 및 하체·남성 활력 저하가 느껴진다.'
      ],
      doctorAdvice: {
        caution: '전립선장애 주의',
        severe: '전립선장애 심각'
      }
    },
    plates: [
      {
        type: 'motion-story',
        fullscreen: true,
        indexPill: 'CORE MOTION · 바른 전립선 · 남성활력',
        metricPill: '전립선 울혈 감압 ▲ · 방광 저장력 & 남성 활력 ▲',
        title: "부어오른 전립선 압박을 풀고 방광과 남성 활력을 깨우는 근본 치료 — '바른 전립선 · 남성활력'",
        sub: '항생제로도 반복되는 골반 울혈과 전립선 비대 압박을 근본적으로 감압하고, 차갑게 식은 방광과 신장 원기(腎陽)를 따뜻하게 채워 시원한 배뇨와 통잠을 되찾아 드립니다.',
        caption: '[전립선·남성활력 핵심 원리] 전립선 울혈 감압과 보신온양(방광·신장 원기 강화)으로 배뇨 기능과 남성 활력을 동시에 복원합니다.',
        frames: [
          'prostate_minimal_card1_core_relief_a.jpg',
          'prostate_minimal_card1_core_relief_b.jpg',
          'prostate_minimal_card1_core_relief_c.jpg'
        ],
        fx: 'prostate-pressure-pulse-fx',
        durationSec: 6.0
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "항생제·배뇨약만으로는 '굳어버린 골반 울혈과 약해진 방광'을 해결하지 못합니다",
        sub: '만성 전립선염과 배뇨 장애의 대다수는 세균이 아닌 골반 근육 긴장과 하초 혈류 정체(비세균성 울혈)가 원인입니다. 막힌 골반 혈류를 열어야 재발의 고리가 끊어집니다.',
        caption: '[재발 단절 핵심] 일시적인 증상 억제가 아니라 골반 울혈을 풀고 방광 저장력을 회복하는 근본 치료가 핵심입니다.',
        imgSrc: 'prostate_minimal_card2_antibiotic_limit.jpg'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        imgSrc: 'prostate_minimal_card3_decongestion_a.jpg?v=ur1',
        title: "방광 압박 & 참을 수 없는 소변 — '걱정 없이 어디서든 편하게'",
        sub: '오래 앉아 굳어버린 전립선의 정체된 어혈·습담을 심부 온열 순환으로 묵직하고 뻐근하던 하복부를 상쾌하게 변화시킵니다.',
        caption: '[방광 압박 해소 & 쾌뇨 순환] 정체된 전립선 어혈·습담을 심부 온열 순환으로 풀어 묵직하고 뻐근하던 하복부를 상쾌하게 변화시킵니다.'
      },
      {
        type: 'runway-ba-scan',
        fullscreen: true,
        beforeImg: 'prostate_minimal_card4_ba_before.jpg?v=stream1',
        afterImg: 'prostate_minimal_card4_ba_after.jpg?v=stream1',
        title: "전립선 부종 잔뇨감 & 방광압박으로 요실금 — '시원한 쾌뇨'",
        sub: '부어오른 전립선 조직의 압력을 낮춰 좁아진 요도 길을 시원하게 넓혀주고, 차갑고 예민해진 방광 괄약근을 보강하여 밤새 깨지 않는 깊은 숙면을 되찾아 드립니다.',
        caption: '[전립선 감압 & 시원한 쾌뇨] 약해진 물줄기·잔뇨감과 방광 압박을 해소하여 시원한 쾌뇨와 깊은 숙면을 완성합니다.'
      },
      {
        type: 'diet-single-stage',
        stage: 1,
        fullscreen: true,
        imgSrc: 'prostate_minimal_card5_stage1_bladder_calm.jpg',
        title: "과민성 방광 신경 안정 & 야간뇨 차단 — '예민한 배뇨 신경 진정과 아침까지 이어지는 깊은 숙면'",
        sub: '조금만 소변이 차도 요의를 느끼는 과민성 방광 자율신경 신호를 안정시키고 항이뇨·수면 리듬을 회복시켜, 화장실 걱정 없는 편안한 밤과 일상을 만들어 드립니다.',
        caption: '[방광 자율신경 안정 & 통잠 회복] 과민해진 방광 신경을 진정시켜 빈뇨·절박뇨·야간뇨를 근본적으로 줄여줍니다.'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "회음부 신경을 누르는 골반 틀어짐까지 바로잡는 — '골반 추나 & 전립선 약침'",
        sub: '전립선과 방광을 둘러싼 골반·천장관절의 구조적 비대칭을 대표원장 수기 추나로 정밀 교정하고, 고농축 정제 약침으로 하초 심부 혈류와 괄약근 탄력을 빠르게 깨웁니다.',
        caption: '[골반 추나 & 전립선 약침] 골반 구조 교정과 전립선 약침 치료를 병행하여 만성 골반통과 배뇨 장애를 입체적으로 다스립니다.',
        imgSrc: 'prostate_minimal_card6_pelvic_chuna_care.jpg?v=noface2'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "남성호르몬 및 원기를 채우는 — '대표원장 1:1 프라이빗 진맥 & 정력 맞춤 한약'",
        sub: '1:1 독립 진료실에서 정밀 맥진과 초음파 검사를 결합한 개인 체질 맞춤 한약을 처방합니다.',
        caption: '[1:1 프라이빗 진맥 & 정력 맞춤 한약] 정밀 맥진과 초음파 검사를 결합하여 개인 체질에 맞춘 한약을 처방합니다.',
        imgSrc: 'prostate_minimal_card7_pulse_custom_herb.jpg?v=noteapot1'
      },
      {
        type: 'clean-image',
        fullscreen: true,
        title: "국제 학술 논문 검수로 입증된 '시원한 배뇨 · 끊김 없는 통잠 · 당당한 남성 활력'",
        sub: '국제 비뇨의학 학술지에서 전립선 조직 감압과 하부요로증상 개선 기전이 입증된 한방 치료로, 밤잠 설치던 피로를 걷어내고 아침의 당당한 활력을 되찾습니다.',
        caption: '[배뇨 & 남성 활력 관리] 국제 학술지(Urology, Phytomedicine) 연구를 참고한 전립선 감압·온양 치료로 편안한 수면과 남성 활력 회복을 돕습니다.',
        imgSrc: 'prostate_minimal_card8_vitality_finale.jpg'
      },
      {
        type: 'motion-story',
        fullscreen: true,
        hideTopBar: true,
        title: "젊을 때는 참아왔고, 나이가 드니 밤잠과 활력까지 무너진 일상 — '혼자 끙끙 앓기 가장 힘든 불편함'",
        sub: '새벽마다 서너 번 깨는 야간뇨, 운전·회의 중 급한 빈뇨, 묵직한 회음부 불편감과 활력 저하까지 — 누구에게도 쉽게 말하기 어려운 고민입니다.',
        caption: '[남성 갱년기 & 배뇨 장애로 곤란한 순간] 무력해진 활력 · 운전·회의 중 급한 빈뇨 · 새벽 야간뇨로 가장 답답하고 곤란한 순간입니다.',
        frames: [
          'prostate_minimal_card9_trouble_1_nocturia.jpg?v=c9v7',
          'prostate_minimal_card9_trouble_2_driving.jpg?v=c9v7',
          'prostate_minimal_card9_trouble_3_pelvicpain.jpg?v=c9v7'
        ],
        fx: 'sunlight-bokeh',
        durationSec: 6.6
      }
    ],
    bodyModelCard: {
      href: 'body-explorer.html?part=prostate',
      part: 'prostate',
      useOur3DBodyModel: true,
      honeyTipLabel: '전립선 꿀팁',
      partBadge: '전립선 · 방광 · 골반 인체모형',
      eyebrow: '3D HUMAN BODY MODEL · PROSTATE HONEY-TIP WAREHOUSE',
      title: "알아두면 배뇨와 활력이 달라지는 '전립선 꿀팁 창고'",
      desc: '전립선 울혈을 줄이고 방광 저장력과 하체 남성 활력을 높이는 대표원장 실전 생활 꿀팁입니다.',
      bg: 'illust_prostate_care.jpg',
      extraInfoItems: [
        {
          badge: '꿀팁 01 · 온수 좌욕 10분 루틴',
          title: '매일 저녁 40°C 따뜻한 좌욕으로 골반 울혈 풀기',
          desc: '따뜻한 온수 좌욕은 굳어진 골반저 근육과 전립선 주위 괄약근을 이완시켜 회음부 통증과 잔뇨감을 빠르게 줄여줍니다.'
        },
        {
          badge: '꿀팁 02 · 야간뇨 예방 수분 조절',
          title: '취침 3시간 전 수분·카페인·알코올 섭취 줄이기',
          desc: '저녁 늦은 시간의 커피·맥주·차가운 음료는 방광 점막을 자극하고 야간뇨를 악화시키므로 취침 전에는 입만 가볍게 적시세요.'
        },
        {
          badge: '꿀팁 03 · 50분마다 골반 감압 스트레칭',
          title: '오래 앉아 있을 때 50분마다 일어나 골반 순환 깨우기',
          desc: '장시간 착석은 회음부와 전립선 혈관을 직접 압박하므로 1시간마다 자리에서 일어나 가벼운 스쿼트와 골반 스트레칭을 해주세요.'
        },
        {
          badge: '꿀팁 04 · 전립선 항산화 식단',
          title: '익힌 토마토(라이코펜)·호박씨·마늘·산수유 챙기기',
          desc: '올리브유에 살짝 익힌 토마토의 라이코펜과 아연이 풍부한 음식은 전립선 염증을 낮추고 남성 호르몬과 활력 회복을 돕습니다.'
        }
      ]
    },
    nextClinic: {
      href: 'director.html',
      keyword: '대표원장 진료철학 궁금해?',
      eyebrow: 'FIRST STORY · 안정위 대표원장',
      title: '안정위 대표원장 철학',
      desc: '모든 클리닉의 정밀 맥진과 학술 논문 기반 처방을 직접 책임지는 안정위 대표원장 스토리입니다.',
      bg: 'detail_director_consult.jpg?v=uniq1',
      caption: '[처음 클리닉 · 대표원장] 모든 클리닉의 진단과 처방을 직접 책임지는 안정위 대표원장 스토리로 이동합니다.'
    }
  }
];

const NAV_TABS = [
  { href: 'director.html', label: '원장 철학' },
  { href: 'chuna.html', label: '바른 추나' },
  { href: 'growth.html', label: '소아 성장' },
  { href: 'diet-zero.html', label: '바른 다이어트' },
  { href: 'hairloss.html', label: '바른 탈모' },
  { href: 'gongjindan.html', label: '황제공진단' },
  { href: 'prostate.html', label: '전립선 활력' }
];

function buildPageHtml(page) {
  const navHtml = NAV_TABS.map((t, i) => {
    const isHairTab = t.href === 'hairloss.html';
    const clickAttr = isHairTab ? ' onclick="if(window.openDetailHairlossModal){event.preventDefault();window.openDetailHairlossModal();}"' : '';
    return `<a class="clinic-tab${i === page.tabIdx ? ' active' : ''}" href="${t.href}"${clickAttr}>${t.label}${isHairTab ? ' ▾' : ''}</a>`;
  }).join('\n        ');

  const hairlossSubTypes = [
    { key: 'male', num: '01', label: '남성탈모', sub: 'M자·정수리·두피열', href: 'hairloss-male.html' },
    { key: 'alopecia', num: '02', label: '원형탈모', sub: '자가면역·스트레스', href: 'hairloss-alopecia.html' },
    { key: 'female', num: '03', label: '여성탈모', sub: '가르마·산후·갱년기', href: 'hairloss-female.html' },
    { key: 'seborrheic', num: '04', label: '지루성두피염', sub: '열독·모낭염·각질', href: 'hairloss-seborrheic.html' }
  ];

  const hairlossSubSwitcherHtml = page.tabIdx === 4 ? `
        <!-- 4-TYPE HAIRLOSS SUBTYPE SWITCHER BAR -->
        <div class="hairloss-subtype-switcher" role="navigation" aria-label="4대 탈모 유형 상세페이지 전환">
          <div class="hairloss-subtype-head">
            <span class="hairloss-subtype-title">✦ 바른 탈모 · 4가지 유형별 상세페이지 선택</span>
            <button type="button" class="hairloss-subtype-modal-btn" onclick="window.openDetailHairlossModal()">⊞ 4대 유형 한눈에 비교</button>
          </div>
          <div class="hairloss-subtype-grid">
            ${hairlossSubTypes.map(st => `
            <a href="${st.href}" class="hairloss-subtype-tab${page.hairlossSubType === st.key ? ' active' : ''}">
              <span class="hst-top"><span class="hst-num">${st.num}</span><strong class="hst-label">${st.label}</strong></span>
              <span class="hst-sub">${st.sub}</span>
            </a>`).join('')}
          </div>
        </div>` : '';

  const resolvedPageSlug = String(page.slug || String(page.file || '').replace(/\.html$/i, '')).trim().toLowerCase();
  function getReassuranceLine2(slug) {
    const s = String(slug || '').toLowerCase();
    if (['chuna', 'chuna-yakchim', 'traffic-accident', 'knee-joint', 'tmj-asymmetry', 'ultrasound-yakchim'].includes(s)) {
      return '✓ 건보 추나요법(연 20회) · 교통사고 자동차보험 본인부담금 0원 기준 안내';
    }
    if (s === 'hairloss' || s.startsWith('hairloss-')) {
      return '✓ 200배 고배율 두피 확대경 · 적외선 체열(DITI)로 두피열·모낭 정밀 확인';
    }
    if (s === 'prostate') {
      return '✓ 체열(DITI)·자율신경(HRV)·맥진으로 배뇨·골반 울혈 원인 정밀 확인';
    }
    if (s === 'growth') {
      return '✓ 방사선 0 무방사선 초음파 성장판 참고 평가 · 체성분(인바디) 정밀 확인';
    }
    if (s === 'diet-zero') {
      return '✓ 복용 전 원내 간수치(AST·ALT) · 인바디 체성분 안전 점검 우선 시행';
    }
    if (s === 'gongjindan') {
      return '✓ 식약처 CITES 인증 정품 사향 · 원내 직접 제환 및 맞춤 상담';
    }
    return '✓ 9대 과학 정밀검진 기반 원인 분석 · 식약처 GMP 인증 원내 직탕';
  }
  const coreTrustBlockHtml = (resolvedPageSlug && resolvedPageSlug !== 'home') ? `
        <div class="detail-core-trust-bundle">
          <div class="detail-top-trust-strip">
            <span>대전 비래동 1:1 프라이빗 · 토/공휴일 14시 · 무료주차 · </span>
            <a href="https://m.place.naver.com/hospital/70885113/review/visitor" target="_blank" rel="noopener noreferrer">네이버 플레이스 리뷰 1,784건(방문자 804) 보기 ↗</a>
          </div>
          <ul class="detail-first-visit-reassurance" aria-label="초진 안심 안내">
            <li>✓ 검사·상담만 먼저 확인 가능 (치료·한약 처방 강요 없음)</li>
            <li>${getReassuranceLine2(resolvedPageSlug)}</li>
            <li>✓ 안정위 대표원장 처음부터 끝까지 1:1 프라이빗 단독 진료</li>
          </ul>
        </div>` : '';

  const descHtml = page.meta.desc.map(p => `<p>${p}</p>`).join('\n          ');

  const checklistHtml = page.meta.checklistItems.map((item, idx) => `
            <label class="empathy-check-item" data-idx="${idx}">
              <input type="checkbox" class="empathy-check-input" value="${item.replace(/"/g, '&quot;')}">
              <span class="empathy-check-box">
                <svg viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7.2L5.6 10.3L11.5 3.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
              <span class="empathy-check-text">${item}</span>
            </label>`).join('');

  const extraLinkHtml = (page.meta.extraLink && page.meta.extraLink.text) ? `
        <a href="${page.meta.extraLink.href || 'body-explorer.html'}" class="extra-detail-link">${page.meta.extraLink.text}</a>` : '';

  const cardStyle = Object.assign({
    layout: 'sample-a',
    showTitle: true,
    showBody: true,
    showStepBadge: false,
    showPillars: false,
    showTags: false,
    showNumBadge: true,
    showExamHud: false,
    panelPreset: 'espresso-gold',
    bgTop: '#1b1815',
    bgBot: '#13110f',
    borderColor: 'rgba(197, 160, 89, 0.44)',
    dividerColor: 'rgba(212, 175, 55, 0.36)',
    titleColor: '#fdfbf7',
    hlColor: '#f5d36c',
    bodyColor: 'rgba(245, 240, 232, 0.84)',
    titleSize: 'md',
    bodySize: 'md'
  }, page.cardStyle || {});

  const titleSizeCss = cardStyle.titleSize === 'sm'
    ? '1.16rem'
    : (cardStyle.titleSize === 'lg' ? 'clamp(1.42rem, 1.9vw, 1.76rem)' : 'clamp(1.24rem, 1.62vw, 1.52rem)');
  const bodySizeCss = cardStyle.bodySize === 'sm'
    ? '0.84rem'
    : (cardStyle.bodySize === 'lg' ? '1.01rem' : '0.92rem');

  const formatTitleEmphasis = (t) => String(t || '').replace(/'([^']+)'/g, "<span class=\"title-key-em hl-gold\">'$1'</span>");

  function buildCardHeadlineHtml(p) {
    if (p.titlePrefix || p.titleHighlight || p.titleSuffix) {
      const pre = String(p.titlePrefix || '');
      const hi = p.titleHighlight ? `<span class="title-key-em hl-gold">${p.titleHighlight}</span>` : '';
      const suf = String(p.titleSuffix || '');
      return `${pre}${hi}${suf}`;
    }
    return formatTitleEmphasis(p.title);
  }

  function renderEditorialTextZone(p) {
    if (p.hideText) return '';
    const showStep = (typeof p.showStepBadge === 'boolean') ? p.showStepBadge : Boolean(cardStyle.showStepBadge);
    const showTit = (typeof p.showTitle === 'boolean') ? p.showTitle : (cardStyle.showTitle !== false);
    const showBod = (typeof p.showBody === 'boolean') ? p.showBody : (cardStyle.showBody !== false);
    const showPil = (typeof p.showPillars === 'boolean') ? p.showPillars : Boolean(cardStyle.showPillars);
    const showTag = (typeof p.showTags === 'boolean') ? p.showTags : Boolean(cardStyle.showTags);

    const headlineHtml = buildCardHeadlineHtml(p);
    const bodyText = String(p.sub || '').trim();
    const stepText = String(p.stepLabel || '').trim();
    const pillarsList = Array.isArray(p.pillars) ? p.pillars.filter(x => x && (x.title || x.desc)) : [];
    const rawTags = (Array.isArray(p.tags) && p.tags.length) ? p.tags : (Array.isArray(p.cleanTags) ? p.cleanTags : []);
    const tagsList = rawTags.map(t => String(t || '').trim()).filter(Boolean);

    const hasStep = showStep && Boolean(stepText);
    const hasTitle = showTit && Boolean(headlineHtml.trim());
    const hasBody = showBod && Boolean(bodyText);
    const hasPillars = showPil && pillarsList.length > 0;
    const hasTags = showTag && tagsList.length > 0;

    if (!hasStep && !hasTitle && !hasBody && !hasPillars && !hasTags) return '';

    const stepHtml = hasStep ? `
            <div class="editorial-top-meta">
              <span class="editorial-category">${stepText}</span>
            </div>` : '';

    const titleHtml = hasTitle ? `
            <h2 class="editorial-headline" itemprop="headline">${headlineHtml}</h2>` : '';

    const bodyHtml = hasBody ? `
            <p class="editorial-body-copy" itemprop="description">${bodyText}</p>` : '';

    const pillarsHtml = hasPillars ? `
            <div class="clinical-pillars">
              ${pillarsList.map((pl, pIdx) => `
              <div class="pillar-item">
                <span class="pillar-num">${pl.num || String(pIdx + 1).padStart(2, '0')}${pl.badge ? ' · ' + pl.badge : ''}</span>
                <strong>${pl.title || ''}</strong>
                <span>${pl.desc || ''}</span>
              </div>`).join('')}
            </div>` : '';

    const tagsHtml = hasTags ? `
            <ul class="seo-keyword-footer" aria-label="핵심 진료 키워드">
              ${tagsList.map(tg => `<li>${tg.startsWith('#') ? tg : '#' + tg}</li>`).join('')}
            </ul>` : '';

    return `
          <div class="editorial-text-zone" onclick="event.stopPropagation();">${stepHtml}${titleHtml}${bodyHtml}${pillarsHtml}${tagsHtml}
          </div>`;
  }

  const activePlates = (page.plates || []).filter(p => p && p.enabled !== false);
  let baCardRenderedCount = 0;

  const platesHtml = activePlates.map((p, idx) => {
    const numStr = String(idx + 1).padStart(2, '0');
    const formattedTitle = buildCardHeadlineHtml(p);
    if (p.type === 'growth-son-main-hero') {
      const sonImg = p.imgSrc || p.mainImage || 'growth-director-son.png';
      const sonBadge = p.badge || 'MAIN RECORD · 대표원장 친아들 실제 성장 스토리';
      const sonEyebrow = p.letterEyebrow || "DIRECTOR'S HANDWRITTEN PLEDGE · 아빠의 마음으로 달인 성장한약";
      const sonLine1 = p.letterHeadlineLine1 || '"내 아이에게 먹이지 못할 약이라면,';
      const sonLine2 = p.letterHeadlineLine2 || '세상 어떤 아이에게도 처방하지 않습니다"';
      const sonParasHtml = (Array.isArray(p.letterParagraphs) && p.letterParagraphs.length > 0)
        ? `"${p.letterParagraphs.join('<br><br>\n                  ')}"`
        : `"아들의 키 성장은 저에게 단순한 진료가 아닌, 평생의 아버지이자 임상의로서의 가장 엄격한 약속이었습니다.<br><br>
                  잔병치레로 밥을 잘 먹지 못하고 또래보다 작고 여렸던 제 아들을 위해, 매일 새벽 탕전실에서 직접 최상급 러시아 원용 분골과 청정 약재를 선별해 정성껏 달여 먹였습니다.<br>
                  체질을 바로잡고 면역을 보강하며 꾸준히 관리한 끝에 <strong>몰라보게 든든하고 바른 체격으로 건강하게 성장</strong>했습니다. 내 아이가 마시는 탕약과 조금의 차이도 없이 동일한 최상급 청정 규격 한약재로 우리 아이들을 진료합니다."`;
      const sonChips = (Array.isArray(p.chips) && p.chips.length > 0) ? p.chips : [
        { label: '기초 면역 리셋', value: '비염 개선 · 소화 흡수 정상화' },
        { label: '성장 관리 적기', value: '최상급 원용 분골 · 연골 증식' },
        { label: '탄탄한 피지컬 완성', value: '성호르몬 균형 · 바른 골격 완성' }
      ];
      const sonSignPrefix = p.signPrefix || '아빠같은 한의사';
      const sonSignName = p.signName || '안 정 위';
      const sonSignSuffix = p.signSuffix || '대표원장 배상';
      const sonBlogText = p.blogBtnText || '📖 대표원장 아들 성장 스토리 원문 보러가기';
      const sonBlogUrl = p.blogUrl || 'https://blog.naver.com/wei0508/223437892490';
      return `
        <!-- PLATE ${numStr}: Director's Son Growth Enlarged Original Image Hero & Handwritten Pledge -->
        <article class="project-details-item is-growth-son-hero is-clean-plate${idx === 0 ? ' is-active-plate' : ''}" data-fullscreen>
          <span class="tiny-card-num-badge">${numStr}</span>
          <div class="plate-media-inner growth-son-hero-inner">
            <div class="motion-video-stage is-son-ambient-stage" data-frames="${sonImg}" data-duration="6.4" style="background:transparent; pointer-events:none; z-index:0;">
              <canvas class="plate-fx-canvas" data-fx="sunlight-bokeh"></canvas>
              <div class="motion-progress-track"><div class="motion-progress-fill"></div></div>
            </div>
            <div class="growth-son-hero-grid" style="position:relative; z-index:2;">
              <div class="son-growth-visual-col">
                <div class="son-original-frame">
                  <img
                    class="son-original-full-img"
                    src="${sonImg}"
                    onerror="this.onerror=null; this.src='growth-director-son-comparison.png';"
                    alt="바른한의원 안정위 대표원장 친아들 성장한약 복용 비교 원본 이미지"
                    draggable="false">
                </div>
                <div class="son-archival-caption-strip" aria-label="대표원장 친아들 3년 성장 기록 요약">
                  <div class="son-archival-steps">
                    <span class="son-archival-step">초등 5학년</span>
                    <span class="son-archival-arrow" aria-hidden="true">→</span>
                    <span class="son-archival-step">초등 6학년</span>
                    <span class="son-archival-arrow" aria-hidden="true">→</span>
                    <span class="son-archival-step is-final">중학 1학년</span>
                  </div>
                  <strong class="son-archival-title">초등 5학년 → 초등 6학년 → 중학 1학년 · 3년 성장 실사 기록</strong>
                  <span class="son-archival-sub">원내 직탕 동일 처방 · 무방사선 성장판 점검</span>
                </div>
              </div>

              <div class="father-letter-box" onclick="event.stopPropagation();">
                <div class="letter-top-hero-banner">
                  <span class="son-live-badge"><span class="son-live-dot"></span>${sonBadge}</span>
                  <h2 class="son-hero-main-title">${formattedTitle}</h2>
                  <p class="son-hero-main-sub">${p.sub || ''}</p>
                </div>

                <div class="letter-eyebrow">
                  <span class="letter-eyebrow-line"></span>
                  <span>${sonEyebrow}</span>
                </div>
                <h3 class="letter-headline">
                  ${sonLine1}<br>
                  <span>${sonLine2}</span>
                </h3>
                <div class="letter-handwriting">
                  ${sonParasHtml}
                </div>
                <div class="letter-milestone-row">
                  ${sonChips.map((ch, cIdx) => `
                  <div class="letter-milestone-chip${cIdx === sonChips.length - 1 ? ' is-accent' : ''}">
                    <span class="lm-label">${ch.label || ''}</span>
                    <strong class="lm-val">${ch.value || ''}</strong>
                  </div>`).join('')}
                </div>
                <div class="letter-sign-row">
                  <div class="letter-sign-info">
                    <div class="letter-sign-text">${sonSignPrefix} <span>${sonSignName}</span> ${sonSignSuffix}</div>
                    <a href="${sonBlogUrl}" target="_blank" rel="noopener" class="letter-blog-btn" onclick="event.stopPropagation();">
                      <span>${sonBlogText}</span>
                      <span>↗</span>
                    </a>
                  </div>
                  <div class="director-seal-stamp" aria-label="안정위 대표원장 직인">
                    <svg viewBox="0 0 64 64" width="48" height="48">
                      <rect x="4" y="4" width="56" height="56" rx="6" fill="none" stroke="#B83B2A" stroke-width="3.5"/>
                      <rect x="9" y="9" width="46" height="46" rx="3" fill="none" stroke="#B83B2A" stroke-width="1.2" stroke-dasharray="4 2"/>
                      <text x="32" y="28" text-anchor="middle" fill="#B83B2A" font-family="'Noto Serif KR', serif" font-weight="900" font-size="14">바른</text>
                      <text x="32" y="47" text-anchor="middle" fill="#B83B2A" font-family="'Noto Serif KR', serif" font-weight="900" font-size="14">正印</text>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>`;
    }

    if (p.type === 'gongjindan-panorama-archive') {
      const brochureArchive = (Array.isArray(p.brochureArchive) && p.brochureArchive.length > 0) ? p.brochureArchive : [
        { num: 1, code: 'P.01', tag: '국가 특허 등록', short: '01 특허공진단', title: '유효 성분 손실을 최소화하는 특허 공진단', desc: '특허 제10-1744704호 공식 등록 · 원목 자개함 & 99.9% 순금박 수제 제환', img: 'brochure/brochure1.jpg' },
        { num: 2, code: 'P.02', tag: '황실 비방의 역사', short: '02 700년 황실비방', title: '황제의 공진단, 왜 지금 우리에게 필요할까?', desc: '700년 전 원나라 황실 비방이 현대인의 극심한 만성 피로와 번아웃을 다스리는 비결', img: 'brochure/brochure2.jpg' },
        { num: 3, code: 'P.03', tag: '특허 기술의 본질', short: '03 사향보존 공법', title: "공진단에 왜 '특허'가 필요할까?", desc: '휘발되기 쉬운 천연 사향의 향기와 약효를 100% 가두는 중심핵 조제 공법', img: 'brochure/brochure3.jpg' },
        { num: 4, code: 'P.04', tag: '국내 유일 기술', short: '04 효능특허 훈장', title: '국내 유일 공진단 효능 관련 특허 기술', desc: '대한민국 특허청 정식 인장 및 금장 훈장이 증명하는 독보적 임상 가치', img: 'brochure/brochure4.jpg' },
        { num: 5, code: 'P.05', tag: '사향 씨알의 기적', short: '05 사향씨알 단면', title: "눈으로 확인하는 '사향 씨알' 특허 단면 & 함량 비교", desc: '중심에 온전히 보존된 사향 씨알 단면 비교 및 식약처 CITES 정품 사향 함유량', img: 'brochure/brochure5.jpg' },
        { num: 6, code: 'P.06', tag: '재생의 연료', short: '06 러시아산 분골', title: '러시아산 최상급 원용 분골 녹용 아낌없는 배합', desc: '세포·피부·신경 재생의 핵심, 원산지가 명확한 러시아산 최상단 분골·상대 엄선', img: 'brochure/brochure6.jpg' },
        { num: 7, code: 'P.07', tag: '100인 한의사 검증', short: '07 한의사 100인', title: '한의사 100인이 직접 검증한 압도적 효능', desc: '"사향의 향 손실을 막고 균일한 약효를 발휘하는 획기적 발명" 블라인드 평가 극찬', img: 'brochure/brochure7.jpg' },
        { num: 8, code: 'P.08', tag: '공인 시험성적서', short: '08 유해물질 0ppm', title: '동의한약분석센터 잔류농약·중금속 0ppm 불검출', desc: '납·비소·수은·잔류농약·곰팡이독소 불검출 국가 공인 시험성적서 원문 공개', img: 'brochure/brochure8.jpg' },
        { num: 9, code: 'P.09', tag: '황실 예우 패키징', short: '09 원목자개함', title: '마음을 움직이는 최고의 품격, 황실 예우 패키징', desc: '천연 원목 자개함 · 이중 비단보자기 · 정품 품질보증서 기프트 패키지', img: 'brochure/brochure9.jpg' },
        { num: 10, code: 'P.10', tag: '4대 명품 약재', short: '10 4대 명품약재', title: '황제의 보약을 완성하는 4대 명품 한약재 도감', desc: '천연 사향 · 러시아산 분골 녹용 · 참당귀 · 산수유 최상위 원재료 도감', img: 'brochure/brochure10.jpg' }
      ];
      return `
        <!-- PLATE ${numStr}: Emperor Gongjindan 10-Page Brochure Panorama Archive Card -->
        <article class="project-details-item is-gongjindan-panorama-plate is-clean-plate${idx === 0 ? ' is-active-plate' : ''}" id="gjd-panorama-card" data-fullscreen>
          <span class="tiny-card-num-badge">${numStr}</span>
          <div class="plate-media-inner gjd-panorama-inner" onclick="event.stopPropagation();">
            <div class="gjd-pano-header">
              <div class="gjd-pano-title-group">
                <span class="gjd-pano-eyebrow">📜 EMPEROR GONGJINDAN PANORAMA ARCHIVE · 과거 황제공진단 공식 브로슈어 10대 화보 한눈에 넘겨보기</span>
                <h2 class="gjd-pano-main-title">${formattedTitle}</h2>
                <p class="gjd-pano-sub">${p.sub || ''}</p>
              </div>
              <div class="gjd-pano-controls">
                <button type="button" class="gjd-pano-nav-btn" onclick="event.stopPropagation(); window.stepGjdPanorama(-1)" title="이전 브로슈어 페이지">◀ 이전 장</button>
                <span class="gjd-pano-counter" id="gjd-pano-counter">01 / ${String(brochureArchive.length).padStart(2, '0')}</span>
                <button type="button" class="gjd-pano-nav-btn" onclick="event.stopPropagation(); window.stepGjdPanorama(1)" title="다음 브로슈어 페이지">다음 장 ▶</button>
                <button type="button" class="gjd-pano-auto-btn active" id="gjd-pano-auto-btn" onclick="event.stopPropagation(); window.toggleGjdPanoramaAuto()">⏯ 자동 파노라마 ON</button>
                <button type="button" class="gjd-pano-zoom-btn" onclick="event.stopPropagation(); window.zoomActiveGjdPanorama()">🔍 현재 페이지 확대</button>
              </div>
            </div>

            <div class="gjd-panorama-viewport" id="gjd-panorama-viewport">
              <div class="gjd-panorama-track" id="gjd-panorama-track">
                ${brochureArchive.map((item, bIdx) => `
                <div class="gjd-pano-slide${bIdx === 0 ? ' is-active' : ''}" data-idx="${bIdx}" data-img="${item.img}" data-code="${item.code}" data-tag="${item.tag}" data-short="${item.short}" data-title="${item.title}" data-desc="${item.desc}" onclick="event.stopPropagation(); window.handleGjdSlideClick(${bIdx}, '${item.img}')">
                  <div class="gjd-pano-slide-top">
                    <span class="gjd-pano-page-pill">${item.code} / ${String(brochureArchive.length).padStart(2, '0')} · ${item.tag}</span>
                    <button type="button" class="gjd-pano-card-zoom" onclick="event.stopPropagation(); window.openGjdPanoramaLightbox(${bIdx})">🔍 원본 확대</button>
                  </div>
                  <div class="gjd-pano-img-wrap">
                    <img class="gjd-pano-main-img" src="${item.img}" alt="${item.title}" draggable="false">
                  </div>
                  <div class="gjd-pano-slide-caption">
                    <strong>${item.title}</strong>
                    <span>${item.desc}</span>
                  </div>
                </div>`).join('')}
              </div>
            </div>

            <div class="gjd-pano-thumbs-bar" id="gjd-pano-thumbs-bar">
              ${brochureArchive.map((item, bIdx) => `
              <button type="button" class="gjd-pano-thumb-pill${bIdx === 0 ? ' active' : ''}" data-idx="${bIdx}" onclick="event.stopPropagation(); window.selectGjdPanorama(${bIdx}, true)">
                <img class="gjd-pano-thumb-img" src="${item.img}" alt="${item.short}" draggable="false">
                <span>${item.short}</span>
              </button>`).join('')}
            </div>
          </div>
        </article>`;
    }

    if (p.type === 'runway-ba-scan') {
      baCardRenderedCount += 1;
      const isFirstBa = baCardRenderedCount === 1;
      const editorialHtml = renderEditorialTextZone(p);
      const sepClass = editorialHtml ? ' has-separated-editorial' : '';
      return `
        <!-- PLATE ${numStr}: Sample A Separated Before/After Biomedical Scan Plate -->
        <article class="project-details-item is-image is-clean-plate is-ba-scan-plate${sepClass}${idx === 0 ? ' is-active-plate' : ''}"${isFirstBa ? ' id="runway-scroll-ba-plate"' : ''} data-fullscreen itemscope itemtype="https://schema.org/MedicalWebPage">
          <span class="tiny-card-num-badge">${numStr}</span>
          <figure class="plate-media-inner pure-visual-zone"${isFirstBa ? ' id="runway-ba-stage"' : ''} style="position:relative;overflow:hidden;">
            <img class="lusion-clean-media runway-ba-before-img"${isFirstBa ? ' id="runway-ba-before-img"' : ''} src="${p.beforeImg || 'diet_minimal_card9_ba_before_v2.jpg'}" alt="${(p.title || '치료 전 생체 비교').replace(/"/g, '&quot;')}" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">
            <div class="runway-ba-after-clip"${isFirstBa ? ' id="runway-ba-after-clip"' : ''} style="position:absolute;inset:0;width:100%;height:100%;clip-path:inset(0 50% 0 0);pointer-events:none;will-change:clip-path;">
              <img class="lusion-clean-media runway-ba-after-img"${isFirstBa ? ' id="runway-ba-after-img"' : ''} src="${p.afterImg || 'diet_minimal_card9_ba_after.jpg'}" alt="${(p.title || '치료 후 생체 비교').replace(/"/g, '&quot;')}" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">
            </div>
            <div class="runway-ba-laser"${isFirstBa ? ' id="runway-ba-laser"' : ''} style="position:absolute;top:0;bottom:0;left:50%;width:3px;background:linear-gradient(180deg,transparent,#6EE7B7,#FFFFFF,#D4AF37,transparent);box-shadow:0 0 22px rgba(110,231,183,0.95);transform:translateX(-50%);z-index:6;pointer-events:none;"></div>
          </figure>${editorialHtml}
        </article>`;
    }

    if (p.type === 'diet-single-stage') {
      const stg = p.stage || 1;
      let stageVisualHtml = '';
      if (stg === 1) {
        const s1Img = p.imgSrc || 'diet_minimal_card3_stage1_neuro_calm.jpg';
        stageVisualHtml = `
            <div class="efficacy-visual-frame neuro-frame is-full-stage-frame">
              <img src="${s1Img}" alt="${(p.title || '1단계 신경 안정 모션').replace(/"/g, '&quot;')}" loading="lazy" draggable="false">
              <div class="electric-zap-layer" aria-hidden="true">
                <div class="zap-pulse-core"></div>
                <div class="zap-wave-ring"></div>
                <div class="zap-wave-ring ring-2"></div>
                <svg class="zap-lightning-svg" viewBox="0 0 200 200" fill="none">
                  <path class="zap-bolt bolt-1" d="M100 72 L84 52 L92 42 L72 22" />
                  <path class="zap-bolt bolt-2" d="M114 78 L138 62 L130 50 L156 34" />
                  <path class="zap-bolt bolt-3" d="M88 86 L62 82 L68 70 L42 64" />
                  <path class="zap-bolt bolt-4" d="M112 92 L142 96 L134 108 L162 114" />
                </svg>
                <span class="spark-dot s1"></span>
                <span class="spark-dot s2"></span>
                <span class="spark-dot s3"></span>
                <span class="spark-dot s4"></span>
              </div>
              <div class="efficacy-motion-overlay"></div>
            </div>`;
      } else if (stg === 2) {
        const s2Frames = (p.frames && p.frames.length >= 3)
          ? p.frames
          : ['diet_minimal_card9_ba_before_v2.jpg', 'diet_minimal_card9_ba_shrinking_mid.jpg', 'diet_minimal_card9_ba_after.jpg'];
        stageVisualHtml = `
            <div class="efficacy-visual-frame thermal-frame is-full-stage-frame is-belly-shrink-motion">
              <div class="belly-shrink-seq-stage">
                <img class="belly-seq-img seq-1" src="${s2Frames[0]}" alt="비만형 복부 (수축 전)" loading="lazy" draggable="false">
                <img class="belly-seq-img seq-2" src="${s2Frames[1]}" alt="근육 대사열로 복부 수축 진행 중" loading="lazy" draggable="false">
                <img class="belly-seq-img seq-3" src="${s2Frames[2]}" alt="늘씬한 복부로 수축 완료" loading="lazy" draggable="false">
              </div>
              <div class="thermal-burn-layer" aria-hidden="true">
                <div class="combustion-fire-glow"></div>
                <div class="thermal-heat-haze"></div>
                <div class="fat-contract-ring c-ring-1"></div>
                <div class="fat-contract-ring c-ring-2"></div>
                <div class="fat-contract-ring c-ring-3"></div>
                <svg class="belly-contract-arrows-svg" viewBox="0 0 280 200" fill="none">
                  <path class="belly-inward-arrow" d="M64 102 L114 102 M100 90 L114 102 L100 114" />
                  <path class="belly-inward-arrow delay-1" d="M72 72 L116 82 M103 71 L116 82 L101 91" />
                  <path class="belly-inward-arrow delay-2" d="M72 132 L116 122 M101 113 L116 122 L103 133" />
                </svg>
                <span class="ember-spark e1"></span>
                <span class="ember-spark e2"></span>
                <span class="ember-spark e3"></span>
                <span class="ember-spark e4"></span>
                <span class="ember-spark e5"></span>
                <span class="ember-spark e6"></span>
              </div>
              <div class="efficacy-motion-overlay"></div>
            </div>`;
      } else if (stg === 4) {
        const s4Frames = (p.frames && p.frames.length >= 3)
          ? p.frames
          : ['growth_minimal_card4_short_before.jpg?v=grw4v3', 'growth_minimal_card4_growing_mid.jpg?v=grw4v3', 'growth_minimal_card4_tall_after.jpg?v=grw4v3'];
        stageVisualHtml = `
            <div class="efficacy-visual-frame growth-tall-frame is-full-stage-frame is-growth-tall-motion">
              <div class="growth-tall-seq-stage">
                <img class="growth-tall-seq-img seq-1" src="${s4Frames[0]}" alt="또래보다 작던 키 (성장 전)" loading="lazy" draggable="false">
                <img class="growth-tall-seq-img seq-2" src="${s4Frames[1]}" alt="성장기 골격 발달로 키가 자라는 중" loading="lazy" draggable="false">
                <img class="growth-tall-seq-img seq-3" src="${s4Frames[2]}" alt="위로 쑥쑥 폭풍 키 성장 완료" loading="lazy" draggable="false">
              </div>
              <div class="growth-tall-boost-layer" aria-hidden="true">
                <div class="growth-epiphyseal-glow"></div>
                <div class="growth-height-laser-bar">
                  <span class="growth-height-laser-pill"><span class="laser-dot"></span>${p.laserBadge || '▲ 성장기 골격 발달 · 균형 성장 관리'}</span>
                </div>
                <svg class="growth-upward-arrows-svg" viewBox="0 0 280 240" fill="none">
                  <path class="growth-up-arrow g-arr-1" d="M88 188 L88 54 M76 70 L88 54 L100 70" />
                  <path class="growth-up-arrow g-arr-2" d="M106 168 L106 38 M96 52 L106 38 L116 52" />
                  <path class="growth-up-arrow g-arr-3" d="M182 178 L182 52 M170 68 L182 52 L194 68" />
                </svg>
                <span class="growth-spark gs1"></span>
                <span class="growth-spark gs2"></span>
                <span class="growth-spark gs3"></span>
                <span class="growth-spark gs4"></span>
                <span class="growth-spark gs5"></span>
                <span class="growth-spark gs6"></span>
              </div>
              <div class="efficacy-motion-overlay"></div>
            </div>`;
      } else {
        const s3Frames = (p.frames && p.frames.length >= 3)
          ? p.frames
          : ['diet_minimal_card3_edema_full_a.jpg', 'diet_minimal_card3_edema_squeeze_b.jpg', 'diet_minimal_card3_edema_slim_c.jpg'];
        const cinchArrowsHtml = p.hideCinchArrows ? '' : `
              <div class="detox-slim-layer" aria-hidden="true">
                <svg class="contour-cinch-guide" viewBox="0 0 240 240" fill="none">
                  <path class="swollen-line-left" d="M62 46 Q36 120 62 194" />
                  <path class="swollen-line-right" d="M178 46 Q204 120 178 194" />
                  <path class="cinch-arrow left-arrow" d="M32 92 L78 92 M66 84 L78 92 L66 100" />
                  <path class="cinch-arrow right-arrow" d="M208 92 L162 92 M174 84 L162 92 L174 100" />
                  <path class="cinch-arrow left-arrow" d="M32 146 L78 146 M66 138 L78 146 L66 154" />
                  <path class="cinch-arrow right-arrow" d="M208 146 L162 146 M174 138 L162 146 L174 154" />
                </svg>
                <span class="water-drop d1"></span>
                <span class="water-drop d2"></span>
                <span class="water-drop d3"></span>
                <span class="water-drop d4"></span>
                <span class="water-drop d5"></span>
                <span class="water-drop d6"></span>
              </div>`;
        stageVisualHtml = `
            <div class="efficacy-visual-frame detox-frame is-full-stage-frame is-edema-wring-motion">
              <div class="edema-wring-seq-stage">
                <img class="edema-seq-img seq-1" src="${s3Frames[0]}" alt="물이 꽉 찬 부종 전신" loading="lazy" draggable="false">
                <img class="edema-seq-img seq-2" src="${s3Frames[1]}" alt="쥐어 짜서 물이 배출되는 전신" loading="lazy" draggable="false">
                <img class="edema-seq-img seq-3" src="${s3Frames[2]}" alt="물이 빠져 늘씬해진 전신" loading="lazy" draggable="false">
              </div>${cinchArrowsHtml}
              <div class="efficacy-motion-overlay"></div>
            </div>`;
      }
      const editorialHtml = renderEditorialTextZone(p);
      const sepClass = editorialHtml ? ' has-separated-editorial' : '';
      return `
        <!-- PLATE ${numStr}: Sample A Separated Diet Single-Stage Motion Card -->
        <article class="project-details-item is-diet-single-stage-plate is-clean-plate${sepClass}${idx === 0 ? ' is-active-plate' : ''}"${p.fullscreen !== false ? ' data-fullscreen' : ''} itemscope itemtype="https://schema.org/MedicalWebPage">
          <span class="tiny-card-num-badge">${numStr}</span>
          <figure class="plate-media-inner pure-visual-zone">
            ${stageVisualHtml}
          </figure>${editorialHtml}
        </article>`;
    }

    if (p.type === 'diet-3stage-motion') {
      return `
        <!-- PLATE ${numStr}: 3-Stage Efficacy Interactive Motion Plate -->
        <article class="project-details-item is-diet-3stage-plate is-clean-plate${idx === 0 ? ' is-active-plate' : ''}" data-fullscreen>
          <div class="plate-media-inner diet-3stage-inner">
            <div class="diet-3stage-header">
              <div>
                <span class="diet-3stage-eyebrow">⚡ 3-STAGE METABOLIC ACTION · 바른다이어트 3단계 핵심 작용 모션</span>
                <h2 class="diet-3stage-title">${formattedTitle}</h2>
                <p class="diet-3stage-sub">${p.sub || ''}</p>
              </div>
              <div class="diet-3stage-tabs" role="tablist">
                <button type="button" class="diet-3stage-tab active" onclick="event.stopPropagation(); window.switchDietStage3(0)">전체 동시 가동</button>
                <button type="button" class="diet-3stage-tab" onclick="event.stopPropagation(); window.switchDietStage3(1)">01 식욕 중추 안정</button>
                <button type="button" class="diet-3stage-tab" onclick="event.stopPropagation(); window.switchDietStage3(2)">02 심부 체지방 분해</button>
                <button type="button" class="diet-3stage-tab" onclick="event.stopPropagation(); window.switchDietStage3(3)">03 붓기 & 독소 완화</button>
              </div>
            </div>
            <div class="efficacy-3stage-grid" id="diet-3stage-grid"></div>
          </div>
        </article>`;
    }

    if (p.type === 'diet-tele-video') {
      const stepsData = p.customSteps || [
        { num: '01', title: '온라인 사전 문진', sub: '체질 · 식습관 · 목표체중 체크' },
        { num: '02', title: '대표원장 1:1 전화 진료', sub: '안정위 원장 심층 비대면 상담' },
        { num: '03', title: '원내 1:1 맞춤 탕전 · 조제', sub: '청정 GAP 약재 당일 안전 조제' },
        { num: '04', title: '전국 안심 특급 배송', sub: '문 앞까지 빠르고 안전하게 도착' }
      ];
      const trustData = p.customTrust || [
        { strong: '5,475일+ (15년)', span: '누적 치료경험' },
        { strong: '1:1 안전', span: '복용 전 간수치·체성분 사전 점검' },
        { strong: '100%', span: '식약처 인증 정품 청정 약재' },
        { strong: '1:1 전담 케어', span: '감량 후 요요방지 밀착 코칭' }
      ];
      const ctaTextLabel = p.ctaLabel || '📞 비대면 전화처방 바로 신청 ↗';
      const teleVideoUrl = p.videoSrc || 'https://bareunhaniwon.com/wp-content/uploads/2026/09/%EB%8B%A4%EC%9D%B4%EC%96%B4%ED%8A%B8_%ED%94%84%EB%A1%9C%EA%B7%B8%EB%9E%A8_%EC%95%88%EB%82%B4_%EC%98%81%EC%83%81_%EC%A0%9C%EC%9E%91_20260921140439.mp4#t=0.1';
      return `
        <!-- PLATE ${numStr}: Non-Face-to-Face Telemedicine & Express Delivery Video Suite -->
        <article class="project-details-item is-diet-tele-plate is-clean-plate${idx === 0 ? ' is-active-plate' : ''}" data-fullscreen>
          <span class="tiny-card-num-badge">${numStr}</span>
          <div class="plate-media-inner diet-tele-inner">
            <div class="concierge-cinema-suite">
              <div class="concierge-cinema-header">
                <div>
                  <h2 class="concierge-main-title">${formattedTitle}</h2>
                </div>
              </div>

              <div class="concierge-steps-bar">
                ${stepsData.map(st => `
                <div class="concierge-step-chip">
                  <span class="step-num">${st.num}</span>
                  <div class="step-text">
                    <strong>${st.title}</strong>
                    <span>${st.sub}</span>
                  </div>
                </div>`).join('')}
              </div>

              <div class="concierge-video-frame" onclick="event.stopPropagation(); if(!event.target.closest('.video-consult-trigger, video')){window.toggleDietTeleVideo(this);}">
                <div class="video-top-overlay" style="justify-content:flex-end;">
                  <button type="button" class="video-consult-trigger" onclick="event.stopPropagation(); window.openConsultModal()">
                    ${ctaTextLabel}
                  </button>
                </div>
                <button type="button" class="concierge-video-play-overlay" aria-label="안내 영상 재생" onclick="event.stopPropagation(); window.toggleDietTeleVideo(this)">
                  <span class="play-circle-icon">▶</span>
                  <span class="play-label-text">클릭하여 영상 재생</span>
                </button>
                <video
                  id="diet-tele-video-el"
                  controls
                  playsinline
                  preload="metadata"
                  onplay="this.closest('.concierge-video-frame')?.classList.add('is-playing')"
                  onpause="this.closest('.concierge-video-frame')?.classList.remove('is-playing')"
                  onended="this.closest('.concierge-video-frame')?.classList.remove('is-playing')">
                  <source src="${teleVideoUrl}" type="video/mp4">
                  브라우저가 비디오 태그를 지원하지 않습니다.
                </video>
              </div>

              <div class="concierge-trust-ribbon">
                ${trustData.map(tr => `
                <div class="trust-metric-box">
                  <strong>${tr.strong}</strong>
                  <span>${tr.span}</span>
                </div>`).join('')}
              </div>
            </div>
          </div>
        </article>`;
    }

    if (p.type === 'clean-video') {
      const isContainVideo = p.fit === 'contain';
      const hideAllText = Boolean(p.hideText);
      const posterAttr = p.poster ? ` poster="${p.poster}"` : '';
      const containCardClass = isContainVideo ? ' is-clean-video-contain' : '';
      const containVideoClass = isContainVideo ? ' is-video-contain-fit' : '';
      const blackBgStyle = isContainVideo ? ' style="background:#000000 !important;"' : '';
      const videoInlineStyle = isContainVideo
        ? ' style="position:absolute;inset:0 !important;width:100% !important;height:100% !important;object-fit:contain !important;object-position:center center !important;padding:0 !important;margin:0 !important;background:#000000 !important;transform:none !important;pointer-events:none;"'
        : '';
      const editorialHtml = hideAllText ? '' : renderEditorialTextZone(p);
      const sepClass = editorialHtml ? ' has-separated-editorial' : '';
      return `
        <!-- PLATE ${numStr}: Sample A Clean Video Stage -->
        <article class="project-details-item is-video is-motion-plate is-clean-plate${containCardClass}${sepClass}${idx === 0 ? ' is-active-plate' : ''}"${p.fullscreen !== false ? ' data-fullscreen' : ''}${editorialHtml ? '' : blackBgStyle} itemscope itemtype="https://schema.org/MedicalWebPage">
          ${hideAllText ? '' : `<span class="tiny-card-num-badge">${numStr}</span>`}
          <figure class="plate-media-inner${editorialHtml ? ' pure-visual-zone' : ''}"${blackBgStyle}>
            <div class="motion-video-stage is-clean-video-stage" data-frames="${p.poster || ''}" data-duration="6.4"${blackBgStyle}>
              <video class="lusion-clean-media${containVideoClass}" src="${p.videoSrc}"${posterAttr} autoplay muted loop playsinline preload="auto"${videoInlineStyle}></video>
              ${hideAllText ? '' : `<canvas class="plate-fx-canvas" data-fx="${p.fx || 'warm-breath-zoom'}"></canvas>
              <div class="motion-progress-track"><div class="motion-progress-fill"></div></div>`}
            </div>
            ${hideAllText ? '' : `<div class="plate-top-bar" style="z-index:7;justify-content:flex-end;">
              <div style="display:flex;align-items:center;gap:6px;pointer-events:auto;">
                <button type="button" class="gjd-pano-nav-btn" onclick="event.stopPropagation(); const v=this.closest('.plate-media-inner').querySelector('video'); if(v){v.muted=!v.muted; if(!v.muted)v.play(); this.textContent=v.muted?'🔇 소리 켜기':'🔊 소리 끄기';}">🔇 소리 켜기</button>
                <button type="button" class="gjd-pano-nav-btn" onclick="event.stopPropagation(); const v=this.closest('.plate-media-inner').querySelector('video'); if(v){if(v.paused){v.play();this.textContent='⏸ 일시정지';}else{v.pause();this.textContent='▶ 영상 재생';}}">⏸ 일시정지</button>
              </div>
            </div>`}
          </figure>${editorialHtml}
        </article>`;
    }

    if (p.type === 'motion-story') {
      const framesList = (p.frames && p.frames.length) ? p.frames : [p.imgSrc || ''];
      const framesAttr = framesList.join('|');
      const motionThumbsHtml = (p.thumbs && p.thumbs.length > 1) ? `
            <div class="plate-thumb-dock is-visual-floating-dock">
              ${p.thumbs.map((th, tIdx) => `
              <button type="button" class="plate-thumb-btn${tIdx === 0 ? ' active' : ''}" data-mode="motion" data-idx="${tIdx}" data-img="${th.img}" onclick="window.switchPlateThumb(event, this)">
                <img class="plate-thumb-preview" src="${th.img}" alt="${th.label}" loading="lazy" draggable="false">
                <span class="plate-thumb-label">${th.label}</span>
              </button>`).join('')}
            </div>` : '';
      const editorialHtml = renderEditorialTextZone(p);
      const sepClass = editorialHtml ? ' has-separated-editorial' : '';
      return `
        <!-- PLATE ${numStr}: Sample A Separated Multi-Frame Motion Video Storytelling Stage -->
        <article class="project-details-item is-motion-plate is-clean-plate${sepClass}${idx === 0 ? ' is-active-plate' : ''}"${p.fullscreen !== false ? ' data-fullscreen' : ''} itemscope itemtype="https://schema.org/MedicalWebPage">
          <span class="tiny-card-num-badge">${numStr}</span>
          <figure class="plate-media-inner pure-visual-zone">
            <div class="motion-video-stage" data-frames="${framesAttr}" data-duration="${p.durationSec || 6.4}">
              <div class="motion-frame-layer frame-layer-a" style="background-image: url('${framesList[0]}');"></div>
              <div class="motion-frame-layer frame-layer-b" style="background-image: url('${framesList[1 % framesList.length]}'); opacity: 0;"></div>
              <canvas class="plate-fx-canvas" data-fx="${p.fx || 'sunlight-bokeh'}"></canvas>
              <div class="motion-progress-track"><div class="motion-progress-fill"></div></div>
            </div>${motionThumbsHtml}
            <div class="visual-floating-step-wrap">
              <button type="button" class="plate-step-btn" onclick="event.stopPropagation(); window.stepPlateFrame(this)">${p.stepBtnText || '다음 장면 ⟳'}</button>
            </div>
          </figure>${editorialHtml}
        </article>`;
    }

    if (p.type === 'director-exam-motion') {
      const exId = p.examId || 1;
      const EXAM_MOTION_SPEC = {
        1: {
          code: 'SONO-DOPPLER 4D LIVE · 초음파 정밀 스캔',
          liveReadout: '8.5 MHz Linear-Convex · 투과심도 12.0cm · 방사선 ZERO',
          themeCol: '#10B981',
          accentCol: '#6EE7B7',
          svgHtml: `
            <svg class="exam-vector-svg exam-svg-1" viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <radialGradient id="sonoConeGrad" cx="50%" cy="6%" r="78%">
                  <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.42"/>
                  <stop offset="45%" stop-color="#10B981" stop-opacity="0.20"/>
                  <stop offset="85%" stop-color="#D4AF37" stop-opacity="0.06"/>
                  <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="sonoLaserBeam" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.95"/>
                  <stop offset="55%" stop-color="#6EE7B7" stop-opacity="0.85"/>
                  <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
                </linearGradient>
                <filter id="examGlow1" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <!-- Acoustic Sector Fan Cone -->
              <path d="M480,44 L195,385 A390,390 0 0,0 765,385 Z" fill="url(#sonoConeGrad)" class="exam-sono-fan-sector"/>
              <path d="M480,44 L195,385 M480,44 L765,385" stroke="rgba(110,231,183,0.45)" stroke-width="1.5" stroke-dasharray="6 6"/>
              <!-- Harmonic Depth Calibration Arcs (2cm ~ 10cm) -->
              <path d="M398,142 A128,128 0 0,0 562,142" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="1.2" stroke-dasharray="4 4"/>
              <path d="M332,221 A230,230 0 0,0 628,221" fill="none" stroke="rgba(110,231,183,0.42)" stroke-width="1.5"/>
              <path d="M265,301 A334,334 0 0,0 695,301" fill="none" stroke="rgba(253,230,138,0.38)" stroke-width="1.4" stroke-dasharray="6 4"/>
              <path d="M198,381 A438,438 0 0,0 762,381" fill="none" stroke="rgba(56,189,248,0.34)" stroke-width="1.4"/>
              <!-- Propagating Acoustic Wavefront Ripples -->
              <path class="exam-sono-ripple r1" d="M365,180 A180,180 0 0,0 595,180" fill="none" stroke="#6EE7B7" stroke-width="2.4" filter="url(#examGlow1)"/>
              <path class="exam-sono-ripple r2" d="M365,180 A180,180 0 0,0 595,180" fill="none" stroke="#38BDF8" stroke-width="2" filter="url(#examGlow1)"/>
              <!-- Sweeping Doppler Pendulum Laser Line -->
              <g class="exam-sono-pendulum" style="transform-origin: 480px 44px;">
                <line x1="480" y1="44" x2="480" y2="395" stroke="url(#sonoLaserBeam)" stroke-width="3.2" filter="url(#examGlow1)"/>
                <circle cx="480" cy="44" r="7" fill="#FEF08A" filter="url(#examGlow1)"/>
              </g>
              <!-- Color Doppler & Anatomical Echo Target Nodes -->
              <g class="exam-target-node n1" transform="translate(386, 205)">
                <circle cx="0" cy="0" r="22" fill="rgba(239,68,68,0.18)" class="exam-doppler-pulse"/>
                <circle cx="0" cy="0" r="11" fill="none" stroke="#F87171" stroke-width="1.8" stroke-dasharray="4 3"/>
                <circle cx="0" cy="0" r="4" fill="#FEF08A"/>
                <line x1="-14" y1="0" x2="-110" y2="-18" stroke="rgba(253,230,138,0.75)" stroke-width="1.3"/>
                <rect x="-252" y="-34" width="142" height="26" rx="13" fill="rgba(10,16,22,0.82)" stroke="rgba(248,113,113,0.65)" stroke-width="1.2"/>
                <text x="-181" y="-17" text-anchor="middle" fill="#FECACA" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">심부 근막·인대 염증 에코</text>
              </g>
              <g class="exam-target-node n2" transform="translate(568, 268)">
                <circle cx="0" cy="0" r="24" fill="rgba(56,189,248,0.20)" class="exam-doppler-pulse delay-1"/>
                <circle cx="0" cy="0" r="12" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="4 3"/>
                <circle cx="0" cy="0" r="4.5" fill="#6EE7B7"/>
                <line x1="14" y1="0" x2="108" y2="-16" stroke="rgba(110,231,183,0.8)" stroke-width="1.3"/>
                <rect x="108" y="-32" width="148" height="26" rx="13" fill="rgba(10,16,22,0.82)" stroke="rgba(110,231,183,0.68)" stroke-width="1.2"/>
                <text x="182" y="-15" text-anchor="middle" fill="#A7F3D0" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">오장육부 실질·혈류 스캔</text>
              </g>
              <!-- Right-Edge Depth Scale Ruler -->
              <g transform="translate(888, 92)" opacity="0.88">
                <line x1="0" y1="0" x2="0" y2="240" stroke="rgba(110,231,183,0.55)" stroke-width="1.5"/>
                <line x1="-8" y1="0" x2="0" y2="0" stroke="#6EE7B7" stroke-width="1.8"/><text x="-14" y="4" text-anchor="end" fill="#A7F3D0" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">2cm</text>
                <line x1="-8" y1="60" x2="0" y2="60" stroke="#6EE7B7" stroke-width="1.8"/><text x="-14" y="64" text-anchor="end" fill="#A7F3D0" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">4cm</text>
                <line x1="-10" y1="120" x2="0" y2="120" stroke="#FEF08A" stroke-width="2"/><text x="-14" y="124" text-anchor="end" fill="#FEF08A" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">6cm</text>
                <line x1="-8" y1="180" x2="0" y2="180" stroke="#6EE7B7" stroke-width="1.8"/><text x="-14" y="184" text-anchor="end" fill="#A7F3D0" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">8cm</text>
                <line x1="-8" y1="240" x2="0" y2="240" stroke="#6EE7B7" stroke-width="1.8"/><text x="-14" y="244" text-anchor="end" fill="#A7F3D0" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">12cm</text>
              </g>
            </svg>`,
          metrics: [
            { code: 'SONO 01 · 통증 정밀', tag: 'B-MODE HD', title: '심부 근육 · 인대 · 관절 스캔', desc: '엑스레이에 보이지 않는 미세 염증·유착·삼출물 실시간 확인', pct: '98%' },
            { code: 'SONO 02 · 장부 투시', tag: 'ORGAN ECHO', title: '오장육부 실질 · 연동운동 확인', desc: '간·담낭·위장·방광 내부 구조와 기능성 장부 움직임 정밀 판독', pct: '96%' },
            { code: 'SONO 03 · 안심 진단', tag: 'ZERO-RAY', title: '방사선 노출 ZERO 안전 검사', desc: '소아·임산부도 안심하고 치료 전·후 회복 경과를 직접 비교', pct: '100%' }
          ]
        },
        2: {
          code: 'DITI INFRARED THERMOGRAPHY · 적외선 체열진단',
          liveReadout: '0.1°C 미세 체표 온도 감지 · 심부체온 36.5°C 밸런스 스캔',
          themeCol: '#F59E0B',
          accentCol: '#FDE68A',
          svgHtml: `
            <svg class="exam-vector-svg exam-svg-2" viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <radialGradient id="thermalCoreAura" cx="46%" cy="42%" r="42%">
                  <stop offset="0%" stop-color="#EF4444" stop-opacity="0.34"/>
                  <stop offset="38%" stop-color="#F59E0B" stop-opacity="0.22"/>
                  <stop offset="72%" stop-color="#10B981" stop-opacity="0.14"/>
                  <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="ditiSpectrumBar" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#EF4444"/>
                  <stop offset="28%" stop-color="#F59E0B"/>
                  <stop offset="56%" stop-color="#10B981"/>
                  <stop offset="82%" stop-color="#38BDF8"/>
                  <stop offset="100%" stop-color="#6366F1"/>
                </linearGradient>
                <filter id="examGlow2" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <!-- Morphing Infrared Isotherm Contours -->
              <ellipse cx="450" cy="220" rx="235" ry="155" fill="url(#thermalCoreAura)" class="exam-thermal-aura"/>
              <ellipse cx="450" cy="220" rx="210" ry="136" fill="none" stroke="rgba(56,189,248,0.42)" stroke-width="1.6" stroke-dasharray="8 6" class="exam-isotherm-ring iso-4"/>
              <ellipse cx="450" cy="220" rx="164" ry="106" fill="none" stroke="rgba(16,185,129,0.55)" stroke-width="1.8" class="exam-isotherm-ring iso-3"/>
              <ellipse cx="450" cy="220" rx="118" ry="76" fill="none" stroke="rgba(245,158,11,0.68)" stroke-width="2" stroke-dasharray="10 4" class="exam-isotherm-ring iso-2"/>
              <ellipse cx="450" cy="220" rx="72" ry="46" fill="none" stroke="rgba(239,68,68,0.82)" stroke-width="2.2" filter="url(#examGlow2)" class="exam-isotherm-ring iso-1"/>
              <!-- Callout Labels for Upper Heat vs Lower Reproductive Warmth -->
              <g transform="translate(230, 145)">
                <rect x="-95" y="-14" width="190" height="28" rx="14" fill="rgba(18,12,12,0.84)" stroke="rgba(248,113,113,0.72)" stroke-width="1.3"/>
                <text x="0" y="4" text-anchor="middle" fill="#FCA5A5" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">🔥 상열(上熱) · 두면부·흉부 열독 감지</text>
              </g>
              <g transform="translate(665, 285)">
                <rect x="-105" y="-14" width="210" height="28" rx="14" fill="rgba(10,18,16,0.84)" stroke="rgba(110,231,183,0.72)" stroke-width="1.3"/>
                <text x="0" y="4" text-anchor="middle" fill="#A7F3D0" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">🌡️ 하복부 생식온기 · 말초순환 36.5°C</text>
              </g>
              <!-- Right-Edge DITI Medical Color Spectrum Bar -->
              <g transform="translate(886, 82)">
                <rect x="-4" y="-6" width="24" height="252" rx="12" fill="rgba(10,14,18,0.78)" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
                <rect x="2" y="0" width="12" height="240" rx="6" fill="url(#ditiSpectrumBar)"/>
                <text x="-10" y="10" text-anchor="end" fill="#FCA5A5" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">38.5°C</text>
                <text x="-10" y="75" text-anchor="end" fill="#FDE68A" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">36.5°C</text>
                <text x="-10" y="150" text-anchor="end" fill="#6EE7B7" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">34.0°C</text>
                <text x="-10" y="236" text-anchor="end" fill="#7DD3FC" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace">29.5°C</text>
                <!-- Animated Live Temperature Tracker Pointer -->
                <g class="exam-diti-pointer">
                  <polygon points="-2,72 -10,67 -10,77" fill="#FEF08A"/>
                  <rect x="-92" y="60" width="78" height="22" rx="11" fill="rgba(20,16,10,0.92)" stroke="#FEF08A" stroke-width="1.3"/>
                  <text x="-53" y="75" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="900" font-family="JetBrains Mono, monospace">CORE 36.5°</text>
                </g>
              </g>
            </svg>`,
          metrics: [
            { code: 'DITI 01 · 면역 체온', tag: 'IMMUNE TEMP', title: '면역력 · 심부 체온 밸런스', desc: '체온 1°C 저하에 따른 면역 활성도 및 전신 한열 불균형 판독', pct: '96%' },
            { code: 'DITI 02 · 혈액 순환', tag: 'CIRCULATION', title: '상열하한 · 수족냉증 · 혈류 정체', desc: '위로 몰린 열독과 차갑게 굳은 손발·어깨 통증 부위 시각화', pct: '95%' },
            { code: 'DITI 03 · 생식 온기', tag: 'REPRODUCTIVE', title: '자궁 · 난소 · 전립선 생식기능', desc: '난임·생리통·전립선 활력과 직결되는 하복부 심부 온기 계측', pct: '98%' }
          ]
        },
        3: {
          code: '4K ENT FIBER-OPTIC ENDOSCOPE · 귀·코·목 광학 내시경',
          liveReadout: '×15.0 HD 점막 광학 확대 · AF-LOCK 고막·비점막·인후두 스캔',
          themeCol: '#38BDF8',
          accentCol: '#BAE6FD',
          svgHtml: `
            <svg class="exam-vector-svg exam-svg-3" viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <radialGradient id="scopeLensGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.16"/>
                  <stop offset="68%" stop-color="#38BDF8" stop-opacity="0.12"/>
                  <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
                </radialGradient>
                <filter id="examGlow3" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <!-- Central Optical Endoscope HUD Reticle -->
              <g transform="translate(480, 212)">
                <circle cx="0" cy="0" r="142" fill="url(#scopeLensGlow)"/>
                <circle cx="0" cy="0" r="134" fill="none" stroke="rgba(253,230,138,0.52)" stroke-width="1.8" stroke-dasharray="4 8" class="exam-scope-ring-cw"/>
                <circle cx="0" cy="0" r="112" fill="none" stroke="rgba(110,231,183,0.58)" stroke-width="1.6" stroke-dasharray="32 14 8 14" class="exam-scope-ring-ccw"/>
                <circle cx="0" cy="0" r="88" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1"/>
                <!-- Autofocus Corner Brackets -->
                <g class="exam-scope-af-brackets" stroke="#6EE7B7" stroke-width="2.4" fill="none" filter="url(#examGlow3)">
                  <path d="M-48,-32 L-48,-48 L-32,-48"/>
                  <path d="M32,-48 L48,-48 L48,-32"/>
                  <path d="M-48,32 L-48,48 L-32,48"/>
                  <path d="M32,48 L48,48 L48,32"/>
                </g>
                <text x="0" y="-58" text-anchor="middle" fill="#FEF08A" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace" letter-spacing="1.5">AF-LOCK · ×15.0 HD OPTICS</text>
                <!-- 3-Cavity Anatomical Triangulation Callouts -->
                <line x1="-112" y1="-42" x2="-210" y2="-68" stroke="rgba(253,230,138,0.75)" stroke-width="1.4" stroke-dasharray="4 3"/>
                <g transform="translate(-295, -86)">
                  <rect x="-82" y="-16" width="164" height="32" rx="16" fill="rgba(12,18,24,0.86)" stroke="#FDE68A" stroke-width="1.4"/>
                  <text x="0" y="4" text-anchor="middle" fill="#FEF08A" font-size="11.2" font-weight="800" font-family="Pretendard, sans-serif">01 귀 · 고막 &amp; 외이도</text>
                </g>
                <line x1="112" y1="-42" x2="210" y2="-68" stroke="rgba(110,231,183,0.8)" stroke-width="1.4" stroke-dasharray="4 3"/>
                <g transform="translate(295, -86)">
                  <rect x="-86" y="-16" width="172" height="32" rx="16" fill="rgba(12,18,24,0.86)" stroke="#6EE7B7" stroke-width="1.4"/>
                  <text x="0" y="4" text-anchor="middle" fill="#A7F3D0" font-size="11.2" font-weight="800" font-family="Pretendard, sans-serif">02 코 · 비점막 &amp; 부비동</text>
                </g>
                <line x1="106" y1="54" x2="205" y2="82" stroke="rgba(56,189,248,0.8)" stroke-width="1.4" stroke-dasharray="4 3"/>
                <g transform="translate(292, 96)">
                  <rect x="-86" y="-16" width="172" height="32" rx="16" fill="rgba(12,18,24,0.86)" stroke="#38BDF8" stroke-width="1.4"/>
                  <text x="0" y="4" text-anchor="middle" fill="#BAE6FD" font-size="11.2" font-weight="800" font-family="Pretendard, sans-serif">03 목 · 편도 &amp; 인후두</text>
                </g>
              </g>
            </svg>`,
          metrics: [
            { code: 'SCOPE 01 · 귀(耳)', tag: 'TYMPANIC HD', title: '고막 · 외이도 · 중이염 스캔', desc: '삼출성 중이염 삼출물·고막 충혈·이관 기능 이상을 선명하게 확인', pct: '99%' },
            { code: 'SCOPE 02 · 코(鼻)', tag: 'NASAL MUCOSA', title: '비강 점막 · 축농증 · 구강호흡', desc: '알레르기 비염으로 부어오른 코 점막과 농성 콧물·부비동 정체 판독', pct: '98%' },
            { code: 'SCOPE 03 · 목(咽)', tag: 'PHARYNX SCAN', title: '편도선 비대 · 후비루 · 인후두', desc: '잦은 목감기·편도염·만성 기침을 유발하는 인후두 점막 충혈 진단', pct: '97%' }
          ]
        },
        4: {
          code: 'SASANG CONSTITUTION ASTROLABE · 사상체질 정밀 검사',
          liveReadout: '태양·태음·소양·소음 장부 대소(大小) & 眞장부맥학 27맥상 판독',
          themeCol: '#D4AF37',
          accentCol: '#FEF08A',
          svgHtml: `
            <svg class="exam-vector-svg exam-svg-4" viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <radialGradient id="sasangGoldAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.28"/>
                  <stop offset="65%" stop-color="#10B981" stop-opacity="0.12"/>
                  <stop offset="100%" stop-color="#D4AF37" stop-opacity="0"/>
                </radialGradient>
                <filter id="examGlow4" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <!-- Celestial Golden Sasang Compass & 4-Organ Radar -->
              <g transform="translate(480, 212)">
                <circle cx="0" cy="0" r="148" fill="url(#sasangGoldAura)"/>
                <circle cx="0" cy="0" r="136" fill="none" stroke="rgba(253,230,138,0.62)" stroke-width="1.8" stroke-dasharray="6 6" class="exam-scope-ring-cw"/>
                <circle cx="0" cy="0" r="102" fill="none" stroke="rgba(110,231,183,0.42)" stroke-width="1.3" stroke-dasharray="18 8" class="exam-scope-ring-ccw"/>
                <circle cx="0" cy="0" r="68" fill="none" stroke="rgba(253,230,138,0.28)" stroke-width="1"/>
                <line x1="-136" y1="0" x2="136" y2="0" stroke="rgba(253,230,138,0.35)" stroke-width="1.2"/>
                <line x1="0" y1="-136" x2="0" y2="136" stroke="rgba(253,230,138,0.35)" stroke-width="1.2"/>
                <!-- Morphing 4-Constitution Organ Balance Polygon -->
                <polygon points="0,-96 112,0 0,108 -92,0" fill="rgba(212,175,55,0.26)" stroke="#6EE7B7" stroke-width="2.6" filter="url(#examGlow4)" class="exam-sasang-polygon"/>
                <circle cx="0" cy="-96" r="5" fill="#FEF08A"/>
                <circle cx="112" cy="0" r="5" fill="#6EE7B7"/>
                <circle cx="0" cy="108" r="5" fill="#FEF08A"/>
                <circle cx="-92" cy="0" r="5" fill="#6EE7B7"/>
                <!-- 4 Cardinal Sasang Constitution Badges -->
                <g transform="translate(0, -158)">
                  <rect x="-88" y="-14" width="176" height="28" rx="14" fill="rgba(16,14,10,0.88)" stroke="#FDE68A" stroke-width="1.4"/>
                  <text x="0" y="4" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">태양인 (肺大肝小 · 폐대간소)</text>
                </g>
                <g transform="translate(238, 0)">
                  <rect x="-88" y="-14" width="176" height="28" rx="14" fill="rgba(10,18,15,0.88)" stroke="#6EE7B7" stroke-width="1.4"/>
                  <text x="0" y="4" text-anchor="middle" fill="#A7F3D0" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">소양인 (脾大腎小 · 비대신소)</text>
                </g>
                <g transform="translate(0, 158)">
                  <rect x="-88" y="-14" width="176" height="28" rx="14" fill="rgba(16,14,10,0.88)" stroke="#FDE68A" stroke-width="1.4"/>
                  <text x="0" y="4" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">태음인 (肝大肺小 · 간대폐소)</text>
                </g>
                <g transform="translate(-238, 0)">
                  <rect x="-88" y="-14" width="176" height="28" rx="14" fill="rgba(10,18,15,0.88)" stroke="#6EE7B7" stroke-width="1.4"/>
                  <text x="0" y="4" text-anchor="middle" fill="#A7F3D0" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">소음인 (腎大脾小 · 신대비소)</text>
                </g>
              </g>
            </svg>`,
          metrics: [
            { code: 'SASANG 01 · 장부 대소', tag: '4-CONSTITUTION', title: '태양 · 태음 · 소양 · 소음 판별', desc: '폐·비·간·신 타고난 장부의 강약 구조와 체질적 병리 뿌리 분석', pct: '99%' },
            { code: 'SASANG 02 · 정밀 진맥', tag: '27-PULSE', title: '대표원장 통합 맥진·복진 · 복진', desc: '양 손목 촌·관·척 진맥과 복진·체형·성정을 결합한 입체 진단', pct: '98%' },
            { code: 'SASANG 03 · 맞춤 처방', tag: 'BESPOKE HERB', title: '내 체질 단독 한약 · 섭생 가이드', desc: '같은 질환도 체질마다 다른 약재 배합과 평생 체질 식단표 설계', pct: '100%' }
          ]
        },
        5: {
          code: 'MULTI-FREQ BIA INBODY SCAN · 체지방 · 체성분 검사',
          liveReadout: '소아비만 성장 균형 · 성인 복부 내장지방 · 골격근량 정밀 계측',
          themeCol: '#10B981',
          accentCol: '#A7F3D0',
          svgHtml: `
            <svg class="exam-vector-svg exam-svg-5" viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="biaScanLaser" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#10B981" stop-opacity="0"/>
                  <stop offset="20%" stop-color="#6EE7B7" stop-opacity="0.85"/>
                  <stop offset="50%" stop-color="#FEF08A" stop-opacity="1"/>
                  <stop offset="80%" stop-color="#6EE7B7" stop-opacity="0.85"/>
                  <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
                </linearGradient>
                <linearGradient id="biaTrailMesh" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#6EE7B7" stop-opacity="0.28"/>
                  <stop offset="100%" stop-color="#10B981" stop-opacity="0"/>
                </linearGradient>
                <filter id="examGlow5" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <!-- Vertical Sweeping BIA Bioelectrical Impedance Laser Bar -->
              <g class="exam-bia-laser-group">
                <rect x="140" y="120" width="680" height="44" fill="url(#biaTrailMesh)"/>
                <line x1="120" y1="120" x2="840" y2="120" stroke="url(#biaScanLaser)" stroke-width="3.5" filter="url(#examGlow5)"/>
              </g>
              <!-- Contracting Visceral Fat Rings & Inward Lipolysis Arrows -->
              <g transform="translate(480, 224)">
                <ellipse cx="0" cy="0" rx="148" ry="88" fill="none" stroke="rgba(251,191,36,0.65)" stroke-width="2" stroke-dasharray="8 6" class="exam-fat-contract-ring"/>
                <ellipse cx="0" cy="0" rx="108" ry="64" fill="none" stroke="rgba(110,231,183,0.75)" stroke-width="2.2" class="exam-fat-contract-ring delay-1"/>
                <!-- Left & Right Inward Waist Cinch Arrows -->
                <g class="exam-cinch-left" stroke="#FEF08A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none" filter="url(#examGlow5)">
                  <path d="M-210,0 L-156,0 M-170,-10 L-156,0 L-170,10"/>
                  <path d="M-196,-42 L-148,-24 M-163,-36 L-148,-24 L-166,-18"/>
                </g>
                <g class="exam-cinch-right" stroke="#FEF08A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none" filter="url(#examGlow5)">
                  <path d="M210,0 L156,0 M170,-10 L156,0 L170,10"/>
                  <path d="M196,-42 L148,-24 M163,-36 L148,-24 L166,-18"/>
                </g>
                <g transform="translate(-268, -74)">
                  <rect x="-92" y="-14" width="184" height="28" rx="14" fill="rgba(12,18,16,0.86)" stroke="#FDE68A" stroke-width="1.3"/>
                  <text x="0" y="4" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">🔥 복부 내장지방 집중 분해 ▼</text>
                </g>
                <g transform="translate(268, -74)">
                  <rect x="-96" y="-14" width="192" height="28" rx="14" fill="rgba(12,18,16,0.86)" stroke="#6EE7B7" stroke-width="1.3"/>
                  <text x="0" y="4" text-anchor="middle" fill="#A7F3D0" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">💪 골격근 · 소아 성장균형 ▲</text>
                </g>
              </g>
            </svg>`,
          metrics: [
            { code: 'BIA 01 · 복부비만', tag: 'VISCERAL FAT ▼', title: '성인 복부비만 · 내장지방 레벨', desc: '장기 사이 고착된 내장지방 단면적과 복부 비만도를 정밀 계측', pct: '97%' },
            { code: 'BIA 02 · 소아비만', tag: 'KIDS GROWTH ▲', title: '소아·청소년 비만 · 키성장 전환', desc: '성조숙증을 부르는 과잉 체지방은 줄이고 살이 키로 가도록 설계', pct: '96%' },
            { code: 'BIA 03 · 근육·부종', tag: 'MUSCLE KEEP', title: '골격근량 보존 · 세포외수분(부종)', desc: '근손실·요요 없는 건강한 감량을 위해 근육량과 부종 수치 분석', pct: '98%' }
          ]
        },
        6: {
          code: 'HRV AUTONOMIC NEURO-SCAN · 자율신경 · 스트레스 검사',
          liveReadout: '교감(LF)·부교감(HF) 신경 균형도 & 심박변이도(HRV) 실시간 파형',
          themeCol: '#38BDF8',
          accentCol: '#A7F3D0',
          svgHtml: `
            <svg class="exam-vector-svg exam-svg-6" viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <filter id="examGlow6" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <!-- Cranial Neuro-Calming Concentric Ripples -->
              <g transform="translate(480, 175)">
                <circle cx="0" cy="0" r="46" fill="none" stroke="rgba(110,231,183,0.65)" stroke-width="2" class="exam-neuro-calm-ring r1"/>
                <circle cx="0" cy="0" r="88" fill="none" stroke="rgba(56,189,248,0.45)" stroke-width="1.6" class="exam-neuro-calm-ring r2"/>
                <circle cx="0" cy="0" r="132" fill="none" stroke="rgba(253,230,138,0.32)" stroke-width="1.3" stroke-dasharray="6 6"/>
              </g>
              <!-- Real-Time ECG R-R Interval Heartbeat Pulse Waveform -->
              <g transform="translate(0, 265)">
                <line x1="90" y1="0" x2="870" y2="0" stroke="rgba(255,255,255,0.16)" stroke-width="1" stroke-dasharray="4 4"/>
                <path class="exam-ecg-pulse-line" d="M90,0 L190,0 L205,-12 L218,14 L232,-54 L246,28 L258,-18 L272,0 L410,0 L425,-12 L438,14 L452,-58 L466,28 L478,-18 L492,0 L630,0 L645,-12 L658,14 L672,-54 L686,28 L698,-18 L712,0 L870,0" fill="none" stroke="#FEF08A" stroke-width="2.6" filter="url(#examGlow6)"/>
              </g>
              <!-- Sympathetic vs Parasympathetic Legend Pills -->
              <g transform="translate(245, 118)">
                <rect x="-110" y="-14" width="220" height="28" rx="14" fill="rgba(16,14,22,0.86)" stroke="#FBBF24" stroke-width="1.3"/>
                <text x="0" y="4" text-anchor="middle" fill="#FDE68A" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">⚡ 교감신경 과열 진정 (두통·긴장 완화)</text>
              </g>
              <g transform="translate(715, 118)">
                <rect x="-115" y="-14" width="230" height="28" rx="14" fill="rgba(10,18,20,0.86)" stroke="#34D399" stroke-width="1.3"/>
                <text x="0" y="4" text-anchor="middle" fill="#A7F3D0" font-size="11" font-weight="800" font-family="Pretendard, sans-serif">🌿 부교감신경 활성 (어지럼·불면 회복)</text>
              </g>
            </svg>`,
          metrics: [
            { code: 'HRV 01 · 만성 두통', tag: 'HEADACHE CALM', title: '두통 · 편두통 신경 긴장도 분석', desc: '스트레스·교감신경 과항진으로 인한 뇌혈관 수축 및 두통 원인 판독', pct: '96%' },
            { code: 'HRV 02 · 어지럼증', tag: 'VERTIGO CARE', title: '어지럼증 · 이명 · 기립성 순환', desc: '자율신경 조절 실조로 발생하는 아찔한 어지럼증·전정 기능 점검', pct: '95%' },
            { code: 'HRV 03 · 숙면 신경', tag: 'SLEEP RESTORE', title: '만성 불면증 · 수면 신경 회복력', desc: '밤마다 깨어있는 각성 신경을 가라앉히고 깊은 숙면 리듬 복원', pct: '98%' }
          ]
        },
        7: {
          code: 'HEPATIC & METABOLIC ASSAY · 내분비 · 간 · 당 수치 검사',
          liveReadout: 'AST/ALT 간 기능 안전성 · 공복혈당/HbA1c · 지질 대사 정밀 점검',
          themeCol: '#10B981',
          accentCol: '#6EE7B7',
          svgHtml: `
            <svg class="exam-vector-svg exam-svg-7" viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <filter id="examGlow7" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <!-- 3 Precision Circular Biochemical Safety Gauges -->
              <g transform="translate(235, 208)">
                <circle cx="0" cy="0" r="56" fill="rgba(10,18,16,0.78)" stroke="rgba(255,255,255,0.14)" stroke-width="6"/>
                <circle cx="0" cy="0" r="56" fill="none" stroke="#10B981" stroke-width="6" stroke-linecap="round" stroke-dasharray="310 360" transform="rotate(-90)" filter="url(#examGlow7)" class="exam-ring-gauge g1"/>
                <text x="0" y="-6" text-anchor="middle" fill="#A7F3D0" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">AST / ALT</text>
                <text x="0" y="12" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900" font-family="Pretendard, sans-serif">간 안전 PASS</text>
                <text x="0" y="28" text-anchor="middle" fill="#FEF08A" font-size="9.5" font-weight="700" font-family="Pretendard, sans-serif">99.2% 안심</text>
              </g>
              <g transform="translate(480, 178)">
                <circle cx="0" cy="0" r="60" fill="rgba(16,15,10,0.80)" stroke="rgba(255,255,255,0.14)" stroke-width="6"/>
                <circle cx="0" cy="0" r="60" fill="none" stroke="#FBBF24" stroke-width="6" stroke-linecap="round" stroke-dasharray="320 380" transform="rotate(-90)" filter="url(#examGlow7)" class="exam-ring-gauge g2"/>
                <text x="0" y="-8" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">HbA1c · 혈당</text>
                <text x="0" y="11" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900" font-family="Pretendard, sans-serif">당 대사 정밀</text>
                <text x="0" y="28" text-anchor="middle" fill="#6EE7B7" font-size="9.5" font-weight="700" font-family="Pretendard, sans-serif">인슐린 균형</text>
              </g>
              <g transform="translate(725, 208)">
                <circle cx="0" cy="0" r="56" fill="rgba(10,16,22,0.78)" stroke="rgba(255,255,255,0.14)" stroke-width="6"/>
                <circle cx="0" cy="0" r="56" fill="none" stroke="#38BDF8" stroke-width="6" stroke-linecap="round" stroke-dasharray="300 360" transform="rotate(-90)" filter="url(#examGlow7)" class="exam-ring-gauge g3"/>
                <text x="0" y="-6" text-anchor="middle" fill="#BAE6FD" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">LIPID · 내분비</text>
                <text x="0" y="12" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="900" font-family="Pretendard, sans-serif">대사질환 관리</text>
                <text x="0" y="28" text-anchor="middle" fill="#A7F3D0" font-size="9.5" font-weight="700" font-family="Pretendard, sans-serif">지질·호르몬</text>
              </g>
            </svg>`,
          metrics: [
            { code: 'LAB 01 · 간 안전성', tag: 'AST/ALT SAFE', title: '간 기능 수치 (AST · ALT) 점검', desc: '한약 복용 전·후 간 효소(AST·ALT) 수치를 확인하여 안전성을 꼼꼼히 점검합니다.', pct: '99%' },
            { code: 'LAB 02 · 당 대사', tag: 'HbA1c CARE', title: '공복혈당 · 당화혈색소 정밀 측정', desc: '당뇨 전단계·인슐린 저항성 및 혈당 스파이크 대사 지표를 체계적 관리', pct: '97%' },
            { code: 'LAB 03 · 내분비·지질', tag: 'METABOLIC', title: '콜레스테롤 · 중성지방 · 내분비', desc: '고지혈증·대사증후군 위험 인자와 내분비 호르몬 불균형을 통합 조절', pct: '96%' }
          ]
        },
        8: {
          code: 'APG VASCULAR & TOXIN SCAN · 말초 혈관 · 어혈 독소 검사',
          liveReadout: '가속도 맥파(APG) 혈관 탄성도 · 혈액 순환 속도 · 어혈 정체 분석',
          themeCol: '#F43F5E',
          accentCol: '#FDA4AF',
          svgHtml: `
            <svg class="exam-vector-svg exam-svg-8" viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="vesselPurifyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#881337" stop-opacity="0.48"/>
                  <stop offset="48%" stop-color="#D4AF37" stop-opacity="0.38"/>
                  <stop offset="100%" stop-color="#10B981" stop-opacity="0.42"/>
                </linearGradient>
                <filter id="examGlow8" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <!-- Micro-Vascular Conduit & Central Detoxification Filter Gate -->
              <path d="M110,228 Q480,172 850,228 L850,266 Q480,210 110,266 Z" fill="url(#vesselPurifyGrad)" stroke="rgba(253,230,138,0.55)" stroke-width="1.6"/>
              <!-- Central Detoxification Laser Gate -->
              <g transform="translate(480, 220)">
                <line x1="0" y1="-48" x2="0" y2="56" stroke="#6EE7B7" stroke-width="3" filter="url(#examGlow8)"/>
                <circle cx="0" cy="4" r="28" fill="none" stroke="#FEF08A" stroke-width="2" stroke-dasharray="5 4" class="exam-scope-ring-cw"/>
                <rect x="-88" y="-76" width="176" height="26" rx="13" fill="rgba(10,18,16,0.88)" stroke="#6EE7B7" stroke-width="1.3"/>
                <text x="0" y="-59" text-anchor="middle" fill="#A7F3D0" font-size="10.8" font-weight="800" font-family="Pretendard, sans-serif">✨ 어혈·독소 해독 정화 게이트</text>
              </g>
              <!-- APG Accelerated Plethysmogram Waveform (a-b-c-d-e peaks) -->
              <path class="exam-apg-waveform" d="M130,148 L210,148 L228,96 L246,168 L264,126 L282,154 L302,138 L330,148 L560,148 L578,92 L596,164 L614,122 L632,150 L652,136 L680,148 L830,148" fill="none" stroke="#FCA5A5" stroke-width="2.4" filter="url(#examGlow8)"/>
              <g transform="translate(235, 292)">
                <rect x="-95" y="-13" width="190" height="26" rx="13" fill="rgba(24,10,14,0.86)" stroke="#F87171" stroke-width="1.2"/>
                <text x="0" y="4" text-anchor="middle" fill="#FECACA" font-size="10.5" font-weight="800" font-family="Pretendard, sans-serif">⚠️ 정체된 어혈 · 혈관 내 독소</text>
              </g>
              <g transform="translate(725, 292)">
                <rect x="-102" y="-13" width="204" height="26" rx="13" fill="rgba(10,20,16,0.86)" stroke="#6EE7B7" stroke-width="1.2"/>
                <text x="0" y="4" text-anchor="middle" fill="#A7F3D0" font-size="10.5" font-weight="800" font-family="Pretendard, sans-serif">💎 해독 후 맑은 혈류 · 탄력 회복</text>
              </g>
            </svg>`,
          metrics: [
            { code: 'APG 01 · 혈관 탄성', tag: 'ELASTICITY', title: '가속도 맥파 · 혈관 노화도 단계', desc: '동맥 혈관의 탄성도와 경직도를 정밀 측정하여 혈관 건강 단계 판독', pct: '96%' },
            { code: 'APG 02 · 어혈·독소', tag: 'TOXIN DETOX', title: '혈액 속 어혈(瘀血) · 노폐물 정체', desc: '만성 피로·염증·통증의 원인인 혈관 내 어혈과 독소 축적도 분석', pct: '98%' },
            { code: 'APG 03 · 말초 혈류', tag: 'MICRO-FLOW ▲', title: '말초 혈액순환 · 손발저림·냉증', desc: '손발 끝 모세혈관까지 깨끗한 혈액과 산소가 도달하는 순환력 평가', pct: '97%' }
          ]
        },
        9: {
          code: 'PEDIATRIC GROWTH POTENTIAL · 소아·청소년 정밀 성장 검사',
          liveReadout: '무방사선 성장판 개방도 · 골연령(뼈나이) · 최종예상키 정밀 예측',
          themeCol: '#D4AF37',
          accentCol: '#FEF08A',
          svgHtml: `
            <svg class="exam-vector-svg exam-svg-9" viewBox="0 0 960 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id="growthCurveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#10B981"/>
                  <stop offset="55%" stop-color="#6EE7B7"/>
                  <stop offset="100%" stop-color="#FEF08A"/>
                </linearGradient>
                <filter id="examGlow9" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <!-- Baseline Trajectory vs Golden-Time Accelerated Final Height Curve -->
              <path d="M140,320 Q440,295 790,235" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-dasharray="6 6"/>
              <path class="exam-growth-curve-main" d="M140,320 Q420,255 790,108" fill="none" stroke="url(#growthCurveGrad)" stroke-width="4" stroke-linecap="round" filter="url(#examGlow9)"/>
              <!-- Milestone Nodes along Growth Curve -->
              <circle cx="140" cy="320" r="6" fill="#10B981"/>
              <circle cx="465" cy="212" r="7" fill="#6EE7B7" filter="url(#examGlow9)"/>
              <g transform="translate(465, 178)">
                <rect x="-88" y="-13" width="176" height="26" rx="13" fill="rgba(10,18,16,0.86)" stroke="#6EE7B7" stroke-width="1.3"/>
                <text x="0" y="4" text-anchor="middle" fill="#A7F3D0" font-size="10.5" font-weight="800" font-family="Pretendard, sans-serif">🌱 소아·청소년 성장 관리 적기</text>
              </g>
              <g transform="translate(790, 108)">
                <circle cx="0" cy="0" r="16" fill="rgba(253,230,138,0.28)" class="exam-doppler-pulse"/>
                <circle cx="0" cy="0" r="8" fill="#FEF08A" filter="url(#examGlow9)"/>
                <rect x="-152" y="-38" width="172" height="28" rx="14" fill="rgba(20,16,10,0.90)" stroke="#FEF08A" stroke-width="1.5"/>
                <text x="-66" y="-20" text-anchor="middle" fill="#FEF08A" font-size="11" font-weight="900" font-family="Pretendard, sans-serif">🎯 숨은 키 + 최종예상키 도약 ▲</text>
              </g>
              <!-- Right-Edge Illuminated Laser Stadiometer Scale (130cm ~ 185cm+) -->
              <g transform="translate(886, 78)">
                <line x1="0" y1="0" x2="0" y2="250" stroke="rgba(253,230,138,0.68)" stroke-width="2"/>
                <line x1="-12" y1="0" x2="0" y2="0" stroke="#FEF08A" stroke-width="2"/><text x="-16" y="4" text-anchor="end" fill="#FEF08A" font-size="10.5" font-weight="900" font-family="JetBrains Mono, monospace">185cm+</text>
                <line x1="-8" y1="50" x2="0" y2="50" stroke="#6EE7B7" stroke-width="1.5"/><text x="-16" y="54" text-anchor="end" fill="#A7F3D0" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">175cm</text>
                <line x1="-8" y1="100" x2="0" y2="100" stroke="#6EE7B7" stroke-width="1.5"/><text x="-16" y="104" text-anchor="end" fill="#A7F3D0" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">165cm</text>
                <line x1="-8" y1="150" x2="0" y2="150" stroke="#6EE7B7" stroke-width="1.5"/><text x="-16" y="154" text-anchor="end" fill="#A7F3D0" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">155cm</text>
                <line x1="-8" y1="200" x2="0" y2="200" stroke="#6EE7B7" stroke-width="1.5"/><text x="-16" y="204" text-anchor="end" fill="#A7F3D0" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">145cm</text>
                <line x1="-10" y1="250" x2="0" y2="250" stroke="#FEF08A" stroke-width="1.8"/><text x="-16" y="254" text-anchor="end" fill="#FDE68A" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">135cm</text>
              </g>
            </svg>`,
          metrics: [
            { code: 'GROWTH 01 · 성장판', tag: 'OPEN PLATE', title: '무방사선 성장판 개방도 · 연골층', desc: '방사선 걱정 없이 무릎·손목 성장판이 열려 있는 잔여 비율 판독', pct: '98%' },
            { code: 'GROWTH 02 · 뼈나이', tag: 'BONE AGE', title: '골연령(뼈나이) · 성조숙증 징후', desc: '실제 나이 대비 뼈나이와 사춘기 성호르몬 조기 진행 위험 체크', pct: '96%' },
            { code: 'GROWTH 03 · 예상키', tag: 'FINAL HEIGHT ▲', title: '뼈길이 · 숨은 키 · 최종예상키', desc: '체형 불균형 숨은 키 복원 및 골든타임 맞춤 치료 시 최종예상키 산출', pct: '99%' }
          ]
        }
      }[exId] || {
        code: 'BAREUN PRECISION DIAGNOSTIC · 정밀 검진',
        liveReadout: '실시간 생체 정밀 분석 가동 중',
        themeCol: '#10B981',
        accentCol: '#6EE7B7',
        svgHtml: '',
        metrics: []
      };

      const editorialHtml = renderEditorialTextZone(p);
      const sepClass = editorialHtml ? ' has-separated-editorial' : '';
      return `
        <!-- PLATE ${numStr}: Sample A Separated Director 9-Core Diagnostic Examination Cinema Motion Plate (Exam 0${exId}) -->
        <article class="project-details-item is-image is-clean-plate is-director-exam-plate exam-theme-${exId}${sepClass}${idx === 0 ? ' is-active-plate' : ''}" data-fullscreen data-exam-id="${exId}" itemscope itemtype="https://schema.org/MedicalWebPage">
          <span class="tiny-card-num-badge">${numStr}</span>
          <figure class="plate-media-inner exam-media-stage pure-visual-zone">
            <div class="exam-photo-kenburns-wrap">
              <img class="lusion-clean-media exam-living-photo" src="${p.imgSrc}" alt="${(p.title || '').replace(/"/g, '&quot;')}" draggable="false">
            </div>
            <div class="exam-cinema-scrim"></div>

            <div class="motion-video-stage is-clean-fx-overlay is-exam-shader-stage" data-frames="${p.imgSrc}" data-duration="6.0" style="position:absolute;inset:0;pointer-events:none;z-index:3;background:transparent;">
              <canvas class="plate-fx-canvas" data-fx="exam-retina-shader-${exId}" style="width:100%;height:100%;display:block;pointer-events:none;"></canvas>
            </div>

            <div class="exam-svg-motion-wrap" aria-hidden="true">
              ${EXAM_MOTION_SPEC.svgHtml}
            </div>

            <div class="exam-top-hud-bar">
              <span class="exam-hud-badge">
                <span class="exam-live-dot" style="background:${EXAM_MOTION_SPEC.themeCol};box-shadow:0 0 10px ${EXAM_MOTION_SPEC.themeCol};"></span>
                <span>${EXAM_MOTION_SPEC.code}</span>
              </span>
              <span class="exam-hud-telemetry-pill" data-exam-live-readout="${exId}">
                ${EXAM_MOTION_SPEC.liveReadout}
              </span>
            </div>

            <div class="exam-biometric-dock">
              ${EXAM_MOTION_SPEC.metrics.map((m, mIdx) => `
              <div class="exam-bio-card">
                <div class="exam-bio-top">
                  <span class="exam-bio-code">${m.code}</span>
                  <span class="exam-bio-tag">${m.tag}</span>
                </div>
                <strong class="exam-bio-title">${m.title}</strong>
                <p class="exam-bio-desc">${m.desc}</p>
                <div class="exam-bio-bar-track">
                  <div class="exam-bio-bar-fill bar-${mIdx + 1}" style="width:${m.pct};"></div>
                </div>
              </div>`).join('')}
            </div>
          </figure>${editorialHtml}
        </article>`;
    }

    const isContain = p.fit === 'contain';
    const mainImgSrc = p.imgSrc || (p.frames && p.frames[0]) || '';
    const cleanThumbsHtml = (p.thumbs && p.thumbs.length > 1) ? `
            <div class="plate-thumb-dock is-visual-floating-dock">
              ${p.thumbs.map((th, tIdx) => `
              <button type="button" class="plate-thumb-btn${tIdx === 0 ? ' active' : ''}" data-mode="clean" data-img="${th.img}" data-fit="${th.fit || 'cover'}" onclick="window.switchPlateThumb(event, this)">
                <img class="plate-thumb-preview" src="${th.img}" alt="${th.label}" loading="lazy" draggable="false">
                <span class="plate-thumb-label">${th.label}</span>
              </button>`).join('')}
            </div>` : '';
    const cleanFxCanvasHtml = p.fx ? `
            <div class="motion-video-stage is-clean-fx-overlay" data-frames="${mainImgSrc}" data-duration="${p.durationSec || 6.0}" style="position:absolute;inset:0;pointer-events:none;z-index:3;background:transparent;">
              <canvas class="plate-fx-canvas" data-fx="${p.fx}" style="width:100%;height:100%;display:block;pointer-events:none;"></canvas>
            </div>` : '';
    const editorialHtml = renderEditorialTextZone(p);
    const sepClass = editorialHtml ? ' has-separated-editorial' : '';
    return `
        <!-- PLATE ${numStr}: Sample A Separated Pure Image + Editorial Card -->
        <article class="project-details-item is-image is-clean-plate${sepClass}${idx === 0 ? ' is-active-plate' : ''}${isContain ? ' has-contain-media' : ''}"${p.fullscreen !== false ? ' data-fullscreen' : ''} itemscope itemtype="https://schema.org/MedicalWebPage">
          <span class="tiny-card-num-badge">${numStr}</span>
          <figure class="plate-media-inner pure-visual-zone">
            <img class="lusion-clean-media${isContain ? ' is-contain-fit' : ''}" src="${mainImgSrc}" alt="${(p.title || '').replace(/"/g, '&quot;')}" draggable="false" itemprop="image">${cleanFxCanvasHtml}${cleanThumbsHtml}
          </figure>${editorialHtml}
        </article>`;
  }).join('\n');

  const bodyExtraClasses = ['theme-hanji'];
  if (cardStyle.showNumBadge === false) bodyExtraClasses.push('hide-card-num-badge');
  if (cardStyle.showExamHud === true) bodyExtraClasses.push('show-exam-hud');

  const customLayoutColorsCss = (() => {
    const lc = page.theme && page.theme.layoutColors;
    if (!lc || !lc.enabled) return '';
    const pickText = (hex, darkTxt, lightTxt) => {
      const m = String(hex || '').trim().match(/^#?([0-9a-f]{6})$/i);
      if (!m) return darkTxt;
      const n = parseInt(m[1], 16);
      const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
      const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      return lum > 0.56 ? darkTxt : lightTxt;
    };
    const bannerBg = lc.bannerBg || '#2D5A43';
    const headerBg = lc.headerBg || '#FFFFFF';
    const bodyBg   = lc.bodyBg   || '#FFFFFF';
    const checkBg  = lc.checkBg  || '#F5F1E8';
    const accentBg = lc.accentBg || '#2D5A43';

    const bannerFg = pickText(bannerBg, '#171614', '#FFFFFF');
    const headerFg = pickText(headerBg, '#171614', '#FFFFFF');
    const bodyFg   = pickText(bodyBg,   '#171614', '#F8FAFC');
    const bodySub  = pickText(bodyBg,   '#5E4736', 'rgba(248,250,252,0.78)');
    const checkFg  = pickText(checkBg,  '#171614', '#F8FAFC');
    const accentFg = pickText(accentBg, '#0B1F16', '#FFFFFF');

    return `
    /* Studio Per-Layout Custom Color Overrides */
    body.theme-hanji .cta-nudge-msg,
    body.theme-hanji .daddy-doc-promise-card {
      background: ${bannerBg} !important;
      color: ${bannerFg} !important;
      border-color: rgba(0,0,0,0.12) !important;
    }
    body.theme-hanji .daddy-doc-promise-badge,
    body.theme-hanji .daddy-doc-promise-text {
      color: ${bannerFg} !important;
    }
    body.theme-hanji #header {
      background: ${headerBg} !important;
      border-bottom-color: rgba(128,128,128,0.22) !important;
    }
    body.theme-hanji .brand-logo {
      color: ${headerFg} !important;
    }
    body.theme-hanji .back-pill-btn,
    body.theme-hanji .clinic-tab:not(.active) {
      color: ${headerFg} !important;
      background: rgba(128,128,128,0.12) !important;
    }
    body.theme-hanji #project-details-meta {
      background: ${bodyBg} !important;
      color: ${bodyFg} !important;
    }
    body.theme-hanji #project-details-title {
      color: ${bodyFg} !important;
    }
    body.theme-hanji #project-details-desc p:first-child,
    body.theme-hanji .meta-subtitle-en {
      color: ${bodySub} !important;
    }
    body.theme-hanji .empathy-checklist-card,
    body.theme-hanji .empathy-check-item:not(.checked) {
      background: ${checkBg} !important;
      border-color: rgba(128,128,128,0.22) !important;
    }
    body.theme-hanji .empathy-check-text,
    body.theme-hanji .docent-active-caption {
      color: ${checkFg} !important;
    }
    body.theme-hanji .brand-logo-mark,
    body.theme-hanji .clinic-tab.active,
    body.theme-hanji .header-talk-btn,
    body.theme-hanji #project-details-launch-cta,
    body.theme-hanji .empathy-check-item.checked .empathy-check-box,
    body.theme-hanji .modal-submit-btn {
      background: ${accentBg} !important;
      border-color: ${accentBg} !important;
      color: ${accentFg} !important;
    }
    body.theme-hanji .meta-eyebrow,
    body.theme-hanji .empathy-checklist-title,
    body.theme-hanji .detail-trust-seal-num {
      color: ${pickText(bodyBg, accentBg, '#8FE0B0')} !important;
    }
    body.theme-hanji .project-details-item.is-active-plate {
      border-color: ${accentBg} !important;
    }`;
  })();

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${page.meta.title} — 바른한의원 대전본점 · 아빠 한의사 내 가족 주치의</title>
  <meta name="description" content="아빠 한의사 · 내 가족에게 직접 처방하고 시술한 치료만 시행하며 모든 환자를 내 가족처럼 진료하는 주치의 | ${page.meta.title} — ${(page.meta.desc && page.meta.desc[0]) || ''}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="바른한의원 대전본점 · 아빠 한의사">
  <meta property="og:title" content="${page.meta.title} — 바른한의원 대전본점 (아빠 한의사 · 내 가족 주치의)">
  <meta property="og:description" content="내 가족에게 처방하고 시술한 치료만 하는 아빠 한의사 · ${(page.meta.desc && page.meta.desc[0]) || ''}">
  <meta property="og:image" content="https://raw.githubusercontent.com/ajwei0508-cpu/bareun-homepage/main/homepage/${(page.bodyModelCard && page.bodyModelCard.bg) || 'bareun_step4_pain_chuna_healing.jpg'}">
  <link rel="icon" type="image/svg+xml" href="https://raw.githubusercontent.com/ajwei0508-cpu/bareun-homepage/main/homepage/bareun-favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Gowun+Batang:wght@400;700&family=Noto+Serif+KR:wght@400;600;700;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">
  <style>
    :root {
      --bg-dark: ${page.theme.bgDark};
      --bg-panel: ${page.theme.bgPanel};
      --accent: ${page.theme.accent};
      --accent-light: ${page.theme.accentLight};
      --secondary: ${page.theme.secondary};
      --gold: #D4AF37;
      --gold-light: #F3E5AB;
      --emerald: #10B981;
      --text-main: #F8FAFC;
      --text-sub: rgba(248, 250, 252, 0.76);
      --text-muted: rgba(248, 250, 252, 0.48);
      --border-subtle: rgba(255, 255, 255, 0.09);
      --border-gold: rgba(212, 175, 55, 0.35);
      --left-col-width: 455px;
      --sa-bg-top: ${cardStyle.bgTop || '#1b1815'};
      --sa-bg-bot: ${cardStyle.bgBot || '#13110f'};
      --sa-border: ${cardStyle.borderColor || 'rgba(197, 160, 89, 0.44)'};
      --sa-divider: ${cardStyle.dividerColor || 'rgba(212, 175, 55, 0.36)'};
      --sa-title-color: ${cardStyle.titleColor || '#fdfbf7'};
      --sa-hl-color: ${cardStyle.hlColor || '#f5d36c'};
      --sa-body-color: ${cardStyle.bodyColor || 'rgba(245, 240, 232, 0.84)'};
      --sa-title-size: ${titleSizeCss};
      --sa-body-size: ${bodySizeCss};
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      width: 100%;
      height: 100%;
      background-color: var(--bg-dark);
      color: var(--text-main);
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
      user-select: none;
    }

    .ambient-bg {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      background:
        radial-gradient(circle at 20% 24%, ${page.theme.glowA} 0%, transparent 50%),
        radial-gradient(circle at 80% 72%, ${page.theme.glowB} 0%, transparent 52%),
        linear-gradient(135deg, #0D1014 0%, var(--bg-dark) 55%, #090B0E 100%);
    }

    /* Top Header */
    #header {
      position: fixed;
      top: 0; left: 0; right: 0;
      height: 66px;
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 26px;
      background: rgba(12, 14, 18, 0.78);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border-subtle);
    }

    .header-left { display: flex; align-items: center; gap: 14px; }

    .brand-logo {
      text-decoration: none;
      color: var(--text-main);
      font-family: 'Noto Serif KR', serif;
      font-weight: 700;
      font-size: 1.05rem;
      letter-spacing: 0.04em;
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .brand-logo-mark {
      width: 8px; height: 8px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 12px var(--accent);
    }

    .back-pill-btn {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 7px 14px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: var(--text-main);
      text-decoration: none;
      font-size: 0.79rem;
      font-weight: 600;
      transition: all 0.25s ease;
    }

    .back-pill-btn:hover {
      background: var(--accent);
      color: #0B0D10;
      border-color: var(--accent);
      transform: translateX(-2px);
    }

    .header-center { display: flex; align-items: center; gap: 18px; }

    #project-details-header-info {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.73rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: var(--accent-light);
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.14);
    }

    #project-details-header-info svg {
      width: 14px; height: 14px;
      animation: arrowPulseRight 1.6s infinite ease-in-out;
    }

    @keyframes arrowPulseRight {
      0%, 100% { transform: translateX(0); opacity: 0.65; }
      50% { transform: translateX(4px); opacity: 1; }
    }

    .clinic-quick-tabs { display: flex; align-items: center; gap: 5px; }

    .clinic-tab {
      text-decoration: none;
      color: var(--text-muted);
      font-size: 0.76rem;
      font-weight: 600;
      padding: 6px 11px;
      border-radius: 999px;
      transition: all 0.2s ease;
      border: 1px solid transparent;
    }

    .clinic-tab:hover { color: var(--text-main); background: rgba(255, 255, 255, 0.06); }

    .clinic-tab.active {
      color: #0D0F12;
      background: var(--accent-light);
      border-color: var(--accent);
      font-weight: 800;
    }

    #header .header-left,
    #header .header-right {
      flex-shrink: 0;
    }
    #header .header-center {
      min-width: 0;
      flex: 1 1 auto;
      display: flex;
      justify-content: center;
      overflow: visible;
    }
    .clinic-quick-tabs {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      flex-wrap: nowrap;
    }
    #header .back-pill-btn,
    #header .clinic-tab,
    #header .header-studio-btn,
    #header .header-talk-btn {
      white-space: nowrap !important;
      flex-shrink: 0 !important;
    }
    .floating-hanji-btn {
      position: fixed;
      right: 20px;
      bottom: 24px;
      z-index: 9998;
      width: 44px;
      height: 44px;
      border-radius: 999px;
      background: rgba(23, 22, 20, 0.88);
      color: #F5EFE4;
      border: 1px solid rgba(212, 175, 55, 0.45);
      box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .floating-hanji-btn .hanji-icon {
      font-size: 20px;
      line-height: 1;
    }
    .floating-hanji-btn .hanji-tooltip {
      position: absolute;
      right: 52px;
      top: 50%;
      transform: translateY(-50%) translateX(6px);
      opacity: 0;
      pointer-events: none;
      background: #171614;
      color: #F5EFE4;
      border: 1px solid rgba(212, 175, 55, 0.4);
      padding: 5px 10px;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 4px 14px rgba(0,0,0,0.25);
      transition: all 0.2s ease;
    }
    .floating-hanji-btn:hover {
      transform: scale(1.08);
      border-color: #D4AF37;
      background: #2D5A43;
      box-shadow: 0 6px 22px rgba(212, 175, 55, 0.4);
    }
    .floating-hanji-btn:hover .hanji-tooltip {
      opacity: 1;
      transform: translateY(-50%) translateX(0);
    }
    body.theme-hanji .floating-hanji-btn {
      background: rgba(247, 243, 235, 0.94);
      color: #2D251E;
      border: 1px solid rgba(139, 107, 73, 0.35);
      box-shadow: 0 4px 16px rgba(139, 107, 73, 0.2);
    }
    body.theme-hanji .floating-hanji-btn .hanji-tooltip {
      background: #FAF7F2;
      color: #2D251E;
      border-color: rgba(139, 107, 73, 0.35);
    }
    @media (max-width: 1560px) and (min-width: 1025px) {
      #header { padding-left: 14px !important; padding-right: 14px !important; gap: 8px !important; }
      #header .back-pill-btn { padding: 5px 9px !important; font-size: 0.72rem !important; }
      #header .clinic-tab { padding: 5px 8px !important; font-size: 0.72rem !important; }
      #header .header-studio-btn,
      #header .header-talk-btn { padding: 5px 10px !important; font-size: 0.72rem !important; }
    }
    @media (max-width: 1360px) and (min-width: 1025px) {
      #header { padding-left: 10px !important; padding-right: 10px !important; gap: 6px !important; }
      .brand-logo { font-size: 0.88rem !important; }
      #header .back-pill-btn { padding: 4px 7px !important; font-size: 0.70rem !important; gap: 4px !important; }
      .clinic-quick-tabs { gap: 3px !important; }
      #header .clinic-tab { padding: 4px 6px !important; font-size: 0.70rem !important; }
    }
    @media (max-width: 1200px) and (min-width: 1025px) {
      #header { padding-left: 8px !important; padding-right: 8px !important; gap: 4px !important; }
      .brand-logo { font-size: 0.84rem !important; }
      #header .back-pill-btn { padding: 3px 6px !important; font-size: 0.68rem !important; gap: 3px !important; }
      .clinic-quick-tabs { gap: 2px !important; }
      #header .clinic-tab { padding: 3px 5px !important; font-size: 0.68rem !important; }
    }    @media (max-width: 1560px) and (min-width: 1025px) {
      #header { padding-left: 16px !important; padding-right: 16px !important; gap: 8px !important; }
      #header .back-pill-btn { padding: 6px 10px !important; font-size: 0.74rem !important; }
      #header .clinic-tab { padding: 5px 9px !important; font-size: 0.73rem !important; }
      #header .header-vis-btn,
      #header .header-studio-btn,
      #header .header-talk-btn { padding: 6px 12px !important; font-size: 0.75rem !important; }
    }
    .header-right { display: flex; align-items: center; gap: 8px; }

    .header-talk-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 18px;
      border-radius: 999px;
      background: linear-gradient(135deg, var(--accent) 0%, #B8860B 100%);
      color: #0B0D10;
      font-size: 0.8rem;
      font-weight: 800;
      border: none;
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .header-talk-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(212, 175, 55, 0.35);
    }

    /* Main Split Stage */
    #project-details {
      position: relative;
      z-index: 10;
      width: 100vw;
      height: 100vh;
      padding-top: 66px;
      display: flex;
      overflow: hidden;
    }

    /* LEFT CLINIC GUIDE & EMPATHY CHECKLIST PANEL */
    #project-details-meta {
      width: var(--left-col-width);
      min-width: var(--left-col-width);
      height: calc(100vh - 66px);
      background: var(--bg-panel);
      backdrop-filter: blur(28px);
      border-right: 1px solid var(--border-subtle);
      padding: 24px 28px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 14px;
      z-index: 30;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
    }

    .meta-eyebrow {
      font-size: 0.69rem;
      font-weight: 700;
      letter-spacing: 0.17em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 6px;
    }

    #project-details-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.85rem;
      font-weight: 900;
      line-height: 1.18;
      letter-spacing: -0.02em;
      color: var(--text-main);
      margin-bottom: 4px;
    }

    .meta-subtitle-en {
      font-family: 'Cormorant Garamond', serif;
      font-style: italic;
      font-size: 1.04rem;
      color: var(--accent-light);
      opacity: 0.85;
      margin-bottom: 12px;
    }

    #project-details-desc {
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 0.82rem;
      line-height: 1.62;
      color: var(--text-sub);
      margin-bottom: 14px;
      word-break: keep-all;
    }

    /* Interactive Patient Empathy Daily Discomfort Checklist */
    .empathy-checklist-card {
      background: rgba(255, 255, 255, 0.035);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 16px;
      padding: 15px 16px;
      margin-bottom: 14px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
    }

    .empathy-checklist-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }

    .empathy-checklist-title {
      font-size: 0.82rem;
      font-weight: 800;
      color: var(--accent-light);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .empathy-count-badge {
      font-size: 0.7rem;
      font-weight: 800;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(212, 175, 55, 0.16);
      border: 1px solid rgba(212, 175, 55, 0.38);
      color: var(--accent-light);
      transition: all 0.25s ease;
    }

    .empathy-count-badge.active {
      background: var(--accent);
      color: #0B0D10;
      box-shadow: 0 0 14px rgba(212, 175, 55, 0.45);
    }

    .empathy-checklist-sub {
      font-size: 0.73rem;
      color: var(--text-muted);
      margin-bottom: 10px;
    }

    .empathy-checklist-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .empathy-check-item {
      display: flex;
      align-items: flex-start;
      gap: 9px;
      padding: 8px 10px;
      border-radius: 10px;
      background: rgba(0, 0, 0, 0.26);
      border: 1px solid rgba(255, 255, 255, 0.07);
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .empathy-check-item:hover {
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(255, 255, 255, 0.18);
    }

    .empathy-check-item.checked {
      background: rgba(16, 185, 129, 0.13);
      border-color: rgba(110, 231, 183, 0.55);
      box-shadow: 0 4px 14px rgba(16, 185, 129, 0.14);
    }

    .empathy-check-input {
      display: none;
    }

    .empathy-check-box {
      width: 17px;
      height: 17px;
      min-width: 17px;
      border-radius: 5px;
      border: 1.5px solid rgba(255, 255, 255, 0.32);
      background: rgba(255, 255, 255, 0.04);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-top: 1px;
      color: transparent;
      transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .empathy-check-box svg {
      width: 11px;
      height: 11px;
      transform: scale(0.5);
      transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .empathy-check-item.checked .empathy-check-box {
      background: var(--emerald);
      border-color: #6EE7B7;
      color: #06281E;
    }

    .empathy-check-item.checked .empathy-check-box svg {
      transform: scale(1);
    }

    .empathy-check-text {
      font-size: 0.77rem;
      line-height: 1.42;
      color: rgba(248, 250, 252, 0.84);
      word-break: keep-all;
    }

    .empathy-check-item.checked .empathy-check-text {
      color: #FFFFFF;
      font-weight: 600;
    }

    .empathy-count-badge.is-tier-1 {
      background: #16A34A !important;
      border-color: #4ADE80 !important;
      color: #FFFFFF !important;
      box-shadow: 0 0 12px rgba(22, 163, 74, 0.48);
    }

    .empathy-count-badge.is-tier-2 {
      background: #F97316 !important;
      border-color: #FDBA74 !important;
      color: #FFFFFF !important;
      box-shadow: 0 0 14px rgba(249, 115, 22, 0.52);
    }

    .empathy-count-badge.is-tier-3 {
      background: #EA580C !important;
      border-color: #FB923C !important;
      color: #FFFFFF !important;
      box-shadow: 0 0 15px rgba(234, 88, 12, 0.58);
    }

    .empathy-count-badge.is-tier-4 {
      background: #DC2626 !important;
      border-color: #F87171 !important;
      color: #FFFFFF !important;
      box-shadow: 0 0 16px rgba(220, 38, 38, 0.65);
      animation: severeBadgePulse 1.2s infinite ease-in-out;
    }

    .empathy-count-badge.is-tier-5 {
      background: #B91C1C !important;
      border-color: #FCA5A5 !important;
      color: #FEF08A !important;
      box-shadow: 0 0 20px rgba(239, 68, 68, 0.85);
      animation: severeBadgePulse 0.85s infinite ease-in-out;
    }

    @keyframes severeBadgePulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    /* 5-Stage Doctor Comment Board inside Empathy Checklist (초록 -> 주황 -> 레드) */
    .empathy-severity-board {
      margin-top: 12px;
      display: none;
      flex-direction: column;
      gap: 8px;
      padding: 13px 14px;
      border-radius: 14px;
      background: rgba(22, 163, 74, 0.18);
      border: 1.5px solid rgba(34, 197, 94, 0.45);
      transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .doc-comment-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .doc-comment-eyebrow {
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      color: #FDE68A;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }

    .doc-comment-pill {
      font-size: 0.66rem;
      font-weight: 900;
      padding: 3px 9px;
      border-radius: 999px;
      background: #16A34A;
      color: #FFFFFF;
      border: 1px solid #86EFAC;
    }

    .doc-comment-progress-track {
      width: 100%;
      height: 8px;
      border-radius: 999px;
      background: linear-gradient(90deg, rgba(22, 163, 74, 0.25) 0%, rgba(249, 115, 22, 0.25) 50%, rgba(220, 38, 38, 0.25) 100%);
      overflow: hidden;
    }

    .doc-comment-progress-fill {
      height: 100%;
      width: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #16A34A 0%, #F97316 50%, #DC2626 100%);
      transition: width 0.38s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease;
    }

    .doc-comment-headline {
      font-size: 0.92rem;
      font-weight: 900;
      color: #FFFFFF;
      line-height: 1.3;
      letter-spacing: -0.02em;
      word-break: keep-all;
    }

    .doc-comment-body {
      font-size: 0.77rem;
      font-weight: 600;
      line-height: 1.52;
      color: rgba(248, 250, 252, 0.92);
      word-break: keep-all;
    }

    /* Tier 1: 1개 체크 — 녹색 (Green · 초기 관리 권장) */
    .empathy-severity-board.tier-1 {
      background: linear-gradient(135deg, rgba(22, 163, 74, 0.36) 0%, rgba(21, 128, 61, 0.26) 100%);
      border: 2px solid #22C55E;
      box-shadow: 0 6px 20px rgba(22, 163, 74, 0.28);
    }
    .empathy-severity-board.tier-1 .doc-comment-pill {
      background: #16A34A;
      border-color: #86EFAC;
    }
    .empathy-severity-board.tier-1 .doc-comment-progress-fill {
      background: linear-gradient(90deg, #16A34A, #22C55E);
    }
    .empathy-severity-board.tier-1 .doc-comment-headline {
      color: #86EFAC;
    }

    /* Tier 2: 2개 체크 — 주황색 (Orange · 주의 20% 진행중) */
    .empathy-severity-board.tier-2 {
      background: linear-gradient(135deg, rgba(249, 115, 22, 0.36) 0%, rgba(234, 88, 12, 0.26) 100%);
      border: 2px solid #F97316;
      box-shadow: 0 6px 20px rgba(249, 115, 22, 0.32);
    }
    .empathy-severity-board.tier-2 .doc-comment-pill {
      background: #F97316;
      border-color: #FED7AA;
    }
    .empathy-severity-board.tier-2 .doc-comment-progress-fill {
      background: linear-gradient(90deg, #16A34A 0%, #F97316 100%);
    }
    .empathy-severity-board.tier-2 .doc-comment-headline {
      color: #FED7AA;
    }

    /* Tier 3: 3개 체크 — 진한 주황색 (Deep Orange · 위험 50% 고생중) */
    .empathy-severity-board.tier-3 {
      background: linear-gradient(135deg, rgba(234, 88, 12, 0.42) 0%, rgba(194, 65, 12, 0.30) 100%);
      border: 2px solid #FB923C;
      box-shadow: 0 8px 24px rgba(234, 88, 12, 0.38);
    }
    .empathy-severity-board.tier-3 .doc-comment-pill {
      background: #EA580C;
      border-color: #FED7AA;
    }
    .empathy-severity-board.tier-3 .doc-comment-progress-fill {
      background: linear-gradient(90deg, #16A34A 0%, #F97316 55%, #EA580C 100%);
    }
    .empathy-severity-board.tier-3 .doc-comment-headline {
      color: #FFEDD5;
    }

    /* Tier 4: 4개 체크 — 레드 (Red · 심각 70% 위태함) */
    .empathy-severity-board.tier-4 {
      background: linear-gradient(135deg, rgba(220, 38, 38, 0.44) 0%, rgba(153, 27, 27, 0.34) 100%);
      border: 2px solid #EF4444;
      box-shadow: 0 8px 26px rgba(220, 38, 38, 0.48);
      animation: severeCardPulse 1.3s infinite ease-in-out;
    }
    .empathy-severity-board.tier-4 .doc-comment-pill {
      background: #DC2626;
      border-color: #FECACA;
    }
    .empathy-severity-board.tier-4 .doc-comment-progress-fill {
      background: linear-gradient(90deg, #16A34A 0%, #F97316 45%, #EF4444 100%);
    }
    .empathy-severity-board.tier-4 .doc-comment-headline {
      color: #FECACA;
    }

    /* Tier 5: 5개 모두 체크 — 강렬한 레드 (Crimson Red · 100% 긴급 경보) */
    .empathy-severity-board.tier-5 {
      background: linear-gradient(135deg, rgba(185, 28, 28, 0.94) 0%, rgba(127, 29, 29, 0.96) 100%);
      border: 2.5px solid #EF4444;
      box-shadow: 0 10px 32px rgba(220, 38, 38, 0.68);
      animation: severeCardPulse 0.9s infinite ease-in-out;
    }
    .empathy-severity-board.tier-5 .doc-comment-pill {
      background: #DC2626;
      border-color: #FEF08A;
      color: #FFFFFF;
    }
    .empathy-severity-board.tier-5 .doc-comment-progress-fill {
      background: linear-gradient(90deg, #16A34A 0%, #F97316 40%, #DC2626 100%);
    }
    .empathy-severity-board.tier-5 .doc-comment-headline {
      color: #FEF08A !important;
      font-size: 0.96rem;
    }
    .empathy-severity-board.tier-5 .doc-comment-body {
      color: #FFFFFF !important;
    }

    @keyframes severeCardPulse {
      0%, 100% { box-shadow: 0 8px 24px rgba(220, 38, 38, 0.38); }
      50% { box-shadow: 0 8px 32px rgba(239, 68, 68, 0.75); }
    }

    /* ============================================================================
       5/5 CHECKLIST FULL-SCREEN CENTER URGENT SLAM ANIMATION & "쾅! 쾅!" OVERLAY
       ============================================================================ */
    @keyframes screenHeavyImpactShake {
      0%, 100% { transform: translate3d(0, 0, 0); }
      12% { transform: translate3d(-12px, -9px, 0) rotate(-0.8deg); }
      24% { transform: translate3d(11px, 8px, 0) rotate(0.8deg); }
      36% { transform: translate3d(-9px, 6px, 0) rotate(-0.5deg); }
      48% { transform: translate3d(9px, -7px, 0) rotate(0.5deg); }
      64% { transform: translate3d(-5px, 4px, 0); }
      80% { transform: translate3d(4px, -3px, 0); }
    }

    body.urgent-impact-shaking {
      animation: screenHeavyImpactShake 0.42s cubic-bezier(0.36, 0.07, 0.19, 0.97);
    }

    #urgent-5check-alert-modal {
      position: fixed;
      inset: 0;
      z-index: 15000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background:
        radial-gradient(circle at 50% 50%, rgba(185, 28, 28, 0.45) 0%, rgba(15, 5, 7, 0.94) 72%),
        rgba(8, 4, 6, 0.92);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    #urgent-5check-alert-modal.open {
      display: flex;
    }

    .urgent-5check-dialog {
      position: relative;
      width: min(680px, 94vw);
      border-radius: 28px;
      padding: 36px 34px 30px;
      background: linear-gradient(155deg, #24080B 0%, #140507 58%, #1C080A 100%);
      border: 2.5px solid #EF4444;
      box-shadow:
        0 35px 100px rgba(0, 0, 0, 0.92),
        0 0 65px rgba(220, 38, 38, 0.55),
        inset 0 0 0 2px rgba(253, 230, 138, 0.22);
      text-align: center;
      color: #FFFFFF;
      overflow: hidden;
    }

    .urgent-shockwave-ring {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 140px;
      height: 140px;
      border-radius: 50%;
      border: 4px solid rgba(248, 113, 113, 0.9);
      transform: translate(-50%, -50%) scale(0.2);
      opacity: 0;
      pointer-events: none;
    }

    #urgent-5check-alert-modal.open .urgent-shockwave-ring.ring-1 {
      animation: urgentShockwaveExpand 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.02s forwards;
    }

    #urgent-5check-alert-modal.open .urgent-shockwave-ring.ring-2 {
      border-color: rgba(253, 230, 138, 0.95);
      animation: urgentShockwaveExpand 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.36s forwards;
    }

    @keyframes urgentShockwaveExpand {
      0% { transform: translate(-50%, -50%) scale(0.2); opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(5.2); opacity: 0; }
    }

    /* 1st Impact ("쾅!" at 0ms): Top Red Warning Seal Stamp */
    .urgent-slam-stage-1 {
      opacity: 0;
      transform: scale(2.8) translateY(-30px);
    }

    #urgent-5check-alert-modal.open .urgent-slam-stage-1 {
      animation: heavyStampSlam 0.36s cubic-bezier(0.18, 1.25, 0.4, 1) 0.01s forwards;
    }

    /* 2nd Impact ("쾅!" at 360ms): Main Serious Headline Stamp */
    .urgent-slam-stage-2 {
      opacity: 0;
      transform: scale(2.6) rotate(-2deg);
    }

    #urgent-5check-alert-modal.open .urgent-slam-stage-2 {
      animation: heavyStampSlamMain 0.42s cubic-bezier(0.18, 1.3, 0.38, 1) 0.36s forwards;
    }

    @keyframes heavyStampSlam {
      0% { opacity: 0; transform: scale(2.8) translateY(-28px); filter: blur(8px); }
      70% { opacity: 1; transform: scale(0.93) translateY(3px); filter: blur(0); }
      86% { transform: scale(1.04); }
      100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
    }

    @keyframes heavyStampSlamMain {
      0% { opacity: 0; transform: scale(2.65) rotate(-3deg); filter: blur(10px); }
      68% { opacity: 1; transform: scale(0.92) rotate(0.6deg); filter: blur(0); }
      85% { transform: scale(1.05) rotate(-0.3deg); }
      100% { opacity: 1; transform: scale(1) rotate(0deg); filter: blur(0); }
    }

    .urgent-top-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 7px 18px;
      border-radius: 999px;
      background: linear-gradient(135deg, #DC2626, #991B1B);
      border: 1.5px solid #FCA5A5;
      color: #FEF08A;
      font-size: 0.8rem;
      font-weight: 900;
      letter-spacing: 0.08em;
      margin-bottom: 18px;
      box-shadow: 0 6px 22px rgba(220, 38, 38, 0.6);
    }

    .urgent-stamp-box {
      position: relative;
      margin: 4px auto 20px;
      padding: 22px 20px;
      border-radius: 20px;
      background: rgba(153, 27, 27, 0.28);
      border: 3px double #F87171;
      box-shadow: inset 0 0 30px rgba(220, 38, 38, 0.35), 0 12px 32px rgba(0, 0, 0, 0.55);
    }

    .urgent-main-headline {
      font-family: 'Noto Serif KR', serif;
      font-size: clamp(1.55rem, 3.2vw, 2.35rem);
      font-weight: 900;
      line-height: 1.34;
      letter-spacing: -0.03em;
      color: #FFFFFF;
      text-shadow: 0 4px 20px rgba(220, 38, 38, 0.85);
      word-break: keep-all;
      margin: 0;
    }

    .urgent-main-headline em {
      font-style: normal;
      color: #FEF08A;
      display: block;
      font-size: clamp(1.7rem, 3.5vw, 2.55rem);
      margin-top: 4px;
      text-decoration: underline;
      text-decoration-color: #EF4444;
      text-underline-offset: 6px;
    }

    .urgent-sub-desc {
      font-size: 0.92rem;
      line-height: 1.6;
      color: rgba(254, 226, 226, 0.94);
      margin: 0 auto 22px;
      max-width: 540px;
      font-weight: 600;
      word-break: keep-all;
    }

    .urgent-sub-desc strong {
      color: #FEF08A;
      font-weight: 800;
    }

    .urgent-actions-row {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 10px;
      margin-bottom: 12px;
    }

    .urgent-btn-primary {
      padding: 14px 18px;
      border-radius: 14px;
      border: 1.5px solid #FEF08A;
      background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
      color: #FFFFFF;
      font-size: 0.92rem;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 10px 28px rgba(220, 38, 38, 0.55);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .urgent-btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 34px rgba(239, 68, 68, 0.75);
    }

    .urgent-btn-tel {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 14px 16px;
      border-radius: 14px;
      border: 1.5px solid rgba(253, 230, 138, 0.55);
      background: rgba(255, 255, 255, 0.08);
      color: #FEF08A;
      font-size: 0.86rem;
      font-weight: 800;
      text-decoration: none;
      transition: background 0.2s ease;
    }

    .urgent-btn-tel:hover {
      background: rgba(253, 230, 138, 0.2);
    }

    .urgent-btn-close {
      width: 100%;
      padding: 10px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: rgba(255, 255, 255, 0.05);
      color: rgba(255, 255, 255, 0.78);
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }

    @media (max-width: 640px) {
      .urgent-5check-dialog {
        padding: 26px 20px 22px;
      }
      .urgent-actions-row {
        grid-template-columns: 1fr;
      }
    }

    .cta-nudge-msg {
      font-size: 0.74rem;
      font-weight: 700;
      color: var(--accent-light);
      background: rgba(16, 185, 129, 0.08);
      border: 1px dashed rgba(16, 185, 129, 0.38);
      border-radius: 10px;
      padding: 8px 11px;
      margin-bottom: 8px;
      line-height: 1.42;
      word-break: keep-all;
    }

    body.theme-hanji .cta-nudge-msg {
      background: #E8F2EC;
      border-color: rgba(45, 90, 67, 0.36);
      color: #2D5A43;
    }

    #project-details-launch-cta {
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 12px 18px;
      border-radius: 999px;
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.22), rgba(16, 185, 129, 0.18));
      border: 1px solid var(--accent);
      color: #FFFFFF;
      font-size: 0.84rem;
      font-weight: 800;
      transition: all 0.25s ease;
      cursor: pointer;
    }

    #project-details-launch-cta:hover {
      background: var(--accent);
      color: #0B0D10;
      box-shadow: 0 8px 25px rgba(212, 175, 55, 0.35);
    }

    .cta-left-group { display: flex; align-items: center; gap: 9px; }

    #project-details-launch-cta-dot {
      width: 8px; height: 8px;
      border-radius: 50%;
      background: var(--emerald);
      box-shadow: 0 0 8px var(--emerald);
    }

    .extra-detail-link {
      display: block;
      text-align: center;
      margin-top: 8px;
      padding: 8px 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: var(--accent-light);
      font-size: 0.75rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .extra-detail-link:hover {
      background: rgba(255, 255, 255, 0.12);
      border-color: var(--accent);
    }

    /* Live Story Docent Box */
    .live-plate-docent {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border-gold);
      border-radius: 14px;
      padding: 13px 15px;
    }

    .docent-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 7px;
    }

    .docent-step-badge {
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.14em;
      color: var(--accent-light);
    }

    .plate-jump-dots { display: flex; gap: 5px; }

    .plate-dot-btn {
      width: 22px; height: 22px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: transparent;
      color: var(--text-muted);
      font-size: 0.65rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .plate-dot-btn.active,
    .plate-dot-btn:hover {
      background: var(--accent);
      color: #0B0D10;
      border-color: var(--accent);
    }

    .docent-active-caption {
      font-size: 0.78rem;
      line-height: 1.5;
      color: #FFFFFF;
      font-weight: 500;
      min-height: 2.9em;
      word-break: keep-all;
    }

    /* RIGHT HORIZONTAL MOTION-VIDEO STORYTELLING RUNWAY */
    #project-details-items-wrapper {
      flex: 1;
      height: calc(100vh - 66px);
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      cursor: grab;
    }

    #project-details-items-wrapper:active { cursor: grabbing; }

    #project-details-items-move-container {
      display: flex;
      align-items: center;
      gap: 32px;
      padding: 0 56px;
      height: 100%;
      will-change: transform;
    }

    .project-details-item {
      position: relative;
      width: 56vw;
      max-width: 820px;
      height: 76vh;
      max-height: 680px;
      border-radius: 22px;
      overflow: hidden;
      flex-shrink: 0;
      background: #101318;
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
      transition: border-color 0.4s ease, box-shadow 0.4s ease;
    }

    .project-details-item[data-fullscreen] {
      width: 66vw;
      max-width: 960px;
      height: 81vh;
      max-height: 730px;
    }

    .project-details-item.is-active-plate {
      border-color: rgba(212, 175, 55, 0.65);
      box-shadow: 0 32px 85px rgba(0, 0, 0, 0.78), 0 0 36px rgba(212, 175, 55, 0.14);
    }

    .plate-media-inner {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    /* Lusion Oryzo_AI Clean Video & Image Plates */
    .project-details-item.is-clean-plate {
      border-radius: 20px;
      border: 1px solid rgba(255, 237, 215, 0.12);
      background: #14100E;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
    }

    .project-details-item.is-clean-plate.is-active-plate {
      border-color: rgba(255, 237, 215, 0.36);
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.72);
    }

    .lusion-clean-media {
      position: absolute;
      inset: -4%;
      width: 108%;
      height: 108%;
      object-fit: cover;
      object-position: center center;
      display: block;
      will-change: transform;
      transition: transform 0.12s linear, opacity 0.18s ease;
    }

    .lusion-clean-media.is-contain-fit {
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      object-fit: contain !important;
      object-position: center 12px !important;
      padding: 12px 18px 158px !important;
      background: radial-gradient(circle at 50% 42%, #1D1814 0%, #0D0A08 100%);
    }

    .project-details-item.is-clean-video-contain,
    body.theme-hanji .project-details-item.is-clean-video-contain {
      background: #000000 !important;
    }

    .project-details-item.is-clean-video-contain .plate-media-inner,
    .project-details-item.is-clean-video-contain .motion-video-stage {
      background: #000000 !important;
    }

    .lusion-clean-media.is-video-contain-fit {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      object-fit: contain !important;
      object-position: center center !important;
      padding: 0 !important;
      margin: 0 !important;
      background: #000000 !important;
      transform: none !important;
    }

    .project-details-item.has-contain-media .visual-sci-overlay {
      opacity: 0;
      pointer-events: none;
    }

    .plate-thumb-dock {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
      margin-bottom: 10px;
      pointer-events: auto;
    }

    .plate-thumb-btn {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 10px 4px 4px;
      border-radius: 10px;
      background: rgba(12, 15, 20, 0.84);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1.5px solid rgba(255, 255, 255, 0.22);
      color: rgba(248, 250, 252, 0.88);
      cursor: pointer;
      pointer-events: auto;
      transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);
    }

    .plate-thumb-btn:hover {
      background: rgba(255, 255, 255, 0.14);
      border-color: rgba(253, 230, 138, 0.65);
      transform: translateY(-2px);
    }

    .plate-thumb-btn.active {
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.36) 0%, rgba(16, 185, 129, 0.24) 100%);
      border-color: var(--accent-light);
      color: #FFFFFF;
      box-shadow: 0 8px 22px rgba(212, 175, 55, 0.38);
      transform: translateY(-2px);
    }

    .plate-thumb-preview {
      width: 44px;
      height: 30px;
      border-radius: 6px;
      object-fit: cover;
      border: 1px solid rgba(255, 255, 255, 0.25);
      flex-shrink: 0;
      background: #0F1216;
    }

    .plate-thumb-btn.active .plate-thumb-preview {
      border-color: #FEF08A;
    }

    .plate-thumb-label {
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: -0.01em;
      white-space: nowrap;
    }

    .plate-thumb-btn.active .plate-thumb-label {
      color: #FEF08A;
    }

    @media (max-width: 1024px) {
      .lusion-clean-media.is-contain-fit {
        padding: 8px 10px 136px !important;
      }
      .plate-thumb-dock {
        gap: 5px;
        margin-bottom: 6px;
      }
      .plate-thumb-btn {
        padding: 3px 7px 3px 3px;
        gap: 5px;
        border-radius: 8px;
      }
      .plate-thumb-preview {
        width: 30px;
        height: 21px;
      }
      .plate-thumb-label {
        font-size: 0.63rem;
      }
    }

    .clean-plate-scrim {
      position: absolute;
      inset: 0;
      z-index: 2;
      background: linear-gradient(
        180deg,
        rgba(10, 8, 7, 0) 0%,
        rgba(10, 8, 7, 0) 58%,
        rgba(10, 8, 7, 0.78) 100%
      );
      pointer-events: none;
    }

    .clean-plate-caption {
      position: absolute;
      left: 28px;
      right: 28px;
      bottom: 24px;
      z-index: 4;
      pointer-events: none;
    }

    .clean-step-label {
      display: inline-block;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--accent-light);
      opacity: 0.85;
      margin-bottom: 6px;
    }

    .clean-spec-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 8px;
    }

    .clean-spec-tag {
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(18, 14, 12, 0.72);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 237, 215, 0.22);
      color: #FFEDD7;
      font-size: 0.71rem;
      font-weight: 600;
    }

    /* ============================================================================
       EMPEROR GONGJINDAN 10-PAGE BROCHURE PANORAMA ARCHIVE CARD
       ============================================================================ */
    .project-details-item.is-gongjindan-panorama-plate {
      width: min(76vw, 1140px);
      max-width: 1140px;
      height: 84vh;
      max-height: 760px;
      background: radial-gradient(circle at 50% 35%, #201A13 0%, #100D0A 100%);
      border: 1.5px solid rgba(212, 175, 55, 0.48);
      box-shadow: 0 32px 90px rgba(0, 0, 0, 0.85), inset 0 0 0 1px rgba(253, 230, 138, 0.14);
      cursor: default;
    }

    .gjd-panorama-inner {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 10px 12px 8px;
      gap: 6px;
      width: 100%;
      height: 100%;
    }

    .gjd-pano-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      flex-shrink: 0;
      padding: 0 2px;
    }

    .gjd-pano-eyebrow {
      display: none;
    }

    .gjd-pano-main-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.08rem;
      font-weight: 800;
      color: #FFFFFF;
      line-height: 1.2;
      margin: 0;
    }

    .gjd-pano-main-title .title-key-em {
      color: #FDE68A;
      text-decoration: underline;
      text-decoration-color: rgba(212, 175, 55, 0.65);
      text-underline-offset: 4px;
    }

    .gjd-pano-sub {
      display: none;
    }

    .gjd-pano-controls {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .gjd-pano-nav-btn,
    .gjd-pano-auto-btn,
    .gjd-pano-zoom-btn {
      padding: 5px 11px;
      border-radius: 999px;
      border: 1px solid rgba(212, 175, 55, 0.42);
      background: rgba(20, 16, 12, 0.88);
      color: #FDE68A;
      font-size: 0.71rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
    }

    .gjd-pano-nav-btn:hover,
    .gjd-pano-zoom-btn:hover,
    .gjd-pano-auto-btn.active {
      background: linear-gradient(135deg, #D4AF37 0%, #B45309 100%);
      color: #0E0B08;
      border-color: #FEF08A;
      box-shadow: 0 4px 16px rgba(212, 175, 55, 0.38);
    }

    .gjd-pano-counter {
      padding: 5px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #FFFFFF;
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 0.06em;
    }

    /* Full-Bleed Panorama Viewport & Track (Fills Card 06 100% Edge-to-Edge) */
    .gjd-panorama-viewport {
      position: relative;
      flex: 1;
      min-height: 0;
      width: 100%;
      height: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      border-radius: 14px;
      background: #0B0907;
      border: 1.5px solid rgba(212, 175, 55, 0.42);
      padding: 0;
      display: flex;
      align-items: stretch;
      scroll-behavior: smooth;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      cursor: grab;
    }

    .gjd-panorama-viewport::-webkit-scrollbar {
      display: none;
    }

    .gjd-panorama-viewport:active {
      cursor: grabbing;
    }

    .gjd-panorama-track {
      display: flex;
      align-items: stretch;
      gap: 0;
      width: 100%;
      height: 100%;
      padding: 0;
    }

    .gjd-pano-slide {
      position: relative;
      width: 100%;
      min-width: 100%;
      height: 100%;
      flex-shrink: 0;
      border-radius: 0;
      background: #0B0907;
      border: none;
      padding: 0;
      overflow: hidden;
      opacity: 1;
      transform: none;
      scroll-snap-align: center;
      cursor: pointer;
    }

    .gjd-pano-slide.is-active {
      opacity: 1;
      transform: none;
    }

    .gjd-pano-slide-top {
      position: absolute;
      top: 10px;
      left: 12px;
      right: 12px;
      z-index: 4;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      pointer-events: none;
    }

    .gjd-pano-page-pill {
      font-size: 0.7rem;
      font-weight: 800;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(14, 11, 8, 0.82);
      border: 1px solid rgba(212, 175, 55, 0.58);
      color: #FDE68A;
      backdrop-filter: blur(8px);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
    }

    .gjd-pano-card-zoom {
      pointer-events: auto;
      padding: 5px 11px;
      border-radius: 999px;
      border: 1px solid rgba(212, 175, 55, 0.55);
      background: rgba(14, 11, 8, 0.82);
      color: #FDE68A;
      font-size: 0.7rem;
      font-weight: 800;
      backdrop-filter: blur(8px);
      cursor: pointer;
    }

    .gjd-pano-card-zoom:hover {
      background: #D4AF37;
      color: #0E0B08;
      border-color: #FEF08A;
    }

    .gjd-pano-img-wrap {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border-radius: 0;
      background: #0B0907;
      overflow: hidden;
      border: none;
    }

    .gjd-pano-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: fill;
      display: block;
    }

    .gjd-pano-slide-caption {
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 10px;
      z-index: 4;
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 8px 14px;
      border-radius: 10px;
      background: rgba(14, 11, 8, 0.78);
      border: 1px solid rgba(212, 175, 55, 0.38);
      backdrop-filter: blur(8px);
      pointer-events: none;
    }

    .gjd-pano-slide-caption strong {
      font-size: 0.86rem;
      font-weight: 800;
      color: #FEF08A;
      line-height: 1.28;
    }

    .gjd-pano-slide-caption span {
      font-size: 0.73rem;
      color: rgba(248, 250, 252, 0.82);
      line-height: 1.35;
      word-break: keep-all;
    }

    /* Bottom 10-Page Filmstrip Thumbnail Bar */
    .gjd-pano-thumbs-bar {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      padding-bottom: 2px;
      flex-shrink: 0;
      scrollbar-width: none;
    }

    .gjd-pano-thumbs-bar::-webkit-scrollbar {
      display: none;
    }

    .gjd-pano-thumb-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 9px 4px 4px;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: rgba(248, 250, 252, 0.82);
      font-size: 0.69rem;
      font-weight: 700;
      cursor: pointer;
      flex-shrink: 0;
      transition: all 0.2s ease;
    }

    .gjd-pano-thumb-pill img {
      width: 32px;
      height: 22px;
      border-radius: 5px;
      object-fit: cover;
      border: 1px solid rgba(255, 255, 255, 0.22);
    }

    .gjd-pano-thumb-pill.active {
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.36) 0%, rgba(180, 83, 9, 0.28) 100%);
      border-color: #FDE68A;
      color: #FEF08A;
      font-weight: 800;
      box-shadow: 0 4px 14px rgba(212, 175, 55, 0.35);
    }

    @media (max-width: 1024px) {
      .project-details-item.is-gongjindan-panorama-plate {
        width: 100% !important;
        max-width: 100% !important;
        height: 440px !important;
        min-height: 420px !important;
        max-height: none !important;
      }
      .gjd-panorama-inner {
        padding: 14px 14px 12px;
        gap: 8px;
      }
      .gjd-pano-main-title {
        font-size: 1.05rem;
      }
      .gjd-pano-slide {
        width: 100%;
        min-width: 100%;
      }
      .gjd-panorama-track {
        padding: 0;
      }
    }

    /* Multi-Frame Motion Video Stage */
    .motion-video-stage {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #0A0D10;
    }

    .motion-frame-layer {
      position: absolute;
      inset: -4%;
      width: 108%;
      height: 108%;
      background-size: cover;
      background-position: center center;
      background-repeat: no-repeat;
      will-change: transform, opacity;
      transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .plate-fx-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 3;
    }

    .full-sim-canvas {
      width: 100%;
      height: 100%;
      display: block;
      background: #0B0E13;
    }

    .motion-progress-track {
      position: absolute;
      left: 0; right: 0; bottom: 0;
      height: 4px;
      background: rgba(255, 255, 255, 0.14);
      z-index: 8;
    }

    .motion-progress-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, var(--accent), var(--emerald));
      box-shadow: 0 0 10px var(--accent);
    }

    .plate-gradient-scrim {
      position: absolute;
      inset: 0;
      z-index: 4;
      background: linear-gradient(
        180deg,
        rgba(8, 10, 14, 0.42) 0%,
        rgba(8, 10, 14, 0.02) 38%,
        rgba(8, 10, 14, 0.16) 62%,
        rgba(8, 10, 14, 0.88) 100%
      );
      pointer-events: none;
    }

    .plate-top-bar {
      position: absolute;
      top: 20px; left: 22px; right: 22px;
      z-index: 7;
      display: flex;
      align-items: center;
      justify-content: space-between;
      pointer-events: none;
    }

    .plate-index-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(12, 14, 18, 0.78);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.18);
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.1em;
      color: var(--accent-light);
    }

    .live-rec-dot {
      width: 7px; height: 7px;
      border-radius: 50%;
      background: #10B981;
      box-shadow: 0 0 10px #10B981;
      animation: liveRecPulse 1.4s infinite ease-in-out;
    }

    @keyframes liveRecPulse {
      0%, 100% { transform: scale(0.85); opacity: 0.6; }
      50% { transform: scale(1.25); opacity: 1; }
    }

    .plate-metric-pill {
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.2);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(16, 185, 129, 0.48);
      font-size: 0.73rem;
      font-weight: 700;
      color: #A7F3D0;
    }

    .plate-bottom-caption {
      position: absolute;
      bottom: 22px; left: 26px; right: 26px;
      z-index: 7;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
      pointer-events: none;
    }

    .plate-caption-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.42rem;
      font-weight: 800;
      color: #FFFFFF;
      margin-bottom: 5px;
      text-shadow: 0 4px 18px rgba(0, 0, 0, 0.8);
    }

    .plate-caption-title .title-key-em {
      color: #FDE68A;
      text-decoration: underline;
      text-decoration-color: rgba(253, 230, 138, 0.65);
      text-underline-offset: 4px;
    }

    .plate-caption-sub {
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.86);
      font-weight: 400;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85);
    }

    .plate-action-group {
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: auto;
      flex-shrink: 0;
    }

    .plate-step-btn,
    .plate-expand-btn {
      pointer-events: auto;
      padding: 8px 13px;
      border-radius: 999px;
      background: rgba(15, 18, 24, 0.75);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.24);
      color: #fff;
      font-size: 0.72rem;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s ease;
    }

    .plate-step-btn:hover,
    .plate-expand-btn:hover {
      background: var(--accent);
      color: #0B0D10;
      border-color: var(--accent);
    }

    .canvas-interactive-controls {
      position: absolute;
      top: 20px; right: 22px;
      z-index: 10;
      display: flex;
      gap: 8px;
    }

    .sim-mode-btn {
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(15, 17, 22, 0.8);
      backdrop-filter: blur(10px);
      color: var(--text-sub);
      font-size: 0.73rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .sim-mode-btn.active {
      background: var(--accent);
      color: #0B0D10;
      border-color: var(--accent);
      box-shadow: 0 0 18px rgba(212, 175, 55, 0.45);
    }

    .visual-sci-overlay {
      position: absolute;
      left: 26px; right: 26px;
      bottom: 128px;
      z-index: 6;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      pointer-events: none;
      transition: opacity 0.22s ease;
    }

    .is-clean-plate .visual-sci-overlay {
      left: 28px; right: 28px;
      bottom: 168px;
    }

    .sci-stat-card {
      background: rgba(10, 13, 18, 0.82);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(212, 175, 55, 0.38);
      border-radius: 14px;
      padding: 12px 15px;
    }

    .sci-stat-num {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.28rem;
      font-weight: 800;
      color: var(--accent-light);
      line-height: 1.25;
      margin-bottom: 5px;
      word-break: keep-all;
    }

    .sci-stat-label {
      font-size: 0.76rem;
      color: rgba(255, 255, 255, 0.88);
      font-weight: 600;
      line-height: 1.42;
      margin-bottom: 8px;
      word-break: keep-all;
    }

    .sci-bar-track {
      width: 100%; height: 5px;
      background: rgba(255, 255, 255, 0.14);
      border-radius: 999px;
      overflow: hidden;
    }

    .sci-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--accent), var(--emerald));
      border-radius: 999px;
    }

    /* PLATE 07 (Last Card): 3D Body Model Portal + Bottom-Right Mini Keyword Card */
    #project-details-preview {
      width: 52vw;
      max-width: 760px;
      height: 76vh;
      max-height: 680px;
      border-radius: 22px;
      position: relative;
      overflow: hidden;
      flex-shrink: 0;
      border: 1.5px solid rgba(45, 90, 67, 0.55);
      background: #171614;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 28px 32px;
      text-decoration: none;
      color: var(--text-main);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
      transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
    }

    #project-details-preview:hover {
      transform: scale(1.01);
      border-color: #2D5A43;
      box-shadow: 0 32px 80px rgba(45, 90, 67, 0.28);
    }

    .next-portal-bg {
      position: absolute;
      inset: 0;
      width: 100%; height: 100%;
      object-fit: cover;
      opacity: 0.42;
      transition: transform 0.65s ease, opacity 0.4s ease;
    }

    #project-details-preview:hover .next-portal-bg { transform: scale(1.05); opacity: 0.56; }

    .next-portal-scrim {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 26% 32%, rgba(45, 90, 67, 0.32) 0%, transparent 55%),
        linear-gradient(180deg, rgba(23, 22, 20, 0.38) 0%, rgba(23, 22, 20, 0.94) 100%);
      pointer-events: none;
    }

    .body-model-holo-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(245, 241, 232, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(245, 241, 232, 0.05) 1px, transparent 1px);
      background-size: 32px 32px;
      pointer-events: none;
      z-index: 2;
    }

    .body-model-top-bar {
      position: relative;
      z-index: 6;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .body-model-badge-main {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 14px;
      border-radius: 999px;
      background: #2D5A43;
      border: 1px solid rgba(232, 242, 236, 0.45);
      color: #FFFFFF;
      font-size: 0.74rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      box-shadow: 0 6px 18px rgba(45, 90, 67, 0.38);
    }

    .body-model-badge-sub {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 13px;
      border-radius: 999px;
      background: rgba(245, 241, 232, 0.92);
      border: 1px solid rgba(94, 71, 54, 0.3);
      color: #4A3525;
      font-size: 0.73rem;
      font-weight: 800;
    }

    .body-model-bottom-stage {
      position: relative;
      z-index: 6;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 18px;
      width: 100%;
    }

    #project-details-preview-inner {
      position: relative;
      z-index: 6;
      flex: 1;
      max-width: 62%;
      text-decoration: none;
      color: inherit;
      display: block;
    }

    .next-portal-eyebrow {
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.16em;
      color: #A7F3D0;
      margin-bottom: 8px;
    }

    #project-details-preview-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.75rem;
      font-weight: 800;
      line-height: 1.25;
      margin-bottom: 8px;
      color: #FFFFFF;
      word-break: keep-all;
    }

    .next-portal-desc {
      font-size: 0.85rem;
      color: rgba(245, 241, 232, 0.92);
      margin-bottom: 14px;
      line-height: 1.55;
      word-break: keep-all;
    }

    .body-model-feature-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 16px;
    }

    .body-model-chip {
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(245, 241, 232, 0.25);
      color: #F5F1E8;
      font-size: 0.7rem;
      font-weight: 700;
    }

    #project-details-preview-footer {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 11px 20px;
      border-radius: 999px;
      background: linear-gradient(135deg, #2D5A43 0%, #3D7357 100%);
      border: 1px solid rgba(232, 242, 236, 0.5);
      color: #FFFFFF;
      box-shadow: 0 8px 22px rgba(45, 90, 67, 0.36);
      transition: all 0.25s ease;
    }

    #project-details-preview-inner:hover #project-details-preview-footer {
      background: #4A3525;
      border-color: #F5F1E8;
      transform: translateY(-2px);
    }

    #project-details-preview-footer-text {
      font-size: 0.8rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      color: #FFFFFF;
    }

    #project-details-preview-footer-bar {
      width: 36px; height: 3px;
      background: rgba(255, 255, 255, 0.28);
      border-radius: 999px;
      overflow: hidden;
    }

    #project-details-preview-footer-bar-inner {
      width: 100%; height: 100%;
      background: #F5F1E8;
      transform-origin: left;
      transform: scaleX(0.5);
      transition: transform 0.4s ease;
    }

    #project-details-preview:hover #project-details-preview-footer-bar-inner { transform: scaleX(1); }

    /* Bottom-Right Small Keyword Card (Inside Last Card & Floating Viewport Corner) */
    .last-card-mini-keyword-box {
      position: relative;
      z-index: 8;
      width: 228px;
      min-width: 215px;
      background: rgba(245, 241, 232, 0.96);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1.5px solid rgba(74, 53, 37, 0.32);
      border-radius: 16px;
      padding: 12px 13px;
      box-shadow: 0 14px 32px rgba(23, 22, 20, 0.35);
      display: flex;
      flex-direction: column;
      gap: 7px;
      flex-shrink: 0;
    }

    .mini-kw-eyebrow {
      font-size: 0.63rem;
      font-weight: 800;
      letter-spacing: 0.1em;
      color: #5E4736;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .mini-kw-card-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 11px;
      border-radius: 11px;
      text-decoration: none;
      transition: all 0.22s ease;
    }

    .mini-kw-card-link.primary-hair {
      background: #2D5A43;
      color: #FFFFFF;
      border: 1px solid #2D5A43;
      box-shadow: 0 4px 12px rgba(45, 90, 67, 0.24);
    }

    .mini-kw-card-link.primary-hair:hover {
      background: #171614;
      border-color: #171614;
      transform: translateY(-1px);
    }

    .mini-kw-card-link.secondary-next {
      background: #FFFFFF;
      color: #171614;
      border: 1px solid rgba(94, 71, 54, 0.24);
    }

    .mini-kw-card-link.secondary-next:hover {
      background: #EFE9DC;
      border-color: #4A3525;
      transform: translateY(-1px);
    }

    .mini-kw-text-col {
      display: flex;
      flex-direction: column;
      gap: 1px;
    }

    .mini-kw-question {
      font-size: 0.82rem;
      font-weight: 900;
      line-height: 1.2;
      letter-spacing: -0.01em;
    }

    .mini-kw-sub {
      font-size: 0.66rem;
      font-weight: 600;
      opacity: 0.86;
    }

    .mini-kw-arrow {
      font-size: 0.82rem;
      font-weight: 900;
    }

    /* Floating Bottom-Right Mini Keyword Card on Detail Page Viewport */
    #floating-bottom-right-kw-card {
      position: fixed;
      right: 22px;
      bottom: 16px;
      z-index: 95;
      width: 226px;
      background: rgba(245, 241, 232, 0.96);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1.5px solid rgba(74, 53, 37, 0.28);
      border-radius: 16px;
      padding: 11px 12px;
      box-shadow: 0 12px 30px rgba(23, 22, 20, 0.22);
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: opacity 0.3s ease, transform 0.3s ease;
    }

    #floating-bottom-right-kw-card.is-docked-on-last {
      opacity: 0;
      pointer-events: none;
      transform: translateY(10px);
    }

    .floating-kw-jump-3d {
      margin-top: 2px;
      padding: 6px 10px;
      border-radius: 9px;
      background: #4A3525;
      color: #F5F1E8;
      border: none;
      font-size: 0.69rem;
      font-weight: 800;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      transition: background 0.2s ease;
    }

    .floating-kw-jump-3d:hover {
      background: #2D5A43;
      color: #FFFFFF;
    }

    #scroll-indicator {
      position: fixed;
      bottom: 0;
      left: var(--left-col-width);
      right: 0;
      height: 4px;
      background: rgba(255, 255, 255, 0.08);
      z-index: 90;
    }

    #scroll-indicator-bar {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, var(--accent), var(--emerald));
      box-shadow: 0 0 12px var(--accent);
      transition: width 0.08s linear;
    }

    /* Modals */
    #plate-lightbox, #consult-modal {
      position: fixed;
      inset: 0;
      z-index: 15000;
      background: rgba(8, 9, 12, 0.94);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px 24px;
      user-select: none;
    }

    #consult-modal {
      z-index: 27000;
      padding: 16px;
    }

    #plate-lightbox.open, #consult-modal.open { display: flex; }

    #plate-lightbox {
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
    }

    .gjd-pano-slide img.emoji,
    .gjd-pano-controls img.emoji,
    #plate-lightbox img.emoji {
      width: 1em !important;
      height: 1em !important;
      max-width: 1em !important;
      max-height: 1em !important;
      display: inline-block !important;
      vertical-align: -0.1em !important;
      border: none !important;
      margin: 0 2px !important;
      object-fit: contain !important;
      box-shadow: none !important;
    }

    .lightbox-top-bar {
      width: min(1320px, 95vw);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      z-index: 10;
      flex-shrink: 0;
    }

    .lightbox-meta-pill {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 8px 16px;
      border-radius: 999px;
      background: rgba(20, 16, 12, 0.92);
      border: 1.5px solid rgba(212, 175, 55, 0.62);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55);
      max-width: calc(100% - 115px);
      overflow: hidden;
    }

    .lightbox-counter-badge {
      padding: 3px 10px;
      border-radius: 999px;
      background: linear-gradient(135deg, #D4AF37 0%, #B45309 100%);
      color: #0E0B08;
      font-size: 0.76rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      flex-shrink: 0;
    }

    .lightbox-title-text {
      font-family: 'Noto Serif KR', serif;
      font-size: 0.92rem;
      font-weight: 800;
      color: #FEF08A;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .lightbox-close {
      margin-left: auto;
      padding: 9px 20px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.14);
      border: 1.5px solid rgba(255, 255, 255, 0.32);
      color: #FFFFFF;
      font-size: 0.85rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.2s ease;
      flex-shrink: 0;
    }

    .lightbox-close:hover {
      background: #DC2626;
      border-color: #FCA5A5;
      color: #FFFFFF;
    }

    .lightbox-stage-wrap {
      position: relative;
      flex: 1;
      min-height: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }

    #plate-lightbox #lightbox-img {
      max-width: min(84vw, 1280px);
      max-height: 72vh;
      width: auto;
      height: auto;
      border-radius: 16px;
      border: 1.5px solid rgba(212, 175, 55, 0.55);
      box-shadow: 0 24px 70px rgba(0, 0, 0, 0.82);
      object-fit: contain;
      background: #0B0907;
      cursor: pointer;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }

    #plate-lightbox:not(.has-gallery) #lightbox-img {
      max-width: 92vw;
      max-height: 84vh;
      cursor: default;
    }

    .lightbox-nav-arrow {
      position: fixed;
      top: 50%;
      transform: translateY(-50%);
      z-index: 15020;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 14px 20px;
      border-radius: 999px;
      background: rgba(20, 16, 12, 0.9);
      border: 1.5px solid rgba(253, 230, 138, 0.72);
      color: #FEF08A;
      font-size: 0.92rem;
      font-weight: 900;
      cursor: pointer;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.75);
      transition: all 0.22s ease;
    }

    .lightbox-nav-arrow.prev { left: 24px; }
    .lightbox-nav-arrow.next { right: 24px; }

    .lightbox-nav-arrow:hover {
      background: linear-gradient(135deg, #D4AF37 0%, #B45309 100%);
      color: #0E0B08;
      border-color: #FFFFFF;
      transform: translateY(-50%) scale(1.06);
    }

    .lightbox-caption-bar {
      width: min(980px, 90vw);
      padding: 10px 18px;
      border-radius: 12px;
      background: rgba(16, 13, 10, 0.88);
      border: 1px solid rgba(212, 175, 55, 0.42);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 3px;
      flex-shrink: 0;
    }

    .lightbox-caption-bar strong {
      font-family: 'Noto Serif KR', serif;
      font-size: 0.95rem;
      font-weight: 800;
      color: #FEF08A;
    }

    .lightbox-caption-bar span {
      font-size: 0.8rem;
      color: rgba(248, 250, 252, 0.88);
      word-break: keep-all;
    }

    .lightbox-bottom-bar {
      width: min(1320px, 96vw);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 14px;
      background: rgba(16, 13, 10, 0.9);
      border: 1px solid rgba(212, 175, 55, 0.38);
      z-index: 10;
      flex-shrink: 0;
    }

    .lightbox-step-pill {
      padding: 8px 16px;
      border-radius: 999px;
      border: 1px solid rgba(212, 175, 55, 0.55);
      background: rgba(28, 22, 16, 0.95);
      color: #FDE68A;
      font-size: 0.8rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s ease;
      flex-shrink: 0;
    }

    .lightbox-step-pill.is-gold,
    .lightbox-step-pill:hover {
      background: linear-gradient(135deg, #D4AF37 0%, #B45309 100%);
      color: #0E0B08;
      border-color: #FEF08A;
    }

    .lightbox-dots-strip {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      padding: 2px 4px;
    }

    .lightbox-dots-strip::-webkit-scrollbar { display: none; }

    .lightbox-page-chip {
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: rgba(255, 255, 255, 0.06);
      color: rgba(248, 250, 252, 0.8);
      font-size: 0.72rem;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s ease;
      flex-shrink: 0;
    }

    .lightbox-page-chip.active,
    .lightbox-page-chip:hover {
      background: rgba(212, 175, 55, 0.32);
      border-color: #FEF08A;
      color: #FEF08A;
      font-weight: 900;
    }

    #plate-lightbox:not(.has-gallery) .lightbox-nav-arrow,
    #plate-lightbox:not(.has-gallery) .lightbox-meta-pill,
    #plate-lightbox:not(.has-gallery) .lightbox-caption-bar,
    #plate-lightbox:not(.has-gallery) .lightbox-bottom-bar {
      display: none !important;
    }

    @media (max-width: 1024px) {
      #plate-lightbox { padding: 12px 10px; gap: 8px; }
      #plate-lightbox #lightbox-img { max-width: 94vw; max-height: 62vh; }
      .lightbox-nav-arrow { padding: 10px 13px; font-size: 0.8rem; }
      .lightbox-nav-arrow .nav-label { display: none; }
      .lightbox-nav-arrow.prev { left: 8px; }
      .lightbox-nav-arrow.next { right: 8px; }
      .lightbox-title-text { font-size: 0.78rem; }
      .lightbox-caption-bar { padding: 7px 12px; }
      .lightbox-caption-bar strong { font-size: 0.82rem; }
      .lightbox-caption-bar span { font-size: 0.7rem; }
    }

    .consult-modal-card {
      width: 100%;
      max-width: 500px;
      max-height: 88dvh;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      background: #15181F;
      border: 1px solid var(--border-gold);
      border-radius: 24px;
      padding: 24px 24px 22px;
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.85);
    }

    .consult-modal-eyebrow {
      display: inline-block;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      color: #FDE68A;
      background: rgba(212, 175, 55, 0.14);
      border: 1px solid rgba(212, 175, 55, 0.36);
      border-radius: 999px;
      padding: 4px 10px;
      margin-bottom: 8px;
    }

    .consult-modal-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.38rem;
      margin-bottom: 6px;
      color: var(--accent-light);
    }

    .consult-modal-sub { font-size: 0.82rem; color: var(--text-sub); margin-bottom: 12px; line-height: 1.5; word-break: keep-all; }

    .modal-checked-summary {
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(110, 231, 183, 0.35);
      border-radius: 12px;
      padding: 10px 13px;
      margin-bottom: 12px;
      font-size: 0.76rem;
      color: #D1FAE5;
      line-height: 1.5;
      word-break: keep-all;
    }

    .consult-concierge-stack {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 12px;
    }

    .consult-channel-tel-group {
      display: grid;
      grid-template-columns: 1.35fr 0.65fr;
      gap: 8px;
    }

    .consult-channel-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 13px;
      text-decoration: none;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.06);
      color: #F8FAFC;
      transition: transform 0.18s ease, filter 0.18s ease, border-color 0.18s ease;
    }

    .consult-channel-card:hover {
      transform: translateY(-1px);
      filter: brightness(1.06);
    }

    .consult-channel-card.is-naver {
      background: linear-gradient(135deg, #03C75A 0%, #029E48 100%);
      border-color: rgba(167, 243, 208, 0.55);
      color: #FFFFFF;
    }

    .consult-channel-card.is-kakao {
      background: linear-gradient(135deg, #FEE500 0%, #F5D000 100%);
      border-color: rgba(254, 240, 138, 0.8);
      color: #191600;
    }

    .consult-channel-card.is-tel,
    .consult-channel-card.is-sms {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(212, 175, 55, 0.36);
      color: #F8FAFC;
    }

    .consult-ch-main {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }

    .consult-ch-main strong {
      font-size: 0.84rem;
      font-weight: 800;
      line-height: 1.3;
      word-break: keep-all;
    }

    .consult-ch-main small {
      font-size: 0.7rem;
      font-weight: 600;
      opacity: 0.88;
      line-height: 1.3;
      word-break: keep-all;
    }

    .consult-ch-arrow {
      font-size: 0.9rem;
      font-weight: 900;
      flex-shrink: 0;
    }

    .consult-callback-details {
      border-radius: 13px;
      border: 1px solid rgba(212, 175, 55, 0.34);
      background: rgba(255, 255, 255, 0.04);
      margin-bottom: 10px;
      overflow: hidden;
    }

    .consult-callback-summary {
      list-style: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 11px 14px;
      font-size: 0.78rem;
      font-weight: 800;
      color: #FDE68A;
      user-select: none;
    }

    .consult-callback-summary::-webkit-details-marker { display: none; }

    .consult-callback-details[open] .consult-callback-chevron {
      transform: rotate(180deg);
    }

    .consult-callback-chevron {
      transition: transform 0.2s ease;
      font-size: 0.75rem;
    }

    .consult-callback-body {
      padding: 4px 14px 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .consult-modal-note {
      margin: 0 0 10px 0;
      font-size: 0.74rem;
      line-height: 1.48;
      color: #FDE68A;
      background: rgba(212, 175, 55, 0.12);
      border: 1px solid rgba(212, 175, 55, 0.34);
      padding: 8px 10px;
      border-radius: 10px;
      word-break: keep-all;
    }

    .consult-submit-status {
      margin: 0 0 10px 0;
      padding: 9px 11px;
      border-radius: 10px;
      font-size: 0.76rem;
      font-weight: 700;
      line-height: 1.45;
      background: rgba(220, 38, 38, 0.16);
      border: 1px solid rgba(248, 113, 113, 0.45);
      color: #FECACA;
      word-break: keep-all;
    }

    .consult-success-panel {
      padding: 13px;
      border-radius: 12px;
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid rgba(110, 231, 183, 0.45);
      color: #ECFDF5;
      margin-top: 8px;
    }

    .consult-success-panel strong {
      display: block;
      font-size: 0.86rem;
      margin-bottom: 4px;
      color: #6EE7B7;
    }

    .consult-success-panel p {
      margin: 0 0 10px 0;
      font-size: 0.75rem;
      line-height: 1.45;
      word-break: keep-all;
    }

    .consult-success-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .consult-success-link,
    .consult-success-reset {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 7px 11px;
      border-radius: 9px;
      font-size: 0.74rem;
      font-weight: 800;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(255, 255, 255, 0.08);
      color: #FFFFFF;
    }

    .consult-success-link.is-naver {
      background: #03C75A;
      border-color: #03C75A;
      color: #FFFFFF;
    }

    .consult-success-link.is-kakao {
      background: #FEE500;
      border-color: #FEE500;
      color: #191600;
    }

    .consult-modal-close-btn {
      width: 100%;
      padding: 11px;
      margin-top: 4px;
    }

    .detail-core-trust-bundle {
      margin: 10px 0 12px;
      padding: 11px 13px;
      border-radius: 13px;
      background: rgba(20, 22, 24, 0.92);
      border: 1px solid rgba(212, 175, 55, 0.34);
      color: #F8FAFC;
    }

    .detail-top-trust-strip {
      font-size: 0.74rem;
      font-weight: 700;
      line-height: 1.48;
      color: #FDE68A;
      margin-bottom: 8px;
      padding-bottom: 7px;
      border-bottom: 1px dashed rgba(212, 175, 55, 0.28);
      word-break: keep-all;
    }

    .detail-top-trust-strip a {
      color: #6EE7B7;
      font-weight: 800;
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    .detail-first-visit-reassurance {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .detail-first-visit-reassurance li {
      font-size: 0.72rem;
      font-weight: 600;
      line-height: 1.42;
      color: #F8FAFC;
      word-break: keep-all;
    }

    .detail-direct-channels-bar {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
      margin-top: 8px;
    }

    .detail-direct-channel-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 8px 6px;
      border-radius: 10px;
      font-size: 0.72rem;
      font-weight: 800;
      text-decoration: none;
      white-space: nowrap;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.06);
      color: #F8FAFC;
      transition: transform 0.18s ease, filter 0.18s ease;
    }

    .detail-direct-channel-link:hover {
      transform: translateY(-1px);
      filter: brightness(1.06);
    }

    .detail-direct-channel-link.is-naver {
      background: rgba(3, 199, 90, 0.18);
      border-color: rgba(3, 199, 90, 0.48);
      color: #A7F3D0;
    }

    .detail-direct-channel-link.is-kakao {
      background: rgba(254, 229, 0, 0.16);
      border-color: rgba(254, 229, 0, 0.45);
      color: #FEF08A;
    }

    .detail-direct-channel-link.is-tel {
      background: rgba(212, 175, 55, 0.14);
      border-color: rgba(212, 175, 55, 0.4);
      color: #FDE68A;
    }

    @media (max-width: 640px) {
      .consult-modal-card {
        padding: 20px 16px 18px;
        border-radius: 20px;
      }
      .consult-channel-tel-group {
        grid-template-columns: 1fr;
      }
      .detail-direct-channel-link {
        font-size: 0.68rem;
        padding: 8px 4px;
      }
    }

    .modal-form-group {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-bottom: 11px;
    }

    .modal-form-group label {
      font-size: 0.75rem;
      font-weight: 700;
      color: rgba(255, 255, 255, 0.85);
    }

    .modal-form-group input,
    .modal-form-group textarea {
      width: 100%;
      padding: 10px 13px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(0, 0, 0, 0.42);
      color: #FFFFFF;
      font-family: inherit;
      font-size: 0.82rem;
    }

    .modal-submit-btn {
      width: 100%;
      padding: 13px;
      border-radius: 12px;
      background: linear-gradient(135deg, var(--emerald), #059669);
      color: #FFFFFF;
      font-weight: 800;
      font-size: 0.88rem;
      border: none;
      cursor: pointer;
      margin-bottom: 12px;
      box-shadow: 0 6px 20px rgba(16, 185, 129, 0.35);
    }

    .consult-action-list { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }

    .consult-action-item {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #fff;
      text-decoration: none;
      font-size: 0.78rem;
      font-weight: 600;
      transition: all 0.2s ease;
    }

    .consult-action-item:hover { background: var(--accent); color: #111; border-color: var(--accent); }

    /* ======================================================================
       AWWWARDS / NEKO HEALTH ULTRA-CLEAN HIERARCHY & B/A SPLIT-SCAN STUDIO
       ====================================================================== */
    /* Hide verbose 2nd paragraph in left panel so only the core essence stands out */
    #project-details-desc p:nth-child(n+2),
    .empathy-checklist-sub {
      display: none !important;
    }
    #project-details-desc {
      margin-bottom: 12px !important;
    }
    #project-details-desc p:first-child {
      font-size: 0.84rem;
      line-height: 1.6;
      color: rgba(248, 250, 252, 0.88);
    }

    .header-vis-btn,
    .header-ba-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.18);
      color: #F8FAFC;
      font-size: 0.75rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
    }
    .header-ba-btn {
      background: rgba(212, 175, 55, 0.16);
      border-color: rgba(212, 175, 55, 0.55);
      color: var(--gold-light);
    }
    .header-vis-btn:hover,
    .header-ba-btn:hover {
      background: var(--gold);
      border-color: var(--gold);
      color: #090B0E;
    }

    /* Daddy Doctor Brand Promise Card & Opening Slogan Stage */
    .daddy-doc-promise-card {
      margin-bottom: 10px;
      padding: 10px 13px;
      border-radius: 13px;
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.16) 0%, rgba(45, 90, 67, 0.14) 100%);
      border: 1.5px solid rgba(212, 175, 55, 0.45);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.16);
    }
    .daddy-doc-promise-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 4px;
    }
    .daddy-doc-promise-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.72rem;
      font-weight: 800;
      color: var(--gold-light);
      letter-spacing: 0.02em;
    }
    .daddy-doc-promise-text {
      font-size: 0.78rem;
      font-weight: 700;
      line-height: 1.45;
      color: #FFFFFF;
      word-break: keep-all;
    }
    body.theme-hanji .daddy-doc-promise-card {
      background: linear-gradient(135deg, #FFFDF7 0%, #EFE9DC 100%);
      border: 1.5px solid rgba(74, 53, 37, 0.28);
      box-shadow: 0 6px 18px rgba(58, 42, 30, 0.06);
    }
    body.theme-hanji .daddy-doc-promise-badge {
      color: #2D5A43;
    }
    body.theme-hanji .daddy-doc-promise-text {
      color: #171614;
    }

    #detail-daddy-intro-overlay {
      position: absolute;
      inset: 14px 22px 18px 22px;
      z-index: 65;
      border-radius: 24px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 28px 24px;
      background:
        radial-gradient(circle at 50% 36%, rgba(212, 175, 55, 0.22) 0%, rgba(45, 90, 67, 0.16) 42%, rgba(12, 14, 18, 0.95) 86%),
        linear-gradient(160deg, rgba(18, 15, 13, 0.96) 0%, rgba(10, 13, 18, 0.97) 100%);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border: 1.5px solid rgba(212, 175, 55, 0.45);
      box-shadow: 0 28px 80px rgba(0, 0, 0, 0.65);
      transition: opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1), transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), filter 0.85s ease;
      cursor: pointer;
    }
    #detail-daddy-intro-overlay.closing {
      opacity: 0;
      transform: scale(1.05) translateY(-10px);
      filter: blur(12px);
      pointer-events: none;
    }
    #detail-daddy-intro-overlay.hidden {
      display: none !important;
    }
    .detail-daddy-intro-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 16px;
      border-radius: 999px;
      background: rgba(212, 175, 55, 0.16);
      border: 1px solid rgba(253, 230, 138, 0.48);
      color: #FEF3C7;
      font-size: 0.74rem;
      font-weight: 800;
      letter-spacing: 0.1em;
      margin-bottom: 16px;
    }
    .detail-daddy-intro-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #34D399;
      box-shadow: 0 0 12px #34D399;
    }
    .detail-daddy-intro-quote {
      font-family: 'Cormorant Garamond', 'Noto Serif KR', serif;
      font-size: clamp(1.8rem, 3.2vw, 2.8rem);
      font-weight: 900;
      color: rgba(253, 230, 138, 0.75);
      line-height: 1;
      margin: 0 4px;
    }
    .detail-daddy-intro-title {
      font-family: 'Noto Serif KR', serif;
      font-size: clamp(1.55rem, 3.1vw, 2.55rem);
      font-weight: 900;
      line-height: 1.32;
      letter-spacing: -0.025em;
      color: #FFFFFF;
      margin-bottom: 14px;
      word-break: keep-all;
    }
    .detail-daddy-char {
      display: inline-block;
      opacity: 0;
      transform: translate3d(0, 22px, 0) rotateX(-35deg) scale(0.92);
      filter: blur(5px);
      transition: opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1), transform 0.56s cubic-bezier(0.22, 1, 0.36, 1), filter 0.48s ease;
    }
    .detail-daddy-char.revealed {
      opacity: 1;
      transform: translate3d(0, 0, 0) rotateX(0deg) scale(1);
      filter: blur(0);
    }
    .detail-daddy-char.gold {
      background: linear-gradient(135deg, #FFFBEB 0%, #FDE68A 48%, #D4AF37 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .detail-daddy-space {
      display: inline-block;
      width: 0.3em;
    }
    .detail-daddy-intro-sub {
      font-size: clamp(0.84rem, 1.25vw, 1.02rem);
      font-weight: 600;
      line-height: 1.6;
      color: rgba(248, 250, 252, 0.9);
      max-width: 580px;
      margin-bottom: 18px;
      word-break: keep-all;
    }
    .detail-daddy-intro-sub strong {
      color: #FDE68A;
      font-weight: 800;
    }
    .detail-daddy-intro-progress {
      width: min(260px, 72vw);
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.14);
      overflow: hidden;
      margin-bottom: 10px;
    }
    .detail-daddy-intro-bar {
      width: 0%;
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #D4AF37, #FEF08A, #10B981);
      transition: width 0.08s linear;
    }
    .detail-daddy-intro-hint {
      font-size: 0.72rem;
      font-weight: 700;
      color: rgba(253, 230, 138, 0.88);
      letter-spacing: 0.05em;
    }
    @media (max-width: 1024px) {
      #detail-daddy-intro-overlay {
        position: fixed !important;
        top: 50% !important;
        left: 14px !important;
        right: 14px !important;
        bottom: auto !important;
        transform: translateY(-50%) !important;
        min-height: 220px !important;
        max-height: calc(100dvh - 80px) !important;
        padding: 20px 16px !important;
        border-radius: 18px !important;
        z-index: 260 !important;
      }
      #detail-daddy-intro-overlay.closing {
        transform: translateY(-54%) scale(1.03) !important;
      }
      .detail-daddy-intro-pill {
        font-size: 0.64rem;
        padding: 4px 11px;
        margin-bottom: 8px;
      }
      .detail-daddy-intro-title {
        font-size: 1.24rem;
        margin-bottom: 8px;
      }
      .detail-daddy-intro-sub {
        font-size: 0.76rem;
        margin-bottom: 10px;
      }
    }

    .detail-clinical-trust-bar {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      margin-bottom: 10px;
      padding: 8px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .detail-trust-seal {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      padding: 6px 8px;
      border-radius: 8px;
      background: rgba(0, 0, 0, 0.28);
    }
    .detail-trust-seal-num {
      font-size: 0.76rem;
      font-weight: 800;
      color: #6EE7B7;
      letter-spacing: -0.01em;
    }
    .detail-trust-seal-label {
      font-size: 0.67rem;
      font-weight: 500;
      color: rgba(248, 250, 252, 0.78);
      line-height: 1.25;
      word-break: keep-all;
    }

    .detail-ba-trigger-bar {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 14px;
      margin-bottom: 12px;
      border-radius: 12px;
      background: linear-gradient(90deg, rgba(212, 175, 55, 0.16) 0%, rgba(16, 185, 129, 0.14) 100%);
      border: 1px solid rgba(212, 175, 55, 0.45);
      color: var(--gold-light);
      font-size: 0.78rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.22s ease;
    }
    .detail-ba-trigger-bar:hover {
      background: var(--gold);
      color: #090B0E;
      border-color: var(--gold);
    }

    /* Detail Before/After Split-Scan Modal */
    #detail-ba-modal {
      position: fixed;
      inset: 0;
      z-index: 320;
      background: rgba(5, 8, 11, 0.88);
      backdrop-filter: blur(22px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    #detail-ba-modal.open { display: flex; }
    .detail-ba-card {
      width: min(900px, 95vw);
      max-height: 90vh;
      overflow-y: auto;
      background: #0B0E13;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 22px;
      padding: 26px 30px;
      box-shadow: 0 36px 96px rgba(0, 0, 0, 0.92);
      color: #FFFFFF;
    }
    .detail-ba-stage {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      max-height: 430px;
      border-radius: 16px;
      overflow: hidden;
      background: #06080B;
      border: 1px solid rgba(255, 255, 255, 0.14);
      cursor: ew-resize;
      touch-action: none;
      user-select: none;
      margin: 14px 0;
    }
    .detail-ba-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
    }
    .detail-ba-clip {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      clip-path: inset(0 50% 0 0);
      pointer-events: none;
    }
    .detail-ba-line {
      position: absolute;
      top: 0; bottom: 0; left: 50%;
      width: 2px;
      background: linear-gradient(180deg, transparent, var(--gold-light), #FFFFFF, var(--gold-light), transparent);
      box-shadow: 0 0 16px rgba(212, 175, 55, 0.85);
      transform: translateX(-50%);
      pointer-events: none;
      z-index: 5;
    }
    .detail-ba-knob {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 44px; height: 44px;
      border-radius: 50%;
      background: rgba(10, 14, 18, 0.92);
      border: 1.5px solid var(--gold);
      color: var(--gold-light);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 800;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.85);
      pointer-events: none;
      z-index: 6;
    }
    .detail-ba-tag {
      position: absolute;
      top: 14px;
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 800;
      backdrop-filter: blur(12px);
      z-index: 4;
      pointer-events: none;
    }
    .detail-ba-tag.before {
      left: 14px;
      background: rgba(127, 29, 29, 0.8);
      border: 1px solid rgba(252, 165, 165, 0.45);
      color: #FECACA;
    }
    .detail-ba-tag.after {
      right: 14px;
      background: rgba(6, 78, 59, 0.84);
      border: 1px solid rgba(110, 231, 183, 0.55);
      color: #A7F3D0;
    }
    .detail-ba-metrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    .detail-ba-metric-card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 12px 14px;
    }
    .detail-ba-metric-label {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.58);
      margin-bottom: 4px;
    }
    .detail-ba-metric-val {
      font-size: 14px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .detail-ba-metric-val .b {
      color: rgba(252, 165, 165, 0.78);
      text-decoration: line-through;
      font-weight: 500;
      font-size: 12px;
    }
    .detail-ba-metric-val .a {
      color: #6EE7B7;
    }

    /* Inline Scroll-Synchronized Before/After 3D Biomedical Scan Card (Left Sidebar & Runway Plate) */
    .inline-scroll-ba-card {
      background: rgba(8, 12, 18, 0.85);
      border: 1px solid rgba(212, 175, 55, 0.38);
      border-radius: 16px;
      padding: 12px;
      margin-bottom: 14px;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
    }
    .inline-scroll-ba-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }
    .inline-scroll-ba-title {
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--gold-light);
      letter-spacing: 0.02em;
    }
    .inline-scroll-ba-pct {
      font-size: 0.69rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.18);
      border: 1px solid rgba(110, 231, 183, 0.45);
      color: #6EE7B7;
    }
    .inline-scroll-ba-viewport {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      border-radius: 11px;
      overflow: hidden;
      background: #070A0F;
      border: 1px solid rgba(255, 255, 255, 0.14);
      cursor: ew-resize;
    }
    .inline-scroll-ba-viewport img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
    }
    .inline-scroll-ba-after-clip {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      clip-path: inset(0 85% 0 0);
      pointer-events: none;
      will-change: clip-path;
    }
    .inline-scroll-ba-laser {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 15%;
      width: 2px;
      background: linear-gradient(180deg, transparent, #6EE7B7, #FFFFFF, var(--gold-light), transparent);
      box-shadow: 0 0 14px rgba(110, 231, 183, 0.95);
      transform: translateX(-50%);
      pointer-events: none;
      z-index: 5;
      will-change: left;
    }
    .inline-scroll-ba-pill {
      position: absolute;
      bottom: 8px;
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 9.5px;
      font-weight: 800;
      backdrop-filter: blur(8px);
      z-index: 4;
      pointer-events: none;
    }
    .inline-scroll-ba-pill.b {
      left: 8px;
      background: rgba(127, 29, 29, 0.82);
      border: 1px solid rgba(252, 165, 165, 0.4);
      color: #FECACA;
    }
    .inline-scroll-ba-pill.a {
      right: 8px;
      background: rgba(6, 78, 59, 0.86);
      border: 1px solid rgba(110, 231, 183, 0.5);
      color: #A7F3D0;
    }
    .inline-scroll-ba-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 7px;
      font-size: 0.7rem;
      color: rgba(255, 255, 255, 0.68);
    }
    .body-explorer-portal-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 10px 14px;
      margin-bottom: 12px;
      border-radius: 12px;
      background: linear-gradient(95deg, rgba(16, 185, 129, 0.2), rgba(56, 189, 248, 0.16), rgba(212, 175, 55, 0.18));
      border: 1px solid rgba(110, 231, 183, 0.5);
      color: #E0F2FE;
      text-decoration: none;
      font-size: 0.77rem;
      font-weight: 800;
      transition: all 0.22s ease;
    }
    .body-explorer-portal-btn:hover {
      background: linear-gradient(95deg, #10B981, #38BDF8);
      color: #04120C;
      border-color: #FFFFFF;
      transform: translateY(-1px);
    }

    /* ======================================================================
       IDEA A: EMBEDDED 360° INTERACTIVE 3D ORGAN/SPINE VIEWER CARD (LEFT PANEL)
       ====================================================================== */
    .idea-a-3d-viewer-card {
      background: #FBF9F4;
      border: 1.5px solid rgba(94, 71, 54, 0.22);
      border-radius: 18px;
      padding: 12px;
      margin-bottom: 14px;
      box-shadow: 0 14px 34px rgba(42, 30, 21, 0.08);
      color: #2A1E15;
    }
    .idea-a-3d-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }
    .idea-a-3d-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.72rem;
      font-weight: 800;
      color: #2D5A43;
      letter-spacing: 0.03em;
    }
    .idea-a-3d-badge-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #2D5A43;
      box-shadow: 0 0 8px rgba(45, 90, 67, 0.5);
    }
    .idea-a-3d-ctrl-btns {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .idea-a-3d-mini-btn {
      padding: 3px 8px;
      border-radius: 999px;
      border: 1px solid rgba(94, 71, 54, 0.24);
      background: #FFFFFF;
      color: #3A2A1E;
      font-size: 0.68rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.18s ease;
    }
    .idea-a-3d-mini-btn:hover {
      background: #2D5A43;
      color: #FFFFFF;
      border-color: #2D5A43;
    }
    .idea-a-3d-stage {
      position: relative;
      width: 100%;
      height: 220px;
      border-radius: 14px;
      overflow: hidden;
      background: radial-gradient(circle at 50% 42%, #FFFDF9 0%, #F2ECE0 68%, #E6DEC8 100%);
      border: 1px solid rgba(94, 71, 54, 0.16);
      cursor: grab;
      touch-action: none;
    }
    .idea-a-3d-stage:active {
      cursor: grabbing;
    }
    #idea-a-3d-canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
    .idea-a-orbit-ring-hint {
      position: absolute;
      left: 50%;
      bottom: 10px;
      transform: translateX(-50%);
      padding: 3px 11px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.86);
      border: 1px solid rgba(94, 71, 54, 0.2);
      color: #5E4736;
      font-size: 0.66rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      pointer-events: none;
      white-space: nowrap;
      box-shadow: 0 4px 12px rgba(42, 30, 21, 0.08);
    }
    .idea-a-3d-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 9px;
    }
    .idea-a-green-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 999px;
      background: #2D5A43;
      color: #FFFFFF;
      font-size: 0.72rem;
      font-weight: 800;
      border: none;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .idea-a-green-pill:hover {
      background: #214533;
    }
    .idea-a-hub-link {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 7px 11px;
      border-radius: 999px;
      background: rgba(94, 71, 54, 0.09);
      border: 1px solid rgba(94, 71, 54, 0.25);
      color: #3A2A1E;
      font-size: 0.71rem;
      font-weight: 800;
      text-decoration: none;
      transition: all 0.2s ease;
    }
    .idea-a-hub-link:hover {
      background: #3A2A1E;
      color: #FFFFFF;
    }

    /* ======================================================================
       5-COLOR BRAND HARMONY SYSTEM (Default: Beige, Brown, Black, White, Green)
       - 베이지 (신뢰감): #F5F1E8 / #EFE9DC / #E6DEC8
       - 브라운 (부드러움): #4A3525 / #5E4736 / #8A725E
       - 블랙 (진실): #171614 / #23201C
       - 화이트 (투명): #FFFFFF / rgba(255, 255, 255, 0.88)
       - 그린 (자연): #2D5A43 / #3D7357 / #E8F2EC
       ====================================================================== */
    body.theme-hanji {
      --bg-dark: #F5F1E8;
      --bg-panel: rgba(255, 255, 255, 0.88);
      --accent: #2D5A43;
      --accent-light: #3D7357;
      --secondary: #4A3525;
      --gold: #5E4736;
      --gold-light: #4A3525;
      --emerald: #2D5A43;
      --text-main: #171614;
      --text-sub: #4A3525;
      --text-muted: #786250;
      --border-subtle: rgba(94, 71, 54, 0.18);
      --border-gold: rgba(94, 71, 54, 0.26);
      background-color: #F5F1E8;
      color: #171614;
    }
    body.theme-hanji .ambient-bg {
      background:
        radial-gradient(circle at 18% 22%, rgba(45, 90, 67, 0.08) 0%, transparent 48%),
        radial-gradient(circle at 82% 76%, rgba(94, 71, 54, 0.08) 0%, transparent 52%),
        linear-gradient(135deg, #FAF7F0 0%, #F5F1E8 55%, #E8DFCE 100%);
    }
    body.theme-hanji #header {
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(94, 71, 54, 0.18);
      box-shadow: 0 4px 20px rgba(58, 42, 30, 0.05);
    }
    body.theme-hanji .brand-logo,
    body.theme-hanji #project-details-title {
      color: #171614;
    }
    body.theme-hanji .brand-logo-mark {
      background: #2D5A43;
      box-shadow: 0 0 10px rgba(45, 90, 67, 0.45);
    }
    body.theme-hanji #project-details-header-info {
      background: #F5F1E8;
      border: 1px solid rgba(94, 71, 54, 0.22);
      color: #4A3525;
    }
    body.theme-hanji .meta-eyebrow {
      color: #2D5A43;
    }
    body.theme-hanji .meta-subtitle-en {
      color: #5E4736;
      opacity: 0.95;
    }
    body.theme-hanji .back-pill-btn,
    body.theme-hanji .clinic-tab {
      color: #4A3525;
      background: rgba(245, 241, 232, 0.85);
      border-color: rgba(94, 71, 54, 0.22);
    }
    body.theme-hanji .back-pill-btn:hover,
    body.theme-hanji .clinic-tab:hover {
      background: #E8F2EC;
      color: #2D5A43;
      border-color: #2D5A43;
    }
    body.theme-hanji .clinic-tab.active {
      background: #2D5A43;
      border-color: #2D5A43;
      color: #FFFFFF;
      box-shadow: 0 4px 12px rgba(45, 90, 67, 0.22);
    }
    body.theme-hanji .header-talk-btn {
      background: linear-gradient(135deg, #2D5A43 0%, #3D7357 100%);
      color: #FFFFFF;
      box-shadow: 0 4px 14px rgba(45, 90, 67, 0.24);
    }
    body.theme-hanji .header-talk-btn:hover {
      background: #4A3525;
      box-shadow: 0 6px 18px rgba(74, 53, 37, 0.28);
    }
    body.theme-hanji #project-details-meta {
      background: rgba(255, 255, 255, 0.86);
      backdrop-filter: blur(24px);
      border-right: 1px solid rgba(94, 71, 54, 0.18);
      scrollbar-color: rgba(94, 71, 54, 0.28) transparent;
    }
    body.theme-hanji #project-details-desc p:first-child {
      color: #23201C;
      font-weight: 500;
    }
    body.theme-hanji .detail-clinical-trust-bar {
      background: #F5F1E8;
      border: 1px solid rgba(94, 71, 54, 0.2);
    }
    body.theme-hanji .detail-trust-seal {
      background: #FFFFFF;
      border: 1px solid rgba(94, 71, 54, 0.12);
    }
    body.theme-hanji .detail-trust-seal-num {
      color: #2D5A43;
    }
    body.theme-hanji .detail-trust-seal-label {
      color: #171614;
    }
    body.theme-hanji .inline-scroll-ba-card {
      background: #FFFFFF;
      border: 1.5px solid rgba(94, 71, 54, 0.22);
      box-shadow: 0 10px 26px rgba(58, 42, 30, 0.07);
    }
    body.theme-hanji .inline-scroll-ba-title {
      color: #171614;
    }
    body.theme-hanji .inline-scroll-ba-pct {
      background: #E8F2EC;
      border-color: rgba(45, 90, 67, 0.38);
      color: #2D5A43;
    }
    body.theme-hanji .inline-scroll-ba-foot {
      color: #5E4736;
      font-weight: 600;
    }
    body.theme-hanji .empathy-checklist-card,
    body.theme-hanji .live-plate-docent {
      background: #FFFFFF;
      border-color: rgba(94, 71, 54, 0.22);
      box-shadow: 0 8px 24px rgba(58, 42, 30, 0.06);
    }
    body.theme-hanji .empathy-checklist-title,
    body.theme-hanji .docent-step-badge {
      color: #2D5A43;
    }
    body.theme-hanji .empathy-count-badge {
      background: #F5F1E8;
      border-color: rgba(94, 71, 54, 0.26);
      color: #4A3525;
    }
    body.theme-hanji .empathy-count-badge.active,
    body.theme-hanji .empathy-count-badge.is-tier-1 {
      background: #16A34A !important;
      border-color: #15803D !important;
      color: #FFFFFF !important;
    }
    body.theme-hanji .empathy-count-badge.is-tier-2 {
      background: #F97316 !important;
      border-color: #EA580C !important;
      color: #FFFFFF !important;
    }
    body.theme-hanji .empathy-count-badge.is-tier-3 {
      background: #EA580C !important;
      border-color: #C2410C !important;
      color: #FFFFFF !important;
    }
    body.theme-hanji .empathy-count-badge.is-tier-4 {
      background: #DC2626 !important;
      border-color: #991B1B !important;
      color: #FFFFFF !important;
    }
    body.theme-hanji .empathy-count-badge.is-tier-5 {
      background: #B91C1C !important;
      border-color: #EF4444 !important;
      color: #FFFFFF !important;
      box-shadow: 0 0 12px rgba(220, 38, 38, 0.55);
    }
    body.theme-hanji .empathy-severity-board {
      background: linear-gradient(135deg, #EFFDF4 0%, #FFF7ED 52%, #FEF2F2 100%);
      border: 1.5px solid #22C55E;
      box-shadow: 0 6px 18px rgba(22, 163, 74, 0.12);
    }
    body.theme-hanji .empathy-severity-board .doc-comment-eyebrow {
      color: #15803D;
    }
    body.theme-hanji .empathy-severity-board .doc-comment-headline {
      color: #14532D;
    }
    body.theme-hanji .empathy-severity-board .doc-comment-body {
      color: #1E293B;
    }
    body.theme-hanji .empathy-severity-board.tier-1 {
      background: linear-gradient(135deg, #DCFCE7 0%, #F0FDF4 100%);
      border: 2px solid #16A34A;
      box-shadow: 0 6px 20px rgba(22, 163, 74, 0.22);
    }
    body.theme-hanji .empathy-severity-board.tier-1 .doc-comment-eyebrow,
    body.theme-hanji .empathy-severity-board.tier-1 .doc-comment-headline {
      color: #15803D;
    }
    body.theme-hanji .empathy-severity-board.tier-2 {
      background: linear-gradient(135deg, #FFEDD5 0%, #FFF7ED 100%);
      border: 2px solid #F97316;
      box-shadow: 0 6px 20px rgba(249, 115, 22, 0.24);
    }
    body.theme-hanji .empathy-severity-board.tier-2 .doc-comment-eyebrow,
    body.theme-hanji .empathy-severity-board.tier-2 .doc-comment-headline {
      color: #EA580C;
    }
    body.theme-hanji .empathy-severity-board.tier-3 {
      background: linear-gradient(135deg, #FED7AA 0%, #FFEDD5 100%);
      border: 2px solid #EA580C;
      box-shadow: 0 8px 22px rgba(234, 88, 12, 0.28);
    }
    body.theme-hanji .empathy-severity-board.tier-3 .doc-comment-eyebrow,
    body.theme-hanji .empathy-severity-board.tier-3 .doc-comment-headline {
      color: #C2410C;
    }
    body.theme-hanji .empathy-severity-board.tier-4 {
      background: linear-gradient(135deg, #FEE2E2 0%, #FEF2F2 100%);
      border: 2px solid #DC2626;
      box-shadow: 0 8px 24px rgba(220, 38, 38, 0.28);
    }
    body.theme-hanji .empathy-severity-board.tier-4 .doc-comment-eyebrow,
    body.theme-hanji .empathy-severity-board.tier-4 .doc-comment-headline {
      color: #B91C1C;
    }
    body.theme-hanji .empathy-severity-board.tier-5 {
      background: linear-gradient(135deg, #991B1B 0%, #7F1D1D 100%);
      border: 2.5px solid #EF4444;
    }
    body.theme-hanji .empathy-severity-board.tier-5 .doc-comment-eyebrow {
      color: #FEF08A;
    }
    body.theme-hanji .empathy-check-item {
      background: #F8F5EE;
      border-color: rgba(94, 71, 54, 0.16);
    }
    body.theme-hanji .empathy-check-item:hover {
      background: #EFE9DC;
      border-color: rgba(94, 71, 54, 0.3);
    }
    body.theme-hanji .empathy-check-item.checked {
      background: #E8F2EC;
      border-color: #2D5A43;
      box-shadow: 0 4px 12px rgba(45, 90, 67, 0.12);
    }
    body.theme-hanji .empathy-check-box {
      background: #FFFFFF;
      border-color: rgba(94, 71, 54, 0.36);
    }
    body.theme-hanji .empathy-check-item.checked .empathy-check-box {
      background: #2D5A43;
      border-color: #2D5A43;
      color: #FFFFFF;
    }
    body.theme-hanji .empathy-check-text,
    body.theme-hanji .docent-active-caption {
      color: #171614;
      font-weight: 600;
    }
    body.theme-hanji .empathy-check-item.checked .empathy-check-text {
      color: #171614;
      font-weight: 800;
    }
    body.theme-hanji #project-details-launch-cta {
      background: linear-gradient(135deg, #2D5A43, #3D7357);
      border-color: #2D5A43;
      color: #FFFFFF;
      box-shadow: 0 8px 22px rgba(45, 90, 67, 0.24);
    }
    body.theme-hanji #project-details-launch-cta:hover {
      background: #4A3525;
      border-color: #4A3525;
      color: #FFFFFF;
    }
    body.theme-hanji #project-details-launch-cta-dot {
      background: #FFFFFF;
      box-shadow: 0 0 8px #FFFFFF;
    }
    body.theme-hanji .extra-detail-link {
      background: #F5F1E8;
      border-color: rgba(94, 71, 54, 0.24);
      color: #4A3525;
      font-weight: 700;
    }
    body.theme-hanji .extra-detail-link:hover {
      background: #4A3525;
      border-color: #4A3525;
      color: #FFFFFF;
    }
    body.theme-hanji .header-vis-btn {
      background: #4A3525;
      color: #FFFFFF;
      border-color: #4A3525;
    }
    body.theme-hanji .header-ba-btn {
      background: #E8F2EC;
      border-color: rgba(45, 90, 67, 0.4);
      color: #2D5A43;
    }
    body.theme-hanji .detail-ba-trigger-bar {
      background: #4A3525;
      color: #F5F1E8;
    }
    body.theme-hanji .project-details-item,
    body.theme-hanji .project-details-item.is-clean-plate {
      border: 1.5px solid rgba(94, 71, 54, 0.24);
      box-shadow: 0 24px 60px rgba(58, 42, 30, 0.18);
    }
    body.theme-hanji .project-details-item.is-active-plate,
    body.theme-hanji .project-details-item.is-clean-plate.is-active-plate {
      border-color: #2D5A43;
      box-shadow: 0 28px 72px rgba(45, 90, 67, 0.22), 0 0 0 2px rgba(45, 90, 67, 0.16);
    }
    body.theme-hanji .clean-step-label {
      background: rgba(45, 90, 67, 0.9);
      color: #FFFFFF;
      padding: 4px 11px;
      border-radius: 999px;
      opacity: 1;
    }
    body.theme-hanji .clean-spec-tag {
      background: rgba(255, 255, 255, 0.9);
      border: 1px solid rgba(94, 71, 54, 0.28);
      color: #171614;
      font-weight: 700;
    }
    body.theme-hanji .sci-stat-card {
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(94, 71, 54, 0.26);
      box-shadow: 0 10px 28px rgba(23, 22, 20, 0.18);
    }
    body.theme-hanji .sci-stat-num {
      color: #2D5A43;
    }
    body.theme-hanji .sci-stat-label {
      color: #171614;
    }
    body.theme-hanji .sci-bar-track {
      background: rgba(94, 71, 54, 0.16);
    }
    body.theme-hanji .sci-bar-fill {
      background: linear-gradient(90deg, #2D5A43, #4A3525);
    }
    body.theme-hanji #project-details-preview {
      border: 1.5px solid rgba(94, 71, 54, 0.28);
      box-shadow: 0 24px 60px rgba(58, 42, 30, 0.2);
    }
    body.theme-hanji .next-portal-eyebrow {
      color: #E8F2EC;
    }
    body.theme-hanji #project-details-preview-title {
      color: #FFFFFF;
    }
    body.theme-hanji .next-portal-desc {
      color: rgba(245, 241, 232, 0.92);
    }
    body.theme-hanji #project-details-preview-footer-text {
      color: #F5F1E8;
    }
    body.theme-hanji #project-details-preview-footer-bar-inner {
      background: #2D5A43;
    }
    body.theme-hanji #scroll-indicator {
      background: rgba(94, 71, 54, 0.15);
    }
    body.theme-hanji #scroll-indicator-bar {
      background: linear-gradient(90deg, #2D5A43, #4A3525);
      box-shadow: none;
    }
    body.theme-hanji #consult-modal {
      background: rgba(23, 22, 20, 0.62);
    }
    body.theme-hanji .consult-modal-card {
      background: #F5F1E8;
      border: 1.5px solid rgba(94, 71, 54, 0.28);
      box-shadow: 0 30px 80px rgba(23, 22, 20, 0.32);
      color: #171614;
    }
    body.theme-hanji .consult-modal-eyebrow {
      background: #EFE7D6;
      border-color: rgba(94, 71, 54, 0.28);
      color: #4A3525;
    }
    body.theme-hanji .consult-modal-title {
      color: #171614;
    }
    body.theme-hanji .consult-modal-sub {
      color: #4A3525;
    }
    body.theme-hanji .modal-checked-summary {
      background: #E8F2EC;
      border-color: rgba(45, 90, 67, 0.35);
      color: #2D5A43;
      font-weight: 600;
    }
    body.theme-hanji .consult-channel-card.is-tel,
    body.theme-hanji .consult-channel-card.is-sms {
      background: #FFFFFF;
      border-color: rgba(94, 71, 54, 0.24);
      color: #171614;
    }
    body.theme-hanji .consult-callback-details {
      background: #FFFFFF;
      border-color: rgba(94, 71, 54, 0.24);
    }
    body.theme-hanji .consult-callback-summary {
      color: #2D5A43;
    }
    body.theme-hanji .consult-callback-body {
      border-top-color: rgba(94, 71, 54, 0.14);
    }
    body.theme-hanji .consult-modal-note {
      background: #EFE7D6;
      border-color: rgba(94, 71, 54, 0.28);
      color: #4A3525;
    }
    body.theme-hanji .consult-submit-status {
      background: #FEE2E2;
      border-color: #DC2626;
      color: #991B1B;
    }
    body.theme-hanji .consult-success-panel {
      background: #E8F2EC;
      border-color: rgba(45, 90, 67, 0.42);
      color: #171614;
    }
    body.theme-hanji .consult-success-panel strong {
      color: #2D5A43;
    }
    body.theme-hanji .consult-success-reset {
      background: #FFFFFF;
      border-color: rgba(94, 71, 54, 0.28);
      color: #171614;
    }
    body.theme-hanji .consult-modal-close-btn {
      background: #EAE3D5;
      border-color: rgba(94, 71, 54, 0.3);
      color: #171614;
    }
    body.theme-hanji .detail-core-trust-bundle {
      background: #F5F1E8;
      border: 1px solid rgba(94, 71, 54, 0.28);
      color: #171614;
    }
    body.theme-hanji .detail-top-trust-strip {
      color: #4A3525;
      border-bottom-color: rgba(94, 71, 54, 0.22);
    }
    body.theme-hanji .detail-top-trust-strip a {
      color: #2D5A43;
    }
    body.theme-hanji .detail-first-visit-reassurance li {
      color: #171614;
    }
    body.theme-hanji .detail-direct-channel-link.is-naver {
      background: #E8F5EE;
      border-color: rgba(45, 90, 67, 0.34);
      color: #1B4D35;
    }
    body.theme-hanji .detail-direct-channel-link.is-kakao {
      background: #FEF3C7;
      border-color: rgba(180, 83, 9, 0.34);
      color: #4A3525;
    }
    body.theme-hanji .detail-direct-channel-link.is-tel {
      background: #F5F1E8;
      border-color: rgba(94, 71, 54, 0.28);
      color: #171614;
    }
    body.theme-hanji .modal-form-group label {
      color: #4A3525;
    }
    body.theme-hanji .modal-form-group input,
    body.theme-hanji .modal-form-group textarea {
      background: #FFFFFF;
      border-color: rgba(94, 71, 54, 0.24);
      color: #171614;
    }
    body.theme-hanji .modal-submit-btn {
      background: linear-gradient(135deg, #2D5A43, #3D7357);
      box-shadow: 0 6px 18px rgba(45, 90, 67, 0.26);
    }
    body.theme-hanji .consult-action-item {
      background: #FFFFFF;
      border-color: rgba(94, 71, 54, 0.22);
      color: #4A3525;
    }
    body.theme-hanji .consult-action-item:hover {
      background: #2D5A43;
      border-color: #2D5A43;
      color: #FFFFFF;
    }${customLayoutColorsCss}

    /* High-Visibility Large Text Mode for Detail Pages */
    body.high-visibility-mode #project-details-meta {
      width: 490px;
      min-width: 490px;
    }
    body.high-visibility-mode #project-details-desc p:first-child {
      font-size: 0.95rem !important;
      line-height: 1.7 !important;
      color: #FFFFFF !important;
      font-weight: 500 !important;
    }
    body.high-visibility-mode .empathy-check-text {
      font-size: 0.88rem !important;
      line-height: 1.55 !important;
      font-weight: 600 !important;
      color: #FFFFFF !important;
    }
    body.high-visibility-mode .plate-caption-title {
      font-size: 1.62rem !important;
    }
    body.high-visibility-mode .plate-caption-sub {
      font-size: 0.98rem !important;
      line-height: 1.65 !important;
      color: #FFFFFF !important;
      background: rgba(8, 10, 14, 0.78);
      padding: 8px 12px;
      border-radius: 10px;
    }
    body.high-visibility-mode .docent-active-caption {
      font-size: 0.88rem !important;
      line-height: 1.65 !important;
      color: #FFFFFF !important;
    }

    @media (max-width: 1024px) {
      html, body {
        overflow-x: hidden !important;
        overflow-y: auto !important;
        height: auto !important;
        min-height: 100dvh !important;
        overscroll-behavior-y: auto !important;
        touch-action: pan-y !important;
        user-select: auto !important;
        -webkit-overflow-scrolling: touch;
      }
      #header {
        padding: 0 10px;
        height: 52px;
        gap: 6px;
        width: 100%;
        max-width: 100vw;
        box-sizing: border-box;
      }
      .header-left {
        gap: 6px;
        flex: 1;
        min-width: 0;
        overflow: hidden;
      }
      .brand-logo {
        font-size: 0.82rem;
        gap: 5px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .brand-logo-mark {
        width: 7px;
        height: 7px;
        flex-shrink: 0;
      }
      .clinic-quick-tabs,
      .header-center,
      #project-details-header-info,
      #header-body-explorer-link,
      #header-ask-doctor-link,
      #header .header-right a[href^="tel:"],
      #btn-toggle-detail-visibility,
      #header #bareun-visit-badge,
      #header .bareun-visit-pill-btn {
        display: none !important;
      }
      .header-right {
        gap: 5px !important;
        flex-shrink: 0;
      }
      .header-ba-btn, .header-vis-btn, .header-talk-btn, .back-pill-btn {
        padding: 5px 10px;
        font-size: 0.68rem;
        white-space: nowrap;
        flex-shrink: 0;
      }
      #project-details {
        flex-direction: column !important;
        height: auto !important;
        min-height: 100dvh !important;
        padding-top: 52px !important;
        padding-bottom: 56px !important;
        overflow: visible !important;
      }
      #project-details-meta, body.high-visibility-mode #project-details-meta {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        height: auto !important;
        max-height: none !important;
        padding: 16px 14px 20px !important;
        overflow: visible !important;
        border-right: none !important;
        border-bottom: 1px solid var(--border-subtle) !important;
      }
      .meta-eyebrow {
        margin-bottom: 4px;
        font-size: 0.65rem;
      }
      #project-details-title {
        font-size: 1.32rem;
        margin-bottom: 6px;
        line-height: 1.26;
      }
      .meta-subtitle-en {
        display: none;
      }
      #project-details-desc {
        font-size: 0.82rem;
        line-height: 1.52;
        margin-bottom: 12px;
      }
      #project-details-desc p {
        margin-bottom: 6px;
      }
      .empathy-checklist-card {
        margin-bottom: 12px;
        padding: 12px 12px;
      }
      .empathy-checklist-header {
        gap: 6px;
        flex-wrap: nowrap;
      }
      .empathy-checklist-title {
        font-size: 0.82rem;
        white-space: nowrap;
        letter-spacing: -0.02em;
      }
      .empathy-count-badge {
        font-size: 0.68rem;
        padding: 3px 8px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .empathy-check-item {
        padding: 9px 10px;
      }
      .empathy-check-text {
        font-size: 0.78rem;
        line-height: 1.42;
      }
      .detail-clinical-trust-bar {
        gap: 5px;
        margin-bottom: 8px;
      }
      .detail-trust-seal {
        padding: 5px 5px;
      }
      .detail-trust-seal-num {
        font-size: 0.7rem;
      }
      .detail-trust-seal-label {
        font-size: 0.58rem;
      }
      .inline-scroll-ba-card {
        padding: 8px 10px;
        margin-bottom: 8px;
      }
      #project-details-items-wrapper {
        width: 100% !important;
        flex: none !important;
        height: auto !important;
        overflow: visible !important;
        padding: 18px 14px 32px !important;
        display: block !important;
        touch-action: pan-y !important;
        cursor: default;
      }
      #project-details-items-move-container {
        padding: 0 !important;
        gap: 18px !important;
        width: 100% !important;
        height: auto !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
        transform: none !important;
        will-change: auto !important;
      }
      .project-details-item, .project-details-item[data-fullscreen] {
        width: 100% !important;
        max-width: 100% !important;
        height: 360px !important;
        min-height: 340px !important;
        max-height: none !important;
        flex-shrink: 0;
        border-radius: 18px !important;
      }
      #project-details-preview {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        min-height: 290px !important;
        max-height: none !important;
        flex-shrink: 0;
        border-radius: 18px !important;
        padding: 18px 16px !important;
      }
      .plate-top-badges {
        top: 10px;
        left: 10px;
        right: 10px;
      }
      .plate-step-pill, .plate-zoom-hint {
        padding: 4px 8px;
        font-size: 0.62rem;
      }
      .plate-caption-card {
        left: 10px;
        right: 10px;
        bottom: 10px;
        padding: 10px 12px;
        border-radius: 12px;
      }
      .plate-caption-title {
        font-size: 0.96rem;
        margin-bottom: 4px;
      }
      .plate-caption-sub {
        font-size: 0.76rem;
        line-height: 1.42;
      }
      .body-model-badge-main, .body-model-badge-sub {
        padding: 4px 9px;
        font-size: 0.64rem;
      }
      .body-model-bottom-stage {
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
      }
      #project-details-preview-inner {
        max-width: 100%;
      }
      .next-portal-label {
        font-size: 0.62rem;
        margin-bottom: 2px;
      }
      #project-details-preview-title {
        font-size: 1.12rem;
        margin-bottom: 4px;
      }
      .next-portal-desc {
        font-size: 0.76rem;
        margin-bottom: 8px;
        line-height: 1.42;
      }
      .body-model-feature-chips {
        display: none;
      }
      .next-portal-cta {
        padding: 6px 11px;
        font-size: 0.7rem;
      }
      .last-card-mini-keyword-box {
        width: 100%;
        padding: 8px 10px;
        gap: 6px;
        flex-direction: column;
        align-items: stretch;
      }
      .last-card-mini-keyword-box .mini-kw-eyebrow,
      .last-card-mini-keyword-box .mini-kw-sub {
        display: none;
      }
      .last-card-mini-keyword-box .mini-kw-btn {
        width: auto;
        flex: 1;
        padding: 6px 8px;
        font-size: 0.68rem;
        white-space: nowrap;
        justify-content: center;
      }
      #floating-bottom-right-kw-card {
        display: none !important;
      }
      #scroll-indicator { left: 0; }
      .detail-ba-metrics { grid-template-columns: 1fr; }
      .visual-sci-overlay,
      .is-clean-plate .visual-sci-overlay {
        left: 12px;
        right: 12px;
        top: 12px;
        bottom: auto;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .sci-stat-card {
        padding: 8px 10px;
        border-radius: 10px;
      }
      .sci-stat-num {
        font-size: 0.84rem;
        line-height: 1.22;
        margin-bottom: 3px;
      }
      .sci-stat-label {
        font-size: 0.63rem;
        line-height: 1.32;
        margin-bottom: 5px;
      }
      .clean-plate-caption {
        left: 12px;
        right: 12px;
        bottom: 12px;
      }
    }

    /* ============================================================================
       4-TYPE HAIRLOSS SUBTYPE SWITCHER BAR & MODAL IN DETAIL PAGES
       ============================================================================ */
    .hairloss-subtype-switcher {
      margin: 0 0 12px 0;
      padding: 10px 11px;
      border-radius: 14px;
      background: linear-gradient(135deg, rgba(16, 36, 26, 0.94), rgba(24, 52, 38, 0.92));
      border: 1.5px solid rgba(212, 175, 55, 0.48);
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.16);
    }
    .hairloss-subtype-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      margin-bottom: 8px;
    }
    .hairloss-subtype-title {
      font-size: 0.72rem;
      font-weight: 800;
      color: #FDE68A;
      letter-spacing: -0.01em;
    }
    .hairloss-subtype-modal-btn {
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(212, 175, 55, 0.2);
      border: 1px solid rgba(212, 175, 55, 0.55);
      color: #FEF3C7;
      font-size: 0.65rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .hairloss-subtype-modal-btn:hover {
      background: #D4AF37;
      color: #0F1D15;
    }
    .hairloss-subtype-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 6px;
    }
    .hairloss-subtype-tab {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 7px 9px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.14);
      text-decoration: none;
      transition: all 0.22s ease;
    }
    .hairloss-subtype-tab:hover {
      background: rgba(110, 231, 183, 0.16);
      border-color: rgba(110, 231, 183, 0.55);
      transform: translateY(-1px);
    }
    .hairloss-subtype-tab.active {
      background: linear-gradient(135deg, rgba(45, 90, 67, 0.95), rgba(27, 67, 50, 0.95));
      border-color: #6EE7B7;
      box-shadow: 0 0 14px rgba(110, 231, 183, 0.32);
    }
    .hst-top {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .hst-num {
      font-size: 0.62rem;
      font-weight: 900;
      color: #6EE7B7;
      padding: 1px 5px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.2);
    }
    .hairloss-subtype-tab.active .hst-num {
      background: #6EE7B7;
      color: #0B1911;
    }
    .hst-label {
      font-size: 0.78rem;
      font-weight: 800;
      color: #FFFFFF;
    }
    .hst-sub {
      font-size: 0.64rem;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.74);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* 4-Type Hairloss Modal Overlay inside Detail Pages */
    #detail-hairloss-4type-modal {
      position: fixed;
      inset: 0;
      z-index: 27000;
      background: rgba(8, 15, 11, 0.84);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.32s cubic-bezier(0.16, 1, 0.3, 1);
    }
    #detail-hairloss-4type-modal.open {
      opacity: 1;
      pointer-events: auto;
    }
    .dh4-dialog {
      width: min(1060px, 96vw);
      max-height: 90vh;
      overflow-y: auto;
      border-radius: 26px;
      background: linear-gradient(155deg, rgba(16, 30, 22, 0.97), rgba(10, 19, 14, 0.99));
      border: 1.5px solid rgba(212, 175, 55, 0.5);
      box-shadow: 0 32px 80px rgba(0, 0, 0, 0.65);
      padding: 26px 28px;
      color: #FFFFFF;
    }
    .dh4-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      margin-bottom: 18px;
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    }
    .dh4-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 12px;
      border-radius: 999px;
      background: rgba(212, 175, 55, 0.16);
      border: 1px solid rgba(212, 175, 55, 0.45);
      color: #FDE68A;
      font-size: 0.72rem;
      font-weight: 800;
      margin-bottom: 7px;
    }
    .dh4-title {
      margin: 0 0 5px 0;
      font-family: var(--font-serif, 'Noto Serif KR', serif);
      font-size: clamp(1.3rem, 2.1vw, 1.8rem);
      font-weight: 800;
      color: #FFFFFF;
    }
    .dh4-title em {
      font-style: normal;
      color: #6EE7B7;
    }
    .dh4-sub {
      margin: 0;
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.8);
    }
    .dh4-close {
      padding: 8px 15px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(255, 255, 255, 0.22);
      color: #FFFFFF;
      font-size: 0.8rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
    }
    .dh4-close:hover {
      background: rgba(239, 68, 68, 0.25);
      border-color: rgba(248, 113, 113, 0.6);
    }
    .dh4-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
    }
    .dh4-card {
      display: flex;
      flex-direction: column;
      border-radius: 18px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.05);
      border: 1.5px solid rgba(255, 255, 255, 0.14);
      text-decoration: none;
      color: #FFFFFF;
      transition: transform 0.26s ease, border-color 0.26s ease, box-shadow 0.26s ease;
    }
    .dh4-card:hover, .dh4-card.current {
      transform: translateY(-4px);
      border-color: #6EE7B7;
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45), 0 0 22px rgba(110, 231, 183, 0.24);
    }
    .dh4-visual {
      position: relative;
      height: 136px;
      overflow: hidden;
    }
    .dh4-visual img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.45s ease;
    }
    .dh4-card:hover .dh4-visual img {
      transform: scale(1.06);
    }
    .dh4-visual::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(10,18,14,0.12) 0%, rgba(10,18,14,0.86) 100%);
    }
    .dh4-badge {
      position: absolute;
      top: 9px;
      left: 9px;
      z-index: 2;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(15, 29, 21, 0.86);
      border: 1px solid rgba(110, 231, 183, 0.55);
      color: #A7F3D0;
      font-size: 0.65rem;
      font-weight: 800;
    }
    .dh4-body {
      padding: 13px 14px 15px;
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: 6px;
    }
    .dh4-card-title {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 800;
      color: #FFFFFF;
    }
    .dh4-card-sub {
      font-size: 0.72rem;
      font-weight: 700;
      color: #FDE68A;
    }
    .dh4-card-desc {
      margin: 0;
      font-size: 0.76rem;
      line-height: 1.44;
      color: rgba(255, 255, 255, 0.8);
      flex: 1;
    }
    .dh4-cta {
      margin-top: 6px;
      padding: 8px 11px;
      border-radius: 10px;
      background: linear-gradient(135deg, #2D5A43, #1B4332);
      border: 1px solid rgba(110, 231, 183, 0.45);
      color: #FFFFFF;
      font-size: 0.75rem;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .dh4-card:hover .dh4-cta {
      background: linear-gradient(135deg, #D4AF37, #B58E24);
      color: #0F1D15;
    }
    @media (max-width: 920px) {
      .dh4-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 560px) {
      .dh4-grid { grid-template-columns: 1fr; }
    }

    /* ============================================================================
       GROWTH MAIN HERO: ENLARGED UNEDITED SON GROWTH IMAGE & FATHER LETTER BOX
       (Larger than all other cards so it stands out immediately, zero numbers)
       ============================================================================ */
    .project-details-item.is-growth-son-hero,
    body.theme-hanji .project-details-item.is-growth-son-hero {
      width: min(82vw, 1260px) !important;
      max-width: 1260px !important;
      height: calc(100vh - 72px) !important;
      max-height: 980px !important;
      background: linear-gradient(145deg, #16120E 0%, #1F1913 55%, #120E0B 100%) !important;
      border: 3px solid #D4AF37 !important;
      box-shadow: 0 36px 100px rgba(0, 0, 0, 0.82), 0 0 60px rgba(212, 175, 55, 0.42), 0 0 0 4px rgba(212, 175, 55, 0.18) !important;
      z-index: 5;
    }
    .growth-son-hero-inner {
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      overflow: hidden;
    }
    .growth-son-hero-grid {
      display: grid;
      grid-template-columns: clamp(330px, 38%, 450px) 1fr;
      gap: 18px;
      height: 100%;
      align-items: stretch;
    }
    .son-growth-visual-col {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 12px;
      padding: 14px;
      height: 100%;
      min-height: 0;
      min-width: 0;
      border-radius: 18px;
      overflow: hidden;
      border: 1.5px solid rgba(212, 175, 55, 0.48);
      box-shadow: 0 18px 46px rgba(0, 0, 0, 0.55);
      cursor: default;
      background: rgba(250, 247, 241, 0.05);
      position: relative;
    }
    .son-original-frame {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      height: auto;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      background: #1C1712;
    }
    .son-original-full-img {
      height: 100%;
      width: 100%;
      object-fit: cover;
      object-position: center center;
      display: block;
    }
    .son-archival-caption-strip {
      display: flex;
      flex-direction: column;
      gap: 5px;
      padding: 11px 13px;
      border-radius: 12px;
      background: rgba(250, 247, 241, 0.07);
      border: 1px solid rgba(212, 175, 55, 0.34);
    }
    .son-archival-steps {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 5px;
    }
    .son-archival-step {
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(250, 247, 241, 0.1);
      border: 1px solid rgba(250, 247, 241, 0.2);
      color: #FAF7F1;
      font-size: 0.67rem;
      font-weight: 700;
    }
    .son-archival-step.is-final {
      background: rgba(45, 90, 67, 0.85);
      border-color: rgba(110, 231, 183, 0.5);
      color: #ECFDF5;
    }
    .son-archival-arrow {
      color: #D4AF37;
      font-size: 0.72rem;
      font-weight: 800;
    }
    .son-archival-title {
      font-size: 0.76rem;
      font-weight: 800;
      color: #FDE68A;
      line-height: 1.38;
      word-break: keep-all;
    }
    .son-archival-sub {
      font-size: 0.7rem;
      font-weight: 600;
      color: rgba(250, 247, 241, 0.78);
      line-height: 1.38;
      word-break: keep-all;
    }
    .son-live-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 999px;
      background: #2D5A43;
      border: 1px solid rgba(110, 231, 183, 0.55);
      color: #ECFDF5;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      width: fit-content;
      margin-bottom: 6px;
    }
    .son-live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #34D399;
      box-shadow: 0 0 10px #34D399;
      animation: liveRecPulse 1.4s infinite ease-in-out;
    }
    .letter-top-hero-banner {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding-bottom: 10px;
      border-bottom: 1.5px solid rgba(140, 101, 40, 0.22);
    }
    .son-hero-main-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.18rem;
      font-weight: 900;
      color: #1F1914;
      margin: 0;
      line-height: 1.32;
    }
    .son-hero-main-title .title-key-em {
      color: #2D5A43;
      text-decoration: underline;
      text-underline-offset: 4px;
    }
    .son-hero-main-sub {
      font-size: 0.8rem;
      font-weight: 600;
      color: #4A3B2F;
      line-height: 1.42;
      margin: 0;
    }

    /* RIGHT COLUMN: FATHER LETTER BOX (원장 친필 서약 카드) */
    .father-letter-box {
      background: linear-gradient(155deg, #FFFDF9 0%, #F6EFE2 100%);
      border: 2px solid #D4AF37;
      border-radius: 18px;
      padding: 18px 22px;
      color: #231F1C;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.45), inset 0 0 0 4px rgba(212, 175, 55, 0.14);
      position: relative;
      overflow-y: auto;
    }
    .letter-eyebrow {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.69rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #8C6528;
    }
    .letter-eyebrow-line {
      width: 22px;
      height: 2px;
      background: #8C6528;
      display: inline-block;
    }
    .letter-headline {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.18rem;
      font-weight: 900;
      line-height: 1.38;
      color: #1F1914;
      letter-spacing: -0.02em;
      margin: 0;
    }
    .letter-headline span {
      color: #2D5A43;
      background: linear-gradient(transparent 62%, rgba(45, 90, 67, 0.18) 62%);
    }
    .letter-handwriting {
      font-family: 'Gowun Batang', 'Noto Serif KR', serif;
      font-size: 0.88rem;
      line-height: 1.72;
      color: #332920;
      background: rgba(255, 255, 255, 0.76);
      border-left: 3.5px solid #2D5A43;
      border-radius: 0 12px 12px 0;
      padding: 13px 16px;
      box-shadow: 0 4px 14px rgba(58, 42, 30, 0.05);
      word-break: keep-all;
    }
    .letter-handwriting strong {
      color: #1B4332;
      font-weight: 700;
      background: rgba(16, 185, 129, 0.14);
      padding: 0 4px;
      border-radius: 4px;
    }
    .letter-milestone-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 7px;
    }
    .letter-milestone-chip {
      background: #FFFFFF;
      border: 1px solid rgba(140, 101, 40, 0.25);
      border-radius: 10px;
      padding: 8px 9px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .letter-milestone-chip.is-accent {
      background: linear-gradient(135deg, #2D5A43, #1B4332);
      border-color: #2D5A43;
      color: #FFFFFF;
    }
    .lm-label {
      font-size: 0.62rem;
      font-weight: 800;
      color: #8C6528;
    }
    .letter-milestone-chip.is-accent .lm-label {
      color: #A7F3D0;
    }
    .lm-val {
      font-size: 0.73rem;
      font-weight: 800;
      color: #1F1914;
      line-height: 1.25;
    }
    .letter-milestone-chip.is-accent .lm-val {
      color: #FFFFFF;
    }
    .letter-sign-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-top: 8px;
      border-top: 1px dashed rgba(140, 101, 40, 0.35);
    }
    .letter-sign-info {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .letter-sign-text {
      font-family: 'Gowun Batang', 'Noto Serif KR', serif;
      font-size: 0.92rem;
      font-weight: 700;
      color: #231F1C;
    }
    .letter-sign-text span {
      font-size: 1.12rem;
      font-weight: 900;
      letter-spacing: 0.18em;
      color: #14100C;
      margin: 0 4px;
    }
    .letter-blog-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 999px;
      background: #2D5A43;
      color: #FFFFFF;
      text-decoration: none;
      font-size: 0.71rem;
      font-weight: 800;
      transition: background 0.2s ease, transform 0.2s ease;
    }
    .letter-blog-btn:hover {
      background: #14100C;
      transform: translateY(-1px);
    }
    .director-seal-stamp {
      flex-shrink: 0;
      transform: rotate(-4deg);
      filter: drop-shadow(0 3px 6px rgba(184, 59, 42, 0.22));
    }

    /* ============================================================================
       DIET PLATE 03: 3-STAGE EFFICACY INTERACTIVE MOTION ACTIONS
       ============================================================================ */
    .project-details-item.is-diet-3stage-plate {
      width: min(74vw, 1120px);
      max-width: 1120px;
      height: 82vh;
      max-height: 750px;
      background: linear-gradient(150deg, #FFFDFB 0%, #FBF5F3 55%, #F5EBE8 100%);
      border: 1.5px solid rgba(184, 92, 110, 0.42);
      box-shadow: 0 30px 85px rgba(42, 24, 28, 0.28);
      color: #2A1E21;
    }
    .diet-3stage-inner {
      padding: 20px 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 14px;
      overflow-y: auto;
    }
    .diet-3stage-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
    }
    .diet-3stage-eyebrow {
      display: inline-block;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.1em;
      color: #B85C6E;
      margin-bottom: 4px;
    }
    .diet-3stage-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.38rem;
      font-weight: 900;
      color: #23181B;
      line-height: 1.25;
      margin-bottom: 4px;
    }
    .diet-3stage-title .title-key-em {
      color: #B85C6E;
      text-decoration: underline;
      text-underline-offset: 4px;
    }
    .diet-3stage-sub {
      font-size: 0.8rem;
      color: #5C474C;
      line-height: 1.45;
    }
    .diet-3stage-tabs {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .diet-3stage-tab {
      padding: 7px 13px;
      border-radius: 999px;
      border: 1px solid rgba(184, 92, 110, 0.32);
      background: #FFFFFF;
      color: #5C474C;
      font-size: 0.73rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.22s ease;
    }
    .diet-3stage-tab:hover,
    .diet-3stage-tab.active {
      background: linear-gradient(135deg, #B85C6E 0%, #8E3B4B 100%);
      border-color: #8E3B4B;
      color: #FFFFFF;
      box-shadow: 0 6px 16px rgba(184, 92, 110, 0.32);
    }
    .efficacy-3stage-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
      flex: 1;
      min-height: 0;
    }
    .efficacy-stage-card {
      background: #FFFFFF;
      border: 1.5px solid rgba(184, 92, 110, 0.22);
      border-radius: 20px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 14px 34px rgba(45, 30, 34, 0.08);
      transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease, opacity 0.3s ease;
    }
    .efficacy-stage-card:hover,
    .efficacy-stage-card.is-stage-focused {
      transform: translateY(-5px);
      border-color: #B85C6E;
      box-shadow: 0 22px 48px rgba(184, 92, 110, 0.24);
    }
    .efficacy-3stage-grid.has-focus .efficacy-stage-card:not(.is-stage-focused) {
      opacity: 0.58;
      transform: scale(0.98);
    }
    .efficacy-visual-frame {
      position: relative;
      width: 100%;
      flex: 1;
      min-height: 225px;
      overflow: hidden;
      background: #F6EFEA;
    }
    .efficacy-visual-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
    }
    .efficacy-motion-overlay {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 2;
    }
    /* STAGE 1 MOTION: Brain Electric Impulse & Zap Calming */
    .efficacy-visual-frame.neuro-frame img {
      animation: brainElectricPulse 3.6s ease-in-out infinite;
    }
    .electric-zap-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 3;
      overflow: hidden;
    }
    .zap-pulse-core {
      position: absolute;
      top: 38%;
      left: 50%;
      width: 90px;
      height: 90px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 230, 140, 0.85) 0%, rgba(255, 160, 90, 0.45) 45%, transparent 72%);
      mix-blend-mode: screen;
      animation: zapCorePulse 1.8s ease-in-out infinite;
    }
    .zap-wave-ring {
      position: absolute;
      top: 38%;
      left: 50%;
      width: 54px;
      height: 54px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      border: 2px solid rgba(255, 220, 130, 0.85);
      box-shadow: 0 0 14px rgba(255, 190, 90, 0.7);
      animation: zapRingWave 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
    }
    .zap-wave-ring.ring-2 {
      animation-delay: 1.2s;
      border-color: rgba(140, 220, 255, 0.75);
      box-shadow: 0 0 14px rgba(100, 200, 255, 0.6);
    }
    .zap-lightning-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      filter: drop-shadow(0 0 6px rgba(255, 215, 100, 0.95)) drop-shadow(0 0 12px rgba(255, 120, 80, 0.75));
    }
    .zap-bolt {
      stroke: #FFF3B0;
      stroke-width: 2.4;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-dasharray: 80;
      stroke-dashoffset: 80;
      animation: boltZap 2.2s ease-in-out infinite;
    }
    .zap-bolt.bolt-2 { animation-delay: 0.45s; stroke: #FFE082; }
    .zap-bolt.bolt-3 { animation-delay: 0.95s; stroke: #B3E5FC; }
    .zap-bolt.bolt-4 { animation-delay: 1.45s; stroke: #FFE082; }
    .spark-dot {
      position: absolute;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #FFF9C4;
      box-shadow: 0 0 10px #FFD54F, 0 0 18px #FF8A65;
      animation: sparkPop 1.6s ease-in-out infinite;
    }
    .spark-dot.s1 { top: 24%; left: 36%; animation-delay: 0.1s; }
    .spark-dot.s2 { top: 22%; left: 64%; animation-delay: 0.5s; }
    .spark-dot.s3 { top: 34%; left: 26%; animation-delay: 0.9s; }
    .spark-dot.s4 { top: 44%; left: 72%; animation-delay: 1.3s; }
    @keyframes brainElectricPulse {
      0%, 100% { transform: scale(1.02); filter: brightness(1) contrast(1.02); }
      45% { transform: scale(1.06); filter: brightness(1.1) contrast(1.08) saturate(1.12); }
      50% { transform: scale(1.065) translateX(1.5px); filter: brightness(1.16) contrast(1.12); }
      55% { transform: scale(1.06) translateX(-1.5px); filter: brightness(1.08); }
    }
    @keyframes zapCorePulse {
      0%, 100% { transform: translate(-50%, -50%) scale(0.75); opacity: 0.45; }
      45% { transform: translate(-50%, -50%) scale(1.35); opacity: 0.95; }
      55% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.7; }
    }
    @keyframes zapRingWave {
      0% { transform: translate(-50%, -50%) scale(0.4); opacity: 0.95; }
      80% { opacity: 0.25; }
      100% { transform: translate(-50%, -50%) scale(2.7); opacity: 0; }
    }
    @keyframes boltZap {
      0%, 18% { stroke-dashoffset: 80; opacity: 0; }
      26% { stroke-dashoffset: 0; opacity: 1; }
      34% { opacity: 0.25; }
      42% { stroke-dashoffset: 0; opacity: 1; }
      60%, 100% { stroke-dashoffset: -80; opacity: 0; }
    }
    @keyframes sparkPop {
      0%, 100% { transform: scale(0.3); opacity: 0; }
      40% { transform: scale(1.4); opacity: 1; }
      70% { transform: scale(0.8); opacity: 0.4; }
    }

    /* STAGE 2 MOTION: Thermal Combustion & Fat Cluster Shrinkage */
    .efficacy-visual-frame.thermal-frame:not(.is-belly-shrink-motion) img {
      transform-origin: 50% 54%;
      animation: fatCombustionShrink 3.8s ease-in-out infinite;
    }
    .thermal-burn-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 3;
      overflow: hidden;
    }
    .combustion-fire-glow {
      position: absolute;
      top: 52%;
      left: 50%;
      width: 170px;
      height: 170px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 230, 120, 0.9) 0%, rgba(255, 105, 45, 0.65) 42%, rgba(220, 38, 38, 0.28) 68%, transparent 82%);
      mix-blend-mode: screen;
      animation: fireGlowBreathe 2.2s ease-in-out infinite;
    }
    .thermal-heat-haze {
      position: absolute;
      inset: -10% 0;
      background: linear-gradient(0deg, rgba(255, 94, 58, 0.34) 0%, rgba(255, 165, 70, 0.18) 48%, transparent 85%);
      mix-blend-mode: screen;
      animation: heatHazeRise 2.6s ease-in-out infinite;
    }
    .fat-contract-ring {
      position: absolute;
      top: 52%;
      left: 50%;
      width: 185px;
      height: 185px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      border: 2px dashed rgba(255, 200, 110, 0.85);
      box-shadow: 0 0 16px rgba(255, 110, 50, 0.65), inset 0 0 14px rgba(255, 160, 70, 0.45);
      animation: fatRingContract 2.7s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    .fat-contract-ring.c-ring-2 {
      animation-delay: 0.9s;
      border-style: solid;
      border-color: rgba(255, 140, 80, 0.75);
    }
    .fat-contract-ring.c-ring-3 {
      animation-delay: 1.8s;
      border-color: rgba(255, 235, 150, 0.85);
    }
    .ember-spark {
      position: absolute;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #FFF59D;
      box-shadow: 0 0 10px #FF9800, 0 0 18px #FF3D00;
      animation: emberFloatUp 2.3s ease-in infinite;
    }
    .ember-spark.e1 { left: 34%; bottom: 22%; animation-delay: 0s; }
    .ember-spark.e2 { left: 48%; bottom: 18%; animation-delay: 0.4s; width: 9px; height: 9px; }
    .ember-spark.e3 { left: 62%; bottom: 24%; animation-delay: 0.8s; }
    .ember-spark.e4 { left: 41%; bottom: 28%; animation-delay: 1.2s; }
    .ember-spark.e5 { left: 56%; bottom: 20%; animation-delay: 1.6s; width: 8px; height: 8px; }
    .ember-spark.e6 { left: 68%; bottom: 30%; animation-delay: 2.0s; }
    @keyframes fatCombustionShrink {
      0%, 100% { transform: scale(1.0); filter: brightness(0.98) saturate(1.02); }
      35% { transform: scale(1.03); filter: brightness(1.12) saturate(1.22) contrast(1.05); }
      72% { transform: scale(1.0); filter: brightness(1.06) saturate(1.1); }
    }
    @keyframes fireGlowBreathe {
      0%, 100% { transform: translate(-50%, -50%) scale(0.82); opacity: 0.55; }
      45% { transform: translate(-50%, -50%) scale(1.38); opacity: 0.98; }
      75% { transform: translate(-50%, -50%) scale(0.72); opacity: 0.7; }
    }
    @keyframes heatHazeRise {
      0%, 100% { transform: translateY(8%) scaleX(1); opacity: 0.5; }
      50% { transform: translateY(-6%) scaleX(1.04); opacity: 0.92; }
    }
    @keyframes fatRingContract {
      0% { transform: translate(-50%, -50%) scale(1.35) rotate(0deg); opacity: 0; }
      25% { opacity: 0.92; }
      85% { transform: translate(-50%, -50%) scale(0.32) rotate(60deg); opacity: 0.85; }
      100% { transform: translate(-50%, -50%) scale(0.18) rotate(80deg); opacity: 0; }
    }
    @keyframes emberFloatUp {
      0% { transform: translateY(0) scale(0.5); opacity: 0; }
      25% { opacity: 1; transform: translateY(-28px) translateX(-6px) scale(1.2); }
      75% { opacity: 0.8; transform: translateY(-95px) translateX(8px) scale(0.8); }
      100% { transform: translateY(-135px) translateX(-4px) scale(0.15); opacity: 0; }
    }

    /* STAGE 3 MOTION: Edema Volume Shrinkage & Lymph Drainage */
    .body-morph-wrapper {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #EFE6DD;
    }
    .body-morph-wrapper .edema-ghost-outline {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform-origin: 50% 55%;
      animation: ghostEdemaPulse 4s ease-in-out infinite;
      pointer-events: none;
      z-index: 1;
    }
    .body-morph-wrapper .slim-subject-img {
      position: relative;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform-origin: 50% 55%;
      animation: bodySubjectSlimMorph 4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
      z-index: 2;
    }
    .detox-slim-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 3;
      overflow: hidden;
    }
    .contour-cinch-guide {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      filter: drop-shadow(0 0 8px rgba(64, 210, 255, 0.85));
    }
    .swollen-line-left,
    .swollen-line-right {
      stroke: rgba(255, 255, 255, 0.65);
      stroke-width: 1.8;
      stroke-dasharray: 5 5;
    }
    .cinch-arrow {
      stroke: #7CE8FF;
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .cinch-arrow.left-arrow { animation: cinchArrowPushLeft 4s ease-in-out infinite; }
    .cinch-arrow.right-arrow { animation: cinchArrowPushRight 4s ease-in-out infinite; }
    .water-drop {
      position: absolute;
      width: 7px;
      height: 11px;
      border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
      background: linear-gradient(180deg, #E0F7FA 0%, #29B6F6 100%);
      box-shadow: 0 0 10px rgba(41, 182, 246, 0.85);
      animation: dropFall 2.4s ease-in infinite;
    }
    .water-drop.d1 { left: 32%; top: 38%; animation-delay: 0.1s; }
    .water-drop.d2 { right: 32%; top: 42%; animation-delay: 0.7s; }
    .water-drop.d3 { left: 38%; top: 52%; animation-delay: 1.3s; }
    .water-drop.d4 { right: 38%; top: 48%; animation-delay: 1.8s; }
    @keyframes bodySubjectSlimMorph {
      0%, 12% { transform: scaleX(1.16) scaleY(1.02); filter: brightness(0.95) saturate(0.92); }
      55%, 82% { transform: scaleX(0.86) scaleY(1.04); filter: brightness(1.08) contrast(1.05) saturate(1.1); }
      100% { transform: scaleX(1.16) scaleY(1.02); filter: brightness(0.95) saturate(0.92); }
    }
    @keyframes ghostEdemaPulse {
      0%, 15% { transform: scaleX(1.18) scaleY(1.02); opacity: 0; }
      45%, 75% { transform: scaleX(1.22) scaleY(1.02); opacity: 0.42; filter: blur(2px) hue-rotate(155deg) brightness(1.25); }
      100% { transform: scaleX(1.18) scaleY(1.02); opacity: 0; }
    }
    @keyframes cinchArrowPushLeft {
      0%, 15% { transform: translateX(-10px); opacity: 0.25; }
      50%, 80% { transform: translateX(14px); opacity: 1; }
      100% { transform: translateX(-10px); opacity: 0.25; }
    }
    @keyframes cinchArrowPushRight {
      0%, 15% { transform: translateX(10px); opacity: 0.25; }
      50%, 80% { transform: translateX(-14px); opacity: 1; }
      100% { transform: translateX(10px); opacity: 0.25; }
    }
    @keyframes dropFall {
      0% { transform: translateY(0) scale(0.5); opacity: 0; }
      25% { opacity: 0.95; transform: translateY(16px) scale(1); }
      80% { opacity: 0.75; transform: translateY(74px) scale(0.85); }
      100% { transform: translateY(100px) scale(0.2); opacity: 0; }
    }
    .efficacy-step-pill {
      position: absolute;
      top: 10px;
      left: 10px;
      z-index: 4;
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(10px);
      padding: 4px 11px;
      border-radius: 999px;
      font-size: 0.66rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #8E3B4B;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    }
    .efficacy-step-pill .pulse-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #B85C6E;
      animation: liveRecPulse 1.5s infinite ease-in-out;
    }
    .efficacy-metric-tag {
      position: absolute;
      bottom: 10px;
      right: 10px;
      z-index: 4;
      padding: 4px 10px;
      border-radius: 999px;
      background: rgba(28, 20, 22, 0.84);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 215, 222, 0.35);
      color: #FCE7EC;
      font-size: 0.67rem;
      font-weight: 700;
    }
    .efficacy-metric-tag strong {
      color: #FDE68A;
      font-weight: 900;
    }
    .efficacy-card-body {
      padding: 13px 15px 15px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      background: #FFFFFF;
    }
    .efficacy-card-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .efficacy-card-title h4 {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.05rem;
      font-weight: 800;
      color: #23181B;
      margin: 0;
    }
    .efficacy-card-title .hanja-tag {
      font-size: 0.68rem;
      font-weight: 700;
      color: #8E3B4B;
      background: #FDF2F4;
      border: 1px solid rgba(184, 92, 110, 0.25);
      padding: 2px 8px;
      border-radius: 6px;
    }
    .efficacy-card-desc {
      font-size: 0.76rem;
      line-height: 1.5;
      color: #5C474C;
      margin: 0;
      word-break: keep-all;
    }

    /* ============================================================================
       DIET PLATE 04: NON-FACE-TO-FACE TELEMEDICINE & EXPRESS DELIVERY VIDEO SUITE
       ============================================================================ */
    .project-details-item.is-diet-tele-plate {
      width: min(72vw, 1080px);
      max-width: 1080px;
      height: 82vh;
      max-height: 750px;
      background: linear-gradient(160deg, #1E1719 0%, #141012 100%);
      border: 1.5px solid rgba(223, 126, 142, 0.45);
      box-shadow: 0 32px 90px rgba(0, 0, 0, 0.78);
    }
    .diet-tele-inner {
      padding: 18px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow-y: auto;
    }
    .concierge-cinema-suite {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 11px;
      height: 100%;
    }
    .concierge-cinema-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .concierge-eyebrow-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 12px;
      border-radius: 999px;
      background: rgba(223, 126, 142, 0.16);
      border: 1px solid rgba(223, 126, 142, 0.45);
      color: #FBCFE8;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      margin-bottom: 5px;
    }
    .concierge-eyebrow-pill .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #F43F5E;
      box-shadow: 0 0 10px #F43F5E;
      animation: liveRecPulse 1.4s infinite;
    }
    .concierge-main-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 1.32rem;
      font-weight: 800;
      color: #FFFFFF;
      line-height: 1.25;
      margin: 0;
    }
    .concierge-main-title .title-key-em {
      color: #FDE68A;
      text-decoration: underline;
      text-underline-offset: 4px;
    }
    .concierge-sub-desc {
      font-size: 0.76rem;
      color: rgba(248, 250, 252, 0.78);
      max-width: 420px;
      line-height: 1.42;
      margin: 0;
    }
    .concierge-steps-bar {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
    }
    .concierge-step-chip {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 8px 11px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.12);
    }
    .concierge-step-chip .step-num {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: linear-gradient(135deg, #DF7E8E, #B85C6E);
      color: #FFFFFF;
      font-size: 0.7rem;
      font-weight: 900;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .concierge-step-chip .step-text {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }
    .concierge-step-chip .step-text strong {
      font-size: 0.75rem;
      font-weight: 800;
      color: #FFFFFF;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .concierge-step-chip .step-text span {
      font-size: 0.65rem;
      color: rgba(255, 255, 255, 0.68);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .concierge-video-frame {
      position: relative;
      flex: 1;
      min-height: 240px;
      border-radius: 16px;
      overflow: hidden;
      background: #090708;
      border: 1.5px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.65);
      cursor: pointer;
    }
    .concierge-video-frame video {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      cursor: pointer;
    }
    .concierge-video-play-overlay {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 6;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 12px 24px;
      border-radius: 999px;
      background: rgba(18, 14, 16, 0.84);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1.5px solid rgba(253, 230, 138, 0.78);
      color: #FEF08A;
      font-family: 'Noto Serif KR', serif;
      font-size: 0.96rem;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.65);
      transition: transform 0.22s ease, opacity 0.22s ease, background 0.22s ease;
    }
    .concierge-video-play-overlay:hover {
      transform: translate(-50%, -50%) scale(1.06);
      background: #2D5A43;
      color: #FFFFFF;
    }
    .concierge-video-play-overlay .play-circle-icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, #D4AF37, #B58E24);
      color: #14100C;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      padding-left: 2px;
    }
    .concierge-video-frame.is-playing .concierge-video-play-overlay {
      opacity: 0;
      pointer-events: none;
    }
    .video-top-overlay {
      position: absolute;
      top: 12px;
      left: 14px;
      right: 14px;
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      pointer-events: none;
    }
    .video-badge-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(15, 12, 14, 0.82);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.22);
      color: #FFFFFF;
      font-size: 0.7rem;
      font-weight: 700;
    }
    .video-badge-pill .rec-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #10B981;
      box-shadow: 0 0 8px #10B981;
    }
    .video-consult-trigger {
      pointer-events: auto;
      padding: 6px 13px;
      border-radius: 999px;
      background: linear-gradient(135deg, #D4AF37, #B58E24);
      border: 1px solid #FEF08A;
      color: #14100C;
      font-size: 0.72rem;
      font-weight: 800;
      cursor: pointer;
    }
    .concierge-trust-ribbon {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
    }
    .trust-metric-box {
      padding: 8px 12px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(212, 175, 55, 0.28);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .trust-metric-box strong {
      font-family: 'Noto Serif KR', serif;
      font-size: 0.92rem;
      font-weight: 900;
      color: #FDE68A;
    }
    .trust-metric-box span {
      font-size: 0.68rem;
      color: rgba(255, 255, 255, 0.82);
      font-weight: 600;
    }

    @media (max-width: 1024px) {
      .project-details-item.is-growth-son-hero,
      body.theme-hanji .project-details-item.is-growth-son-hero {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
      }
      .project-details-item.is-diet-3stage-plate,
      .project-details-item.is-diet-tele-plate {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
      }
      .diet-3stage-inner,
      .diet-tele-inner,
      .concierge-cinema-suite {
        height: auto !important;
        overflow: visible !important;
        padding: 14px !important;
      }
      .concierge-video-frame {
        height: 240px !important;
        min-height: 240px !important;
      }
      .growth-son-hero-inner {
        padding: 14px !important;
        height: auto !important;
        overflow: visible !important;
      }
      .growth-son-hero-grid {
        grid-template-columns: 1fr !important;
        height: auto !important;
        gap: 14px !important;
      }
      .son-growth-visual-col {
        height: auto !important;
        max-height: none !important;
      }
      .father-letter-box {
        height: auto !important;
        max-height: none !important;
        overflow: visible !important;
        padding: 16px !important;
      }
      .letter-milestone-row {
        grid-template-columns: 1fr !important;
        gap: 6px !important;
      }
      .letter-sign-row {
        flex-wrap: wrap !important;
      }
      .efficacy-3stage-grid {
        grid-template-columns: 1fr;
      }
      .concierge-steps-bar,
      .concierge-trust-ribbon {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    /* ============================================================================
       GROWTH BIOMETRIC 4-METRIC COMPARISON ANALYSIS OVERLAY
       (연령별 평균키 · 성장판 나이 · 뼈길이 · 최종예상키 비교 분석)
       ============================================================================ */
    .growth-4metrics-compare-overlay {
      position: absolute;
      top: 18px;
      left: 20px;
      right: 20px;
      z-index: 8;
      display: flex;
      flex-direction: column;
      gap: 10px;
      pointer-events: auto;
    }
    .g4m-header-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(12, 22, 17, 0.88);
      backdrop-filter: blur(12px);
      border: 1.5px solid rgba(212, 175, 55, 0.65);
      color: #FDE68A;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      width: fit-content;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
    }
    .g4m-header-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #34D399;
      box-shadow: 0 0 10px #34D399;
      animation: liveRecPulse 1.5s infinite ease-in-out;
    }
    .growth-4metrics-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
    .g4m-card {
      background: rgba(11, 18, 15, 0.86);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1.5px solid rgba(110, 231, 183, 0.35);
      border-radius: 14px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.52);
      transition: transform 0.25s ease, border-color 0.25s ease;
    }
    .g4m-card:hover {
      transform: translateY(-2px);
      border-color: #FDE68A;
    }
    .g4m-card.is-gold-card {
      border-color: rgba(212, 175, 55, 0.68);
      background: linear-gradient(145deg, rgba(20, 28, 22, 0.92), rgba(28, 22, 14, 0.90));
    }
    .g4m-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .g4m-title-group {
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .g4m-icon-badge {
      padding: 3px 8px;
      border-radius: 6px;
      background: rgba(16, 185, 129, 0.22);
      border: 1px solid rgba(110, 231, 183, 0.45);
      color: #A7F3D0;
      font-size: 0.65rem;
      font-weight: 800;
    }
    .g4m-card.is-gold-card .g4m-icon-badge {
      background: rgba(212, 175, 55, 0.25);
      border-color: rgba(253, 230, 138, 0.6);
      color: #FEF08A;
    }
    .g4m-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 0.98rem;
      font-weight: 900;
      color: #FFFFFF;
      margin: 0;
    }
    .g4m-vs-pill {
      font-size: 0.66rem;
      font-weight: 800;
      color: #FDE68A;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(253, 230, 138, 0.35);
      padding: 3px 8px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .g4m-compare-bars {
      display: flex;
      flex-direction: column;
      gap: 4px;
      background: rgba(0, 0, 0, 0.36);
      border-radius: 8px;
      padding: 7px 9px;
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .g4m-bar-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.67rem;
      font-weight: 700;
      color: rgba(248, 250, 252, 0.85);
    }
    .g4m-bar-label {
      width: 92px;
      flex-shrink: 0;
      color: rgba(248, 250, 252, 0.78);
    }
    .g4m-bar-row.is-after .g4m-bar-label {
      color: #A7F3D0;
      font-weight: 800;
    }
    .g4m-card.is-gold-card .g4m-bar-row.is-after .g4m-bar-label {
      color: #FEF08A;
    }
    .g4m-bar-track {
      flex: 1;
      height: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.14);
      overflow: hidden;
    }
    .g4m-bar-fill {
      height: 100%;
      border-radius: 999px;
    }
    .g4m-bar-fill.b {
      background: linear-gradient(90deg, #94A3B8, #F59E0B);
    }
    .g4m-bar-fill.a {
      background: linear-gradient(90deg, #10B981, #6EE7B7);
      box-shadow: 0 0 10px rgba(16, 185, 129, 0.6);
    }
    .g4m-card.is-gold-card .g4m-bar-fill.a {
      background: linear-gradient(90deg, #D4AF37, #FEF08A);
      box-shadow: 0 0 10px rgba(212, 175, 55, 0.65);
    }
    .g4m-desc {
      font-size: 0.73rem;
      line-height: 1.42;
      color: rgba(248, 250, 252, 0.88);
      margin: 0;
      word-break: keep-all;
    }
    .g4m-desc strong {
      color: #A7F3D0;
      font-weight: 800;
    }
    .g4m-card.is-gold-card .g4m-desc strong {
      color: #FEF08A;
    }
    @media (max-width: 1024px) {
      .growth-4metrics-compare-overlay {
        top: 10px;
        left: 10px;
        right: 10px;
        gap: 6px;
      }
      .g4m-header-pill {
        font-size: 0.6rem;
        padding: 4px 9px;
      }
      .growth-4metrics-grid {
        gap: 6px;
      }
      .g4m-card {
        padding: 7px 9px;
        gap: 4px;
        border-radius: 10px;
      }
      .g4m-title {
        font-size: 0.78rem;
      }
      .g4m-icon-badge,
      .g4m-vs-pill {
        font-size: 0.55rem;
        padding: 2px 5px;
      }
      .g4m-compare-bars {
        display: none;
      }
      .g4m-desc {
        font-size: 0.61rem;
        line-height: 1.3;
      }
    }

    /* ============================================================================
       DIET SINGLE-STAGE FULL CARDS (3 CARDS SPLIT · TOP TEXT REMOVED)
       & DIET HUMAN BODY MODEL + EXTRA INFO CARD & ULTRA-SMALL HAIRLOSS CARD
       ============================================================================ */
    .project-details-item.is-diet-single-stage-plate .efficacy-visual-frame.is-full-stage-frame {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      min-height: 100%;
    }
    .project-details-item.is-diet-single-stage-plate .zap-pulse-core {
      width: 160px;
      height: 160px;
    }
    .project-details-item.is-diet-single-stage-plate .zap-wave-ring {
      width: 110px;
      height: 110px;
    }
    .project-details-item.is-diet-single-stage-plate .combustion-fire-glow {
      width: 260px;
      height: 260px;
    }
    .project-details-item.is-diet-single-stage-plate .fat-contract-ring {
      width: 280px;
      height: 280px;
    }

    /* 3-Frame Sequential Motions for Card 03 (Edema Wringing) & Card 04 (Belly Contraction) */
    .belly-shrink-seq-stage,
    .edema-wring-seq-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #DFC8AC;
    }
    .belly-seq-img,
    .edema-seq-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      pointer-events: none;
      will-change: opacity, transform;
    }
    /* Card 04: Obese Belly (seq-1) -> Contracting Belly (seq-2) -> Slim Belly (seq-3) */
    .belly-seq-img.seq-1 {
      z-index: 1;
      opacity: 1;
      transform: scale(1);
    }
    .belly-seq-img.seq-2 {
      z-index: 2;
      animation: bellySeqFrame2 5.4s ease-in-out infinite;
    }
    .belly-seq-img.seq-3 {
      z-index: 3;
      animation: bellySeqFrame3 5.4s ease-in-out infinite;
    }
    @keyframes bellySeqFrame2 {
      0%, 18% { opacity: 0; transform: scale(1); }
      34%, 72% { opacity: 1; transform: scale(1); }
      78%, 100% { opacity: 0; transform: scale(1); }
    }
    @keyframes bellySeqFrame3 {
      0%, 52% { opacity: 0; transform: scale(1); }
      68%, 84% { opacity: 1; transform: scale(1); }
      100% { opacity: 0; transform: scale(1); }
    }
    .belly-contract-arrows-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 4;
      pointer-events: none;
      filter: drop-shadow(0 0 8px rgba(255, 190, 70, 0.9));
    }
    .belly-inward-arrow {
      stroke: #FDE68A;
      stroke-width: 3.2;
      stroke-linecap: round;
      stroke-linejoin: round;
      animation: bellyInwardPush 2.4s ease-in-out infinite;
    }
    .belly-inward-arrow.delay-1 { animation-delay: 0.25s; }
    .belly-inward-arrow.delay-2 { animation-delay: 0.5s; }
    @keyframes bellyInwardPush {
      0%, 15% { transform: translateX(-14px); opacity: 0.2; }
      55%, 80% { transform: translateX(16px); opacity: 1; }
      100% { transform: translateX(-14px); opacity: 0.2; }
    }

    /* Card 03: Water-Filled Full Body (seq-1) -> Wringing Water Out (seq-2) -> Slim Full Body (seq-3) */
    .edema-seq-img.seq-1 {
      z-index: 1;
      opacity: 1;
      transform: scale(1);
    }
    .edema-seq-img.seq-2 {
      z-index: 2;
      animation: edemaSeqFrame2 5.4s ease-in-out infinite;
    }
    .edema-seq-img.seq-3 {
      z-index: 3;
      animation: edemaSeqFrame3 5.4s ease-in-out infinite;
    }
    @keyframes edemaSeqFrame2 {
      0%, 18% { opacity: 0; transform: scale(1); }
      34%, 72% { opacity: 1; transform: scale(1); }
      78%, 100% { opacity: 0; transform: scale(1); }
    }
    @keyframes edemaSeqFrame3 {
      0%, 52% { opacity: 0; transform: scale(1); }
      68%, 84% { opacity: 1; transform: scale(1); }
      100% { opacity: 0; transform: scale(1); }
    }
    .water-drop.d5 { left: 26%; top: 44%; animation-delay: 0.4s; }
    .water-drop.d6 { right: 26%; top: 46%; animation-delay: 1.05s; }

    /* Growth Card 04: Vertical Height Growth 3-Frame Motion + Rising Stadiometer Laser & Upward Vectors */
    .growth-tall-seq-stage {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #DFC8AC;
    }
    .growth-tall-seq-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center bottom;
      pointer-events: none;
      transform-origin: 50% 94%;
      will-change: opacity, transform;
    }
    .growth-tall-seq-img.seq-1 {
      z-index: 1;
      opacity: 1;
      transform: scale(1);
    }
    .growth-tall-seq-img.seq-2 {
      z-index: 2;
      animation: growthTallSeqFrame2 5.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    .growth-tall-seq-img.seq-3 {
      z-index: 3;
      animation: growthTallSeqFrame3 5.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    @keyframes growthTallSeqFrame2 {
      0%, 18% { opacity: 0; transform: scale(1); }
      34%, 72% { opacity: 1; transform: scale(1); }
      78%, 100% { opacity: 0; transform: scale(1); }
    }
    @keyframes growthTallSeqFrame3 {
      0%, 52% { opacity: 0; transform: scale(1); }
      68%, 84% { opacity: 1; transform: scale(1); }
      100% { opacity: 0; transform: scale(1); }
    }
    .growth-tall-boost-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 4;
      overflow: hidden;
    }
    .growth-epiphyseal-glow {
      position: absolute;
      left: 50%;
      bottom: 18%;
      width: 240px;
      height: 280px;
      transform: translateX(-50%);
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(253, 230, 138, 0.38) 0%, rgba(16, 185, 129, 0.22) 48%, transparent 76%);
      mix-blend-mode: screen;
      animation: growthEpiphysealPulse 2.7s ease-in-out infinite;
    }
    @keyframes growthEpiphysealPulse {
      0%, 100% { transform: translateX(-50%) scaleY(0.85); opacity: 0.45; }
      50% { transform: translateX(-50%) scaleY(1.25) translateY(-18px); opacity: 0.92; }
    }
    .growth-height-laser-bar {
      position: absolute;
      left: 24%;
      right: 24%;
      height: 2.5px;
      background: linear-gradient(90deg, transparent 0%, #6EE7B7 18%, #FEF08A 50%, #6EE7B7 82%, transparent 100%);
      box-shadow: 0 0 16px rgba(253, 230, 138, 0.95), 0 0 28px rgba(16, 185, 129, 0.75);
      z-index: 5;
      animation: growthHeightLaserRise 5.4s ease-in-out infinite;
    }
    .growth-height-laser-pill {
      position: absolute;
      right: 6%;
      top: 8px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 12px;
      border-radius: 999px;
      background: rgba(13, 23, 18, 0.86);
      border: 1.2px solid rgba(253, 230, 138, 0.78);
      color: #FEF08A;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.02em;
      white-space: nowrap;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(8px);
    }
    .growth-height-laser-pill .laser-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #34D399;
      box-shadow: 0 0 8px #34D399;
    }
    @keyframes growthHeightLaserRise {
      0%, 18% { top: 34%; opacity: 0.82; }
      34%, 52% { top: 16%; opacity: 0.95; }
      68%, 84% { top: 9%; opacity: 1; }
      100% { top: 34%; opacity: 0.82; }
    }
    .growth-upward-arrows-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 4;
      pointer-events: none;
      filter: drop-shadow(0 0 8px rgba(253, 230, 138, 0.88));
    }
    .growth-up-arrow {
      stroke: #FEF08A;
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
      animation: growthArrowShootUp 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    .growth-up-arrow.g-arr-2 {
      stroke: #6EE7B7;
      stroke-width: 2.6;
      animation-delay: 0.45s;
    }
    .growth-up-arrow.g-arr-3 {
      stroke: #FDE68A;
      stroke-width: 2.8;
      animation-delay: 0.9s;
    }
    @keyframes growthArrowShootUp {
      0% { transform: translateY(22px); opacity: 0; }
      35% { opacity: 0.95; }
      80% { transform: translateY(-20px); opacity: 0.85; }
      100% { transform: translateY(-32px); opacity: 0; }
    }
    .growth-spark {
      position: absolute;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #FEF08A;
      box-shadow: 0 0 10px #FACC15, 0 0 18px #10B981;
      animation: growthSparkRise 2.4s ease-out infinite;
    }
    .growth-spark.gs1 { left: 44%; bottom: 20%; animation-delay: 0s; }
    .growth-spark.gs2 { left: 52%; bottom: 18%; animation-delay: 0.4s; width: 9px; height: 9px; background: #A7F3D0; }
    .growth-spark.gs3 { left: 40%; bottom: 32%; animation-delay: 0.8s; }
    .growth-spark.gs4 { left: 56%; bottom: 28%; animation-delay: 1.2s; background: #A7F3D0; }
    .growth-spark.gs5 { left: 47%; bottom: 42%; animation-delay: 1.6s; width: 8px; height: 8px; }
    .growth-spark.gs6 { left: 37%; bottom: 24%; animation-delay: 2.0s; }
    @keyframes growthSparkRise {
      0% { transform: translateY(0) scale(0.4); opacity: 0; }
      25% { opacity: 1; transform: translateY(-34px) scale(1.2); }
      75% { opacity: 0.85; transform: translateY(-120px) scale(0.9); }
      100% { transform: translateY(-170px) scale(0.2); opacity: 0; }
    }

    /* Card 10: Minimalist "다이어트 꿀팁" Only Card + Link to 3D Body Model */
    .diet-honey-tip-only-center {
      position: relative;
      z-index: 10;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
      text-decoration: none;
      cursor: pointer;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .diet-honey-tip-only-center:hover {
      transform: scale(1.04);
    }
    .diet-honey-tip-only-title {
      font-family: 'Noto Serif KR', serif;
      font-size: clamp(1.85rem, 2.9vw, 2.6rem);
      font-weight: 900;
      color: #FEF08A;
      letter-spacing: -0.02em;
      margin: 0;
      padding: 14px 28px;
      border-radius: 999px;
      background: rgba(18, 14, 11, 0.76);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1.5px solid rgba(253, 230, 138, 0.65);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
      text-shadow: 0 4px 18px rgba(0, 0, 0, 0.75);
      transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease;
    }
    .diet-honey-tip-only-center:hover .diet-honey-tip-only-title {
      background: #2D5A43;
      border-color: #FEF08A;
      color: #FFFFFF;
    }
    .diet-card10-3d-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      pointer-events: none;
      background: radial-gradient(circle at 50% 45%, #241E18 0%, #121418 75%);
    }
    .diet-card10-3d-bg canvas {
      width: 100% !important;
      height: 100% !important;
      display: block;
      pointer-events: none !important;
    }

    /* ============================================================================
       수정사항 1: 모든 카드에 아주 작게 넘버 표시 (.tiny-card-num-badge)
       ============================================================================ */
    .project-details-item,
    #project-details-preview {
      position: relative;
    }
    .tiny-card-num-badge {
      position: absolute;
      top: 9px;
      left: 11px;
      z-index: 38;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1px 6px;
      min-width: 19px;
      height: 15px;
      border-radius: 999px;
      background: rgba(12, 16, 22, 0.72);
      border: 1px solid rgba(253, 230, 138, 0.45);
      color: #FDE68A;
      font-family: 'JetBrains Mono', 'Pretendard', monospace;
      font-size: 0.54rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      line-height: 1;
      pointer-events: none;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
    }
    body.theme-hanji .tiny-card-num-badge {
      background: rgba(34, 24, 17, 0.78);
      border-color: rgba(212, 175, 55, 0.55);
      color: #FEF08A;
    }
    .plate-top-bar,
    .body-model-top-bar {
      padding-left: 34px;
    }

    /* ============================================================================
       수정사항 2, 3, 4: 9번째 카드 (80% 컴팩트 축소 + 우리 3D 인체모형 + 다이어트 꿀팁 창고)
       ============================================================================ */
    #project-details-preview.is-diet-body-extra-card {
      width: min(46vw, 620px);
      max-width: 620px;
      height: 62vh;
      max-height: 495px;
      padding: 13px 15px;
      border-radius: 20px;
      background: linear-gradient(155deg, #15181C 0%, #0E1014 100%);
      border: 1.5px solid rgba(212, 175, 55, 0.48);
      box-shadow: 0 22px 60px rgba(0, 0, 0, 0.72);
      align-self: center;
    }
    .diet-body-extra-layout {
      display: grid;
      grid-template-columns: 42% 1fr;
      gap: 12px;
      width: 100%;
      height: 100%;
      align-items: stretch;
    }
    .diet-body-model-visual-col {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 14px;
      overflow: hidden;
      background: radial-gradient(circle at 50% 42%, #FAF6F0 0%, #EDE3D2 62%, #DFD1BC 100%);
      border: 1.5px solid rgba(212, 175, 55, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      user-select: none;
    }
    .diet-body-model-visual-col:active {
      cursor: grabbing;
    }
    #diet-our-3d-body-canvas {
      position: absolute;
      inset: 0;
      width: 100% !important;
      height: 100% !important;
      display: block;
      z-index: 2;
    }
    .diet-3d-stage-top-badge {
      position: absolute;
      top: 8px;
      left: 36px;
      right: 8px;
      z-index: 5;
      display: inline-flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(24, 18, 14, 0.78);
      border: 1px solid rgba(212, 175, 55, 0.55);
      color: #FEF08A;
      font-size: 0.56rem;
      font-weight: 800;
      pointer-events: none;
    }
    .diet-3d-stage-controls {
      position: absolute;
      left: 8px;
      right: 8px;
      bottom: 8px;
      z-index: 6;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
    }
    .diet-3d-ctrl-group {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      background: rgba(18, 14, 11, 0.84);
      padding: 2px;
      border-radius: 999px;
      border: 1px solid rgba(212, 175, 55, 0.45);
    }
    .diet-3d-ctrl-btn {
      padding: 3px 8px;
      border-radius: 999px;
      border: none;
      background: transparent;
      color: rgba(255, 255, 255, 0.78);
      font-size: 0.58rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .diet-3d-ctrl-btn.active,
    .diet-3d-ctrl-btn:hover {
      background: #2D5A43;
      color: #FEF08A;
    }
    .diet-3d-loading-hint {
      position: absolute;
      inset: 0;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      color: #523B28;
      font-size: 0.66rem;
      font-weight: 800;
      text-align: center;
      padding: 12px;
      pointer-events: none;
    }
    .diet-body-extra-info-col {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 6px;
      min-width: 0;
      overflow-y: auto;
    }
    .diet-extra-head {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .diet-extra-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      width: fit-content;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.18);
      border: 1px solid rgba(110, 231, 183, 0.45);
      color: #A7F3D0;
      font-size: 0.58rem;
      font-weight: 800;
    }
    .diet-extra-main-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 0.96rem;
      font-weight: 800;
      color: #FFFFFF;
      line-height: 1.22;
      margin: 0;
    }
    .diet-extra-main-desc {
      font-size: 0.66rem;
      color: rgba(248, 250, 252, 0.82);
      line-height: 1.32;
      margin: 0;
      word-break: keep-all;
    }
    .diet-extra-info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 6px;
      flex: 1;
    }
    .diet-extra-info-item {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.13);
      border-radius: 10px;
      padding: 7px 9px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .dei-badge {
      font-size: 0.56rem;
      font-weight: 800;
      color: #FDE68A;
      letter-spacing: 0.01em;
    }
    .dei-title {
      font-size: 0.72rem;
      font-weight: 800;
      color: #FFFFFF;
      line-height: 1.22;
    }
    .dei-desc {
      font-size: 0.61rem;
      color: rgba(248, 250, 252, 0.80);
      line-height: 1.32;
      margin: 0;
      word-break: keep-all;
    }
    .diet-extra-bottom-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
    }
    .diet-extra-explorer-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 999px;
      background: linear-gradient(135deg, #2D5A43 0%, #3D7357 100%);
      border: 1px solid rgba(167, 243, 208, 0.45);
      color: #FFFFFF;
      font-size: 0.68rem;
      font-weight: 800;
      text-decoration: none;
      transition: transform 0.2s ease, background 0.2s ease;
    }
    .diet-extra-explorer-btn:hover {
      transform: translateY(-1px);
      background: #4A3525;
    }

    @media (max-width: 1024px) {
      #project-details-preview.is-diet-body-extra-card {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
        padding: 14px !important;
      }
      .diet-body-extra-layout {
        grid-template-columns: 1fr;
        gap: 10px;
        height: auto !important;
        overflow: visible !important;
      }
      .diet-body-model-visual-col {
        height: 220px !important;
        min-height: 220px !important;
        max-height: 220px !important;
      }
      .diet-extra-info-grid {
        grid-template-columns: 1fr;
      }
    }

    /* ============================================================================
       DIRECTOR 9-CORE DIAGNOSTIC EXAMINATION CINEMA MOTION SUITE (CARDS 06 ~ 14)
       (Retina 60fps Shader + Infinite-Resolution SVG HUD + Glassmorphic Telemetry)
       ============================================================================ */
    .project-details-item.is-director-exam-plate {
      border: 1.5px solid rgba(212, 175, 55, 0.42);
      box-shadow: 0 30px 85px rgba(0, 0, 0, 0.72), inset 0 0 0 1px rgba(255, 255, 255, 0.08);
    }
    body.theme-hanji .project-details-item.is-director-exam-plate {
      border: 1.5px solid rgba(74, 53, 37, 0.34);
      box-shadow: 0 28px 75px rgba(42, 30, 20, 0.24);
    }
    .project-details-item.is-director-exam-plate.is-active-plate {
      border-color: rgba(253, 230, 138, 0.78);
      box-shadow: 0 34px 92px rgba(0, 0, 0, 0.82), 0 0 38px rgba(212, 175, 55, 0.22);
    }
    body.theme-hanji .project-details-item.is-director-exam-plate.is-active-plate {
      border-color: #2D5A43;
      box-shadow: 0 32px 80px rgba(45, 90, 67, 0.28), 0 0 0 2px rgba(45, 90, 67, 0.18);
    }

    .exam-photo-kenburns-wrap {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      z-index: 1;
    }
    .exam-living-photo {
      position: absolute;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      object-fit: cover;
      object-position: center 28%;
      transform-origin: 50% 38%;
      animation: examCinemaBreathe 9.5s ease-in-out infinite;
      will-change: transform, filter;
    }
    @keyframes examCinemaBreathe {
      0%, 100% { transform: scale(1.01) translate3d(0, 0, 0); filter: brightness(1.01) contrast(1.02) saturate(1.03); }
      50% { transform: scale(1.055) translate3d(0, -4px, 0); filter: brightness(1.06) contrast(1.05) saturate(1.08); }
    }

    .exam-cinema-scrim {
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      background:
        linear-gradient(180deg,
          rgba(8, 12, 18, 0.64) 0%,
          rgba(8, 12, 18, 0.14) 18%,
          rgba(8, 12, 18, 0.08) 46%,
          rgba(8, 12, 18, 0.62) 72%,
          rgba(8, 12, 18, 0.94) 100%),
        radial-gradient(circle at 50% 34%, transparent 38%, rgba(6, 10, 15, 0.38) 100%);
    }

    .exam-svg-motion-wrap {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 4;
      pointer-events: none;
      overflow: hidden;
    }
    .exam-vector-svg {
      width: 100%;
      height: 100%;
      display: block;
      transform: translate3d(var(--exam-mx, 0px), var(--exam-my, 0px), 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }

    /* SVG Hardware-Accelerated Keyframe Motions */
    .exam-sono-pendulum {
      animation: examSonoPendulumSweep 4.2s ease-in-out infinite;
    }
    @keyframes examSonoPendulumSweep {
      0%, 100% { transform: rotate(-28deg); }
      50% { transform: rotate(28deg); }
    }
    .exam-sono-ripple {
      transform-origin: 480px 44px;
      animation: examSonicWaveExpand 2.8s cubic-bezier(0.16, 1, 0.3, 1) infinite;
    }
    .exam-sono-ripple.r2 {
      animation-delay: 1.4s;
    }
    @keyframes examSonicWaveExpand {
      0% { transform: scale(0.45); opacity: 0.95; }
      80% { opacity: 0.35; }
      100% { transform: scale(2.15); opacity: 0; }
    }
    .exam-doppler-pulse {
      transform-box: fill-box;
      transform-origin: center;
      animation: examDopplerNodePulse 1.8s ease-in-out infinite;
    }
    .exam-doppler-pulse.delay-1 {
      animation-delay: 0.9s;
    }
    @keyframes examDopplerNodePulse {
      0%, 100% { transform: scale(0.78); opacity: 0.45; }
      50% { transform: scale(1.38); opacity: 0.95; }
    }

    /* Card 07: Thermography Isotherm & Pointer Animations */
    .exam-thermal-aura {
      transform-origin: 450px 220px;
      animation: examThermalAuraBreathe 4.4s ease-in-out infinite;
    }
    .exam-isotherm-ring {
      transform-origin: 450px 220px;
      animation: examIsothermPulse 4.8s ease-in-out infinite;
    }
    .exam-isotherm-ring.iso-2 { animation-delay: 0.6s; }
    .exam-isotherm-ring.iso-3 { animation-delay: 1.2s; }
    .exam-isotherm-ring.iso-4 { animation-delay: 1.8s; }
    @keyframes examThermalAuraBreathe {
      0%, 100% { transform: scale(0.94); opacity: 0.72; }
      50% { transform: scale(1.08); opacity: 1; }
    }
    @keyframes examIsothermPulse {
      0%, 100% { transform: scale(0.95) rotate(-2deg); opacity: 0.55; }
      50% { transform: scale(1.06) rotate(2deg); opacity: 0.95; }
    }
    .exam-diti-pointer {
      animation: examDitiPointerSlide 3.8s ease-in-out infinite;
    }
    @keyframes examDitiPointerSlide {
      0%, 100% { transform: translateY(-18px); }
      50% { transform: translateY(28px); }
    }

    /* Card 08 & 09: Rotating Scope / Sasang Astrolabe Rings */
    .exam-scope-ring-cw {
      transform-box: fill-box;
      transform-origin: center;
      animation: examScopeSpinCW 22s linear infinite;
    }
    .exam-scope-ring-ccw {
      transform-box: fill-box;
      transform-origin: center;
      animation: examScopeSpinCCW 15s linear infinite;
    }
    @keyframes examScopeSpinCW {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes examScopeSpinCCW {
      0% { transform: rotate(360deg); }
      100% { transform: rotate(0deg); }
    }
    .exam-scope-af-brackets {
      transform-box: fill-box;
      transform-origin: center;
      animation: examScopeAfLock 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    @keyframes examScopeAfLock {
      0%, 100% { transform: scale(1.14); opacity: 0.58; }
      45%, 65% { transform: scale(0.92); opacity: 1; }
    }
    .exam-sasang-polygon {
      transform-box: fill-box;
      transform-origin: center;
      animation: examSasangPolygonBreathe 4.2s ease-in-out infinite;
    }
    @keyframes examSasangPolygonBreathe {
      0%, 100% { transform: scale(0.92) rotate(-3deg); }
      50% { transform: scale(1.06) rotate(3deg); }
    }

    /* Card 10: BIA Impedance Laser & Visceral Lipolysis Contraction */
    .exam-bia-laser-group {
      animation: examBiaLaserSweep 4.0s ease-in-out infinite;
    }
    @keyframes examBiaLaserSweep {
      0%, 100% { transform: translateY(-38px); opacity: 0.78; }
      50% { transform: translateY(155px); opacity: 1; }
    }
    .exam-fat-contract-ring {
      transform-box: fill-box;
      transform-origin: center;
      animation: examVisceralContract 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    .exam-fat-contract-ring.delay-1 { animation-delay: 1.1s; }
    @keyframes examVisceralContract {
      0% { transform: scale(1.18); opacity: 0.25; }
      40% { opacity: 0.92; }
      100% { transform: scale(0.68); opacity: 0; }
    }
    .exam-cinch-left {
      animation: examCinchLeftPush 2.4s ease-in-out infinite;
    }
    .exam-cinch-right {
      animation: examCinchRightPush 2.4s ease-in-out infinite;
    }
    @keyframes examCinchLeftPush {
      0%, 100% { transform: translateX(-12px); opacity: 0.45; }
      50% { transform: translateX(12px); opacity: 1; }
    }
    @keyframes examCinchRightPush {
      0%, 100% { transform: translateX(12px); opacity: 0.45; }
      50% { transform: translateX(-12px); opacity: 1; }
    }

    /* Card 11, 12, 13, 14: HRV ECG, Biochemical Ring Gauges, APG Wave, Growth Trajectory */
    .exam-neuro-calm-ring {
      transform-box: fill-box;
      transform-origin: center;
      animation: examNeuroCalmWave 3.2s cubic-bezier(0.16, 1, 0.3, 1) infinite;
    }
    .exam-neuro-calm-ring.r2 { animation-delay: 1.5s; }
    @keyframes examNeuroCalmWave {
      0% { transform: scale(0.45); opacity: 0.92; }
      100% { transform: scale(1.85); opacity: 0; }
    }
    .exam-ecg-pulse-line,
    .exam-apg-waveform {
      stroke-dasharray: 900;
      stroke-dashoffset: 900;
      animation: examWaveTraceDraw 3.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    @keyframes examWaveTraceDraw {
      0% { stroke-dashoffset: 900; opacity: 0.4; }
      55%, 80% { stroke-dashoffset: 0; opacity: 1; }
      100% { stroke-dashoffset: -900; opacity: 0.2; }
    }
    .exam-ring-gauge {
      animation: examRingGaugePulse 3.6s ease-in-out infinite;
    }
    .exam-ring-gauge.g2 { animation-delay: 0.6s; }
    .exam-ring-gauge.g3 { animation-delay: 1.2s; }
    @keyframes examRingGaugePulse {
      0%, 100% { stroke-dashoffset: 45; opacity: 0.82; }
      50% { stroke-dashoffset: 0; opacity: 1; }
    }
    .exam-growth-curve-main {
      stroke-dasharray: 820;
      stroke-dashoffset: 820;
      animation: examGrowthCurveDraw 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    }
    @keyframes examGrowthCurveDraw {
      0% { stroke-dashoffset: 820; opacity: 0.45; }
      55%, 85% { stroke-dashoffset: 0; opacity: 1; }
      100% { stroke-dashoffset: 0; opacity: 0.35; }
    }

    /* Top Glassmorphic Medical HUD Bar */
    .exam-top-hud-bar {
      position: absolute;
      top: 14px;
      left: 42px;
      right: 20px;
      z-index: 8;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      pointer-events: none;
    }
    .exam-hud-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(10, 15, 22, 0.82);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(253, 230, 138, 0.52);
      color: #FEF08A;
      font-family: 'JetBrains Mono', 'Pretendard', sans-serif;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.05em;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.48);
    }
    .exam-live-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      animation: liveRecPulse 1.4s infinite ease-in-out;
    }
    .exam-hud-telemetry-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(12, 22, 19, 0.80);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(110, 231, 183, 0.48);
      color: #A7F3D0;
      font-size: 0.71rem;
      font-weight: 700;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.42);
    }

    /* Lower-Middle 3-Column Glassmorphic Live Biometric Telemetry Dock */
    .exam-biometric-dock {
      position: absolute;
      left: 26px;
      right: 26px;
      bottom: 122px;
      z-index: 7;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      pointer-events: none;
    }
    .exam-bio-card {
      background: rgba(10, 15, 20, 0.78);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-top: 1.5px solid rgba(253, 230, 138, 0.48);
      border-radius: 14px;
      padding: 10px 13px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55);
    }
    .exam-bio-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .exam-bio-code {
      font-family: 'JetBrains Mono', 'Pretendard', monospace;
      font-size: 0.62rem;
      font-weight: 800;
      color: #FDE68A;
      letter-spacing: 0.03em;
    }
    .exam-bio-tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.58rem;
      font-weight: 800;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.22);
      border: 1px solid rgba(110, 231, 183, 0.45);
      color: #A7F3D0;
      white-space: nowrap;
    }
    .exam-bio-title {
      font-family: 'Noto Serif KR', serif;
      font-size: 0.85rem;
      font-weight: 800;
      color: #FFFFFF;
      line-height: 1.25;
      letter-spacing: -0.01em;
    }
    .exam-bio-desc {
      font-size: 0.68rem;
      line-height: 1.36;
      color: rgba(248, 250, 252, 0.82);
      margin: 0;
      word-break: keep-all;
    }
    .exam-bio-bar-track {
      width: 100%;
      height: 5px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.14);
      overflow: hidden;
      margin-top: 3px;
    }
    .exam-bio-bar-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #10B981, #6EE7B7, #FEF08A);
      box-shadow: 0 0 10px rgba(16, 185, 129, 0.6);
      transform-origin: left center;
      animation: examBioBarPulse 2.8s ease-in-out infinite;
    }
    .exam-bio-bar-fill.bar-2 {
      animation-delay: 0.5s;
      background: linear-gradient(90deg, #D4AF37, #FEF08A, #34D399);
    }
    .exam-bio-bar-fill.bar-3 {
      animation-delay: 1.0s;
      background: linear-gradient(90deg, #38BDF8, #34D399, #FEF08A);
    }
    @keyframes examBioBarPulse {
      0%, 100% { transform: scaleX(0.92); opacity: 0.85; }
      50% { transform: scaleX(1.0); opacity: 1; }
    }

    @media (max-width: 1024px) {
      .exam-top-hud-bar {
        top: 8px;
        left: 34px;
        right: 10px;
        gap: 4px;
      }
      .exam-hud-badge {
        font-size: 0.56rem;
        padding: 4px 9px;
      }
      .exam-hud-telemetry-pill {
        display: none;
      }
      .exam-biometric-dock {
        left: 12px;
        right: 12px;
        bottom: 92px;
        gap: 6px;
      }
      .exam-bio-card {
        padding: 6px 8px;
        border-radius: 10px;
        gap: 2px;
      }
      .exam-bio-code {
        font-size: 0.52rem;
      }
      .exam-bio-tag,
      .exam-bio-desc {
        display: none;
      }
      .exam-bio-title {
        font-size: 0.68rem;
      }
    }

    /* ============================================================================
       SAMPLE A: 상·하단 완전 분리형 에디토리얼 프레임 (SEO 100% 크롤링 & 순수 비주얼 보존)
       ============================================================================ */
    body.hide-card-num-badge .tiny-card-num-badge {
      display: none !important;
    }

    .project-details-item.has-separated-editorial {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border-radius: 22px;
      background: var(--sa-bg-bot, #13110f) !important;
      border: 2px solid var(--sa-border, rgba(197, 160, 89, 0.44)) !important;
      box-shadow: 0 28px 68px rgba(10, 8, 6, 0.42);
    }

    body.theme-hanji .project-details-item.has-separated-editorial {
      border: 2px solid var(--sa-border, rgba(197, 160, 89, 0.46)) !important;
      box-shadow: 0 26px 62px rgba(45, 34, 24, 0.24);
    }

    .project-details-item.has-separated-editorial.is-active-plate {
      border-color: #D4AF37 !important;
      box-shadow: 0 32px 80px rgba(10, 8, 6, 0.55), 0 0 0 1px rgba(245, 211, 108, 0.28);
    }

    body.theme-hanji .project-details-item.has-separated-editorial.is-active-plate {
      border-color: #2D5A43 !important;
      box-shadow: 0 30px 72px rgba(45, 90, 67, 0.24), 0 0 0 2px rgba(45, 90, 67, 0.16);
    }

    /* 1. 상단 순수 비주얼 영역 (글자/어두운 그라데이션 0% - 피사체 100% 선명 노출) */
    .project-details-item.has-separated-editorial .pure-visual-zone {
      position: relative;
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      height: auto;
      margin: 0;
      overflow: hidden;
      background: #14110e;
      border-bottom: 1.5px solid var(--sa-divider, rgba(212, 175, 55, 0.36));
    }

    .project-details-item.has-separated-editorial .lusion-clean-media.is-contain-fit {
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      object-fit: contain !important;
      object-position: center center !important;
      padding: 14px 18px !important;
      background: radial-gradient(circle at 50% 48%, #211b16 0%, #100d0a 100%);
    }

    .plate-thumb-dock.is-visual-floating-dock {
      position: absolute;
      left: 16px;
      bottom: 12px;
      z-index: 9;
      margin-bottom: 0;
      max-width: calc(100% - 148px);
    }

    .visual-floating-step-wrap {
      position: absolute;
      right: 14px;
      bottom: 12px;
      z-index: 9;
      pointer-events: auto;
    }

    /* 대표원장 9대 정밀검진 모션 카드도 상단 비주얼을 깨끗하게 개방 */
    .project-details-item.has-separated-editorial.is-director-exam-plate .exam-cinema-scrim {
      background: radial-gradient(circle at 50% 42%, transparent 48%, rgba(6, 10, 15, 0.28) 100%) !important;
    }

    body:not(.show-exam-hud) .project-details-item.has-separated-editorial.is-director-exam-plate .exam-top-hud-bar,
    body:not(.show-exam-hud) .project-details-item.has-separated-editorial.is-director-exam-plate .exam-biometric-dock {
      display: none !important;
    }

    body.show-exam-hud .project-details-item.has-separated-editorial.is-director-exam-plate .exam-biometric-dock {
      bottom: 14px !important;
    }

    /* 2. 하단 독립 에디토리얼 텍스트 영역 (SEO 크롤링 100% & 마우스 드래그 복사 지원) */
    .project-details-item.has-separated-editorial .editorial-text-zone {
      flex: 0 0 auto;
      width: 100%;
      background: linear-gradient(180deg, var(--sa-bg-top, #1b1815) 0%, var(--sa-bg-bot, #13110f) 100%);
      padding: 20px 28px 22px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      cursor: text;
      position: relative;
      z-index: 5;
    }

    .editorial-text-zone,
    .editorial-text-zone *,
    .father-letter-box,
    .father-letter-box *,
    #project-details-desc,
    #project-details-desc * {
      user-select: text !important;
      -webkit-user-select: text !important;
    }

    .editorial-top-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 1px;
    }

    .editorial-category {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 0.74rem;
      font-weight: 700;
      color: var(--sa-hl-color, #e6c875);
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .editorial-category::before {
      content: "";
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #D4AF37;
      box-shadow: 0 0 8px #D4AF37;
    }

    .editorial-headline {
      font-family: 'Noto Serif KR', serif;
      font-size: var(--sa-title-size, clamp(1.24rem, 1.62vw, 1.52rem));
      font-weight: 700;
      line-height: 1.36;
      letter-spacing: -0.025em;
      color: var(--sa-title-color, #fdfbf7);
      word-break: keep-all;
      margin: 0;
    }

    .editorial-headline .hl-gold,
    .editorial-headline .title-key-em {
      color: var(--sa-hl-color, #f5d36c) !important;
      background: linear-gradient(180deg, transparent 62%, rgba(212, 175, 55, 0.24) 62%);
      padding: 0 2px;
      text-decoration: none !important;
    }

    .editorial-body-copy {
      font-size: var(--sa-body-size, 0.92rem);
      line-height: 1.64;
      color: var(--sa-body-color, rgba(245, 240, 232, 0.84));
      font-weight: 400;
      word-break: keep-all;
      margin: 0;
    }

    .clinical-pillars {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-top: 4px;
      padding-top: 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .pillar-item {
      background: rgba(255, 255, 255, 0.035);
      border: 1px solid rgba(212, 175, 55, 0.2);
      border-radius: 11px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .pillar-item .pillar-num {
      font-size: 0.66rem;
      font-weight: 800;
      color: #D4AF37;
      letter-spacing: 0.06em;
    }

    .pillar-item strong {
      font-size: 0.82rem;
      font-weight: 700;
      color: #fdfbf7;
      line-height: 1.3;
    }

    .pillar-item span {
      font-size: 0.73rem;
      color: rgba(245, 240, 232, 0.72);
      line-height: 1.4;
    }

    .seo-keyword-footer {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      list-style: none;
      margin-top: 2px;
      padding: 0;
    }

    .seo-keyword-footer li {
      font-size: 0.72rem;
      font-weight: 600;
      color: rgba(230, 200, 117, 0.92);
      background: rgba(212, 175, 55, 0.09);
      border: 1px solid rgba(212, 175, 55, 0.24);
      padding: 3px 10px;
      border-radius: 999px;
    }

    /* 큰글씨 고시안성 모드 대응 */
    body.high-visibility-mode .project-details-item.has-separated-editorial .editorial-headline {
      font-size: 1.56rem !important;
      line-height: 1.38 !important;
    }

    body.high-visibility-mode .project-details-item.has-separated-editorial .editorial-body-copy {
      font-size: 1.02rem !important;
      line-height: 1.68 !important;
      color: #FFFFFF !important;
    }

    /* 로컬 전용 페이지 커스텀 스튜디오 바로가기 버튼 */
    .header-studio-btn {
      display: none;
      align-items: center;
      gap: 6px;
      padding: 7px 13px;
      border-radius: 999px;
      background: linear-gradient(135deg, #D4AF37 0%, #B45309 100%);
      border: 1px solid #FEF08A;
      color: #120E0A !important;
      font-size: 0.76rem;
      font-weight: 800;
      text-decoration: none;
      box-shadow: 0 4px 14px rgba(212, 175, 55, 0.35);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .header-studio-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(212, 175, 55, 0.55);
    }

    /* 모바일·태블릿 세로형 완벽 최적화 (이미지 찌그러짐 및 하단 글자 잘림 0%) */
    @media (max-width: 1024px) {
      .project-details-item.has-separated-editorial,
      .project-details-item.has-separated-editorial[data-fullscreen] {
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
        display: flex !important;
        flex-direction: column !important;
      }

      .project-details-item.has-separated-editorial .pure-visual-zone {
        width: 100% !important;
        height: auto !important;
        aspect-ratio: 16 / 10 !important;
        min-height: 215px !important;
        flex: none !important;
      }

      .project-details-item.has-separated-editorial .lusion-clean-media.is-contain-fit {
        padding: 10px 12px !important;
      }

      .project-details-item.has-separated-editorial .editorial-text-zone {
        padding: 16px 18px 18px !important;
        gap: 7px !important;
        height: auto !important;
      }

      .project-details-item.has-separated-editorial .editorial-headline {
        font-size: 1.08rem !important;
        line-height: 1.36 !important;
      }

      .project-details-item.has-separated-editorial .editorial-body-copy {
        font-size: 0.83rem !important;
        line-height: 1.56 !important;
      }

      .plate-thumb-dock.is-visual-floating-dock {
        left: 10px;
        bottom: 8px;
        max-width: calc(100% - 115px);
      }

      .visual-floating-step-wrap {
        right: 10px;
        bottom: 8px;
      }

      .clinical-pillars {
        grid-template-columns: 1fr !important;
        gap: 7px !important;
      }
    }
    @media (min-width: 1025px) {
      #project-details-items-wrapper {
        padding-bottom: 64px;
      }
      .project-details-item,
      .project-details-item[data-fullscreen],
      #project-details-preview {
        height: min(76vh, calc(100vh - 156px));
        max-height: 684px;
      }
      .project-details-item .editorial-text-zone,
      .project-details-item.has-separated-editorial .editorial-text-zone {
        padding-right: 220px;
      }
      .project-details-item .plate-bottom-caption,
      .project-details-item .clean-plate-caption {
        padding-right: 210px;
      }
    }
  </style>
  <script src="clinic-template-config.js"></script>
</head>
<body class="${bodyExtraClasses.join(' ')}">
  <div class="ambient-bg"></div>

  <header id="header">
    <div class="header-left">
      <a class="brand-logo" href="story-3d.html">
        <span class="brand-logo-mark"></span>
        <span id="detail-brand-clinic-name">바른한의원 대전본점</span>
      </a>
      <a class="back-pill-btn" href="story-3d.html?cards=1">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path stroke="currentColor" stroke-linecap="round" stroke-width="1.6" d="M8 12.243 3.757 8m0 0L8 3.757M3.757 8h8.486"/>
        </svg>
        <span>전체 클리닉</span>
      </a>
      <a class="back-pill-btn" id="header-body-explorer-link" href="${page.bodyModelCard && page.bodyModelCard.href ? page.bodyModelCard.href : 'body-explorer.html'}" style="background:#FEF3C7;border-color:#F59E0B;color:#92400E;font-weight:800;">
        <span>💡 3D 생활꿀팁 ↗</span>
      </a>
    </div>

    <div class="header-center">
      <nav class="clinic-quick-tabs" aria-label="클리닉 바로가기">
        ${navHtml}
      </nav>
    </div>

    <div class="header-right" style="display:flex;align-items:center;gap:8px;">
      <a id="btn-open-detail-studio" class="header-studio-btn" href="detail-pages-editor.html?page=${page.file}" title="현재 상세페이지 카드·문구·디자인 커스텀 스튜디오 열기">🎨 커스텀</a>
      <button class="header-talk-btn" onclick="window.openConsultModal()" title="맞춤 진료예약 신청">
        <span>맞춤 진료예약</span>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M2.5 8h11m0 0-4.5 4.5M13.5 8 9 3.5"/>
        </svg>
      </button>
    </div>
  </header>

  <main id="project-details">
    <!-- LEFT CLINIC GUIDE & INTERACTIVE PATIENT EMPATHY CHECKLIST -->
    <aside id="project-details-meta">
      <div>
        <div class="meta-eyebrow">${page.meta.eyebrow}</div>
        <h1 id="project-details-title">${page.meta.title}</h1>
        <div class="meta-subtitle-en">${page.meta.subtitleEn}</div>${hairlossSubSwitcherHtml}${coreTrustBlockHtml}

        <div id="project-details-desc">
          ${descHtml}
        </div>

        <!-- INTERACTIVE DAILY DISCOMFORT EMPATHY CHECKLIST -->
        <div class="empathy-checklist-card">
          <div class="empathy-checklist-header">
            <span class="empathy-checklist-title">${page.meta.checklistTitle}</span>
            <span class="empathy-count-badge" id="empathy-count-badge">증상 체크 전</span>
          </div>
          <p class="empathy-checklist-sub">${page.meta.checklistSub || '내가 겪고 있는 일상 속 불편감을 클릭해 체크해 보세요.'}</p>
          <div class="empathy-checklist-list" id="empathy-checklist-list">
            ${checklistHtml}
          </div>
          <div class="empathy-severity-board" id="empathy-diagnosis-box" aria-live="polite" style="display:none;">
            <div class="doc-comment-top-row">
              <span class="doc-comment-eyebrow">👨‍⚕️ 안정위 대표원장 닥터 코멘트</span>
              <span class="doc-comment-pill" id="doc-comment-pill">1단계 · 관리 권장</span>
            </div>
            <div class="doc-comment-progress-track">
              <div class="doc-comment-progress-fill" id="doc-comment-bar-fill"></div>
            </div>
            <strong class="doc-comment-headline" id="doc-comment-title">초기 관리 권장</strong>
            <p class="doc-comment-body" id="doc-comment-desc">증상이 더 깊어지기 전에 내원하셔서 예방 및 맞춤 관리를 받아보시길 권합니다.</p>
          </div>
        </div>

        <button id="project-details-launch-cta" onclick="window.openConsultModal()">
          <span class="cta-left-group">
            <span id="project-details-launch-cta-dot"></span>
            <span id="cta-btn-label">${page.meta.ctaText}</span>
          </span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path stroke="currentColor" stroke-linecap="round" stroke-width="1.8" d="M7 17 17 7m0 0H8m9 0v9"/>
          </svg>
        </button>
        <div class="detail-direct-channels-bar" role="group" aria-label="빠른 3채널 바로 연결">
          <a class="detail-direct-channel-link is-naver" href="https://m.place.naver.com/hospital/70885113/booking" target="_blank" rel="noopener noreferrer">📅 네이버 예약</a>
          <a class="detail-direct-channel-link is-kakao" href="https://pf.kakao.com/_ykxcLK/chat" target="_blank" rel="noopener noreferrer">💬 카톡 1줄</a>
          <a class="detail-direct-channel-link is-tel" href="tel:01056311275">📞 010-5631-1275</a>
        </div>${extraLinkHtml}
      </div>
    </aside>

    <!-- RIGHT HORIZONTAL CARD RUNWAY -->
    <section id="project-details-items-wrapper" aria-label="수평 카드 트랙">
      <div id="project-details-items-move-container">
        ${platesHtml}

        <!-- LAST CARD: Minimalist Honey-Tip Card Linked to 3D Body Model -->
        ${(!page.bodyModelCard || page.bodyModelCard.enabled === false) ? '' : (page.bodyModelCard.extraInfoItems ? `
        <article id="project-details-preview" class="body-model-last-card is-diet-body-extra-card" style="cursor:pointer;" onclick="if(!event.target.closest('a')){const a=this.querySelector('a');if(a)window.location.href=a.href;}">
          <span class="tiny-card-num-badge">${String(activePlates.length + 1).padStart(2, '0')}</span>
          <div class="diet-card10-3d-bg" id="diet-our-3d-body-stage" aria-hidden="true">
            <canvas id="diet-our-3d-body-canvas"></canvas>
          </div>
          <a class="diet-honey-tip-only-center" href="${page.bodyModelCard.href || 'body-explorer.html'}" aria-label="${page.bodyModelCard.honeyTipLabel || '생활 꿀팁'} - 3D 인체모형 바로가기">
            <h2 class="diet-honey-tip-only-title">${page.bodyModelCard.honeyTipLabel || '생활 꿀팁'}</h2>
          </a>
        </article>` : `
        <article id="project-details-preview" class="body-model-last-card">
          <span class="tiny-card-num-badge">${String(activePlates.length + 1).padStart(2, '0')}</span>
          <img class="next-portal-bg" src="${page.bodyModelCard.bg}" alt="${page.bodyModelCard.title || ''}">
          <div class="next-portal-scrim"></div>
          <div class="body-model-holo-grid"></div>

          <div class="body-model-top-bar">
            <span class="body-model-badge-main">💡 3D 인체모형 · 부위별 생활 꿀팁 창고</span>
            <span class="body-model-badge-sub">${page.bodyModelCard.partBadge || ''}</span>
          </div>

          <div class="body-model-bottom-stage">
            <a id="project-details-preview-inner" href="${page.bodyModelCard.href || 'body-explorer.html'}">
              <h2 id="project-details-preview-title">${page.bodyModelCard.title || ''}</h2>
              <p class="next-portal-desc">${page.bodyModelCard.desc || ''}</p>
              <div class="body-model-feature-chips">
                <span class="body-model-chip">✅ 실천 DO vs 주의 DON'T</span>
                <span class="body-model-chip">⏰ 아침·낮·밤 하루 루틴</span>
                <span class="body-model-chip">🥗 맞춤 약선 식단 & 3분 지압</span>
              </div>
              <div id="project-details-preview-footer">
                <span id="project-details-preview-footer-text">💡 3D 부위별 생활 꿀팁 창고 바로가기</span>
                <div id="project-details-preview-footer-bar">
                  <div id="project-details-preview-footer-bar-inner"></div>
                </div>
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                  <path stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M2 8h12m0 0-5.5 5.5M14 8 8.5 2.5"/>
                </svg>
              </div>
            </a>
          </div>
        </article>`)}
      </div>
    </section>
  </main>

  <div id="scroll-indicator">
    <div id="scroll-indicator-bar"></div>
  </div>

  <!-- Fullscreen Image Lightbox Modal (Supports Single Image & Multi-Image Gallery Navigation) -->
  <div id="plate-lightbox" onclick="if(event.target===this)window.closeCleanLightbox()">
    <div class="lightbox-top-bar" onclick="event.stopPropagation()">
      <div class="lightbox-meta-pill" id="lightbox-meta-pill">
        <span class="lightbox-counter-badge" id="lightbox-counter-badge">01 / 10</span>
        <span class="lightbox-title-text" id="lightbox-title-text">황제공진단 공식 브로슈어 아카이브</span>
      </div>
      <button type="button" class="lightbox-close" onclick="event.stopPropagation(); window.closeCleanLightbox()">✕ 닫기</button>
    </div>

    <button type="button" class="lightbox-nav-arrow prev" id="lightbox-prev-btn" onclick="event.stopPropagation(); window.stepCleanLightbox(-1)" aria-label="이전 이미지" title="이전 이미지 (◀)">
      <span>◀</span>
      <span class="nav-label">이전 이미지</span>
    </button>

    <div class="lightbox-stage-wrap" onclick="if(event.target===this)window.closeCleanLightbox()">
      <img id="lightbox-img" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="확대 이미지" onclick="event.stopPropagation(); window.handleLightboxImgClick()" title="클릭하면 다음 이미지로 넘어갑니다">
      <div class="lightbox-caption-bar" id="lightbox-caption-bar" onclick="event.stopPropagation()">
        <strong id="lightbox-caption-title"></strong>
        <span id="lightbox-caption-desc"></span>
      </div>
    </div>

    <button type="button" class="lightbox-nav-arrow next" id="lightbox-next-btn" onclick="event.stopPropagation(); window.stepCleanLightbox(1)" aria-label="다음 이미지" title="다음 이미지 (▶)">
      <span class="nav-label">다음 이미지</span>
      <span>▶</span>
    </button>

    <div class="lightbox-bottom-bar" id="lightbox-bottom-bar" onclick="event.stopPropagation()">
      <button type="button" class="lightbox-step-pill" onclick="event.stopPropagation(); window.stepCleanLightbox(-1)">◀ 이전 장</button>
      <div class="lightbox-dots-strip" id="lightbox-dots-strip"></div>
      <button type="button" class="lightbox-step-pill is-gold" onclick="event.stopPropagation(); window.stepCleanLightbox(1)">다음 장 ▶</button>
    </div>
  </div>

  <!-- 5/5 Checklist Center Urgent Doctor Warning Modal ("쾅! 쾅!" Animation & Sound) -->
  <div id="urgent-5check-alert-modal" role="alertdialog" aria-modal="true" aria-labelledby="urgent-main-headline" onclick="if(event.target===this)window.closeUrgent5CheckModal()">
    <div class="urgent-5check-dialog">
      <div class="urgent-shockwave-ring ring-1"></div>
      <div class="urgent-shockwave-ring ring-2"></div>

      <div class="urgent-slam-stage-1">
        <span class="urgent-top-badge">📋 CLINICAL CHECKLIST SUMMARY · 5가지 주요 체크 항목 확인</span>
      </div>

      <div class="urgent-slam-stage-2">
        <div class="urgent-stamp-box">
          <h2 class="urgent-main-headline" id="urgent-main-headline">
            “체크하신 증상을 바탕으로
            <em>세심한 1:1 진료 상담을 권장합니다”</em>
          </h2>
        </div>
      </div>

      <p class="urgent-sub-desc">
        체크리스트 <strong>5가지 항목이 모두 일치</strong>합니다. 이미 신체 균형과 회복력이 한계치(100%)에 도달한 상태이므로, 더 이상 미루지 마시고 <strong>안정위 대표원장의 1:1 정밀 진맥과 근본 치료</strong>를 즉시 시작하셔야 합니다.
      </p>

      <div class="urgent-actions-row">
        <button type="button" class="urgent-btn-primary" onclick="window.closeUrgent5CheckModal(); window.openConsultModal();">
          🚨 지금 바로 대표원장 진료 예약하기 ↗
        </button>
      </div>

      <button type="button" class="urgent-btn-close" onclick="window.closeUrgent5CheckModal()">
        확인했습니다 (상세페이지 계속 보기)
      </button>
    </div>
  </div>

  <!-- Consultation Modal: 3초 부담 0 선택형 컨시어지 + 실서버 DB 간편 콜백 -->
  <div id="consult-modal" onclick="if(event.target===this)this.classList.remove('open')">
    <div class="consult-modal-card" role="dialog" aria-modal="true" aria-labelledby="consult-modal-title">
      <div class="consult-modal-eyebrow">3초 부담 0 선택형 컨시어지 · 바른한의원 대전본점</div>
      <h3 class="consult-modal-title" id="consult-modal-title">${page.meta.title} 맞춤 진료 예약</h3>
      <p class="consult-modal-sub">${page.meta.ctaNudge}</p>
      <div class="modal-checked-summary" id="modal-checked-summary">
        체크된 일상 불편감 증상이 자동으로 이곳에 연동됩니다.
      </div>

      <div class="consult-concierge-stack">
        <a class="consult-channel-card is-naver" href="https://m.place.naver.com/hospital/70885113/booking" target="_blank" rel="noopener noreferrer">
          <span class="consult-ch-main">
            <strong>📅 네이버로 빈 시간 보고 10초 예약</strong>
            <small>실시간 예약 가능 시간 확인 후 바로 확정</small>
          </span>
          <span class="consult-ch-arrow">↗</span>
        </a>
        <a class="consult-channel-card is-kakao" href="https://pf.kakao.com/_ykxcLK/chat" target="_blank" rel="noopener noreferrer">
          <span class="consult-ch-main">
            <strong>💬 이름 없이 카톡 1줄 물어보기</strong>
            <small>비용·진료 가능 여부 부담 없이 1:1 문의</small>
          </span>
          <span class="consult-ch-arrow">↗</span>
        </a>
        <div class="consult-channel-tel-group">
          <a class="consult-channel-card is-tel" href="tel:01056311275">
            <span class="consult-ch-main">
              <strong>📞 원장실 직통 전화 (010-5631-1275)</strong>
              <small>즉시 통화 연결</small>
            </span>
            <span class="consult-ch-arrow">↗</span>
          </a>
          <a class="consult-channel-card is-sms" href="sms:01056311275">
            <span class="consult-ch-main">
              <strong>✉️ 원장실 문자</strong>
              <small>간단 문자 상담</small>
            </span>
            <span class="consult-ch-arrow">↗</span>
          </a>
        </div>
      </div>

      <details class="consult-callback-details" id="consult-callback-details">
        <summary class="consult-callback-summary">
          <span>📝 간편 콜백 남기기 (원장실 확인 후 연락드립니다)</span>
          <span class="consult-callback-chevron">▾</span>
        </summary>
        <div class="consult-callback-body">
          <div id="consult-success-card" class="consult-success-panel" hidden>
            <strong>✅ 접수 완료! 원장실에 안전하게 전달되었습니다.</strong>
            <p>확인 후 빠르게 연락드리겠습니다. 급하신 경우 아래 채널로 바로 연결하실 수 있습니다.</p>
            <div class="consult-success-actions">
              <a href="https://m.place.naver.com/hospital/70885113/booking" target="_blank" rel="noopener noreferrer" class="consult-success-link is-naver">📅 네이버 예약</a>
              <a href="https://pf.kakao.com/_ykxcLK/chat" target="_blank" rel="noopener noreferrer" class="consult-success-link is-kakao">💬 카톡 바로가기</a>
              <button type="button" class="consult-success-reset" id="consult-reset-btn">다시 작성</button>
            </div>
          </div>
          <form id="detail-consult-form" data-api="/wp-json/bareun/v1/qna">
            <div class="modal-form-group">
              <label for="modal-user-name">예약자 성함</label>
              <input type="text" id="modal-user-name" required placeholder="성함을 입력해 주세요">
            </div>
            <div class="modal-form-group">
              <label for="modal-user-phone">연락처</label>
              <input type="tel" id="modal-user-phone" required placeholder="010-0000-0000">
            </div>
            <div class="modal-form-group">
              <label for="modal-user-memo">체크된 불편감 및 추가 상담 메모</label>
              <textarea id="modal-user-memo" rows="3" placeholder="희망하시는 진료 시간대나 증상을 남겨주세요"></textarea>
            </div>
            <p class="consult-modal-note">
              🔒 작성하신 내용은 <strong>비밀 접수</strong>로 암호화되어 원장실로 즉시 전달되며, 확인 후 <strong>010-5631-1275</strong>에서 연락드립니다.
            </p>
            <div id="consult-form-feedback" class="consult-submit-status" aria-live="polite" hidden></div>
            <button type="submit" class="modal-submit-btn" id="detail-consult-submit-btn">📝 간편 콜백 접수하기</button>
          </form>
        </div>
      </details>

      <button type="button" class="plate-expand-btn consult-modal-close-btn" onclick="document.getElementById('consult-modal').classList.remove('open')">창 닫기</button>
    </div>
  </div>

  <!-- 4-TYPE HAIRLOSS SELECTOR MODAL IN DETAIL PAGES -->
  <div id="detail-hairloss-4type-modal" role="dialog" aria-modal="true" aria-label="바른 탈모 4가지 유형별 상세페이지 선택" onclick="if(event.target===this)window.closeDetailHairlossModal()">
    <div class="dh4-dialog">
      <div class="dh4-head">
        <div>
          <span class="dh4-eyebrow">👨‍👧‍👦 아빠 한의사 · 내 가족 주치의 4대 탈모 맞춤 진료</span>
          <h3 class="dh4-title">어떤 <em>탈모 · 두피 고민</em>의 상세페이지를 확인하시겠습니까?</h3>
          <p class="dh4-sub">내 가족에게 직접 처방하고 시술한 치료만 시행합니다. 원하시는 탈모 유형을 선택하시면 맞춤 상세페이지로 즉시 이동합니다.</p>
        </div>
        <button type="button" class="dh4-close" onclick="window.closeDetailHairlossModal()">✕ 닫기</button>
      </div>
      <div class="dh4-grid">
        <a href="hairloss-male.html" class="dh4-card${page.file === 'hairloss-male.html' ? ' current' : ''}">
          <div class="dh4-visual">
            <img src="detail_hair_story1_30cm_tension.jpg?v=30cm1" alt="남성탈모 상세페이지" loading="lazy">
            <span class="dh4-badge">TYPE 01 · 남성탈모</span>
          </div>
          <div class="dh4-body">
            <h4 class="dh4-card-title">남성탈모</h4>
            <div class="dh4-card-sub">M자 · 정수리 · 두피열 사막화</div>
            <p class="dh4-card-desc">피나스테리드·성기능 부작용 걱정 없이 상체로 치솟은 두피열을 내리고 위축된 모근을 깨웁니다.</p>
            <span class="dh4-cta"><span>남성탈모 상세페이지</span><span>→</span></span>
          </div>
        </a>
        <a href="hairloss-alopecia.html" class="dh4-card${page.file === 'hairloss-alopecia.html' ? ' current' : ''}">
          <div class="dh4-visual">
            <img src="detail_director_story2_both_wrists_pulse.jpg" alt="원형탈모 상세페이지" loading="lazy">
            <span class="dh4-badge">TYPE 02 · 원형탈모</span>
          </div>
          <div class="dh4-body">
            <h4 class="dh4-card-title">원형탈모</h4>
            <div class="dh4-card-sub">동전 모양 · 다발성 · 자가면역 폭주</div>
            <p class="dh4-card-desc">스테로이드 주사로 인한 두피 함몰 대신, 자율신경 안정과 면역 정상화로 재발 고리를 끊어냅니다.</p>
            <span class="dh4-cta"><span>원형탈모 상세페이지</span><span>→</span></span>
          </div>
        </a>
        <a href="hairloss-female.html" class="dh4-card${page.file === 'hairloss-female.html' ? ' current' : ''}">
          <div class="dh4-visual">
            <img src="detail_hair_story5_date_smile.jpg" alt="여성탈모 상세페이지" loading="lazy">
            <span class="dh4-badge">TYPE 03 · 여성탈모</span>
          </div>
          <div class="dh4-body">
            <h4 class="dh4-card-title">여성탈모</h4>
            <div class="dh4-card-sub">가르마 확장 · 산후 · 갱년기 · 다이어트</div>
            <p class="dh4-card-desc">상열하한(머리는 뜨겁고 손발·하복부는 찬 상태)과 보혈(補血)을 다스려 정수리 볼륨을 복원합니다.</p>
            <span class="dh4-cta"><span>여성탈모 상세페이지</span><span>→</span></span>
          </div>
        </a>
        <a href="hairloss-seborrheic.html" class="dh4-card${page.file === 'hairloss-seborrheic.html' ? ' current' : ''}">
          <div class="dh4-visual">
            <img src="detail_hair_thermography.jpg" alt="지루성두피염 상세페이지" loading="lazy">
            <span class="dh4-badge">TYPE 04 · 지루성두피염</span>
          </div>
          <div class="dh4-body">
            <h4 class="dh4-card-title">지루성두피염</h4>
            <div class="dh4-card-sub">붉은 홍반 · 화농성 모낭염 · 각질 · 가려움</div>
            <p class="dh4-card-desc">항생제·스테로이드 내성 없이 두피 속 열독(熱毒)과 피지 과분비를 해독해 진피 장벽을 재생합니다.</p>
            <span class="dh4-cta"><span>지루성두피염 상세페이지</span><span>→</span></span>
          </div>
        </a>
      </div>
    </div>
  </div>

  <script>
    (function() {
      'use strict';

      window.openDetailHairlossModal = function() {
        const m = document.getElementById('detail-hairloss-4type-modal');
        if (m) m.classList.add('open');
      };
      window.closeDetailHairlossModal = function() {
        const m = document.getElementById('detail-hairloss-4type-modal');
        if (m) m.classList.remove('open');
      };

      window.switchDietStage3 = function(stageIdx) {
        const grid = document.getElementById('diet-3stage-grid');
        if (!grid) return;
        const tabs = Array.from(document.querySelectorAll('.diet-3stage-tab'));
        tabs.forEach(function(btn, idx) {
          btn.classList.toggle('active', idx === stageIdx);
        });
        const cards = Array.from(grid.querySelectorAll('.diet-3stage-card'));
        if (stageIdx === 0) {
          grid.classList.remove('has-focus');
          cards.forEach(function(c) { c.classList.remove('is-stage-focused'); });
        } else {
          grid.classList.add('has-focus');
          cards.forEach(function(c) {
            c.classList.toggle('is-stage-focused', parseInt(c.dataset.stage || '0', 10) === stageIdx);
          });
        }
      };

      // ====================================================================
      // 0. AWWWARDS VISIBILITY MODE, B2B BRAND SYNC & SCROLL-DRIVEN B/A ENGINE
      // ====================================================================
      const PAGE_FILE = '${page.file}';
      if (window.location.search.includes('select=1')) {
        window.openDetailHairlossModal();
      }
      const DETAIL_BA_MAP = {
        'director.html': {
          part: 'syncope',
          beforeImg: 'ba_director_before.jpg',
          afterImg: 'ba_director_after.jpg',
          beforeTag: 'BEFORE · 미검증 약재 우려 및 자율신경 불균형',
          afterTag: 'AFTER · 학술 논문 검증 청정 탕전 및 기혈 복원',
          metrics: [
            { label: 'SCI급 국제학술지(Evid Based Complement Alternat Med)', b: '간·신장 부담 우려', a: '무독성·항산화 효소 활성 입증' },
            { label: '국제 민족약리학회지(J Ethnopharmacol)', b: '자율신경·착상 저하', a: '맥진·체질 맞춤 처방 기전 검증' }
          ]
        },
        'chuna.html': {
          part: 'lumbar',
          beforeImg: 'chuna_minimal_card4_ba_before.jpg',
          afterImg: 'chuna_minimal_card4_ba_after.jpg',
          beforeTag: 'BEFORE · 골반 비대칭 및 추간판 신경 압박',
          afterTag: 'AFTER · 학술 검증 수기 추나 정렬 및 신경 감압',
          metrics: [
            { label: 'JAMA(미국의학협회지) 논문 검수', b: '추간판 신경 압박', a: '비수술 수기 추나 신경 감압 입증' },
            { label: '미국내과학회(ACP) 권고 가이드라인', b: '대증 진통제 의존', a: '비약물 척추 수기치료 권고 검증' }
          ]
        },
        'growth.html': {
          part: 'knee',
          beforeImg: 'ba_growth_before.jpg',
          afterImg: 'ba_growth_after.jpg',
          beforeTag: '📊 연령별 평균키 · 성장판 나이 비교',
          afterTag: '🎯 뼈길이 · 최종예상키 정밀 분석',
          metrics: [
            { label: '연령별 평균키 · 성장판 나이', b: '또래 평균키 편차 · 골연령 진행도', a: '잔여 성장판 개방 기간 정밀 판독' },
            { label: '뼈길이 · 최종예상키', b: '방치 시 성인 예상키 산출', a: '골든타임 맞춤 치료 시 최종예상키 도약' }
          ]
        },
        'diet-zero.html': {
          part: 'gut',
          beforeImg: 'diet_minimal_card9_ba_before_v2.jpg',
          afterImg: 'diet_minimal_card9_ba_after.jpg',
          beforeTag: 'BEFORE · 복부 대사 저하 및 내장지방 축적',
          afterTag: 'AFTER · 근육량 상승 및 복부 뱃살지방 분해 완료',
          metrics: [
            { label: '국제 비만학술지(Int J Obesity) 검증', b: '기초대사 저하·가짜 식욕', a: '갈색지방 열발생·렙틴 저항성 개선 입증' },
            { label: '국제 약리학술지(Front Pharmacol) 등재', b: '근손실 요요 반복', a: '대사 효소 활성·내장지방 분해 검증' }
          ]
        },
        'hairloss.html': {
          part: 'cervical',
          beforeImg: 'ba_hair_before.jpg',
          afterImg: 'ba_hair_after.jpg',
          beforeTag: 'BEFORE · 두피 열독 사막화 및 모낭 위축',
          afterTag: 'AFTER · 학술 검증 수승화강 청열 및 모근 재생',
          metrics: [
            { label: '국제 식물요법학회지(Phytother Res) 검증', b: '모낭 성장기 단축·연모화', a: '모유두세포 활성·성장기 연장 입증' },
            { label: '피부과학 저널(J Dermatol Sci) 등재', b: '두피 열독·미세염증', a: '수승화강 청열·모유두세포 보호 검증' }
          ]
        },
        'hairloss-male.html': {
          part: 'cervical',
          beforeImg: 'ba_hair_before.jpg',
          afterImg: 'ba_hair_after.jpg',
          beforeTag: 'BEFORE · 남성 M자·정수리 두피열 사막화 및 연모화',
          afterTag: 'AFTER · 수승화강 청열 및 M자·정수리 모근 재생',
          metrics: [
            { label: '국제 식물요법학회지(Phytother Res) 검증', b: 'M자·정수리 모낭 위축', a: 'DHT 저항·모유두세포 성장기 연장 입증' },
            { label: '피부과학 저널(J Dermatol Sci) 등재', b: '상열하한 두피 열독', a: '호르몬 부작용 없는 모낭 혈류 복원 검증' }
          ]
        },
        'hairloss-alopecia.html': {
          part: 'cervical',
          beforeImg: 'ba_hair_before.jpg',
          afterImg: 'ba_hair_after.jpg',
          beforeTag: 'BEFORE · 자가면역 폭주 및 원형 탈락반 진행',
          afterTag: 'AFTER · 자율신경 안정 및 면역 재조율 신생모 발모',
          metrics: [
            { label: '국제 민족약리학회지(J Ethnopharmacol) 검증', b: '자가면역 모낭 공격', a: '염증성 사이토카인 억제·모낭 회복 입증' },
            { label: '피부과학 저널(J Dermatol Sci) 등재', b: '스테로이드 두피 함몰 우려', a: '무위축 면역 재조율·재발 방지 검증' }
          ]
        },
        'hairloss-female.html': {
          part: 'cervical',
          beforeImg: 'ba_hair_before.jpg',
          afterImg: 'ba_hair_after.jpg',
          beforeTag: 'BEFORE · 여성 가르마 확장 및 상열하한·혈허 빈모',
          afterTag: 'AFTER · 자음보혈 진액 보충 및 정수리 볼륨 복원',
          metrics: [
            { label: '국제 식물학술지(Phytomedicine) 검증', b: '산후·갱년기 가르마 빈모', a: '모유두세포 영양·모발 굵기 회복 입증' },
            { label: '국제 약리학술지(Front Pharmacol) 등재', b: '상열하한·만성 냉증', a: '전신 기혈 순환·모낭 성장인자 활성 검증' }
          ]
        },
        'hairloss-seborrheic.html': {
          part: 'cervical',
          beforeImg: 'ba_hair_before.jpg',
          afterImg: 'ba_hair_after.jpg',
          beforeTag: 'BEFORE · 두피 홍반·화농성 모낭염 및 각질·열독',
          afterTag: 'AFTER · 청열해독 염증 진정 및 건강 진피 장벽 복원',
          metrics: [
            { label: '피부과학 저널(J Dermatol Sci) 검증', b: '만성 홍반·화농성 모낭염', a: '피지 과분비·염증 매개체 억제 입증' },
            { label: '국제 식물요법학회지(Phytother Res) 등재', b: '스테로이드 리바운드 재발', a: '진피 면역 장벽·염증성 탈모 차단 검증' }
          ]
        },
        'gongjindan.html': {
          part: 'gongjindan',
          beforeImg: 'gongjindan_minimal_card4_ba_before.jpg?v=couple2',
          afterImg: 'gongjindan_minimal_card4_ba_after.jpg?v=couple2',
          beforeTag: 'BEFORE · 난임과 기력 저하로 지친 부부',
          afterTag: 'AFTER · 자궁 착상 강화 및 호르몬 활력 복원',
          metrics: [
            { label: '국제 민족약리학회지(J Ethnopharmacol) 검증', b: '만성 피로·집중력 저하', a: '뇌신경 영양인자 발현·피로 개선 입증' },
            { label: '국제 약리학술지(Front Pharmacol) 등재', b: '뇌·심장 기혈 울체', a: '천연 사향 뇌혈관장벽 투과·보호 검증' }
          ]
        },
        'prostate.html': {
          part: 'prostate',
          beforeImg: 'prostate_minimal_card4_ba_before.jpg?v=stream1',
          afterImg: 'prostate_minimal_card4_ba_after.jpg?v=stream1',
          beforeTag: 'BEFORE · 약해진 물줄기 (세뇨·잔뇨감·방광 압박)',
          afterTag: 'AFTER · 강력한 물줄기 (전립선 감압 · 시원한 쾌뇨)',
          metrics: [
            { label: '국제 비뇨의학회지(Urology) 검증', b: '만성 골반 울혈·잔뇨감', a: '비세균성 전립선염·배뇨 개선 입증' },
            { label: '국제 식물학술지(Phytomedicine) 등재', b: '전립선 비대·야간뇨', a: '전립선 조직 감압·하부요로증상 완화 검증' }
          ]
        }
      };

      const activeBaData = DETAIL_BA_MAP[PAGE_FILE] || DETAIL_BA_MAP['chuna.html'];
      const detailBaModal = document.getElementById('detail-ba-modal');
      const detailBaStage = document.getElementById('detail-ba-stage');
      const detailBaClip = document.getElementById('detail-ba-clip');
      const detailBaLine = document.getElementById('detail-ba-line');
      const detailBaKnob = document.getElementById('detail-ba-knob');

      // Initialize Runway Before/After 3D Scan + Body Explorer Link
      (function initEmbeddedScrollBa() {
        const rbImg = document.getElementById('runway-ba-before-img');
        const raImg = document.getElementById('runway-ba-after-img');
        const rTagB = document.getElementById('runway-ba-tag-b');
        const rTagA = document.getElementById('runway-ba-tag-a');
        const hExplorer = document.getElementById('header-body-explorer-link');

        if (rbImg && !rbImg.getAttribute('src')) rbImg.src = activeBaData.beforeImg;
        if (raImg && !raImg.getAttribute('src')) raImg.src = activeBaData.afterImg;
        if (rTagB) rTagB.textContent = activeBaData.beforeTag;
        if (rTagA) rTagA.textContent = activeBaData.afterTag;
        if (hExplorer) hExplorer.href = 'body-explorer.html?part=' + activeBaData.part;
      })();

      window.applyInlineScrollBaPct = function(pct) {
        const c = Math.max(6, Math.min(96, pct));
        const clipVal = 'inset(0 ' + (100 - c).toFixed(1) + '% 0 0)';
        const leftVal = c.toFixed(1) + '%';
        document.querySelectorAll('.runway-ba-after-clip, #runway-ba-after-clip').forEach(function(el) {
          el.style.clipPath = clipVal;
        });
        document.querySelectorAll('.runway-ba-laser, #runway-ba-laser').forEach(function(el) {
          el.style.left = leftVal;
        });
      };

      function setDetailBaPct(pct) {
        const c = Math.max(4, Math.min(96, pct));
        if (detailBaClip) detailBaClip.style.clipPath = 'inset(0 ' + (100 - c).toFixed(1) + '% 0 0)';
        if (detailBaLine) detailBaLine.style.left = c.toFixed(1) + '%';
        if (detailBaKnob) detailBaKnob.style.left = c.toFixed(1) + '%';
      }

      window.openDetailBaModal = function() {
        const data = activeBaData;
        const bImg = document.getElementById('detail-ba-before');
        const aImg = document.getElementById('detail-ba-after');
        const bTag = document.getElementById('detail-ba-tag-before');
        const aTag = document.getElementById('detail-ba-tag-after');
        const mBox = document.getElementById('detail-ba-metrics');
        if (bImg) bImg.src = data.beforeImg;
        if (aImg) aImg.src = data.afterImg;
        if (bTag) bTag.textContent = data.beforeTag;
        if (aTag) aTag.textContent = data.afterTag;
        if (mBox) {
          mBox.innerHTML = data.metrics.map(function(m) {
            return '<div class="detail-ba-metric-card"><div class="detail-ba-metric-label">' + m.label + '</div><div class="detail-ba-metric-val"><span class="b">' + m.b + '</span><span>→</span><span class="a">' + m.a + '</span></div></div>';
          }).join('');
        }
        setDetailBaPct(50);
        if (detailBaModal) detailBaModal.classList.add('open');
      };

      if (detailBaStage) {
        let dragging = false;
        const updateX = function(clientX) {
          const r = detailBaStage.getBoundingClientRect();
          setDetailBaPct(((clientX - r.left) / Math.max(1, r.width)) * 100);
        };
        detailBaStage.addEventListener('pointerdown', function(e) {
          dragging = true;
          updateX(e.clientX);
          try { detailBaStage.setPointerCapture(e.pointerId); } catch (_) {}
        });
        detailBaStage.addEventListener('pointermove', function(e) {
          if (!dragging) return;
          updateX(e.clientX);
        });
        window.addEventListener('pointerup', function() { dragging = false; });
      }

      const VIS_MODES = ['warm-hanji', 'dark-royal', 'high-visibility'];
      let currentVisMode = 'warm-hanji';

      function applyDetailVisMode(mode) {
        currentVisMode = VIS_MODES.includes(mode) ? mode : 'warm-hanji';
        document.body.classList.remove('theme-hanji', 'high-visibility-mode');
        const labelEl = document.getElementById('vis-mode-label');
        if (currentVisMode === 'warm-hanji') {
          document.body.classList.add('theme-hanji');
          if (labelEl) labelEl.textContent = '한지 베이지 (ON)';
        } else if (currentVisMode === 'high-visibility') {
          document.body.classList.add('high-visibility-mode');
          if (labelEl) labelEl.textContent = '큰글씨 고시안성 (ON)';
        } else {
          if (labelEl) labelEl.textContent = '다크 로얄 (ON)';
        }
        try {
          localStorage.setItem('bareun_visual_mode_v3', currentVisMode);
        } catch (_) {}
      }

      window.cycleDetailVisibilityMode = function() {
        const nextIdx = (VIS_MODES.indexOf(currentVisMode) + 1) % VIS_MODES.length;
        applyDetailVisMode(VIS_MODES[nextIdx]);
      };

      (function initLocalStudioQuickLink() {
        const h = window.location.hostname;
        const isSampleCtx = (window.self !== window.top) || /[?&]sample=1\b/.test(window.location.search || '') || (document.cookie && document.cookie.indexOf('bareun_sample=1') !== -1);
        const stBtn = document.getElementById('btn-open-detail-studio');
        if (isSampleCtx) {
          if (stBtn) stBtn.remove();
          return;
        }
        if (h === 'localhost' || h === '127.0.0.1') {
          if (stBtn) stBtn.style.display = 'inline-flex';
        }
      })();

      (function initDetailBrandAndMode() {
        const cfg = window.CLINIC_TEMPLATE_CONFIG || {};
        let savedMode = 'warm-hanji';
        try {
          const lsMode = localStorage.getItem('bareun_visual_mode_v3');
          if (lsMode) savedMode = lsMode;
        } catch (_) {}
        applyDetailVisMode(savedMode);

        let brandData = {
          clinicName: cfg.clinicName || '바른한의원 대전본점',
          phone: cfg.phone || '010-5631-1275'
        };
        try {
          const lsBrand = localStorage.getItem('bareun_custom_brand_v2');
          if (lsBrand) {
            brandData = Object.assign(brandData, JSON.parse(lsBrand));
          }
        } catch (_) {}
        const nameEl = document.getElementById('detail-brand-clinic-name');
        if (nameEl && brandData.clinicName) nameEl.textContent = brandData.clinicName;
        const telEl = document.getElementById('detail-tel-link');
        if (telEl && brandData.phone) {
          telEl.href = 'tel:' + brandData.phone;
          telEl.textContent = '대표원장실 전화 상담 연결';
        }
      })();

      // ====================================================================
      // 1. INTERACTIVE DAILY DISCOMFORT EMPATHY CHECKLIST ENGINE
      // ====================================================================
      const ADVICE = ${JSON.stringify(page.meta.doctorAdvice)};
      const COND_NAME = String((ADVICE && ADVICE.caution) || '${page.meta.title}').replace(/\s*주의$/, '');
      const checkItems = Array.from(document.querySelectorAll('.empathy-check-item'));
      const countBadge = document.getElementById('empathy-count-badge');
      const diagnosisBox = document.getElementById('empathy-diagnosis-box');
      const docCommentPill = document.getElementById('doc-comment-pill');
      const docCommentBarFill = document.getElementById('doc-comment-bar-fill');
      const docCommentTitle = document.getElementById('doc-comment-title');
      const docCommentDesc = document.getElementById('doc-comment-desc');
      const urgentModalEl = document.getElementById('urgent-5check-alert-modal');
      const ctaBtnLabel = document.getElementById('cta-btn-label');
      let sharedAudioCtx = null;

      function getAudioCtx() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!sharedAudioCtx) {
          sharedAudioCtx = new AudioCtx();
        }
        if (sharedAudioCtx.state === 'suspended') {
          sharedAudioCtx.resume().catch(function() {});
        }
        return sharedAudioCtx;
      }

      // Synthesize a single deep, authoritative "쾅!" (Heavy Gavel / Seal Stamp / Taiko Impact Boom)
      function triggerSingleBoomHit(ctx, startTime, intensity) {
        const vol = intensity || 1.0;

        // 1) Sub-bass seismic thump (135Hz -> 26Hz pitch drop)
        const subOsc = ctx.createOscillator();
        const subGain = ctx.createGain();
        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(138 * vol, startTime);
        subOsc.frequency.exponentialRampToValueAtTime(26, startTime + 0.34);
        subGain.gain.setValueAtTime(0.001, startTime);
        subGain.gain.linearRampToValueAtTime(0.95 * vol, startTime + 0.008);
        subGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.42);
        subOsc.connect(subGain);
        subGain.connect(ctx.destination);
        subOsc.start(startTime);
        subOsc.stop(startTime + 0.44);

        // 2) Mid-low punch body (240Hz -> 44Hz triangle wave)
        const punchOsc = ctx.createOscillator();
        const punchGain = ctx.createGain();
        punchOsc.type = 'triangle';
        punchOsc.frequency.setValueAtTime(240, startTime);
        punchOsc.frequency.exponentialRampToValueAtTime(42, startTime + 0.19);
        punchGain.gain.setValueAtTime(0.001, startTime);
        punchGain.gain.linearRampToValueAtTime(0.65 * vol, startTime + 0.006);
        punchGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.24);
        punchOsc.connect(punchGain);
        punchGain.connect(ctx.destination);
        punchOsc.start(startTime);
        punchOsc.stop(startTime + 0.26);

        // 3) Heavy stamp transient crack & low-pass rumble burst
        const bufSize = Math.floor(ctx.sampleRate * 0.28);
        const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < bufSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.055));
        }
        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = noiseBuf;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(520, startTime);
        filter.frequency.exponentialRampToValueAtTime(95, startTime + 0.24);
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.82 * vol, startTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.26);
        noiseSrc.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        noiseSrc.start(startTime);
      }

      // Play "쾅! 쾅!" Heavy Double Impact Sound Effect when all 5 items are checked
      window.playHeavyDoubleImpactSound = function() {
        try {
          const ctx = getAudioCtx();
          if (!ctx) return;
          const now = ctx.currentTime + 0.01;
          triggerSingleBoomHit(ctx, now, 0.95);        // 1st "쾅!"
          triggerSingleBoomHit(ctx, now + 0.36, 1.15); // 2nd heavier "쾅!"
        } catch (_) {}
      };

      // Subtle clinical check feedback pulse for 1~4 checks
      function playStepCheckPulse(stepCount) {
        try {
          const ctx = getAudioCtx();
          if (!ctx) return;
          const now = ctx.currentTime + 0.005;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          const baseFreq = stepCount === 4 ? 190 : (stepCount === 3 ? 240 : 310);
          osc.frequency.setValueAtTime(baseFreq, now);
          osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.72, now + 0.09);
          g.gain.setValueAtTime(0.14, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.11);
        } catch (_) {}
      }

      window.triggerUrgent5CheckAlert = function() {
        if (!urgentModalEl) return;
        urgentModalEl.classList.remove('open');
        void urgentModalEl.offsetWidth; // Force reflow so stamp slam animations replay cleanly
        urgentModalEl.classList.add('open');

        window.playHeavyDoubleImpactSound();

        // Sync 1st & 2nd screen shake with "쾅! (0ms)" and "쾅! (360ms)"
        document.body.classList.remove('urgent-impact-shaking');
        void document.body.offsetWidth;
        document.body.classList.add('urgent-impact-shaking');
        setTimeout(function() {
          document.body.classList.remove('urgent-impact-shaking');
          void document.body.offsetWidth;
          document.body.classList.add('urgent-impact-shaking');
        }, 360);
        setTimeout(function() {
          document.body.classList.remove('urgent-impact-shaking');
        }, 860);
      };

      window.closeUrgent5CheckModal = function() {
        if (urgentModalEl) urgentModalEl.classList.remove('open');
      };

      function getCheckedSymptoms() {
        return checkItems
          .filter(el => el.querySelector('.empathy-check-input').checked)
          .map(el => el.querySelector('.empathy-check-input').value);
      }

      function updateChecklistState(justChecked) {
        const checked = getCheckedSymptoms();
        const cnt = checked.length;

        countBadge.classList.remove('active', 'is-tier-1', 'is-tier-2', 'is-tier-3', 'is-tier-4', 'is-tier-5');
        if (diagnosisBox) {
          diagnosisBox.classList.remove('tier-1', 'tier-2', 'tier-3', 'tier-4', 'tier-5');
        }

        if (cnt === 0) {
          countBadge.textContent = '증상 체크 전 (0/5)';
          if (diagnosisBox) diagnosisBox.style.display = 'none';
          if (urgentModalEl) urgentModalEl.classList.remove('open');
        } else if (cnt === 1) {
          countBadge.textContent = '🩺 1개 체크 · 초기 관리 권장';
          countBadge.classList.add('active', 'is-tier-1');
          if (diagnosisBox) {
            diagnosisBox.style.display = 'flex';
            diagnosisBox.classList.add('tier-1');
          }
          if (docCommentPill) docCommentPill.textContent = '1개 체크 · 관리 요망';
          if (docCommentBarFill) docCommentBarFill.style.width = '12%';
          if (docCommentTitle) docCommentTitle.textContent = '초기 관리 권장 (' + COND_NAME + ' 예방 · 관리 단계)';
          if (docCommentDesc) docCommentDesc.textContent = '초기 불편감 신호가 감지되었습니다. 증상이 더 깊어지기 전에 내원하셔서 예방 및 맞춤 관리를 받아보시길 권합니다.';
          if (justChecked) playStepCheckPulse(1);
        } else if (cnt === 2) {
          countBadge.textContent = '⚠️ 2개 체크 · 주의 (20% 진행중)';
          countBadge.classList.add('active', 'is-tier-2');
          if (diagnosisBox) {
            diagnosisBox.style.display = 'flex';
            diagnosisBox.classList.add('tier-2');
          }
          if (docCommentPill) docCommentPill.textContent = '2개 체크 · 20% 진행중';
          if (docCommentBarFill) docCommentBarFill.style.width = '20%';
          if (docCommentTitle) docCommentTitle.textContent = '주의 (20% 진행중) · ' + COND_NAME + ' 주의 단계';
          if (docCommentDesc) docCommentDesc.textContent = '증상이 서서히 자리 잡고 있습니다(20% 진행중). 자연 회복만 기다리기보다 정밀 진맥과 초기 치료로 진행을 차단해야 할 시점입니다.';
          if (justChecked) playStepCheckPulse(2);
        } else if (cnt === 3) {
          countBadge.textContent = '🔶 3개 체크 · 위험 (50% 고생중)';
          countBadge.classList.add('active', 'is-tier-3');
          if (diagnosisBox) {
            diagnosisBox.style.display = 'flex';
            diagnosisBox.classList.add('tier-3');
          }
          if (docCommentPill) docCommentPill.textContent = '3개 체크 · 50% 고생중';
          if (docCommentBarFill) docCommentBarFill.style.width = '50%';
          if (docCommentTitle) docCommentTitle.textContent = '위험 (50% 고생중) · ' + COND_NAME + ' 위험 단계';
          if (docCommentDesc) docCommentDesc.textContent = '이미 일상 속에서 상당한 불편감으로 고생하고 계십니다(50% 고생중). 만성화되기 직전이므로 대표원장 정밀 진단을 통한 집중 치료가 필요합니다.';
          if (justChecked) playStepCheckPulse(3);
        } else if (cnt === 4) {
          countBadge.textContent = '🚨 4개 체크 · 심각 (70% 위태함)';
          countBadge.classList.add('active', 'is-tier-4');
          if (diagnosisBox) {
            diagnosisBox.style.display = 'flex';
            diagnosisBox.classList.add('tier-4');
          }
          if (docCommentPill) docCommentPill.textContent = '4개 체크 · 70% 위태함';
          if (docCommentBarFill) docCommentBarFill.style.width = '70%';
          if (docCommentTitle) docCommentTitle.textContent = '심각 (70% 위태함) · ' + COND_NAME + ' 심각 단계';
          if (docCommentDesc) docCommentDesc.textContent = '신체 균형이 무너지며 매우 위태로운 단계에 접어들었습니다(70% 위태함). 미루실수록 치료 기간이 길어지니 빠른 시일 내에 진료받으셔야 합니다.';
          if (justChecked) playStepCheckPulse(4);
        } else if (cnt >= 5) {
          countBadge.textContent = '🆘 5개 모두 체크 · 당장 진료 요망!';
          countBadge.classList.add('active', 'is-tier-5');
          if (diagnosisBox) {
            diagnosisBox.style.display = 'flex';
            diagnosisBox.classList.add('tier-5');
          }
          if (docCommentPill) docCommentPill.textContent = '5개 모두 체크 · 100% 긴급';
          if (docCommentBarFill) docCommentBarFill.style.width = '100%';
          if (docCommentTitle) docCommentTitle.textContent = '“세심한 1:1 진맥 및 진료 상담을 권장합니다”';
          if (docCommentDesc) docCommentDesc.textContent = '체크하신 5가지 주요 항목이 모두 확인되었습니다. 현재 증상과 체질, 생활습관을 종합적으로 점검하기 위해 안정위 대표원장과의 1:1 진맥 및 진료 상담을 받아보시길 권장합니다.';
          if (justChecked) {
            window.triggerUrgent5CheckAlert();
          }
        }
        ctaBtnLabel.textContent = '${page.meta.ctaText}';
      }

      updateChecklistState(false);

      checkItems.forEach(item => {
        const input = item.querySelector('.empathy-check-input');
        item.addEventListener('click', (e) => {
          e.preventDefault();
          input.checked = !input.checked;
          item.classList.toggle('checked', input.checked);
          updateChecklistState(input.checked);
        });
      });

      window.openConsultModal = function() {
        const checked = getCheckedSymptoms();
        const summaryEl = document.getElementById('modal-checked-summary');
        const memoEl = document.getElementById('modal-user-memo');
        const consultFormEl = document.getElementById('detail-consult-form');
        const successCardEl = document.getElementById('consult-success-card');
        const feedbackEl = document.getElementById('consult-form-feedback');
        if (checked.length > 0) {
          summaryEl.innerHTML = '<strong>✓ 체크하신 일상 불편감 항목:</strong><br>• ' + checked.join('<br>• ');
          if (memoEl) memoEl.value = '[체크 증상] ' + checked.join(' / ');
        } else {
          summaryEl.innerHTML = '체크하신 항목이 없습니다. 네이버 예약·카톡 1줄·직통 전화를 바로 이용하거나 아래 간편 콜백을 남겨주세요.';
        }
        if (consultFormEl) consultFormEl.hidden = false;
        if (successCardEl) successCardEl.hidden = true;
        if (feedbackEl) {
          feedbackEl.hidden = true;
          feedbackEl.textContent = '';
        }
        document.getElementById('consult-modal').classList.add('open');
      };

      const consultForm = document.getElementById('detail-consult-form');
      const consultSuccessCard = document.getElementById('consult-success-card');
      const consultFeedbackEl = document.getElementById('consult-form-feedback');
      const consultResetBtn = document.getElementById('consult-reset-btn');
      if (consultResetBtn && consultForm && consultSuccessCard) {
        consultResetBtn.addEventListener('click', () => {
          consultSuccessCard.hidden = true;
          consultForm.hidden = false;
          if (consultFeedbackEl) {
            consultFeedbackEl.hidden = true;
            consultFeedbackEl.textContent = '';
          }
        });
      }
      if (consultForm) {
        consultForm.addEventListener('submit', async (e) => {
          e.preventDefault();
          const nameInput = document.getElementById('modal-user-name');
          const phoneInput = document.getElementById('modal-user-phone');
          const memoInput = document.getElementById('modal-user-memo');
          const submitBtn = document.getElementById('detail-consult-submit-btn');
          const name = (nameInput ? nameInput.value : '').trim();
          const phone = (phoneInput ? phoneInput.value : '').trim();
          const memo = (memoInput ? memoInput.value : '').trim();
          const checked = getCheckedSymptoms();

          if (!name || !phone) {
            if (consultFeedbackEl) {
              consultFeedbackEl.textContent = '예약자 성함과 연락처를 모두 입력해 주세요.';
              consultFeedbackEl.hidden = false;
            }
            return;
          }

          const digits = phone.replace(/\D/g, '');
          const secretPassword = digits.length >= 4 ? digits.slice(-4) : '0000';
          const partId = (activeBaData && activeBaData.part) ? activeBaData.part : 'prostate';
          const payload = {
            partId,
            name,
            phone,
            isSecret: true,
            secretPassword,
            title: ${JSON.stringify('[빠른예약/상담] ' + (page.meta.title || '') + ' — ')} + name,
            content: [
              ${JSON.stringify('• 희망 클리닉: ' + (page.meta.title || '') + ' (' + (page.meta.reserveProgram || '') + ')')},
              '• 연락처: ' + phone,
              '• 체크 증상: ' + (checked.length ? checked.join(', ') : '없음'),
              '• 상담 메모: ' + (memo || '없음'),
              '• 접수 페이지: ' + PAGE_FILE + ' (' + window.location.pathname + ')'
            ].join('\\n')
          };

          if (consultFeedbackEl) {
            consultFeedbackEl.hidden = true;
            consultFeedbackEl.textContent = '';
          }
          const origBtnText = submitBtn ? submitBtn.textContent : '📝 간편 콜백 접수하기';
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = '원장실 접수 중...';
          }

          try {
            const headers = { 'Content-Type': 'application/json' };
            try {
              const tok = localStorage.getItem('bareun_member_token_v5');
              if (tok) headers['X-Bareun-Token'] = tok;
            } catch (_) {}
            const res = await fetch('/wp-json/bareun/v1/qna', {
              method: 'POST',
              headers,
              credentials: 'same-origin',
              body: JSON.stringify(payload)
            });
            let data = null;
            try { data = await res.json(); } catch (_) {}
            if (res.ok && data && data.ok) {
              consultForm.reset();
              consultForm.hidden = true;
              if (consultSuccessCard) consultSuccessCard.hidden = false;
            } else {
              if (consultFeedbackEl) {
                consultFeedbackEl.textContent = (data && data.message) || '접수 처리 중 문제가 발생했습니다. 위 네이버 예약·카톡 1줄·전화(010-5631-1275)로 바로 연결하실 수 있습니다.';
                consultFeedbackEl.hidden = false;
              }
            }
          } catch (_) {
            if (consultFeedbackEl) {
              consultFeedbackEl.textContent = '네트워크 연결이 불안정합니다. 위 네이버 예약·카톡 1줄·전화(010-5631-1275)로 바로 연결해 주세요.';
              consultFeedbackEl.hidden = false;
            }
          } finally {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = origBtnText;
            }
          }
        });
      }

      // ====================================================================
      // 2. HORIZONTAL SMOOTH PASSERELLA RUNWAY ENGINE (MANUAL SCROLL ONLY)
      // ====================================================================
      const wrapper = document.getElementById('project-details-items-wrapper');
      const moveContainer = document.getElementById('project-details-items-move-container');
      const progressBar = document.getElementById('scroll-indicator-bar');
      const plates = Array.from(document.querySelectorAll('.project-details-item, #project-details-preview'));

      // 수정사항 1: 모든 카드에 아주 작게 일련번호(01, 02, 03...) 배지가 빠짐없이 들어가도록 보장
      plates.forEach((pl, idx) => {
        const numStr = (idx + 1) < 10 ? '0' + (idx + 1) : '' + (idx + 1);
        let badge = pl.querySelector(':scope > .tiny-card-num-badge');
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'tiny-card-num-badge';
          pl.insertBefore(badge, pl.firstChild);
        }
        badge.textContent = numStr;
      });

      let targetX = 0, currentX = 0, maxScrollX = 0;
      let isDragging = false, startDragX = 0, startTargetX = 0;
      let isTouchActive = false, touchLastX = 0, touchLastY = 0, touchLastTime = 0, touchInertiaVelX = 0;
      let lastDetailInteractMs = 0;

      function updateBounds() {
        maxScrollX = Math.max(0, moveContainer.scrollWidth - wrapper.clientWidth);
        targetX = Math.max(0, Math.min(targetX, maxScrollX));
      }

      window.addEventListener('resize', updateBounds);
      window.addEventListener('load', updateBounds);
      setTimeout(updateBounds, 200);
      setTimeout(updateBounds, 700);

      let lastLightboxWheelMs = 0;
      window.addEventListener('wheel', (e) => {
        const lbEl = document.getElementById('plate-lightbox');
        if (lbEl && lbEl.classList.contains('open')) {
          if (lbEl.classList.contains('has-gallery') && typeof window.stepCleanLightbox === 'function') {
            const nowW = performance.now();
            const deltaW = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
            if (Math.abs(deltaW) > 12 && nowW - lastLightboxWheelMs > 280) {
              lastLightboxWheelMs = nowW;
              window.stepCleanLightbox(deltaW > 0 ? 1 : -1);
            }
          }
          return;
        }
        if (window.innerWidth <= 1024) return;
        const metaEl = e.target.closest && e.target.closest('#project-details-meta');
        if (metaEl && metaEl.scrollHeight > metaEl.clientHeight + 4) {
          const atTop = metaEl.scrollTop <= 2 && e.deltaY < 0;
          const atBottom = (metaEl.scrollTop + metaEl.clientHeight >= metaEl.scrollHeight - 4) && e.deltaY > 0;
          if (!atTop && !atBottom) return;
        }
        lastDetailInteractMs = performance.now();
        updateBounds();
        touchInertiaVelX = 0;
        const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        targetX = Math.max(0, Math.min(maxScrollX, targetX + delta * 1.15));
      }, { passive: true });

      wrapper.addEventListener('pointerdown', (e) => {
        if (window.innerWidth <= 1024) return;
        if (e.pointerType === 'touch' || e.target.closest('button, a, video, .concierge-video-frame, .editorial-text-zone, .father-letter-box, #detail-daddy-intro-overlay, #gjd-panorama-viewport, #gjd-pano-thumbs-bar, #diet-our-3d-body-stage')) return;
        lastDetailInteractMs = performance.now();
        isDragging = true;
        touchInertiaVelX = 0;
        startDragX = e.clientX;
        startTargetX = targetX;
        wrapper.setPointerCapture(e.pointerId);
      });

      wrapper.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        lastDetailInteractMs = performance.now();
        targetX = Math.max(0, Math.min(maxScrollX, startTargetX + (startDragX - e.clientX) * 1.35));
      });

      wrapper.addEventListener('pointerup', () => { isDragging = false; });
      wrapper.addEventListener('pointercancel', () => { isDragging = false; });

      // Unified Mobile Touch-Swipe (Calm 1-Card-Per-Swipe Step & Magnetic Centering)
      let touchStartTargetX = 0;
      let touchStartPlateIdx = 0;
      let touchAccumDelta = 0;

      function getClosestPlateIndex(xVal) {
        const vc = xVal + wrapper.clientWidth * 0.5;
        let cIdx = 0, minD = Infinity;
        plates.forEach((pl, i) => {
          const d = Math.abs((pl.offsetLeft + pl.offsetWidth * 0.5) - vc);
          if (d < minD) { minD = d; cIdx = i; }
        });
        return cIdx;
      }

      window.addEventListener('touchstart', (e) => {
        if (window.innerWidth <= 1024) return;
        if (!e.touches || !e.touches.length) return;
        if (e.target.closest && e.target.closest('#plate-lightbox, .consult-modal-card, .ba-modal-card, #detail-daddy-intro-overlay, #gjd-panorama-viewport, #gjd-pano-thumbs-bar, #diet-our-3d-body-stage')) return;
        updateBounds();
        isTouchActive = true;
        lastDetailInteractMs = performance.now();
        touchInertiaVelX = 0;
        touchAccumDelta = 0;
        touchStartTargetX = targetX;
        touchStartPlateIdx = getClosestPlateIndex(currentX);
        touchLastX = e.touches[0].clientX;
        touchLastY = e.touches[0].clientY;
        touchLastTime = performance.now();
      }, { passive: true });

      window.addEventListener('touchmove', (e) => {
        if (!isTouchActive || !e.touches || !e.touches.length) return;
        if (e.target.closest && e.target.closest('#plate-lightbox, .consult-modal-card, .ba-modal-card, #gjd-panorama-viewport, #gjd-pano-thumbs-bar, #diet-our-3d-body-stage')) return;
        const now = performance.now();
        lastDetailInteractMs = now;
        const curX = e.touches[0].clientX;
        const curY = e.touches[0].clientY;
        const dx = touchLastX - curX;
        const dy = touchLastY - curY;
        touchLastX = curX;
        touchLastY = curY;
        const dtSec = Math.max(0.008, Math.min(0.1, (now - touchLastTime) * 0.001));
        touchLastTime = now;

        // If touching inside #project-details-meta and scrolling vertically while meta still has scroll room, let meta scroll first
        const metaEl = e.target.closest && e.target.closest('#project-details-meta');
        if (metaEl && Math.abs(dy) > Math.abs(dx) && metaEl.scrollHeight > metaEl.clientHeight + 4) {
          const canScrollDown = dy > 0 && (metaEl.scrollTop + metaEl.clientHeight < metaEl.scrollHeight - 4);
          const canScrollUp = dy < 0 && (metaEl.scrollTop > 4);
          if (canScrollDown || canScrollUp) return;
        }

        updateBounds();
        const dominantDelta = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
        touchAccumDelta += dominantDelta;
        const stepX = dominantDelta * 0.55;
        const maxOneCardSpan = Math.max(280, wrapper.clientWidth * 0.92);
        const minSwipeX = Math.max(0, touchStartTargetX - maxOneCardSpan);
        const maxSwipeX = Math.min(maxScrollX, touchStartTargetX + maxOneCardSpan);
        targetX = Math.max(minSwipeX, Math.min(maxSwipeX, targetX + stepX));
        const instVelX = stepX / dtSec;
        touchInertiaVelX = touchInertiaVelX * 0.5 + Math.max(-320, Math.min(320, instVelX)) * 0.5;
      }, { passive: true });

      const endTouchRunway = () => {
        if (!isTouchActive) return;
        isTouchActive = false;
        touchInertiaVelX = 0;
        lastDetailInteractMs = performance.now();
        // On mobile/tablet, snap cleanly to the current or next/prev 1 card so content never flies past!
        if (window.innerWidth <= 1024 && Math.abs(touchAccumDelta) > 12) {
          const stepDir = touchAccumDelta > 26 ? 1 : (touchAccumDelta < -26 ? -1 : 0);
          const nextIdx = Math.max(0, Math.min(plates.length - 1, touchStartPlateIdx + stepDir));
          window.jumpToPlate(nextIdx);
        }
      };
      window.addEventListener('touchend', endTouchRunway, { passive: true });
      window.addEventListener('touchcancel', endTouchRunway, { passive: true });

      window.addEventListener('keydown', (e) => {
        const lbEl = document.getElementById('plate-lightbox');
        if (lbEl && lbEl.classList.contains('open')) {
          if (e.key === 'Escape') {
            if (typeof window.closeCleanLightbox === 'function') window.closeCleanLightbox();
            return;
          }
          if (lbEl.classList.contains('has-gallery') && typeof window.stepCleanLightbox === 'function') {
            if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === 'ArrowDown' || e.key === ' ') {
              e.preventDefault();
              window.stepCleanLightbox(1);
              return;
            } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'ArrowUp') {
              e.preventDefault();
              window.stepCleanLightbox(-1);
              return;
            }
          }
          return;
        }
        lastDetailInteractMs = performance.now();
        updateBounds();
        if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === 'ArrowDown') targetX = Math.min(maxScrollX, targetX + window.innerWidth * 0.45);
        else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'ArrowUp') targetX = Math.max(0, targetX - window.innerWidth * 0.45);
      });

      window.jumpToPlate = function(index) {
        lastDetailInteractMs = performance.now();
        const plate = plates[index];
        if (!plate) return;
        if (window.innerWidth <= 1024) {
          plate.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        updateBounds();
        touchInertiaVelX = 0;
        const centerOffset = plate.offsetLeft - (wrapper.clientWidth - plate.offsetWidth) * 0.5;
        targetX = Math.max(0, Math.min(maxScrollX, centerOffset));
      };

      window.toggleDietTeleVideo = function(el) {
        const frame = el.closest ? el.closest('.concierge-video-frame') : document.querySelector('.concierge-video-frame');
        const vid = frame ? frame.querySelector('video') : document.getElementById('diet-tele-video-el');
        if (!vid) return;
        if (vid.paused) {
          vid.muted = false;
          vid.play().catch(function() {
            vid.muted = true;
            vid.play().catch(function() {});
          });
        } else {
          vid.pause();
        }
      };

      // Tap / Click on any story card (.project-details-item) to advance to the next story card
      (function enablePlateTapAdvance() {
        let lastPlateTapMs = 0;
        plates.forEach((plate, idx) => {
          if (plate.id === 'project-details-preview') return;
          plate.style.cursor = 'pointer';
          plate.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) return;
            if (e.target.closest('button, a, video, .concierge-video-frame, .editorial-text-zone, .father-letter-box')) return;
            if (Math.abs(touchAccumDelta) > 14) return;
            const now = performance.now();
            if (now - lastPlateTapMs < 260) return;
            lastPlateTapMs = now;
            lastDetailInteractMs = now;
            const activeIdx = getClosestPlateIndex(currentX);
            const nextIdx = idx > activeIdx ? idx : Math.min(plates.length - 1, activeIdx + 1);
            window.jumpToPlate(nextIdx);
          });
        });
      })();

      // ====================================================================
      // 3. MULTI-FRAME VIDEO-LIKE MOTION STAGE & 60FPS FX CANVAS ENGINE
      // ====================================================================
      const motionStages = Array.from(document.querySelectorAll('.motion-video-stage')).map((stageEl) => {
        const frames = (stageEl.dataset.frames || '').split('|').filter(Boolean);
        const duration = parseFloat(stageEl.dataset.duration || '6.0');
        const layerA = stageEl.querySelector('.frame-layer-a');
        const layerB = stageEl.querySelector('.frame-layer-b');
        const progFill = stageEl.querySelector('.motion-progress-fill');
        const fxCanvas = stageEl.querySelector('.plate-fx-canvas');
        const fxType = fxCanvas ? fxCanvas.dataset.fx : 'sunlight-bokeh';

        // Preload frames
        frames.forEach(src => { const img = new Image(); img.src = src; });

        return {
          stageEl, frames, duration, layerA, layerB, progFill, fxCanvas,
          fxCtx: fxCanvas ? fxCanvas.getContext('2d') : null,
          fxType,
          currIdx: 0,
          activeLayer: 'A',
          elapsed: 0
        };
      });

      function resizeFxCanvases() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        motionStages.forEach(ms => {
          if (!ms.fxCanvas || !ms.fxCtx) return;
          const r = ms.stageEl.getBoundingClientRect();
          if (r.width > 0 && r.height > 0) {
            ms.logicalW = r.width;
            ms.logicalH = r.height;
            ms.dpr = dpr;
            ms.fxCanvas.width = Math.round(r.width * dpr);
            ms.fxCanvas.height = Math.round(r.height * dpr);
            ms.fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          }
        });
      }
      window.addEventListener('resize', resizeFxCanvases);
      setTimeout(resizeFxCanvases, 120);
      setTimeout(resizeFxCanvases, 600);

      // Interactive 3D Pointer Parallax for Director 9 Examination Motion Cards
      document.querySelectorAll('.project-details-item.is-director-exam-plate').forEach(plateEl => {
        plateEl.addEventListener('pointermove', (e) => {
          const r = plateEl.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) return;
          const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
          plateEl.style.setProperty('--exam-mx', (nx * -8).toFixed(1) + 'px');
          plateEl.style.setProperty('--exam-my', (ny * -6).toFixed(1) + 'px');
        });
        plateEl.addEventListener('pointerleave', () => {
          plateEl.style.setProperty('--exam-mx', '0px');
          plateEl.style.setProperty('--exam-my', '0px');
        });
      });

      window.stepPlateFrame = function(btn) {
        const stageEl = btn.closest('.plate-media-inner')?.querySelector('.motion-video-stage');
        const ms = motionStages.find(m => m.stageEl === stageEl);
        if (!ms || ms.frames.length < 2) return;
        ms.currIdx = (ms.currIdx + 1) % ms.frames.length;
        ms.elapsed = (ms.currIdx / ms.frames.length) * ms.duration;
        applyStageFrame(ms, ms.currIdx);
      };

      window.switchPlateThumb = function(e, btn, isAuto) {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        const dock = btn.closest('.plate-thumb-dock');
        if (dock) {
          dock.querySelectorAll('.plate-thumb-btn').forEach(b => b.classList.toggle('active', b === btn));
        }
        const plate = btn.closest('.project-details-item');
        if (!plate) return;
        if (!isAuto) plate.dataset.manualThumb = '1';
        const mode = btn.dataset.mode;
        const imgSrc = btn.dataset.img;
        const fit = btn.dataset.fit || 'cover';

        if (mode === 'motion') {
          const stageEl = plate.querySelector('.motion-video-stage');
          const ms = motionStages.find(m => m.stageEl === stageEl);
          const tIdx = parseInt(btn.dataset.idx || '0', 10);
          if (ms && tIdx >= 0 && tIdx < ms.frames.length) {
            ms.currIdx = tIdx;
            ms.elapsed = (tIdx / ms.frames.length) * ms.duration;
            applyStageFrame(ms, tIdx);
          }
          return;
        }

        const mediaImg = plate.querySelector('img.lusion-clean-media');
        if (mediaImg && imgSrc) {
          mediaImg.style.opacity = '0.35';
          setTimeout(() => {
            mediaImg.src = imgSrc;
            mediaImg.classList.toggle('is-contain-fit', fit === 'contain');
            plate.classList.toggle('has-contain-media', fit === 'contain');
            mediaImg.style.opacity = '1';
          }, 80);
        }
      };

      // Preload all clean-image thumbnails & gently auto-cycle active clean plate thumbnails unless manually selected
      document.querySelectorAll('.plate-thumb-btn[data-img]').forEach(b => {
        const im = new Image();
        im.src = b.dataset.img;
      });

      setInterval(() => {
        const activePlate = document.querySelector('.project-details-item.is-clean-plate.is-active-plate');
        if (!activePlate || activePlate.dataset.manualThumb === '1') return;
        const btns = Array.from(activePlate.querySelectorAll('.plate-thumb-btn[data-mode="clean"]'));
        if (btns.length < 2) return;
        const currIdx = btns.findIndex(b => b.classList.contains('active'));
        const nextBtn = btns[(currIdx + 1) % btns.length];
        if (nextBtn) window.switchPlateThumb(null, nextBtn, true);
      }, 4500);

      // ====================================================================
      // 3B. INTERACTIVE FULLSCREEN GALLERY LIGHTBOX ENGINE (WITH PREV/NEXT)
      // ====================================================================
      let lightboxGallery = [];
      let lightboxCurrIdx = 0;

      function renderLightboxState() {
        const lbEl = document.getElementById('plate-lightbox');
        const lbImg = document.getElementById('lightbox-img');
        if (!lbEl || !lbImg) return;

        const hasGallery = Array.isArray(lightboxGallery) && lightboxGallery.length > 1;
        lbEl.classList.toggle('has-gallery', hasGallery);

        if (!lightboxGallery.length) return;
        lightboxCurrIdx = ((lightboxCurrIdx % lightboxGallery.length) + lightboxGallery.length) % lightboxGallery.length;
        const item = lightboxGallery[lightboxCurrIdx];
        if (!item || !item.src) return;

        lbImg.style.opacity = '0.38';
        lbImg.src = item.src;
        setTimeout(() => { lbImg.style.opacity = '1'; }, 40);

        // Preload adjacent gallery images for instant next/prev transition
        if (hasGallery) {
          const nextItem = lightboxGallery[(lightboxCurrIdx + 1) % lightboxGallery.length];
          const prevItem = lightboxGallery[(lightboxCurrIdx - 1 + lightboxGallery.length) % lightboxGallery.length];
          if (nextItem && nextItem.src) { const im1 = new Image(); im1.src = nextItem.src; }
          if (prevItem && prevItem.src) { const im2 = new Image(); im2.src = prevItem.src; }
        }

        const counterBadge = document.getElementById('lightbox-counter-badge');
        const titleText = document.getElementById('lightbox-title-text');
        const capTitle = document.getElementById('lightbox-caption-title');
        const capDesc = document.getElementById('lightbox-caption-desc');
        const dotsStrip = document.getElementById('lightbox-dots-strip');

        const n = lightboxCurrIdx + 1;
        const total = lightboxGallery.length;
        const numPad = (n < 10 ? '0' + n : '' + n) + ' / ' + (total < 10 ? '0' + total : '' + total);
        if (counterBadge) counterBadge.textContent = numPad;
        if (titleText) {
          titleText.textContent = (item.tag ? '[' + item.tag + '] ' : '') + (item.title || '확대 이미지 보기');
        }
        if (capTitle) capTitle.textContent = (item.code ? item.code + ' · ' : '') + (item.title || '');
        if (capDesc) capDesc.textContent = item.desc || '좌우 화살표(◀ ▶) 버튼 또는 이미지를 클릭하시면 다음 이미지로 넘어갑니다.';

        if (dotsStrip && hasGallery) {
          const chips = Array.from(dotsStrip.querySelectorAll('.lightbox-page-chip'));
          if (chips.length !== lightboxGallery.length) {
            dotsStrip.innerHTML = lightboxGallery.map((g, gIdx) => {
              const label = g.short || ((gIdx + 1 < 10 ? '0' + (gIdx + 1) : '' + (gIdx + 1)) + 'P');
              return '<button type="button" class="lightbox-page-chip' + (gIdx === lightboxCurrIdx ? ' active' : '') + '" onclick="event.stopPropagation(); window.jumpCleanLightbox(' + gIdx + ')">' + label + '</button>';
            }).join('');
          } else {
            chips.forEach((ch, cIdx) => ch.classList.toggle('active', cIdx === lightboxCurrIdx));
          }
          const activeChip = dotsStrip.querySelector('.lightbox-page-chip.active');
          if (activeChip) {
            const scrollLeft = activeChip.offsetLeft - (dotsStrip.clientWidth - activeChip.offsetWidth) * 0.5;
            dotsStrip.scrollTo({ left: Math.max(0, scrollLeft), behavior: 'smooth' });
          }
        }

        if (item.isGjdPanorama && typeof window.selectGjdPanorama === 'function') {
          window.selectGjdPanorama(lightboxCurrIdx, true);
        }
      }

      window.openCleanLightbox = function(src, customGallery, startIndex) {
        if (!src && (!customGallery || !customGallery.length)) return;
        const lbEl = document.getElementById('plate-lightbox');
        if (!lbEl) return;

        if (Array.isArray(customGallery) && customGallery.length > 0) {
          lightboxGallery = customGallery;
          lightboxCurrIdx = typeof startIndex === 'number' ? startIndex : 0;
        } else {
          // Auto-detect if src belongs to Card 06 Panorama Archive
          const panoSlides = Array.from(document.querySelectorAll('#gjd-panorama-track .gjd-pano-slide'));
          const cleanFile = String(src || '').split('?')[0].split('/').pop();
          let matchedPanoIdx = -1;
          if (panoSlides.length > 0 && cleanFile) {
            matchedPanoIdx = panoSlides.findIndex(sl => {
              const sImg = sl.getAttribute('data-img') || '';
              return sImg.endsWith(cleanFile);
            });
          }
          if (matchedPanoIdx >= 0 && typeof window.getGjdPanoramaGalleryList === 'function') {
            lightboxGallery = window.getGjdPanoramaGalleryList();
            lightboxCurrIdx = matchedPanoIdx;
          } else {
            lightboxGallery = [{ src: src, title: '원본 확대 이미지', desc: '' }];
            lightboxCurrIdx = 0;
          }
        }

        renderLightboxState();
        lbEl.classList.add('open');
      };

      window.stepCleanLightbox = function(dir) {
        if (!lightboxGallery || lightboxGallery.length < 2) return;
        lightboxCurrIdx = ((lightboxCurrIdx + (dir || 1)) % lightboxGallery.length + lightboxGallery.length) % lightboxGallery.length;
        renderLightboxState();
      };

      window.jumpCleanLightbox = function(idx) {
        if (!lightboxGallery || !lightboxGallery.length) return;
        lightboxCurrIdx = ((idx % lightboxGallery.length) + lightboxGallery.length) % lightboxGallery.length;
        renderLightboxState();
      };

      window.handleLightboxImgClick = function() {
        if (lightboxGallery && lightboxGallery.length > 1) {
          window.stepCleanLightbox(1);
        }
      };

      window.closeCleanLightbox = function() {
        const lbEl = document.getElementById('plate-lightbox');
        if (lbEl) lbEl.classList.remove('open');
      };

      // Touch swipe left/right inside #plate-lightbox to view next/prev image
      (function initLightboxTouchSwipe() {
        const lbEl = document.getElementById('plate-lightbox');
        if (!lbEl) return;
        let lbTouchStartX = 0;
        let lbTouchStartY = 0;
        let lbTracking = false;
        lbEl.addEventListener('touchstart', (e) => {
          if (!lbEl.classList.contains('open') || !e.touches || !e.touches.length) return;
          if (e.target.closest && e.target.closest('.lightbox-dots-strip')) return;
          lbTracking = true;
          lbTouchStartX = e.touches[0].clientX;
          lbTouchStartY = e.touches[0].clientY;
        }, { passive: true });
        lbEl.addEventListener('touchend', (e) => {
          if (!lbTracking || !e.changedTouches || !e.changedTouches.length) return;
          lbTracking = false;
          const dx = lbTouchStartX - e.changedTouches[0].clientX;
          const dy = lbTouchStartY - e.changedTouches[0].clientY;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
            window.stepCleanLightbox(dx > 0 ? 1 : -1);
          }
        }, { passive: true });
      })();

      window.openLightboxFromPlate = function(btn) {
        const stageEl = btn.closest('.plate-media-inner')?.querySelector('.motion-video-stage');
        const ms = motionStages.find(m => m.stageEl === stageEl);
        if (ms && ms.frames && ms.frames.length > 1) {
          const gList = ms.frames.map((fSrc, fIdx) => ({
            src: fSrc,
            code: 'SCENE 0' + (fIdx + 1),
            short: '0' + (fIdx + 1) + ' 장면',
            title: '장면 0' + (fIdx + 1) + ' 확대 보기',
            desc: '좌우 화살표(◀ ▶) 또는 이미지를 클릭하면 다음 장면으로 이동합니다.'
          }));
          window.openCleanLightbox(ms.frames[ms.currIdx], gList, ms.currIdx);
          return;
        }
        const src = ms ? ms.frames[ms.currIdx] : '';
        if (src) window.openCleanLightbox(src);
      };

      function applyStageFrame(ms, nextIdx) {
        const url = ms.frames[nextIdx];
        if (ms.activeLayer === 'A') {
          ms.layerB.style.backgroundImage = "url('" + url + "')";
          ms.layerB.style.opacity = '1';
          ms.layerA.style.opacity = '0';
          ms.activeLayer = 'B';
        } else {
          ms.layerA.style.backgroundImage = "url('" + url + "')";
          ms.layerA.style.opacity = '1';
          ms.layerB.style.opacity = '0';
          ms.activeLayer = 'A';
        }
        const plate = ms.stageEl.closest('.project-details-item');
        if (plate) {
          plate.querySelectorAll('.plate-thumb-btn[data-mode="motion"]').forEach((b, bIdx) => {
            b.classList.toggle('active', bIdx === nextIdx);
          });
        }
      }

      function drawPlateMotionFx(ms, timeSec, cycleNorm) {
        const ctx = ms.fxCtx;
        const w = ms.logicalW || (ms.fxCanvas ? ms.fxCanvas.width : 0);
        const h = ms.logicalH || (ms.fxCanvas ? ms.fxCanvas.height : 0);
        if (!ctx || w <= 0 || h <= 0) return;

        ctx.clearRect(0, 0, w, h);
        const type = ms.fxType;

        if (type === 'spine-pain-scan') {
          // Animated bending red spine curve + 7 sequential pain nodes
          const joints = [
            { name: '목', x: w * 0.52, y: h * 0.24 },
            { name: '어깨', x: w * 0.48, y: h * 0.31 },
            { name: '팔', x: w * 0.43, y: h * 0.43 },
            { name: '척추', x: w * 0.51, y: h * 0.39 },
            { name: '허리', x: w * 0.49, y: h * 0.50 },
            { name: '다리', x: w * 0.48, y: h * 0.69 },
            { name: '발', x: w * 0.49, y: h * 0.86 }
          ];
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.78)';
          ctx.lineWidth = 3;
          joints.slice(0, 5).forEach((j, i) => {
            const ox = Math.sin(timeSec * 3 + i) * 6 * cycleNorm;
            if (i === 0) ctx.moveTo(j.x + ox, j.y);
            else ctx.lineTo(j.x + ox, j.y);
          });
          ctx.stroke();

          joints.forEach((j, idx) => {
            const threshold = idx / joints.length;
            if (cycleNorm < threshold * 0.85) return;
            const pulse = 7 + Math.sin(timeSec * 5 + idx) * 3;
            ctx.beginPath();
            ctx.arc(j.x, j.y, pulse * 1.9, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(239, 68, 68, 0.24)';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(j.x, j.y, pulse, 0, Math.PI * 2);
            ctx.strokeStyle = '#F87171';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '700 11px Pretendard, sans-serif';
            ctx.fillText(j.name, j.x + 12, j.y + 4);
          });
        } else if (type === 'manse-emerald') {
          // Straight emerald spine + 7 recovered green nodes + rising joy particles
          const joints = [
            { name: '목', x: w * 0.53, y: h * 0.22 },
            { name: '어깨', x: w * 0.49, y: h * 0.26 },
            { name: '팔', x: w * 0.45, y: h * 0.16 },
            { name: '척추', x: w * 0.53, y: h * 0.36 },
            { name: '허리', x: w * 0.53, y: h * 0.48 },
            { name: '다리', x: w * 0.51, y: h * 0.70 },
            { name: '발', x: w * 0.52, y: h * 0.88 }
          ];
          ctx.beginPath();
          ctx.moveTo(w * 0.53, h * 0.21);
          ctx.lineTo(w * 0.53, h * 0.52);
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.85)';
          ctx.lineWidth = 3.5;
          ctx.stroke();

          joints.forEach((j, idx) => {
            if (cycleNorm < (idx / joints.length) * 0.8) return;
            const r = 7 + Math.sin(timeSec * 4.5 + idx) * 2.5;
            ctx.beginPath();
            ctx.arc(j.x, j.y, r * 2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(16, 185, 129, 0.26)';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(j.x, j.y, r, 0, Math.PI * 2);
            ctx.strokeStyle = '#6EE7B7';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.fillStyle = '#A7F3D0';
            ctx.font = '700 11px Pretendard, sans-serif';
            ctx.fillText(j.name + ' 회복', j.x + 12, j.y + 4);
          });
        } else if (type === 'growth-starlight') {
          // Upward height scale ruler + twinkling golden stars after growth
          const rulerX = w * 0.34;
          const topY = h * (0.48 - cycleNorm * 0.24);
          ctx.strokeStyle = 'rgba(253, 230, 138, 0.75)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(rulerX, h * 0.65);
          ctx.lineTo(rulerX, topY);
          ctx.stroke();
          ctx.fillStyle = '#FDE68A';
          ctx.font = '800 13px Pretendard, sans-serif';
          ctx.fillText('▲ 성장기 골격 발달 · 맞춤형 한방 성장관리', rulerX - 28, topY - 10);

          if (cycleNorm > 0.55) {
            const starAlpha = Math.min(1, (cycleNorm - 0.55) / 0.35);
            for (let i = 0; i < 10; i++) {
              const sx = w * (0.38 + (i % 5) * 0.06 + Math.sin(i * 2.1) * 0.03);
              const sy = h * (0.14 + Math.floor(i / 5) * 0.14 + Math.cos(i * 1.7) * 0.04);
              const sr = (5 + (i % 3) * 3) * (0.6 + 0.4 * Math.sin(timeSec * 5 + i));
              ctx.save();
              ctx.translate(sx, sy);
              ctx.fillStyle = 'rgba(253, 230, 138, ' + (starAlpha * 0.9).toFixed(2) + ')';
              ctx.beginPath();
              ctx.moveTo(0, -sr);
              ctx.quadraticCurveTo(0, 0, sr, 0);
              ctx.quadraticCurveTo(0, 0, 0, sr);
              ctx.quadraticCurveTo(0, 0, -sr, 0);
              ctx.quadraticCurveTo(0, 0, 0, -sr);
              ctx.fill();
              ctx.restore();
            }
          }
        } else if (type === 'ultrasound-beam' || type === 'chuna-laser-grid' || type === 'follicle-laser') {
          // Scanning medical laser beam + live telemetry wave
          const scanY = h * (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(timeSec * 1.8)));
          const grad = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 24);
          grad.addColorStop(0, 'rgba(16, 185, 129, 0)');
          grad.addColorStop(0.5, 'rgba(110, 231, 183, 0.45)');
          grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(w * 0.12, scanY - 24, w * 0.76, 48);

          ctx.strokeStyle = 'rgba(110, 231, 183, 0.7)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(w * 0.28, h * 0.24, w * 0.44, h * 0.46);
        } else if (type === 'thermal-cooling') {
          // Downward cooling cyan water-wave replacing red heat aura
          const coolY = h * cycleNorm;
          const grad = ctx.createLinearGradient(0, coolY - 40, 0, coolY + 40);
          grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
          grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.42)');
          grad.addColorStop(1, 'rgba(239, 68, 68, 0.18)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, coolY - 40, w, 80);
          ctx.fillStyle = '#BAE6FD';
          ctx.font = '800 13px Pretendard, sans-serif';
          ctx.fillText('❄️ 수승화강 두피 청열 · 학술 검증 모근 보호', 26, 76);
        } else if (type === 'muscle-diet-core-fx') {
          // CARD 01 (Diet): 근육다이어트 — 운동 없이 근육량 ▲ 상승 · 뱃살지방 ▼ 분해 모션
          const wx = w * 0.52, wy = h * 0.54;
          ctx.save();
          // Scanning metabolic laser wave across the abdomen
          const scanY = h * (0.28 + 0.42 * (0.5 + 0.5 * Math.sin(timeSec * 2.1)));
          const scanGrad = ctx.createLinearGradient(0, scanY - 28, 0, scanY + 28);
          scanGrad.addColorStop(0, 'rgba(217, 119, 6, 0)');
          scanGrad.addColorStop(0.5, 'rgba(251, 191, 36, 0.34)');
          scanGrad.addColorStop(1, 'rgba(217, 119, 6, 0)');
          ctx.fillStyle = scanGrad;
          ctx.fillRect(w * 0.16, scanY - 28, w * 0.68, 56);

          // Concentric abdominal lipolysis & muscle activation rings
          for (let r = 0; r < 3; r++) {
            const p = (timeSec * 0.85 + r * 0.33) % 1;
            ctx.beginPath();
            ctx.arc(wx, wy, 18 + p * 74, 0, Math.PI * 2);
            ctx.strokeStyle = r % 2 === 0
              ? 'rgba(251, 191, 36, ' + ((1 - p) * 0.68).toFixed(2) + ')'
              : 'rgba(52, 211, 153, ' + ((1 - p) * 0.58).toFixed(2) + ')';
            ctx.lineWidth = 2.2;
            ctx.stroke();
          }

          // Floating metabolic lipolysis sparks rising upward
          for (let s = 0; s < 10; s++) {
            const sp = (timeSec * 0.72 + s * 0.19) % 1;
            const sx = wx + Math.sin(s * 2.1 + timeSec * 1.4) * (w * 0.22);
            const sy = wy + 44 - sp * 110;
            ctx.beginPath();
            ctx.arc(sx, sy, 2.2 + (1 - sp) * 2.4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(253, 224, 71, ' + ((1 - sp) * 0.82).toFixed(2) + ')';
            ctx.fill();
          }
          ctx.restore();
        } else if (type === 'belt-zipper-morning-fx' || type === 'metabolic-burn' || type === 'sline-curtain') {
          // STORY 01 (Diet): Waistline Zipper Tension Pulse & Last Belt Hole Callout
          const wx = w * 0.54, wy = h * 0.62;
          ctx.save();
          for (let r = 0; r < 2; r++) {
            const p = (timeSec * 0.78 + r * 0.5) % 1;
            ctx.beginPath();
            ctx.arc(wx, wy, 14 + p * 58, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(223, 126, 142, ' + ((1 - p) * 0.58).toFixed(2) + ')';
            ctx.lineWidth = 2;
            ctx.stroke();
          }
          const tagW = 264, tagH = 30;
          const tx = Math.max(20, Math.min(w - tagW - 20, wx - tagW * 0.5));
          const ty = Math.max(66, wy - 76);
          ctx.fillStyle = 'rgba(22, 16, 19, 0.86)';
          ctx.strokeStyle = 'rgba(223, 126, 142, 0.72)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.roundRect(tx, ty, tagW, tagH, 999);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#FBE6EA';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('⚠️ 복부 대사 정체 · 내장지방 축적 신호', tx + tagW * 0.5, ty + 19.5);
          ctx.textAlign = 'left';
          ctx.restore();
        } else if (type === 'warm-breath-zoom') {
          // STORY 01: Warm morning sunlight volumetric rays + breathing golden aura
          const breath = 0.5 + 0.5 * Math.sin(timeSec * 1.35);
          const sunGrad = ctx.createRadialGradient(w * 0.22, h * 0.16, 10, w * 0.35, h * 0.38, Math.max(w, h) * 0.78);
          sunGrad.addColorStop(0, 'rgba(253, 230, 138, ' + (0.22 + breath * 0.16).toFixed(3) + ')');
          sunGrad.addColorStop(0.45, 'rgba(212, 175, 55, ' + (0.09 + breath * 0.08).toFixed(3) + ')');
          sunGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
          ctx.fillStyle = sunGrad;
          ctx.fillRect(0, 0, w, h);

          // Soft diagonal morning light shafts
          ctx.save();
          for (let i = 0; i < 3; i++) {
            const beamX = w * (0.14 + i * 0.22) + Math.sin(timeSec * 0.6 + i) * 18;
            const beamGrad = ctx.createLinearGradient(beamX, 0, beamX + w * 0.18, h * 0.85);
            beamGrad.addColorStop(0, 'rgba(253, 230, 138, ' + (0.11 + breath * 0.06).toFixed(3) + ')');
            beamGrad.addColorStop(1, 'rgba(253, 230, 138, 0)');
            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.moveTo(beamX, 0);
            ctx.lineTo(beamX + w * 0.14, 0);
            ctx.lineTo(beamX + w * 0.34, h);
            ctx.lineTo(beamX + w * 0.12, h);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();

          // Floating warm dust motes
          for (let i = 0; i < 18; i++) {
            const bx = ((i * 89 + timeSec * 14) % w);
            const by = h - ((i * 67 + timeSec * 20) % h);
            const br = 1.8 + (i % 4) * 1.4;
            ctx.beginPath();
            ctx.arc(bx, by, br, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(253, 230, 138, ' + (0.22 + 0.28 * Math.sin(timeSec * 2.2 + i)).toFixed(2) + ')';
            ctx.fill();
          }
        } else if (type === 'live-ecg-pulse-wave') {
          // STORY 02: Both wrists 촌·관·척 pulse points + real-time 3-channel heartbeat & autonomic pulse overlay
          const wristPoints = [
            { x: w * 0.43, y: h * 0.68, label: '좌측 촌·관·척 (심·간·신)' },
            { x: w * 0.58, y: h * 0.68, label: '우측 촌·관·척 (폐·비·명문)' }
          ];
          wristPoints.forEach((wp, idx) => {
            for (let r = 0; r < 3; r++) {
              const p = (timeSec * 0.75 + r * 0.33 + idx * 0.15) % 1;
              ctx.beginPath();
              ctx.arc(wp.x, wp.y, 12 + p * 68, 0, Math.PI * 2);
              ctx.strokeStyle = r % 2 === 0
                ? 'rgba(212, 175, 55, ' + ((1 - p) * 0.65).toFixed(2) + ')'
                : 'rgba(16, 185, 129, ' + ((1 - p) * 0.55).toFixed(2) + ')';
              ctx.lineWidth = 2;
              ctx.stroke();
            }
            ctx.beginPath();
            ctx.arc(wp.x, wp.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#6EE7B7';
            ctx.fill();
          });

          // Translucent real-time pulse & ECG wave monitor overlay
          const panelW = Math.min(w - 44, 430);
          const panelH = 128;
          const px = 22, py = 66;
          ctx.fillStyle = 'rgba(10, 14, 20, 0.74)';
          ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(px, py, panelW, panelH, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FDE68A';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          const bpm = 68 + Math.round(Math.sin(timeSec * 1.5) * 2);
          ctx.fillText('♥ LIVE 촌·관·척 양 손목 정밀 맥파 스캔 (자율신경·오장육부)', px + 14, py + 22);

          const chNames = ['촌(寸·상초)', '관(關·중초)', '척(尺·하초)'];
          const chColors = ['#D4AF37', '#10B981', '#38BDF8'];
          chNames.forEach((cn, cIdx) => {
            const baseY = py + 46 + cIdx * 30;
            ctx.fillStyle = 'rgba(255,255,255,0.78)';
            ctx.font = '700 10.5px Pretendard, sans-serif';
            ctx.fillText(cn, px + 14, baseY + 4);

            const waveStartX = px + 82;
            const waveEndX = px + panelW - 16;
            ctx.beginPath();
            ctx.strokeStyle = chColors[cIdx];
            ctx.lineWidth = 2;
            for (let x = waveStartX; x <= waveEndX; x += 2) {
              const phase = (x - waveStartX) * 0.065 - timeSec * 4.8 + cIdx * 1.3;
              const ecgSpike = Math.exp(-Math.pow(((phase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) - 3.1, 2) * 18) * 11;
              const y = baseY + Math.sin(phase) * 4.5 - ecgSpike;
              if (x === waveStartX) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          });
        } else if (type === 'integrative-design-hud') {
          // STORY 03: Integrative treatment design roadmap HUD + warm nodding empathy waves
          const panelW = Math.min(w - 44, 370);
          const panelH = 148;
          const px = w - panelW - 22;
          const py = 66;
          ctx.fillStyle = 'rgba(12, 16, 22, 0.76)';
          ctx.strokeStyle = 'rgba(110, 231, 183, 0.45)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(px, py, panelW, panelH, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FDE68A';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.fillText('✦ 사상체질 × 학술 논문 검증 통합 치료 설계도', px + 14, py + 22);

          const steps = [
            '첫째. 심층 경청 & 자율신경·스트레스 정밀 분석',
            '둘째. 사상체질(태양·태음·소양·소음) 변증 진단',
            '셋째. 추나(구조) · 약침(기혈) · 맞춤한약(본원) 설계',
            '넷째. 치료 경과 예측 및 생활습관 전담 밀착 코칭'
          ];
          const activeStep = Math.floor((timeSec * 0.85) % steps.length);
          steps.forEach((st, idx) => {
            const sy = py + 46 + idx * 26;
            const isAct = idx === activeStep;
            ctx.fillStyle = isAct ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.04)';
            ctx.beginPath();
            ctx.roundRect(px + 12, sy - 14, panelW - 24, 21, 6);
            ctx.fill();
            ctx.fillStyle = isAct ? '#6EE7B7' : 'rgba(248, 250, 252, 0.78)';
            ctx.font = (isAct ? '800 ' : '600 ') + '11px Pretendard, sans-serif';
            ctx.fillText((isAct ? '● ' : '○ ') + st, px + 20, sy);
          });
        } else if (type === 'gold-loupe-scan') {
          // STORY 04: 1st-Person POV Gold Optical Loupe (확대경) Scanning Motion
          const lx = w * (0.48 + Math.sin(timeSec * 0.95) * 0.16);
          const ly = h * (0.49 + Math.sin(timeSec * 1.9) * 0.10);
          const lr = Math.min(w, h) * 0.16;

          // Subtle golden illumination inside loupe lens
          const lensGrad = ctx.createRadialGradient(lx - lr * 0.25, ly - lr * 0.25, 4, lx, ly, lr);
          lensGrad.addColorStop(0, 'rgba(255, 250, 220, 0.28)');
          lensGrad.addColorStop(0.7, 'rgba(212, 175, 55, 0.14)');
          lensGrad.addColorStop(1, 'rgba(16, 185, 129, 0.22)');
          ctx.fillStyle = lensGrad;
          ctx.beginPath();
          ctx.arc(lx, ly, lr, 0, Math.PI * 2);
          ctx.fill();

          // Optical crosshair & degree ticks inside loupe
          ctx.save();
          ctx.translate(lx, ly);
          ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-lr * 0.75, 0); ctx.lineTo(lr * 0.75, 0);
          ctx.moveTo(0, -lr * 0.75); ctx.lineTo(0, lr * 0.75);
          ctx.stroke();

          for (let a = 0; a < 24; a++) {
            const ang = (a / 24) * Math.PI * 2 + timeSec * 0.35;
            const r1 = lr * (a % 3 === 0 ? 0.84 : 0.90);
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
            ctx.lineTo(Math.cos(ang) * (lr - 2), Math.sin(ang) * (lr - 2));
            ctx.stroke();
          }

          // Outer 24K Gold Loupe Rim
          ctx.beginPath();
          ctx.arc(0, 0, lr, 0, Math.PI * 2);
          ctx.strokeStyle = '#D4AF37';
          ctx.lineWidth = 4.5;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, lr + 4, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();

          // Telemetry label next to loupe
          const tagW = 248, tagH = 58;
          const tx = Math.min(w - tagW - 18, Math.max(18, lx + lr * 0.75));
          const ty = Math.max(66, ly - lr * 0.85);
          ctx.fillStyle = 'rgba(10, 13, 18, 0.84)';
          ctx.strokeStyle = '#D4AF37';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(tx, ty, tagW, tagH, 10);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FDE68A';
          ctx.font = '800 11px Pretendard, sans-serif';
          ctx.fillText('🔍 대표원장 광학 루페 약재 검수 · PASS', tx + 12, ty + 20);
          ctx.fillStyle = '#A7F3D0';
          ctx.font = '700 10.5px Pretendard, sans-serif';
          ctx.fillText('• 러시아산 원용 분골 최상단 조직밀도 확인', tx + 12, ty + 36);
          ctx.fillText('• GAP 청정 약재 잔류농약·중금속 ZERO', tx + 12, ty + 50);
        } else if (type === 'liver-safety-decoction-chart') {
          // STORY 05: Live AST/ALT Liver Safety & Antioxidant Chart + 10-Step Safe Decoction System
          const padX = 22;
          const topY = 62;
          const boxW = Math.min(340, (w - 58) * 0.48);
          const boxH = 146;

          // Left Box: Real-Time AST/ALT & Antioxidant Chart
          ctx.fillStyle = 'rgba(10, 14, 20, 0.80)';
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.5)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.roundRect(padX, topY, boxW, boxH, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#6EE7B7';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.fillText('📊 복용 전·후 간 수치(AST/ALT) & 항산화 실시간 차트', padX + 12, topY + 21);

          const bars = [
            { label: 'AST (간 기능 안전성 논문 검수)', before: '복용 전', after: '정상 안심 유지', ratio: 0.52, col: '#10B981' },
            { label: 'ALT (간 기능 안전성 논문 검수)', before: '복용 전', after: '정상 안심 유지', ratio: 0.45, col: '#34D399' },
            { label: '항산화 효소 (SOD·GSH 논문 검증)', before: '복용 전', after: '항산화 활성 입증', ratio: 0.92, col: '#D4AF37' }
          ];
          bars.forEach((b, bIdx) => {
            const by = topY + 42 + bIdx * 34;
            ctx.fillStyle = 'rgba(255,255,255,0.86)';
            ctx.font = '700 10.5px Pretendard, sans-serif';
            ctx.fillText(b.label + ' : ' + b.before + ' ➔ ' + b.after, padX + 12, by);

            const trackW = boxW - 24;
            ctx.fillStyle = 'rgba(255,255,255,0.12)';
            ctx.beginPath();
            ctx.roundRect(padX + 12, by + 6, trackW, 8, 4);
            ctx.fill();

            const animW = trackW * b.ratio * (0.88 + 0.12 * Math.sin(timeSec * 2.5 + bIdx));
            ctx.fillStyle = b.col;
            ctx.beginPath();
            ctx.roundRect(padX + 12, by + 6, animW, 8, 4);
            ctx.fill();
          });

          // Right Box: 10-Step In-House Safe Decoction System
          const rBoxX = w - boxW - padX;
          if (rBoxX > padX + boxW + 8) {
            ctx.fillStyle = 'rgba(10, 14, 20, 0.80)';
            ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.roundRect(rBoxX, topY, boxW, boxH, 14);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#FDE68A';
            ctx.font = '800 11.5px Pretendard, sans-serif';
            ctx.fillText('🛡️ 원내 무균 안전 탕전 시스템 (LIVE 가동)', rBoxX + 12, topY + 21);

            const tenSteps = [
              'GAP약재선별', '중금속불검출',
              '원장루페검수', '초순수세척',
              '저온정밀불림', '무압력탕전',
              '방향성분포집', '미세안전여과',
              '고온멸균패킹', '원장최종검수'
            ];
            const activeTen = Math.floor((timeSec * 1.8) % 10);
            const colW = (boxW - 28) * 0.5;
            tenSteps.forEach((st, idx) => {
              const col = idx % 2;
              const row = Math.floor(idx / 2);
              const sx = rBoxX + 12 + col * (colW + 4);
              const sy = topY + 30 + row * 22;
              const isAct = idx === activeTen;
              ctx.fillStyle = isAct ? 'rgba(212, 175, 55, 0.28)' : 'rgba(255,255,255,0.05)';
              ctx.beginPath();
              ctx.roundRect(sx, sy, colW, 18, 5);
              ctx.fill();
              ctx.fillStyle = isAct ? '#FDE68A' : 'rgba(255,255,255,0.75)';
              ctx.font = (isAct ? '800 ' : '600 ') + '9.8px Pretendard, sans-serif';
              ctx.fillText((isAct ? '✓ ' : '• ') + st, sx + 6, sy + 12.5);
            });
          }
        } else if (type === 'distance-30cm-tension') {
          // STORY 01: 30cm Proximity Gaze Tension Radar & Distance Callout
          const cx = w * 0.46, cy = h * 0.28;
          const peerX = w * 0.64, peerY = h * 0.20;
          const pulse = 0.5 + 0.5 * Math.sin(timeSec * 3.2);

          // Dashed gaze line from colleague/date to crown (30cm proximity)
          ctx.save();
          ctx.setLineDash([6, 5]);
          ctx.strokeStyle = 'rgba(248, 113, 113, ' + (0.55 + pulse * 0.35).toFixed(2) + ')';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(peerX, peerY);
          ctx.lineTo(cx, cy);
          ctx.stroke();
          ctx.setLineDash([]);

          // Target rings on crown
          for (let r = 0; r < 2; r++) {
            const p = (timeSec * 0.8 + r * 0.5) % 1;
            ctx.beginPath();
            ctx.arc(cx, cy, 14 + p * 46, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(239, 68, 68, ' + ((1 - p) * 0.55).toFixed(2) + ')';
            ctx.lineWidth = 1.8;
            ctx.stroke();
          }

          // 30cm Distance Pill Badge
          const midX = (cx + peerX) * 0.5;
          const midY = (cy + peerY) * 0.5 - 18;
          const tagW = 196, tagH = 30;
          ctx.fillStyle = 'rgba(12, 15, 22, 0.86)';
          ctx.strokeStyle = 'rgba(248, 113, 113, 0.7)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.roundRect(midX - tagW * 0.5, midY - tagH * 0.5, tagW, tagH, 999);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FCA5A5';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('⚠️ 가까워진 타인의 시선 · 정수리 위축감 경보', midX, midY + 4);
          ctx.textAlign = 'left';
          ctx.restore();
        } else if (type === 'cabinet-frustration-hud') {
          // STORY 02: Medical Frustration & Limitation Callout HUD
          const padX = 24, topY = 66;
          const boxW = Math.min(390, w - 48), boxH = 88;
          ctx.save();
          ctx.fillStyle = 'rgba(10, 14, 20, 0.80)';
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.48)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(padX, topY, boxW, boxH, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FDE68A';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.fillText('🔍 기존 자가관리 · 대증치료가 실패했던 의학적 이유', padX + 14, topY + 23);

          ctx.fillStyle = 'rgba(248, 250, 252, 0.88)';
          ctx.font = '600 11px Pretendard, sans-serif';
          ctx.fillText('• 탈모 샴푸·토닉 : 표피 세정일 뿐, 끓어오르는 두피열(上熱) 제거 불가', padX + 14, topY + 46);
          ctx.fillText('• 먹는 탈모약 : 부작용·쉐딩 우려 및 복용 중단 시 재탈모 반복 한계', padX + 14, topY + 68);
          ctx.restore();
        } else if (type === 'chuna-lost-movement-fx') {
          // STORY 01 (Chuna): Lumbar Acute Pain Shockwave & Narrowed Life Radius Callout
          const lx = w * 0.44, ly = h * 0.52;
          ctx.save();
          for (let r = 0; r < 3; r++) {
            const p = (timeSec * 0.85 + r * 0.33) % 1;
            ctx.beginPath();
            ctx.arc(lx, ly, 16 + p * 72, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(239, 68, 68, ' + ((1 - p) * 0.62).toFixed(2) + ')';
            ctx.lineWidth = 2.2;
            ctx.stroke();
          }

          // Narrowed movement boundary arc
          const tagW = 248, tagH = 32;
          const tx = Math.max(20, lx - tagW * 0.5);
          const ty = Math.max(66, ly - 88);
          ctx.fillStyle = 'rgba(12, 16, 20, 0.86)';
          ctx.strokeStyle = 'rgba(248, 113, 113, 0.72)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.roundRect(tx, ty, tagW, tagH, 999);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FCA5A5';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('⚡ 요추·골반 구조적 통증 신호 · 동작 제약', tx + tagW * 0.5, ty + 20);
          ctx.textAlign = 'left';
          ctx.restore();
        } else if (type === 'fire-alarm-cutoff-hud') {
          // STORY 02 (Chuna): Fire Alarm (Pain Signal) Ringing vs Pulling Out the Painkiller Battery Metaphor
          const padX = 24, topY = 64;
          const boxW = Math.min(430, w - 48), boxH = 122;
          const isCutoffPhase = (timeSec % 4.0) > 2.0;
          const shake = isCutoffPhase ? 0 : Math.sin(timeSec * 42) * 3.2;

          ctx.save();
          ctx.fillStyle = 'rgba(10, 14, 18, 0.84)';
          ctx.strokeStyle = isCutoffPhase ? 'rgba(251, 191, 36, 0.65)' : 'rgba(239, 68, 68, 0.82)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(padX, topY, boxW, boxH, 14);
          ctx.fill();
          ctx.stroke();

          // Red Fire Alarm Bell Icon (Left inside HUD)
          const bellX = padX + 42 + shake, bellY = topY + 48;
          ctx.beginPath();
          ctx.arc(bellX, bellY, 22, 0, Math.PI * 2);
          ctx.fillStyle = isCutoffPhase ? 'rgba(100, 116, 139, 0.35)' : 'rgba(239, 68, 68, 0.85)';
          ctx.fill();
          ctx.strokeStyle = isCutoffPhase ? '#94A3B8' : '#FCA5A5';
          ctx.lineWidth = 2;
          ctx.stroke();

          if (!isCutoffPhase) {
            for (let wIdx = 0; wIdx < 2; wIdx++) {
              const p = (timeSec * 2.2 + wIdx * 0.5) % 1;
              ctx.beginPath();
              ctx.arc(bellX, bellY, 22 + p * 18, -Math.PI * 0.35, Math.PI * 0.35);
              ctx.strokeStyle = 'rgba(248, 113, 113, ' + (1 - p).toFixed(2) + ')';
              ctx.stroke();
            }
          }

          ctx.fillStyle = '#FFFFFF';
          ctx.font = '800 13px Pretendard, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(isCutoffPhase ? '🔇' : '🚨', bellX, bellY + 5);
          ctx.textAlign = 'left';

          // Metaphor Title & Battery Pull-out Animation
          ctx.fillStyle = isCutoffPhase ? '#FDE68A' : '#FCA5A5';
          ctx.font = '800 12px Pretendard, sans-serif';
          ctx.fillText(
            isCutoffPhase
              ? '🔋 [진통제 복용] 화재경보기 배터리만 분리됨 (경보음 일시 정지)'
              : '🚨 [척추 구조 붕괴] 디스크·골반 압박 화재경보기 작동 중!',
            padX + 78,
            topY + 32
          );

          // Battery Slot Graphic
          const batX = padX + 78, batY = topY + 44;
          const pullOffset = isCutoffPhase ? 34 : 0;
          ctx.strokeStyle = 'rgba(255,255,255,0.28)';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(batX, batY, 64, 22);

          ctx.fillStyle = isCutoffPhase ? 'rgba(251, 191, 36, 0.32)' : 'rgba(16, 185, 129, 0.45)';
          ctx.strokeStyle = isCutoffPhase ? '#FBBF24' : '#34D399';
          ctx.fillRect(batX + pullOffset, batY + 2, 58, 18);
          ctx.strokeRect(batX + pullOffset, batY + 2, 58, 18);
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 9.5px Pretendard, sans-serif';
          ctx.fillText(isCutoffPhase ? '약효 OFF' : '통증신호 ON', batX + pullOffset + 6, batY + 14.5);

          ctx.fillStyle = 'rgba(248, 250, 252, 0.90)';
          ctx.font = '600 10.8px Pretendard, sans-serif';
          ctx.fillText('⚠️ 불(틀어진 골반·짓눌린 디스크)을 끄지 않고 경보기 스위치(진통제)만 끄면', padX + 78, topY + 88);
          ctx.fillStyle = '#FCA5A5';
          ctx.fillText('   약효가 떨어지는 순간 똑같은 통증이 어김없이 다시 켜집니다.', padX + 78, topY + 106);
          ctx.restore();
        } else if (type === 'chuna-palpation-vector-fx') {
          // STORY 04 (Chuna): 1mm Fingertip Palpation & Push/Pull (밀 추 推 · 당길 나 拿) Alignment HUD
          const padX = 24, topY = 64;
          const boxW = Math.min(395, w - 48), boxH = 92;
          ctx.save();
          ctx.fillStyle = 'rgba(10, 16, 15, 0.82)';
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.55)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.roundRect(padX, topY, boxW, boxH, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#6EE7B7';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.fillText('🖐️ 대표원장 수기(手技) 촉진 · 추나(推拿) 정렬 스캔', padX + 14, topY + 24);

          ctx.fillStyle = 'rgba(248, 250, 252, 0.90)';
          ctx.font = '600 10.8px Pretendard, sans-serif';
          ctx.fillText('• 수기 촉진(Palpation) : 영상에 안 보이는 미세 관절 아탈구 탐색', padX + 14, topY + 48);
          ctx.fillText('• 밀 추(推) · 당길 나(拿) : 호흡·근육 저항감 맞춤 분절 정밀 교정', padX + 14, topY + 70);
          ctx.restore();
        } else if (type === 'battery-1pct-warning-fx') {
          // STORY 01 (Gongjindan): Blinking Red 1% Battery Icon Overlapping Exhausted Silhouette
          const bx = w * 0.50, by = h * 0.36;
          const batW = 148, batH = 68;
          const blink = Math.sin(timeSec * 6.5) > -0.2;

          ctx.save();
          // Outer red warning pulse rings
          for (let r = 0; r < 2; r++) {
            const p = (timeSec * 0.75 + r * 0.5) % 1;
            ctx.beginPath();
            ctx.arc(bx, by, 42 + p * 85, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(239, 68, 68, ' + ((1 - p) * 0.52).toFixed(2) + ')';
            ctx.lineWidth = 2;
            ctx.stroke();
          }

          // Battery Body Frame
          ctx.fillStyle = 'rgba(10, 12, 16, 0.84)';
          ctx.strokeStyle = blink ? '#EF4444' : 'rgba(239, 68, 68, 0.38)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(bx - batW * 0.5, by - batH * 0.5, batW, batH, 12);
          ctx.fill();
          ctx.stroke();

          // Battery Positive Terminal Tip
          ctx.fillStyle = blink ? '#EF4444' : 'rgba(239, 68, 68, 0.38)';
          ctx.beginPath();
          ctx.roundRect(bx + batW * 0.5 + 3, by - 14, 9, 28, 4);
          ctx.fill();

          // 1% Remaining Red Sliver Bar Inside Battery
          if (blink) {
            ctx.fillStyle = '#EF4444';
            ctx.beginPath();
            ctx.roundRect(bx - batW * 0.5 + 8, by - batH * 0.5 + 8, 12, batH - 16, 5);
            ctx.fill();
          }

          // 1% Text Inside Battery
          ctx.fillStyle = blink ? '#FCA5A5' : 'rgba(252, 165, 165, 0.45)';
          ctx.font = '900 22px Pretendard, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('LOW', bx + 8, by + 8);

          // Callout Pill Below Battery
          const tagW = 290, tagH = 32;
          ctx.fillStyle = 'rgba(15, 10, 12, 0.88)';
          ctx.strokeStyle = 'rgba(248, 113, 113, 0.72)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(bx - tagW * 0.5, by + batH * 0.5 + 14, tagW, tagH, 999);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FCA5A5';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.fillText('🚨 생체 에너지 고갈 · 만성 번아웃 방전 경보', bx, by + batH * 0.5 + 34);
          ctx.textAlign = 'left';
          ctx.restore();
        } else if (type === 'bottomless-jug-leak-fx') {
          // STORY 02 (Gongjindan): Bottomless Glass / Cracked Vessel Leaking Golden Nutrition Metaphor HUD
          const cx = w * 0.50, crackY = h * 0.62;
          ctx.save();

          // Animated golden drops leaking downward from cracked bottom
          for (let d = 0; d < 8; d++) {
            const p = (timeSec * 1.15 + d * 0.125) % 1;
            const dx = cx + ((d % 3) - 1) * 24 + Math.sin(d * 2.1) * 8;
            const dy = crackY + p * 95;
            ctx.beginPath();
            ctx.arc(dx, dy, 3.5 * (1 - p * 0.4), 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(251, 191, 36, ' + ((1 - p) * 0.85).toFixed(2) + ')';
            ctx.fill();
          }

          // Top HUD Panel explaining the Bottomless Jug metaphor
          const padX = 24, topY = 64;
          const boxW = Math.min(410, w - 48), boxH = 92;
          ctx.fillStyle = 'rgba(14, 12, 10, 0.84)';
          ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.roundRect(padX, topY, boxW, boxH, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FDE68A';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.fillText('🏺 [밑빠진 독 메타포] 비타민·홍삼·수액이 그때뿐인 이유', padX + 14, topY + 24);

          ctx.fillStyle = 'rgba(248, 250, 252, 0.90)';
          ctx.font = '600 10.8px Pretendard, sans-serif';
          ctx.fillText('• 원기(元氣)의 그릇이 깨진 상태에서는 외부 영양분이 체내에 머물지 못함', padX + 14, topY + 48);
          ctx.fillText('• 각성제·일시 보충이 아닌, 깨진 기혈의 독을 메우는 근본 복원력 필요', padX + 14, topY + 70);
          ctx.restore();
        } else if (type === 'rolex-craft-scale-hud') {
          // STORY 04 (Gongjindan): Master's Craft 0.001g Precision Scale & CITES Authentication HUD
          const padX = 24, topY = 64;
          const boxW = Math.min(420, w - 48), boxH = 108;
          ctx.save();
          ctx.fillStyle = 'rgba(14, 12, 10, 0.85)';
          ctx.strokeStyle = '#D4AF37';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(padX, topY, boxW, boxH, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#FDE68A';
          ctx.font = '800 11.8px Pretendard, sans-serif';
          ctx.fillText('⚖️ MASTER’S CRAFT · 안정위 대표원장 직접 조제 프로토콜', padX + 14, topY + 24);

          ctx.fillStyle = '#6EE7B7';
          ctx.font = '700 11px Pretendard, sans-serif';
          ctx.fillText('✓ 식약처 CITES 정식 통관 러시아산 정품 사향 직접 개봉', padX + 14, topY + 48);
          ctx.fillStyle = 'rgba(248, 250, 252, 0.92)';
          ctx.fillText('✓ 초정밀 전자저울 계량 · 러시아 원용 분골 최상단 정량 배합', padX + 14, topY + 70);
          ctx.fillText('✓ 사향 활성 성분 휘발을 차단하는 순금박 수제 봉인', padX + 14, topY + 92);
          ctx.restore();
        } else if (type === 'alopecia-immune-radar-fx') {
          // STORY 01 (Alopecia): Autoimmune Follicle Attack Radar & Autonomic Stress Wave
          const cx = w * 0.50, cy = h * 0.42;
          ctx.save();
          for (let r = 0; r < 3; r++) {
            const p = (timeSec * 0.82 + r * 0.33) % 1;
            ctx.beginPath();
            ctx.arc(cx, cy, 18 + p * 78, 0, Math.PI * 2);
            ctx.strokeStyle = r % 2 === 0
              ? 'rgba(239, 68, 68, ' + ((1 - p) * 0.62).toFixed(2) + ')'
              : 'rgba(16, 185, 129, ' + ((1 - p) * 0.52).toFixed(2) + ')';
            ctx.lineWidth = 2.2;
            ctx.stroke();
          }
          const tagW = 286, tagH = 32;
          const tx = Math.max(20, Math.min(w - tagW - 20, cx - tagW * 0.5));
          const ty = Math.max(66, cy - 86);
          ctx.fillStyle = 'rgba(10, 16, 15, 0.88)';
          ctx.strokeStyle = 'rgba(248, 113, 113, 0.75)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(tx, ty, tagW, tagH, 999);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#FCA5A5';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('🚨 자가면역 모낭 공격 · 자율신경 과항진 경보', tx + tagW * 0.5, ty + 20);
          ctx.textAlign = 'left';
          ctx.restore();
        } else if (type === 'prostate-pressure-pulse-fx') {
          // STORY 01 (Prostate): Pelvic & Prostate Congestion Pressure Rings + Nocturia Alert
          const cx = w * 0.50, cy = h * 0.56;
          ctx.save();
          for (let r = 0; r < 3; r++) {
            const p = (timeSec * 0.78 + r * 0.33) % 1;
            ctx.beginPath();
            ctx.arc(cx, cy, 16 + p * 74, 0, Math.PI * 2);
            ctx.strokeStyle = r % 2 === 0
              ? 'rgba(239, 68, 68, ' + ((1 - p) * 0.58).toFixed(2) + ')'
              : 'rgba(200, 155, 91, ' + ((1 - p) * 0.52).toFixed(2) + ')';
            ctx.lineWidth = 2.2;
            ctx.stroke();
          }
          const tagW = 288, tagH = 32;
          const tx = Math.max(20, Math.min(w - tagW - 20, cx - tagW * 0.5));
          const ty = Math.max(66, cy - 88);
          ctx.fillStyle = 'rgba(18, 14, 11, 0.88)';
          ctx.strokeStyle = 'rgba(248, 113, 113, 0.75)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(tx, ty, tagW, tagH, 999);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#FDE68A';
          ctx.font = '800 11.5px Pretendard, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('⚠️ 전립선 울혈 압박 · 야간뇨 수면 분절 경보', tx + tagW * 0.5, ty + 20);
          ctx.textAlign = 'left';
          ctx.restore();
        } else if (type && type.startsWith('exam-retina-shader-')) {
          // LUXURY 60FPS 2X-RETINA PARTICLE & HARMONIC WAVE SHADER (No Boxes, No Canvas Text)
          const examIdx = parseInt(type.replace('exam-retina-shader-', ''), 10) || 1;
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';

          if (examIdx === 1) {
            // 01. 초음파 검사 — Acoustic Harmonic Micro-Echoes & Color Doppler Micro-Vessels
            const ox = w * 0.50, oy = h * 0.08;
            const maxR = Math.min(w, h) * 0.58;
            // Expanding harmonic acoustic wavefronts inside sector cone
            for (let i = 0; i < 4; i++) {
              const p = (timeSec * 0.42 + i * 0.25) % 1;
              const r = maxR * (0.18 + p * 0.82);
              const alpha = Math.sin(p * Math.PI) * 0.34;
              ctx.beginPath();
              ctx.arc(ox, oy, r, Math.PI * 0.34, Math.PI * 0.66);
              ctx.strokeStyle = i % 2 === 0 ? ('rgba(56, 189, 248, ' + alpha.toFixed(3) + ')') : ('rgba(52, 211, 153, ' + alpha.toFixed(3) + ')');
              ctx.lineWidth = 2.0;
              ctx.stroke();
            }
            // Color Doppler micro-echo particles (Cyan / Ruby / Emerald)
            for (let k = 0; k < 22; k++) {
              const ang = Math.PI * (0.36 + ((k * 0.618034) % 1) * 0.28);
              const dist = maxR * (0.28 + (((k * 0.381966) + timeSec * 0.12) % 0.66));
              const px = ox + Math.cos(ang) * dist + Math.sin(timeSec * 2.2 + k) * 4;
              const py = oy + Math.sin(ang) * dist;
              const twinkle = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(timeSec * 3.8 + k * 1.7));
              const rad = 1.6 + (k % 3) * 0.9;
              const grad = ctx.createRadialGradient(px, py, 0, px, py, rad * 4);
              const col = k % 4 === 0 ? '251, 113, 133' : (k % 2 === 0 ? '56, 189, 248' : '110, 231, 183');
              grad.addColorStop(0, 'rgba(' + col + ', ' + twinkle.toFixed(3) + ')');
              grad.addColorStop(1, 'rgba(' + col + ', 0)');
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(px, py, rad * 4, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (examIdx === 2) {
            // 02. 체열진단기 검사 — Warm Far-Infrared Core Aura & Ascending Thermal Spores
            const cx = w * 0.48, cy = h * 0.36;
            const pulseR = Math.min(w, h) * (0.26 + 0.04 * Math.sin(timeSec * 1.8));
            const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, pulseR);
            coreGrad.addColorStop(0, 'rgba(251, 146, 60, 0.22)');
            coreGrad.addColorStop(0.45, 'rgba(245, 158, 11, 0.12)');
            coreGrad.addColorStop(0.8, 'rgba(16, 185, 129, 0.06)');
            coreGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.fillStyle = coreGrad;
            ctx.beginPath();
            ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
            ctx.fill();

            for (let i = 0; i < 20; i++) {
              const p = (timeSec * 0.22 + i * 0.05) % 1;
              const px = cx + Math.sin(i * 2.4 + timeSec * 1.3) * (w * 0.24);
              const py = h * 0.56 - p * (h * 0.44);
              const a = Math.sin(p * Math.PI) * 0.55;
              const r = 10 + (i % 4) * 5;
              const g = ctx.createRadialGradient(px, py, 0, px, py, r);
              const c = i % 3 === 0 ? '251, 191, 36' : (i % 3 === 1 ? '249, 115, 22' : '52, 211, 153');
              g.addColorStop(0, 'rgba(' + c + ', ' + a.toFixed(3) + ')');
              g.addColorStop(1, 'rgba(' + c + ', 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(px, py, r, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (examIdx === 3) {
            // 03. 이비인후 내시경 검사 — 4K Fiber-Optic Ring-Light Glints & Mucosal Moisture Micro-Specularity
            const cx = w * 0.50, cy = h * 0.34;
            const ringR = Math.min(w, h) * 0.24;
            // Rotating optical lens flare along the scope perimeter
            for (let i = 0; i < 6; i++) {
              const ang = timeSec * 0.65 + (i * Math.PI / 3);
              const lx = cx + Math.cos(ang) * ringR;
              const ly = cy + Math.sin(ang) * ringR;
              const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 18);
              g.addColorStop(0, 'rgba(254, 240, 138, 0.52)');
              g.addColorStop(0.45, 'rgba(56, 189, 248, 0.18)');
              g.addColorStop(1, 'rgba(56, 189, 248, 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(lx, ly, 18, 0, Math.PI * 2);
              ctx.fill();
            }
            // Subtle breathing inner optical bloom
            const innerBloom = ctx.createRadialGradient(cx, cy, ringR * 0.2, cx, cy, ringR * 0.95);
            innerBloom.addColorStop(0, 'rgba(255, 255, 255, 0)');
            innerBloom.addColorStop(0.75, 'rgba(110, 231, 183, 0.06)');
            innerBloom.addColorStop(1, 'rgba(56, 189, 248, 0.16)');
            ctx.fillStyle = innerBloom;
            ctx.beginPath();
            ctx.arc(cx, cy, ringR * 0.95, 0, Math.PI * 2);
            ctx.fill();
          } else if (examIdx === 4) {
            // 04. 사상체질 검사 — Golden Celestial Starfield & 3-Finger Radial Pulse Harmonics (촌·관·척)
            const cx = w * 0.50, cy = h * 0.34;
            const baseR = Math.min(w, h) * 0.23;
            // Orbiting golden Qi particles around the 4-organ astrolabe
            for (let i = 0; i < 16; i++) {
              const orbitR = baseR * (0.45 + (i % 4) * 0.22);
              const ang = timeSec * (i % 2 === 0 ? 0.35 : -0.28) + i * 1.15;
              const px = cx + Math.cos(ang) * orbitR;
              const py = cy + Math.sin(ang) * orbitR;
              const g = ctx.createRadialGradient(px, py, 0, px, py, 10);
              g.addColorStop(0, 'rgba(254, 240, 138, 0.75)');
              g.addColorStop(0.5, 'rgba(212, 175, 55, 0.25)');
              g.addColorStop(1, 'rgba(212, 175, 55, 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(px, py, 10, 0, Math.PI * 2);
              ctx.fill();
            }
            // Subtle 3-harmonic pulse wave at 56% height (촌·관·척 맥파)
            const waveY = h * 0.56;
            ctx.beginPath();
            for (let x = w * 0.18; x <= w * 0.82; x += 3) {
              const norm = (x - w * 0.18) / (w * 0.64);
              const env = Math.sin(norm * Math.PI);
              const y = waveY + Math.sin(norm * 18 - timeSec * 3.6) * 7 * env + Math.cos(norm * 9 - timeSec * 2.1) * 4 * env;
              if (x === w * 0.18) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = 'rgba(253, 230, 138, 0.38)';
            ctx.lineWidth = 1.8;
            ctx.stroke();
          } else if (examIdx === 5) {
            // 05. 체지방 검사 — Rising Metabolic Lipolysis Embers & Bio-Impedance Current Ripples
            const cx = w * 0.50, cy = h * 0.36;
            for (let i = 0; i < 24; i++) {
              const p = (timeSec * 0.28 + i * 0.042) % 1;
              const spread = (1 - p * 0.45) * (w * 0.22);
              const px = cx + Math.sin(i * 3.1 + timeSec * 1.6) * spread;
              const py = h * 0.55 - p * (h * 0.42);
              const alpha = Math.sin(p * Math.PI) * 0.6;
              const rad = 8 + (i % 3) * 4;
              const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
              const col = i % 2 === 0 ? '52, 211, 153' : '251, 191, 36';
              g.addColorStop(0, 'rgba(' + col + ', ' + alpha.toFixed(3) + ')');
              g.addColorStop(1, 'rgba(' + col + ', 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(px, py, rad, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (examIdx === 6) {
            // 06. 자율신경검사 — Dual Sympathetic/Parasympathetic Sine Ribbon & Cranial Calming Aura
            const midY = h * 0.46;
            const startX = w * 0.08, endX = w * 0.92;
            // Parasympathetic soothing emerald-blue ribbon
            ctx.beginPath();
            for (let x = startX; x <= endX; x += 3) {
              const t = (x - startX) / (endX - startX);
              const env = Math.sin(t * Math.PI);
              const y = midY + Math.sin(t * 10 - timeSec * 2.2) * 18 * env;
              if (x === startX) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
            ctx.lineWidth = 2.4;
            ctx.stroke();

            // Sympathetic warm gold harmonic wave
            ctx.beginPath();
            for (let x = startX; x <= endX; x += 3) {
              const t = (x - startX) / (endX - startX);
              const env = Math.sin(t * Math.PI);
              const y = midY + Math.cos(t * 14 - timeSec * 3.1) * 12 * env;
              if (x === startX) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.34)';
            ctx.lineWidth = 1.8;
            ctx.stroke();
          } else if (examIdx === 7) {
            // 07. 내분비 간 및 당 수치 검사 — Floating Hexagonal Bio-Assay Molecules & Clean Hepatic Glow
            const centers = [
              { x: w * 0.25, y: h * 0.34, col: '52, 211, 153' },
              { x: w * 0.50, y: h * 0.34, col: '251, 191, 36' },
              { x: w * 0.75, y: h * 0.34, col: '56, 189, 248' }
            ];
            centers.forEach((c, idx) => {
              const r = 38 + 6 * Math.sin(timeSec * 2.0 + idx);
              const g = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, r * 1.7);
              g.addColorStop(0, 'rgba(' + c.col + ', 0.22)');
              g.addColorStop(1, 'rgba(' + c.col + ', 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(c.x, c.y, r * 1.7, 0, Math.PI * 2);
              ctx.fill();
            });
            // Subtle floating hexagonal micro-crystals
            for (let i = 0; i < 12; i++) {
              const p = (timeSec * 0.18 + i * 0.083) % 1;
              const hx = w * (0.14 + ((i * 0.73) % 0.72));
              const hy = h * 0.54 - p * (h * 0.38);
              const hr = 5 + (i % 3) * 2.5;
              const ha = Math.sin(p * Math.PI) * 0.42;
              ctx.beginPath();
              for (let v = 0; v < 6; v++) {
                const vang = timeSec * 0.5 + (v * Math.PI / 3);
                const vx = hx + Math.cos(vang) * hr;
                const vy = hy + Math.sin(vang) * hr;
                if (v === 0) ctx.moveTo(vx, vy);
                else ctx.lineTo(vx, vy);
              }
              ctx.closePath();
              ctx.strokeStyle = 'rgba(110, 231, 183, ' + ha.toFixed(3) + ')';
              ctx.lineWidth = 1.2;
              ctx.stroke();
            }
          } else if (examIdx === 8) {
            // 08. 혈관 상태 검사 (독소) — Microvascular Stream: Dark Stasis (Left) -> Purified Ruby-Gold Oxygenated Flow (Right)
            const startX = w * 0.08, endX = w * 0.92;
            const gateX = w * 0.50;
            for (let i = 0; i < 24; i++) {
              const p = (timeSec * 0.24 + i / 24) % 1;
              const px = startX + p * (endX - startX);
              const arch = Math.sin(p * Math.PI) * -22;
              const py = h * 0.31 + arch + Math.sin(p * Math.PI * 4 + i) * 7;
              const purified = px >= gateX;
              const rad = purified ? 11 : 8;
              const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
              if (purified) {
                g.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
                g.addColorStop(0.45, 'rgba(52, 211, 153, 0.45)');
                g.addColorStop(1, 'rgba(52, 211, 153, 0)');
              } else {
                g.addColorStop(0, 'rgba(248, 113, 113, 0.65)');
                g.addColorStop(0.55, 'rgba(153, 27, 27, 0.30)');
                g.addColorStop(1, 'rgba(153, 27, 27, 0)');
              }
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(px, py, rad, 0, Math.PI * 2);
              ctx.fill();
            }
            // Purification gate vertical light curtain at x = 50%
            const gateGrad = ctx.createLinearGradient(gateX - 18, 0, gateX + 18, 0);
            gateGrad.addColorStop(0, 'rgba(110, 231, 183, 0)');
            gateGrad.addColorStop(0.5, 'rgba(110, 231, 183, ' + (0.18 + 0.08 * Math.sin(timeSec * 3)).toFixed(3) + ')');
            gateGrad.addColorStop(1, 'rgba(110, 231, 183, 0)');
            ctx.fillStyle = gateGrad;
            ctx.fillRect(gateX - 18, h * 0.14, 36, h * 0.34);
          } else if (examIdx === 9) {
            // 09. 성장 검사 (성장) — Ascending Golden Starlight & Epiphyseal Growth Plate Radiance
            for (let i = 0; i < 22; i++) {
              const p = (timeSec * 0.25 + i * 0.045) % 1;
              const px = w * (0.14 + ((i * 0.67) % 0.72));
              const py = h * 0.56 - p * (h * 0.44);
              const alpha = Math.sin(p * Math.PI) * 0.75;
              const r = 8 + (i % 3) * 4;
              const g = ctx.createRadialGradient(px, py, 0, px, py, r);
              const col = i % 2 === 0 ? '254, 240, 138' : '110, 231, 183';
              g.addColorStop(0, 'rgba(' + col + ', ' + alpha.toFixed(3) + ')');
              g.addColorStop(1, 'rgba(' + col + ', 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(px, py, r, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        } else {
          // 'pulse-ripples', 'gold-aura', 'sunlight-bokeh'
          const cx = w * 0.5, cy = h * 0.55;
          for (let i = 0; i < 3; i++) {
            const p = (timeSec * 0.55 + i * 0.33) % 1;
            ctx.beginPath();
            ctx.arc(cx, cy, p * Math.min(w, h) * 0.42, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(253, 230, 138, ' + ((1 - p) * 0.38).toFixed(2) + ')';
            ctx.lineWidth = 1.8;
            ctx.stroke();
          }
          for (let i = 0; i < 14; i++) {
            const bx = ((i * 97 + timeSec * 18) % w);
            const by = h - ((i * 73 + timeSec * 26) % h);
            const br = 2 + (i % 4) * 1.8;
            ctx.beginPath();
            ctx.arc(bx, by, br, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(253, 230, 138, ' + (0.25 + 0.25 * Math.sin(timeSec * 3 + i)).toFixed(2) + ')';
            ctx.fill();
          }
        }
      }

      // ====================================================================
      // 4. DEDICATED 60FPS INTERACTIVE MEDICAL SIMULATION CANVASES (STORY 03)
      // ====================================================================
      const simCanvas = document.querySelector('.full-sim-canvas');
      const simCtx = simCanvas ? simCanvas.getContext('2d') : null;
      let simMode = 'after';
      let simManualOverride = false;

      window.setSimMode = function(mode) {
        simMode = mode;
        simManualOverride = true;
        document.getElementById('btn-sim-before')?.classList.toggle('active', mode === 'before');
        document.getElementById('btn-sim-after')?.classList.toggle('active', mode === 'after');
      };

      function resizeSimCanvas() {
        if (!simCanvas || !simCtx) return;
        const r = simCanvas.parentElement.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          simCanvas.width = r.width * window.devicePixelRatio;
          simCanvas.height = r.height * window.devicePixelRatio;
          simCtx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
        }
      }
      window.addEventListener('resize', resizeSimCanvas);
      setTimeout(resizeSimCanvas, 120);

      function drawSimCanvas(timeSec) {
        if (!simCanvas || !simCtx) return;
        const w = simCanvas.width / window.devicePixelRatio;
        const h = simCanvas.height / window.devicePixelRatio;
        if (w <= 0 || h <= 0) return;

        simCtx.clearRect(0, 0, w, h);
        const simId = simCanvas.id.replace('sim-canvas-', '');

        // Subtle grid
        simCtx.strokeStyle = 'rgba(255,255,255,0.05)';
        simCtx.lineWidth = 1;
        for (let x = 0; x < w; x += 42) { simCtx.beginPath(); simCtx.moveTo(x, 0); simCtx.lineTo(x, h); simCtx.stroke(); }
        for (let y = 0; y < h; y += 42) { simCtx.beginPath(); simCtx.moveTo(0, y); simCtx.lineTo(w, y); simCtx.stroke(); }

        if (simId === 'director-pulse') {
          const labels = ['촌(寸) · 상초/심폐 맥파', '관(關) · 중초/간비 맥파', '척(尺) · 하초/신장·자궁 맥파'];
          const cols = simMode === 'after' ? ['#D4AF37', '#10B981', '#60A5FA'] : ['#EF4444', '#F59E0B', '#FB7185'];
          labels.forEach((lbl, idx) => {
            const baseY = h * (0.28 + idx * 0.21);
            simCtx.fillStyle = 'rgba(255,255,255,0.78)';
            simCtx.font = '700 12px Pretendard, sans-serif';
            simCtx.fillText(lbl, 34, baseY - 26);
            simCtx.beginPath();
            simCtx.strokeStyle = cols[idx];
            simCtx.lineWidth = 2.8;
            for (let x = 34; x < w - 34; x += 3) {
              const yOff = simMode === 'after'
                ? Math.sin(x * 0.028 - timeSec * 3.2 + idx) * 18 + Math.sin(x * 0.056 - timeSec * 6.4 + idx) * 5
                : Math.sin(x * 0.075 - timeSec * 6.5 + idx) * 24 + Math.cos(x * 0.19 + timeSec * 8.2) * 11;
              if (x === 34) simCtx.moveTo(x, baseY + yOff);
              else simCtx.lineTo(x, baseY + yOff);
            }
            simCtx.stroke();
          });
        } else if (simId === 'chuna-spine') {
          // ==================================================================
          // STORY 03 (Chuna): 무너진 기둥을 바로 세워야 통증의 뿌리가 뽑힙니다
          // [3D Biomechanical 시뮬레이션: 젠가(Jenga) 하단 블록 교정 ➔ 3D 척추·골반 디졸브]
          // - Before: 하단부 블록 하나(골반/요추 L4-L5)가 옆으로 틀어져 젠가 탑 전체가 한쪽으로
          //   위태롭게 기울어 흔들리고, 양옆 근육(장력선)이 24시간 팽팽하게 긴장하며 붉은 신경 압박 경보 발생.
          // - After: 원장의 두 손(수기 추나 推·拿)이 들어와 틀어진 하단 블록을 '탁' 밀어 넣어 정렬을 맞추자,
          //   탑 전체가 안정적으로 바로 서며 실제 인체 3D 척추·골반 그래픽으로 디졸브(전환)되고
          //   추간판 공간(+3.8mm)이 열리며 신경 압박이 풀리는 모습(붉은색 ➔ 푸른색/에메랄드).
          // ==================================================================
          if (!simManualOverride) {
            const autoPhase = (timeSec % 10.4) < 5.0 ? 'before' : 'after';
            if (autoPhase !== simMode) {
              simMode = autoPhase;
              document.getElementById('btn-sim-before')?.classList.toggle('active', simMode === 'before');
              document.getElementById('btn-sim-after')?.classList.toggle('active', simMode === 'after');
            }
          }

          const isAligned = simMode === 'after';
          const cx = w * 0.5;
          const topY = h * 0.16;
          const botY = h * 0.72;
          const levels = 7; // C-spine to Pelvis
          const segNames = ['상부 경추', '하부 경추', '상부 흉추', '하부 흉추', '상부 요추', '하부 요추 (핵심축)', '골반 · 천장관절 (기초축)'];

          // After 모드에서: 전반부(0~1.8초)는 원장 손이 젠가 블록을 '탁' 밀어 넣는 모션, 후반부는 3D 척추·골반으로 디졸브
          const subCycle = timeSec % 5.2;
          const pushProgress = isAligned ? Math.min(1, subCycle / 1.1) : 0;
          const dissolveSpine = isAligned ? Math.max(0, Math.min(1, (subCycle - 1.0) / 1.4)) : 0;

          // 배경 오라
          const bgGlow = simCtx.createRadialGradient(cx, (topY + botY) * 0.5, 20, cx, (topY + botY) * 0.5, Math.max(w, h) * 0.5);
          if (isAligned) {
            bgGlow.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
            bgGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.12)');
            bgGlow.addColorStop(1, 'rgba(10, 16, 15, 0)');
          } else {
            bgGlow.addColorStop(0, 'rgba(239, 68, 68, 0.25)');
            bgGlow.addColorStop(0.5, 'rgba(245, 158, 11, 0.10)');
            bgGlow.addColorStop(1, 'rgba(15, 10, 12, 0)');
          }
          simCtx.fillStyle = bgGlow;
          simCtx.fillRect(0, 0, w, h);

          // 수직 중력 중심축 가이드라인
          simCtx.save();
          simCtx.strokeStyle = isAligned ? 'rgba(110, 231, 183, 0.45)' : 'rgba(255, 255, 255, 0.18)';
          simCtx.setLineDash([6, 5]);
          simCtx.lineWidth = 1.5;
          simCtx.beginPath();
          simCtx.moveTo(cx, topY - 24);
          simCtx.lineTo(cx, botY + 34);
          simCtx.stroke();
          simCtx.setLineDash([]);

          // 골반 받침대 (Pelvic Base)
          const pelvisY = botY + 12;
          const pelvisTilt = isAligned ? (1 - pushProgress) * 0.14 : 0.14 + Math.sin(timeSec * 5) * 0.02;
          simCtx.save();
          simCtx.translate(cx, pelvisY);
          simCtx.rotate(pelvisTilt);
          simCtx.fillStyle = isAligned ? 'rgba(16, 185, 129, 0.22)' : 'rgba(239, 68, 68, 0.24)';
          simCtx.strokeStyle = isAligned ? '#38BDF8' : '#F87171';
          simCtx.lineWidth = 2.2;
          simCtx.beginPath();
          simCtx.roundRect(-88, -14, 176, 28, 12);
          simCtx.fill();
          simCtx.stroke();
          simCtx.restore();

          // 7층 젠가 블록 탑 ➔ 3D 척추 분절 & 추간판 디스크(+3.8mm) 렌더링
          const stepH = (botY - topY) / levels;
          const coords = [];

          for (let i = 0; i < levels; i++) {
            const revIdx = levels - 1 - i; // 0 at bottom, 6 at top
            const baseGap = isAligned ? stepH : stepH * 0.91;
            const by = botY - revIdx * baseGap - 18;

            // i === 5 (요추 L4-L5 하단 핵심 블록)이 옆으로 삐져나와 전체 탑이 기울어짐
            let offX = 0;
            let tilt = 0;
            if (!isAligned) {
              if (i === 5) {
                // 틀어져 삐져나온 하단 젠가 블록 (골반·요추 1cm 아탈구)
                offX = 46 + Math.sin(timeSec * 7) * 3.5;
                tilt = 0.16;
              } else {
                // 하단 블록이 빠져나간 반대쪽으로 위태롭게 기울어 흔들리는 상부 탑
                offX = -revIdx * 10.5 + Math.sin(timeSec * 6.5 + i) * 4.5;
                tilt = -0.14 + Math.sin(timeSec * 5 + i) * 0.025;
              }
            } else {
              const remain = 1 - pushProgress;
              offX = (i === 5 ? 46 * remain : -revIdx * 10.5 * remain) + Math.sin(timeSec * 2 + i * 0.5) * 1.2;
              tilt = (i === 5 ? 0.16 : -0.14) * remain;
            }

            coords.push({ x: cx + offX, y: by, tilt, i });
          }

          // 근육 긴장 와이어 (Before: 넘어지지 않기 위해 24시간 팽팽하게 당겨진 붉은 근육선 / After: 편안한 에메랄드 균형선)
          [-1, 1].forEach(side => {
            simCtx.beginPath();
            coords.forEach((pt, idx) => {
              const wx = pt.x + side * 56;
              const wy = pt.y;
              if (idx === 0) simCtx.moveTo(wx, wy);
              else simCtx.lineTo(wx, wy);
            });
            simCtx.strokeStyle = isAligned ? 'rgba(56, 189, 248, 0.45)' : 'rgba(248, 113, 113, 0.78)';
            simCtx.lineWidth = isAligned ? 2 : 2.8;
            simCtx.stroke();
          });

          // 각 층 블록(젠가) + 3D 척추체/디스크 디졸브 렌더링
          coords.forEach(pt => {
            const isKeySublux = pt.i === 5; // 하단 틀어진 블록 (L4-L5)
            simCtx.save();
            simCtx.translate(pt.x, pt.y);
            simCtx.rotate(pt.tilt);

            const bw = isKeySublux ? 96 : 86;
            const bh = isAligned ? 24 : 22;

            // 1) 젠가 우드/구조 블록 레이어 (dissolveSpine이 커질수록 3D 척추체로 변환)
            const jengaAlpha = 1 - dissolveSpine * 0.55;
            simCtx.fillStyle = isAligned
              ? 'rgba(16, 185, 129, ' + (0.28 * jengaAlpha + 0.25).toFixed(2) + ')'
              : (isKeySublux ? 'rgba(239, 68, 68, 0.52)' : 'rgba(217, 119, 6, 0.34)');
            simCtx.strokeStyle = isAligned ? '#6EE7B7' : (isKeySublux ? '#FCA5A5' : '#FBBF24');
            simCtx.lineWidth = isKeySublux ? 2.6 : 1.8;

            // 3D Isometric Jenga Block side depth
            simCtx.beginPath();
            simCtx.roundRect(-bw * 0.5, -bh * 0.5, bw, bh, dissolveSpine > 0.5 ? 9 : 4);
            simCtx.fill();
            simCtx.stroke();

            // 3D Spine Spinous Process & Intervertebral Disc Cushion (+3.8mm) when dissolving
            if (isAligned) {
              // 푸른색/청록색 추간판 디스크 쿠션 (+3.8mm 감압 공간)
              simCtx.fillStyle = 'rgba(56, 189, 248, ' + (0.35 + dissolveSpine * 0.5).toFixed(2) + ')';
              simCtx.beginPath();
              simCtx.roundRect(-bw * 0.42, bh * 0.5 + 1, bw * 0.84, 7, 4);
              simCtx.fill();
            } else if (isKeySublux) {
              // 붉은색 디스크 짓눌림 & 신경 압박 스파크
              const pulseR = 10 + (timeSec * 22) % 24;
              simCtx.beginPath();
              simCtx.arc(bw * 0.42, bh * 0.35, pulseR, 0, Math.PI * 2);
              simCtx.strokeStyle = 'rgba(239, 68, 68, 0.75)';
              simCtx.lineWidth = 2;
              simCtx.stroke();
            }

            // 블록 내부 라벨
            simCtx.fillStyle = '#FFFFFF';
            simCtx.font = (isKeySublux ? '800 ' : '600 ') + '10px Pretendard, sans-serif';
            simCtx.textAlign = 'center';
            simCtx.fillText(segNames[pt.i], 0, 3.5);
            simCtx.restore();
          });

          // 원장님의 수기 추나 손길 (하단 틀어진 블록을 '탁' 밀어 넣어 정렬하는 벡터 연출)
          const targetPt = coords[5];
          if (isAligned) {
            const handX = targetPt.x + 76 + (1 - pushProgress) * 32;
            const handY = targetPt.y;
            simCtx.fillStyle = 'rgba(212, 175, 55, 0.26)';
            simCtx.strokeStyle = '#FDE68A';
            simCtx.lineWidth = 2;
            simCtx.beginPath();
            simCtx.roundRect(handX, handY - 15, 148, 30, 999);
            simCtx.fill();
            simCtx.stroke();

            // 화살표 (밀 추 推)
            simCtx.beginPath();
            simCtx.moveTo(handX - 6, handY);
            simCtx.lineTo(targetPt.x + 52, handY);
            simCtx.strokeStyle = '#FDE68A';
            simCtx.lineWidth = 2.5;
            simCtx.stroke();

            simCtx.fillStyle = '#FDE68A';
            simCtx.font = '800 11px Pretendard, sans-serif';
            simCtx.textAlign = 'center';
            simCtx.fillText('🫲 원장 수기 추나(推拿) 정렬', handX + 74, handY + 4);
          } else {
            // Before: 틀어진 하단 블록 경고 콜아웃
            const warnX = targetPt.x + 64;
            const warnY = targetPt.y;
            simCtx.fillStyle = 'rgba(127, 29, 29, 0.85)';
            simCtx.strokeStyle = '#F87171';
            simCtx.lineWidth = 1.5;
            simCtx.beginPath();
            simCtx.roundRect(warnX, warnY - 15, 162, 30, 999);
            simCtx.fill();
            simCtx.stroke();
            simCtx.fillStyle = '#FCA5A5';
            simCtx.font = '800 10.8px Pretendard, sans-serif';
            simCtx.textAlign = 'center';
            simCtx.fillText('⚠️ 골반·요추 중심축 이탈 (붕괴 위기)', warnX + 81, warnY + 4);
          }

          // 하단 상태 요약 캡션
          simCtx.textAlign = 'center';
          simCtx.font = '800 14.5px Pretendard, sans-serif';
          if (isAligned) {
            simCtx.fillStyle = '#6EE7B7';
            simCtx.fillText('✦ 학술 검증 수기 추나(推拿) 중심축 정렬 완료 ➔ 척추·골반 추간판 신경 감압 및 회복', cx, botY + 56);
          } else {
            simCtx.fillStyle = '#FCA5A5';
            simCtx.fillText('⚠️ 하단 주춧돌(골반·요추) 틀어짐 : 상부 척추 전체 불균형 및 만성 근육 과긴장·신경 압박', cx, botY + 56);
          }
          simCtx.textAlign = 'left';
          simCtx.restore();
        } else if (simId === 'growth-plate') {
          const cx = w * 0.5, cy = h * 0.48;
          const bandH = simMode === 'after' ? 56 + Math.sin(timeSec * 3) * 6 : 22;
          simCtx.fillStyle = simMode === 'after' ? 'rgba(16, 185, 129, 0.28)' : 'rgba(239, 68, 68, 0.22)';
          simCtx.strokeStyle = simMode === 'after' ? '#6EE7B7' : '#F87171';
          simCtx.lineWidth = 2.5;
          simCtx.beginPath();
          simCtx.roundRect(cx - 140, cy - bandH * 0.5, 280, bandH, 18);
          simCtx.fill(); simCtx.stroke();
          const count = simMode === 'after' ? 28 : 9;
          for (let i = 0; i < count; i++) {
            const px = cx - 120 + ((i * 47) % 240);
            const py = cy + Math.sin(timeSec * 3 + i) * (bandH * 0.34);
            simCtx.beginPath();
            simCtx.arc(px, py, simMode === 'after' ? 5.5 : 3.5, 0, Math.PI * 2);
            simCtx.fillStyle = simMode === 'after' ? '#FDE68A' : '#FCA5A5';
            simCtx.fill();
          }
          simCtx.fillStyle = '#FFFFFF';
          simCtx.font = '800 14px Pretendard, sans-serif';
          simCtx.fillText(simMode === 'after' ? '✦ 학술 논문 검증 · 성장판 연골모세포 활발 증식 중' : '⚠️ 성장판 연골 대사 저하 상태', cx - 135, cy - bandH * 0.5 - 16);
        } else if (simId === 'diet-lipolysis') {
          const cx = w * 0.5, cy = h * 0.48;
          for (let i = 0; i < 18; i++) {
            const angle = (i / 18) * Math.PI * 2 + timeSec * (simMode === 'after' ? 0.9 : 0.2);
            const dist = simMode === 'after' ? 45 + ((i * 19 + timeSec * 35) % 130) : 35 + (i % 4) * 22;
            const r = simMode === 'after' ? 6 + (i % 3) * 2 : 16 + (i % 4) * 4;
            simCtx.beginPath();
            simCtx.arc(cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist * 0.65, r, 0, Math.PI * 2);
            simCtx.fillStyle = simMode === 'after' ? 'rgba(16, 185, 129, 0.35)' : 'rgba(223, 126, 142, 0.45)';
            simCtx.strokeStyle = simMode === 'after' ? '#6EE7B7' : '#DF7E8E';
            simCtx.lineWidth = 2;
            simCtx.fill(); simCtx.stroke();
          }
        } else if (simId === 'hair-follicle') {
          // ==================================================================
          // STORY 03: 불타는 토양에는 어떤 나무도 자라지 못합니다
          // [모션 그래픽 시뮬레이션]
          // - Before (Phase 0): 붉게 타오르는 냄비(가슴·머리에 몰린 42.0°C 상열) 위로 식물(모발)이 말라죽고,
          //   화학 샴푸(물뿌리개)를 잎사귀에 아무리 뿌려도 뿌리는 타들어가는 모습.
          // - After (Phase 1): 수승화강(水升火降) 치료가 시작되자 두피의 붉은 열(42°C)이 푸른색 안정 온도(36.5°C)로
          //   식으면서 비옥한 토양 속에서 모근이 굵어지고 새싹·모발이 힘차게 자라나는 시각적 변화.
          // ==================================================================
          if (!simManualOverride) {
            // 10초 주기로 전(불타는 냄비 42°C) ➔ 후(수승화강 쿨링 36.5°C) 자동 전환 시연
            const autoPhase = (timeSec % 10) < 4.8 ? 'before' : 'after';
            if (autoPhase !== simMode) {
              simMode = autoPhase;
              document.getElementById('btn-sim-before')?.classList.toggle('active', simMode === 'before');
              document.getElementById('btn-sim-after')?.classList.toggle('active', simMode === 'after');
            }
          }

          const isCool = simMode === 'after';
          const cx = w * 0.5;
          const soilY = h * 0.54;
          const potTopY = h * 0.56;
          const potBotY = h * 0.78;
          const potW = Math.min(w * 0.62, 420);

          // 1) 배경 열기 / 수승화강 오라 그라디언트
          const bgGlow = simCtx.createRadialGradient(cx, soilY, 20, cx, soilY, Math.max(w, h) * 0.55);
          if (isCool) {
            bgGlow.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
            bgGlow.addColorStop(0.5, 'rgba(16, 185, 129, 0.10)');
            bgGlow.addColorStop(1, 'rgba(10, 15, 24, 0)');
          } else {
            bgGlow.addColorStop(0, 'rgba(239, 68, 68, 0.28)');
            bgGlow.addColorStop(0.5, 'rgba(249, 115, 22, 0.12)');
            bgGlow.addColorStop(1, 'rgba(15, 10, 12, 0)');
          }
          simCtx.fillStyle = bgGlow;
          simCtx.fillRect(0, 0, w, h);

          // 2) 하단 냄비(가슴·머리에 몰린 상열 vs 수승화강 청열 진액 용기) 그래픽
          simCtx.save();
          simCtx.beginPath();
          simCtx.moveTo(cx - potW * 0.5, potTopY);
          simCtx.lineTo(cx - potW * 0.40, potBotY);
          simCtx.quadraticCurveTo(cx, potBotY + 26, cx + potW * 0.40, potBotY);
          simCtx.lineTo(cx + potW * 0.5, potTopY);
          simCtx.closePath();

          const potGrad = simCtx.createLinearGradient(0, potTopY, 0, potBotY);
          if (isCool) {
            potGrad.addColorStop(0, 'rgba(14, 116, 144, 0.55)');
            potGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.35)');
            potGrad.addColorStop(1, 'rgba(6, 78, 59, 0.65)');
          } else {
            potGrad.addColorStop(0, 'rgba(185, 28, 28, 0.68)');
            potGrad.addColorStop(0.5, 'rgba(239, 68, 68, 0.52)');
            potGrad.addColorStop(1, 'rgba(249, 115, 22, 0.75)');
          }
          simCtx.fillStyle = potGrad;
          simCtx.fill();
          simCtx.lineWidth = 2.5;
          simCtx.strokeStyle = isCool ? '#38BDF8' : '#F87171';
          simCtx.stroke();

          // 냄비 양쪽 손잡이
          simCtx.beginPath();
          simCtx.arc(cx - potW * 0.51, potTopY + 24, 12, Math.PI * 0.5, Math.PI * 1.5);
          simCtx.stroke();
          simCtx.beginPath();
          simCtx.arc(cx + potW * 0.51, potTopY + 24, 12, -Math.PI * 0.5, Math.PI * 0.5);
          simCtx.stroke();

          // 3) 두피 토양 표면 (사막화 갈라진 토양 vs 비옥한 수분·진액 토양)
          simCtx.beginPath();
          simCtx.ellipse(cx, potTopY, potW * 0.5, 16, 0, 0, Math.PI * 2);
          simCtx.fillStyle = isCool ? '#065F46' : '#7F1D1D';
          simCtx.fill();
          simCtx.strokeStyle = isCool ? '#6EE7B7' : '#FCA5A5';
          simCtx.lineWidth = 2;
          simCtx.stroke();

          // 4) Before: 냄비 아래 타오르는 불꽃 + 좌상단 화학 샴푸(물뿌리개)가 잎사귀만 적시고 증발하는 연출
          //    After: 수승화강(水升火降) 청열 순환 화살표 + 진액 방울이 뿌리 깊숙이 스며드는 연출
          if (!isCool) {
            // 냄비 하단 불꽃 파동 (42.0°C 상열)
            for (let f = 0; f < 9; f++) {
              const fx = cx - potW * 0.34 + (f / 8) * (potW * 0.68);
              const fh = 18 + Math.sin(timeSec * 7 + f * 1.3) * 9;
              simCtx.beginPath();
              simCtx.moveTo(fx - 12, potBotY + 22);
              simCtx.quadraticCurveTo(fx, potBotY - fh, fx + 12, potBotY + 22);
              simCtx.fillStyle = f % 2 === 0 ? 'rgba(239, 68, 68, 0.78)' : 'rgba(251, 191, 36, 0.75)';
              simCtx.fill();
            }

            // 좌상단 화학 샴푸 / 물뿌리개 (겉물만 뿌리는 한계 시각화)
            const canX = cx - potW * 0.42;
            const canY = h * 0.22;
            simCtx.fillStyle = 'rgba(148, 163, 184, 0.24)';
            simCtx.strokeStyle = '#94A3B8';
            simCtx.lineWidth = 1.8;
            simCtx.beginPath();
            simCtx.roundRect(canX - 42, canY - 18, 84, 34, 8);
            simCtx.fill();
            simCtx.stroke();
            simCtx.fillStyle = '#E2E8F0';
            simCtx.font = '700 10.5px Pretendard, sans-serif';
            simCtx.textAlign = 'center';
            simCtx.fillText('🧴 탈모샴푸·영양제', canX, canY + 3);

            // 물뿌리개에서 떨어지지만 뜨거운 열기에 닿자마자 증발하는 물방울
            for (let d = 0; d < 6; d++) {
              const prog = (timeSec * 1.4 + d * 0.16) % 1;
              const dx = canX + 46 + prog * 70;
              const dy = canY + 6 + prog * 95;
              if (prog < 0.72) {
                simCtx.beginPath();
                simCtx.arc(dx, dy, 3, 0, Math.PI * 2);
                simCtx.fillStyle = 'rgba(147, 197, 253, 0.75)';
                simCtx.fill();
              } else {
                // 열기에 막혀 수증기로 증발!
                simCtx.beginPath();
                simCtx.arc(dx, dy - (prog - 0.72) * 40, 5, 0, Math.PI * 2);
                simCtx.strokeStyle = 'rgba(252, 165, 165, 0.55)';
                simCtx.stroke();
              }
            }
            simCtx.fillStyle = '#FCA5A5';
            simCtx.font = '700 11px Pretendard, sans-serif';
            simCtx.fillText('✗ 끓는 냄비에 겉물(샴푸)만 부으면 뿌리 도달 전 증발!', canX + 95, canY + 38);
          } else {
            // 수승화강(水升火降) 푸른 청열·진액 순환 파동
            for (let wIdx = 0; wIdx < 12; wIdx++) {
              const p = (timeSec * 0.65 + wIdx * 0.08) % 1;
              const wx = cx - potW * 0.36 + ((wIdx * 53) % (potW * 0.72));
              const wy = potTopY + 18 + p * (potBotY - potTopY - 26);
              simCtx.beginPath();
              simCtx.arc(wx, wy, 4, 0, Math.PI * 2);
              simCtx.fillStyle = wIdx % 2 === 0 ? 'rgba(56, 189, 248, 0.75)' : 'rgba(110, 231, 183, 0.75)';
              simCtx.fill();
            }
          }

          // 5) 3개의 모낭 뿌리(모근)와 식물(모발) 줄기·잎사귀 비교 렌더링
          const roots = [-potW * 0.24, 0, potW * 0.24];
          roots.forEach((rxOff, rIdx) => {
            const rx = cx + rxOff;
            const bulbY = potTopY + 72;
            const bulbR = isCool ? 20 + Math.sin(timeSec * 3 + rIdx) * 1.8 : 9.5;

            // 모구부(모근 뿌리)
            simCtx.beginPath();
            simCtx.arc(rx, bulbY, bulbR, 0, Math.PI * 2);
            simCtx.fillStyle = isCool ? 'rgba(16, 185, 129, 0.42)' : 'rgba(239, 68, 68, 0.38)';
            simCtx.fill();
            simCtx.lineWidth = isCool ? 2.8 : 1.5;
            simCtx.strokeStyle = isCool ? '#6EE7B7' : '#F87171';
            simCtx.stroke();

            // 잔뿌리(모세혈관)
            const rootCount = isCool ? 5 : 2;
            for (let k = 0; k < rootCount; k++) {
              const ang = Math.PI * 0.25 + (k / Math.max(1, rootCount - 1)) * Math.PI * 0.5;
              const len = isCool ? 28 : 11;
              simCtx.beginPath();
              simCtx.moveTo(rx, bulbY + bulbR * 0.6);
              simCtx.lineTo(rx + Math.cos(ang) * len * (k % 2 === 0 ? 1 : -1), bulbY + bulbR * 0.6 + Math.sin(ang) * len);
              simCtx.strokeStyle = isCool ? 'rgba(56, 189, 248, 0.75)' : 'rgba(248, 113, 113, 0.45)';
              simCtx.lineWidth = isCool ? 2 : 1;
              simCtx.stroke();
            }

            // 모발 줄기 & 식물 잎사귀 (Before: 힘없이 휘어지고 말라죽는 단모 / After: 굵고 곧게 뻗어 오르는 3모낭과 푸른 잎)
            const stemH = isCool ? 145 : 78;
            const sway = isCool ? Math.sin(timeSec * 2 + rIdx) * 5 : 26 + Math.sin(timeSec * 4 + rIdx) * 6;
            const topX = rx + sway;
            const topY = potTopY - stemH;

            simCtx.beginPath();
            simCtx.moveTo(rx, bulbY);
            simCtx.quadraticCurveTo(rx + sway * 0.35, potTopY - stemH * 0.45, topX, topY);
            simCtx.strokeStyle = isCool ? '#34D399' : '#D97706';
            simCtx.lineWidth = isCool ? 5.2 : 1.8;
            simCtx.lineCap = 'round';
            simCtx.stroke();

            if (isCool) {
              // 풍성한 다발모 & 싱그러운 잎사귀
              [-1, 1].forEach(dir => {
                simCtx.beginPath();
                simCtx.moveTo(rx, potTopY - 6);
                simCtx.quadraticCurveTo(rx + dir * 18, potTopY - stemH * 0.55, rx + dir * 24 + sway * 0.5, topY + 18);
                simCtx.strokeStyle = '#F8FAFC';
                simCtx.lineWidth = 3.2;
                simCtx.stroke();

                // 싱그러운 초록 잎사귀
                simCtx.beginPath();
                simCtx.ellipse(rx + dir * 16, potTopY - stemH * 0.55, 14, 7, dir * -0.45, 0, Math.PI * 2);
                simCtx.fillStyle = '#10B981';
                simCtx.fill();
              });
            } else {
              // 말라붙은 갈색 잎사귀
              simCtx.beginPath();
              simCtx.ellipse(topX + 10, topY + 12, 9, 4, 0.5, 0, Math.PI * 2);
              simCtx.fillStyle = 'rgba(180, 83, 9, 0.75)';
              simCtx.fill();
            }
          });

          // 6) 상단 실시간 두피 온도 & 모근 상태 비교 배지
          simCtx.textAlign = 'center';
          simCtx.font = '800 15px Pretendard, sans-serif';
          if (isCool) {
            simCtx.fillStyle = '#6EE7B7';
            simCtx.fillText('❄️ 학술 검증 수승화강(水升火降) 청열 완료 : 두피 열독 완화 및 모유두세포·모근 재생', cx, potBotY + 52);
          } else {
            simCtx.fillStyle = '#FCA5A5';
            simCtx.fillText('🔥 상열하한(上熱下寒) 두피 열독 사막화 : 진액 고갈 및 모근 위축 (표피 관리의 한계)', cx, potBotY + 52);
          }
          simCtx.textAlign = 'left';
          simCtx.restore();
        } else {
          // ==================================================================
          // STORY 03 (Gongjindan): 황제의 불로장생을 위한 처방, 생명력을 깨우는 사향(麝香)
          // [사향의 약리 기전 시뮬레이션: 거대 수문(막힌 기혈) 개방 ➔ 전신 혈관 생명수 도달]
          // - Before: 꽉 막힌 거대한 수문(막힌 기혈·상열하한 울체) 앞에서 에너지가 차단되어
          //   전신과 뇌 끝까지 이어지는 혈관망이 메말라 어둡게 정체된 모습.
          // - After: 24K 금박을 두른 황제공진단이 수문 중앙에 닿자마자 강력한 황금빛 파동(개규 開竅)이
          //   폭발하듯 퍼져나가며 수문이 양옆으로 활짝 열리고, 막혀있던 생명수(사향·녹용·당귀 기혈)가
          //   전신의 메마른 혈관을 타고 머리끝(뇌신경)부터 발끝까지 단숨에 뻗어나가는 3D 모션.
          // ==================================================================
          if (!simManualOverride) {
            const autoPhase = (timeSec % 10.4) < 4.8 ? 'before' : 'after';
            if (autoPhase !== simMode) {
              simMode = autoPhase;
              document.getElementById('btn-sim-before')?.classList.toggle('active', simMode === 'before');
              document.getElementById('btn-sim-after')?.classList.toggle('active', simMode === 'after');
            }
          }

          const isOpened = simMode === 'after';
          const cx = w * 0.5;
          const gateY = h * 0.48;
          const gateW = Math.min(w * 0.54, 380);
          const gateH = 54;
          const subCycle = timeSec % 5.6;
          const openRatio = isOpened ? Math.min(1, subCycle / 1.1) : 0;

          // 1) 배경 황금빛 사향 개규(開竅) 오라 vs 어두운 기혈 울체 배경
          const bgGlow = simCtx.createRadialGradient(cx, gateY, 16, cx, gateY, Math.max(w, h) * 0.55);
          if (isOpened) {
            bgGlow.addColorStop(0, 'rgba(212, 175, 55, 0.34)');
            bgGlow.addColorStop(0.45, 'rgba(245, 158, 11, 0.14)');
            bgGlow.addColorStop(0.75, 'rgba(16, 185, 129, 0.08)');
            bgGlow.addColorStop(1, 'rgba(14, 11, 8, 0)');
          } else {
            bgGlow.addColorStop(0, 'rgba(239, 68, 68, 0.20)');
            bgGlow.addColorStop(0.5, 'rgba(30, 27, 24, 0.15)');
            bgGlow.addColorStop(1, 'rgba(14, 11, 8, 0)');
          }
          simCtx.fillStyle = bgGlow;
          simCtx.fillRect(0, 0, w, h);

          simCtx.save();

          // 2) 전신 혈관·경락 네트워크 (수문 위쪽: 뇌·상초 혈관망 / 수문 아래쪽: 심장·신장·사지 말초 혈관망)
          const branches = [
            // 상단(머리끝·뇌신경 방향) 5개 주요 혈관 줄기
            { sx: cx, sy: gateY - 12, cx1: cx - 40, cy1: h * 0.30, ex: cx - 150, ey: h * 0.15, label: '뇌해마(NGF)' },
            { sx: cx, sy: gateY - 12, cx1: cx - 18, cy1: h * 0.26, ex: cx - 65, ey: h * 0.12, label: '전두엽·집중력' },
            { sx: cx, sy: gateY - 12, cx1: cx, cy1: h * 0.25, ex: cx, ey: h * 0.10, label: '백회(머리끝 기혈)' },
            { sx: cx, sy: gateY - 12, cx1: cx + 18, cy1: h * 0.26, ex: cx + 65, ey: h * 0.12, label: '뇌혈류 순환' },
            { sx: cx, sy: gateY - 12, cx1: cx + 40, cy1: h * 0.30, ex: cx + 150, ey: h * 0.15, label: '자율신경 안정' },
            // 하단(심장·신장·발끝 말초 방향) 5개 주요 혈관 줄기
            { sx: cx, sy: gateY + 12, cx1: cx - 45, cy1: h * 0.62, ex: cx - 155, ey: h * 0.76, label: '상열하한 해소' },
            { sx: cx, sy: gateY + 12, cx1: cx - 20, cy1: h * 0.65, ex: cx - 70, ey: h * 0.80, label: '신장 원기(元氣)' },
            { sx: cx, sy: gateY + 12, cx1: cx, cy1: h * 0.66, ex: cx, ey: h * 0.82, label: '용천(발끝 말초혈관)' },
            { sx: cx, sy: gateY + 12, cx1: cx + 20, cy1: h * 0.65, ex: cx + 70, ey: h * 0.80, label: '조혈·면역 활성' },
            { sx: cx, sy: gateY + 12, cx1: cx + 45, cy1: h * 0.62, ex: cx + 155, ey: h * 0.76, label: '만성피로 젖산배출' }
          ];

          branches.forEach((br, bIdx) => {
            // 혈관 줄기 렌더링 (Before: 메마르고 어두운 회갈색 실선 / After: 황금빛·청록빛 생명수가 흐르는 굵은 혈관)
            simCtx.beginPath();
            simCtx.moveTo(br.sx, br.sy);
            simCtx.quadraticCurveTo(br.cx1, br.cy1, br.ex, br.ey);
            simCtx.strokeStyle = isOpened ? 'rgba(212, 175, 55, 0.68)' : 'rgba(148, 163, 184, 0.20)';
            simCtx.lineWidth = isOpened ? 3.2 : 1.3;
            simCtx.stroke();

            // After: 수문이 열리면서 생명수(사향 L-Muscone + 녹용 + 당귀) 입자가 혈관 끝까지 뻗어나가는 모션
            if (isOpened) {
              for (let pIdx = 0; pIdx < 3; pIdx++) {
                const t = (timeSec * 1.35 + pIdx * 0.33 + bIdx * 0.07) % 1;
                const inv = 1 - t;
                const px = inv * inv * br.sx + 2 * inv * t * br.cx1 + t * t * br.ex;
                const py = inv * inv * br.sy + 2 * inv * t * br.cy1 + t * t * br.ey;
                simCtx.beginPath();
                simCtx.arc(px, py, 4.2, 0, Math.PI * 2);
                simCtx.fillStyle = pIdx === 0 ? '#FDE68A' : (pIdx === 1 ? '#34D399' : '#38BDF8');
                simCtx.fill();
              }
            }

            // 말단 노드 및 라벨
            simCtx.beginPath();
            simCtx.arc(br.ex, br.ey, isOpened ? 6.5 : 3.5, 0, Math.PI * 2);
            simCtx.fillStyle = isOpened ? '#FDE68A' : 'rgba(239, 68, 68, 0.45)';
            simCtx.fill();

            if (bIdx % 2 === 0) {
              simCtx.fillStyle = isOpened ? '#FDE68A' : 'rgba(255,255,255,0.42)';
              simCtx.font = '700 10px Pretendard, sans-serif';
              simCtx.textAlign = 'center';
              simCtx.fillText(br.label, br.ex, br.ey + (bIdx < 5 ? -10 : 18));
            }
          });

          // 3) 중앙 거대 수문 (Floodgate of Qi & Blood)
          const doorW = gateW * 0.46;
          const slideX = openRatio * (gateW * 0.38);

          // 좌측 수문 문짝
          simCtx.fillStyle = isOpened ? 'rgba(30, 41, 59, 0.72)' : 'rgba(127, 29, 29, 0.82)';
          simCtx.strokeStyle = isOpened ? '#D4AF37' : '#F87171';
          simCtx.lineWidth = 2.4;
          simCtx.beginPath();
          simCtx.roundRect(cx - doorW - slideX, gateY - gateH * 0.5, doorW - 2, gateH, 8);
          simCtx.fill();
          simCtx.stroke();

          // 우측 수문 문짝
          simCtx.beginPath();
          simCtx.roundRect(cx + 2 + slideX, gateY - gateH * 0.5, doorW - 2, gateH, 8);
          simCtx.fill();
          simCtx.stroke();

          simCtx.fillStyle = isOpened ? '#FDE68A' : '#FCA5A5';
          simCtx.font = '800 11px Pretendard, sans-serif';
          simCtx.textAlign = 'center';
          simCtx.fillText(isOpened ? '◀ 개규(開竅) 수문 개방' : '🔒 막힌 기혈 수문', cx - doorW * 0.5 - slideX, gateY + 4);
          simCtx.fillText(isOpened ? '수문 개방 (수승화강) ▶' : '원기 차단·울체 🔒', cx + doorW * 0.5 + slideX, gateY + 4);

          // 4) 중앙 24K 순금박 황제공진단 환(丸) & 폭발적 황금 파동(Shockwave)
          if (isOpened) {
            for (let r = 0; r < 3; r++) {
              const p = (timeSec * 0.85 + r * 0.33) % 1;
              simCtx.beginPath();
              simCtx.arc(cx, gateY, 22 + p * 165, 0, Math.PI * 2);
              simCtx.strokeStyle = 'rgba(253, 230, 138, ' + ((1 - p) * 0.72).toFixed(2) + ')';
              simCtx.lineWidth = 2.6;
              simCtx.stroke();
            }

            // 24K 순금박 공진단 구체
            const orbGrad = simCtx.createRadialGradient(cx - 8, gateY - 8, 3, cx, gateY, 26);
            orbGrad.addColorStop(0, '#FFFBEB');
            orbGrad.addColorStop(0.45, '#FACC15');
            orbGrad.addColorStop(1, '#B45309');
            simCtx.beginPath();
            simCtx.arc(cx, gateY, 25, 0, Math.PI * 2);
            simCtx.fillStyle = orbGrad;
            simCtx.fill();
            simCtx.lineWidth = 2.5;
            simCtx.strokeStyle = '#FEF08A';
            simCtx.stroke();

            simCtx.fillStyle = '#1C1917';
            simCtx.font = '900 10.5px Pretendard, sans-serif';
            simCtx.fillText('정품 사향', cx, gateY + 4);
          }

          // 5) 하단 실시간 약리 기전 요약 배지
          simCtx.font = '800 14.5px Pretendard, sans-serif';
          if (isOpened) {
            simCtx.fillStyle = '#FDE68A';
            simCtx.fillText('✦ 사향(麝香) 개규(開竅) 파동으로 막힌 기혈의 수문 개방! 녹용·당귀의 생명수가 머리끝부터 발끝까지 도달', cx, h * 0.89);
          } else {
            simCtx.fillStyle = '#FCA5A5';
            simCtx.fillText('⚠️ 기혈의 수문이 꽉 막힌 만성 번아웃 상태 : 일반 영양제를 부어도 말초·뇌혈관까지 도달 불가', cx, h * 0.89);
          }
          simCtx.textAlign = 'left';
          simCtx.restore();
        }
      }

      // ====================================================================
      // 4B. EMPEROR GONGJINDAN 10-PAGE BROCHURE PANORAMA CAROUSEL ENGINE
      // ====================================================================
      (function initGjdPanoramaArchive() {
        const viewport = document.getElementById('gjd-panorama-viewport');
        const track = document.getElementById('gjd-panorama-track');
        const counterEl = document.getElementById('gjd-pano-counter');
        const autoBtn = document.getElementById('gjd-pano-auto-btn');
        if (!viewport || !track) return;

        const slides = Array.from(track.querySelectorAll('.gjd-pano-slide'));
        const thumbs = Array.from(document.querySelectorAll('.gjd-pano-thumb-pill'));
        let activeIdx = 0;
        let autoPlay = true;

        function centerSlide(idx, smooth) {
          if (!slides.length) return;
          activeIdx = ((idx % slides.length) + slides.length) % slides.length;
          slides.forEach((sl, i) => sl.classList.toggle('is-active', i === activeIdx));
          thumbs.forEach((th, i) => th.classList.toggle('active', i === activeIdx));
          if (counterEl) {
            const n = activeIdx + 1;
            counterEl.textContent = (n < 10 ? '0' + n : '' + n) + ' / ' + slides.length;
          }
          const targetSlide = slides[activeIdx];
          if (targetSlide) {
            const scrollTarget = targetSlide.offsetLeft - (viewport.clientWidth - targetSlide.offsetWidth) * 0.5;
            viewport.scrollTo({ left: Math.max(0, scrollTarget), behavior: smooth === false ? 'auto' : 'smooth' });
          }
          const targetThumb = thumbs[activeIdx];
          const thumbsBar = document.getElementById('gjd-pano-thumbs-bar');
          if (targetThumb && thumbsBar) {
            const thumbTarget = targetThumb.offsetLeft - (thumbsBar.clientWidth - targetThumb.offsetWidth) * 0.5;
            thumbsBar.scrollTo({ left: Math.max(0, thumbTarget), behavior: 'smooth' });
          }
        }

        window.selectGjdPanorama = function(idx, manual) {
          if (manual) {
            autoPlay = false;
            if (autoBtn) {
              autoBtn.classList.remove('active');
              autoBtn.textContent = '▶ 자동 파노라마 OFF';
            }
          }
          centerSlide(idx, true);
        };

        window.stepGjdPanorama = function(dir) {
          window.selectGjdPanorama(activeIdx + dir, true);
        };

        window.toggleGjdPanoramaAuto = function() {
          autoPlay = !autoPlay;
          if (autoBtn) {
            autoBtn.classList.toggle('active', autoPlay);
            autoBtn.textContent = autoPlay ? '⏯ 자동 파노라마 ON' : '▶ 자동 파노라마 OFF';
          }
        };

        function resolveSlideImageSrc(sl) {
          if (!sl) return '';
          const mainImg = sl.querySelector('img.gjd-pano-main-img') || sl.querySelector('.gjd-pano-img-wrap img:not(.emoji)');
          if (mainImg) {
            const attrSrc = mainImg.getAttribute('src') || '';
            const propSrc = mainImg.src || '';
            if (propSrc && !propSrc.includes('s.w.org/images/core/emoji')) return propSrc;
            if (attrSrc && !attrSrc.includes('s.w.org/images/core/emoji')) return attrSrc;
          }
          return sl.getAttribute('data-img') || sl.dataset.img || '';
        }

        window.getGjdPanoramaGalleryList = function() {
          return slides.map((sl, i) => ({
            src: resolveSlideImageSrc(sl),
            code: sl.getAttribute('data-code') || ('P.' + (i + 1 < 10 ? '0' + (i + 1) : '' + (i + 1))),
            tag: sl.getAttribute('data-tag') || '',
            short: sl.getAttribute('data-short') || ((i + 1 < 10 ? '0' + (i + 1) : '' + (i + 1)) + 'P'),
            title: sl.getAttribute('data-title') || (sl.querySelector('.gjd-pano-slide-caption strong')?.textContent || ''),
            desc: sl.getAttribute('data-desc') || (sl.querySelector('.gjd-pano-slide-caption span')?.textContent || ''),
            isGjdPanorama: true
          }));
        };

        window.openGjdPanoramaLightbox = function(idx) {
          const targetIdx = typeof idx === 'number' ? idx : activeIdx;
          window.selectGjdPanorama(targetIdx, true);
          const galleryList = window.getGjdPanoramaGalleryList();
          const safeIdx = ((targetIdx % galleryList.length) + galleryList.length) % galleryList.length;
          const targetItem = galleryList[safeIdx];
          if (targetItem && targetItem.src && window.openCleanLightbox) {
            window.openCleanLightbox(targetItem.src, galleryList, safeIdx);
          }
        };

        window.zoomActiveGjdPanorama = function() {
          window.openGjdPanoramaLightbox(activeIdx);
        };

        let lastPanoDragDistance = 0;
        window.handleGjdSlideClick = function(idx) {
          if (lastPanoDragDistance > 10) {
            lastPanoDragDistance = 0;
            return;
          }
          window.openGjdPanoramaLightbox(idx);
        };

        // Keep activeIdx synced when user manually scrolls/swipes the panorama viewport
        let scrollSyncTimer = null;
        viewport.addEventListener('scroll', () => {
          if (scrollSyncTimer) clearTimeout(scrollSyncTimer);
          scrollSyncTimer = setTimeout(() => {
            if (!slides.length) return;
            const vpCenter = viewport.scrollLeft + viewport.clientWidth * 0.5;
            let bestIdx = activeIdx;
            let minDist = Infinity;
            slides.forEach((sl, i) => {
              const slCenter = sl.offsetLeft + sl.offsetWidth * 0.5;
              const d = Math.abs(slCenter - vpCenter);
              if (d < minDist) {
                minDist = d;
                bestIdx = i;
              }
            });
            if (bestIdx !== activeIdx) {
              activeIdx = bestIdx;
              slides.forEach((sl, i) => sl.classList.toggle('is-active', i === activeIdx));
              thumbs.forEach((th, i) => th.classList.toggle('active', i === activeIdx));
              if (counterEl) {
                const n = activeIdx + 1;
                counterEl.textContent = (n < 10 ? '0' + n : '' + n) + ' / ' + slides.length;
              }
            }
          }, 90);
        }, { passive: true });

        // Drag-to-scroll inside panorama viewport
        let pDown = false, pStartX = 0, pStartScroll = 0;
        viewport.addEventListener('pointerdown', (e) => {
          if (e.target.closest('button')) return;
          e.stopPropagation();
          pDown = true;
          lastPanoDragDistance = 0;
          pStartX = e.clientX;
          pStartScroll = viewport.scrollLeft;
        });
        window.addEventListener('pointermove', (e) => {
          if (!pDown) return;
          const dx = pStartX - e.clientX;
          lastPanoDragDistance = Math.max(lastPanoDragDistance, Math.abs(dx));
          if (Math.abs(dx) > 6) {
            autoPlay = false;
            if (autoBtn) {
              autoBtn.classList.remove('active');
              autoBtn.textContent = '▶ 자동 파노라마 OFF';
            }
          }
          viewport.scrollLeft = pStartScroll + dx * 1.25;
        });
        window.addEventListener('pointerup', () => { pDown = false; });

        setInterval(() => {
          if (!autoPlay) return;
          const lbEl = document.getElementById('plate-lightbox');
          if (lbEl && lbEl.classList.contains('open')) return;
          const card = document.getElementById('gjd-panorama-card');
          if (!card || !card.classList.contains('is-active-plate')) return;
          centerSlide(activeIdx + 1, true);
        }, 3800);

        setTimeout(() => centerSlide(0, false), 220);
      })();

      // ====================================================================
      // 5. MASTER 60FPS ANIMATION LOOP
      // ====================================================================
      let lastNow = performance.now();

      function animateAll(now) {
        const dt = Math.min(0.1, (now - lastNow) * 0.001);
        lastNow = now;
        const timeSec = now * 0.001;

        if (window.innerWidth <= 1024) {
          moveContainer.style.transform = 'none';
          const maxDocScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const scrollNorm = Math.max(0, Math.min(1, window.scrollY / maxDocScroll));
          progressBar.style.width = (scrollNorm * 100).toFixed(1) + '%';

          if (typeof window.applyInlineScrollBaPct === 'function') {
            const autoWave = 0.5 - 0.5 * Math.cos(timeSec * 1.85);
            const autoBaPct = 6 + autoWave * 88;
            window.applyInlineScrollBaPct(autoBaPct);
          }
          if (typeof window.syncIdeaA3DScroll === 'function') {
            window.syncIdeaA3DScroll(scrollNorm);
          }

          const vpCenterY = window.innerHeight * 0.5;
          let closestIdx = 0, minDistance = Infinity;
          plates.forEach((plate, idx) => {
            const rect = plate.getBoundingClientRect();
            const distY = (rect.top + rect.height * 0.5) - vpCenterY;
            if (Math.abs(distY) < minDistance) { minDistance = Math.abs(distY); closestIdx = idx; }
            const cleanMedia = plate.querySelector('.lusion-clean-media');
            if (cleanMedia && !plate.classList.contains('is-ba-scan-plate') && plate.id !== 'runway-scroll-ba-plate') {
              cleanMedia.style.transform = 'none';
            }
          });
          plates.forEach((p, idx) => p.classList.toggle('is-active-plate', idx === closestIdx));
        } else {
          // Mobile Touch Momentum Inertia Coasting (same feel as Desktop Wheel)
          if (!isTouchActive && Math.abs(touchInertiaVelX) > 1.0) {
            updateBounds();
            targetX = Math.max(0, Math.min(maxScrollX, targetX + touchInertiaVelX * dt));
            touchInertiaVelX *= Math.pow(0.915, dt * 60);
            if (targetX <= 0 || targetX >= maxScrollX) touchInertiaVelX = 0;
          }

          // Horizontal Runway Smooth Lerp + Scroll-Driven Before/After 3D Scan Transformation
          currentX += (targetX - currentX) * 0.085;
          const velocity = (targetX - currentX) * 0.0025;
          const clampedSkew = Math.max(-1.6, Math.min(1.6, -velocity));

          moveContainer.style.transform = 'translate3d(' + (-currentX.toFixed(2)) + 'px, 0, 0) skewX(' + clampedSkew.toFixed(2) + 'deg)';
          const scrollNorm = maxScrollX > 0 ? Math.max(0, Math.min(1, currentX / maxScrollX)) : 0;
          progressBar.style.width = (scrollNorm * 100).toFixed(1) + '%';

          if (typeof window.applyInlineScrollBaPct === 'function') {
            const autoWave = 0.5 - 0.5 * Math.cos(timeSec * 1.85);
            const autoBaPct = 6 + autoWave * 88;
            window.applyInlineScrollBaPct(autoBaPct);
          }
          if (typeof window.syncIdeaA3DScroll === 'function') {
            window.syncIdeaA3DScroll(scrollNorm);
          }

          const viewportCenter = currentX + wrapper.clientWidth * 0.5;
          let closestIdx = 0, minDistance = Infinity;

          plates.forEach((plate, idx) => {
            const dist = (plate.offsetLeft + plate.offsetWidth * 0.5) - viewportCenter;
            if (Math.abs(dist) < minDistance) { minDistance = Math.abs(dist); closestIdx = idx; }
            const cleanMedia = plate.querySelector('.lusion-clean-media');
            if (cleanMedia && !plate.classList.contains('is-ba-scan-plate') && plate.id !== 'runway-scroll-ba-plate') {
              if (cleanMedia.classList.contains('is-contain-fit') || cleanMedia.classList.contains('is-video-contain-fit')) {
                cleanMedia.style.transform = 'none';
              } else {
                const parallaxX = Math.max(-28, Math.min(28, dist * -0.04));
                cleanMedia.style.transform = 'scale(1.06) translate3d(' + parallaxX.toFixed(1) + 'px, 0, 0)';
              }
            }
          });

          plates.forEach((p, idx) => p.classList.toggle('is-active-plate', idx === closestIdx));
        }

        // Advance Every Plate's Multi-Frame Motion Video & 60fps FX Overlay
        motionStages.forEach((ms, sIdx) => {
          ms.elapsed = (ms.elapsed + dt) % ms.duration;
          const cycleNorm = ms.elapsed / ms.duration;
          if (ms.progFill) ms.progFill.style.width = (cycleNorm * 100).toFixed(1) + '%';

          if (ms.frames.length > 1 && ms.layerA && ms.layerB) {
            const targetIdx = Math.min(ms.frames.length - 1, Math.floor(cycleNorm * ms.frames.length));
            if (targetIdx !== ms.currIdx) {
              ms.currIdx = targetIdx;
              applyStageFrame(ms, targetIdx);
            }
          }

          // Continuous 3D Ken Burns / Breathing Zoom camera motion
          const isBreathingZoom = ms.fxType === 'warm-breath-zoom';
          const zoom = isBreathingZoom
            ? 1.055 + 0.055 * Math.sin(timeSec * 1.35)
            : 1.03 + 0.06 * Math.sin(timeSec * 0.7 + sIdx);
          const panX = Math.cos(timeSec * 0.55 + sIdx) * (isBreathingZoom ? 8 : 12);
          const panY = Math.sin(timeSec * 0.45 + sIdx) * (isBreathingZoom ? 5 : 8);
          const transformStr = 'scale(' + zoom.toFixed(4) + ') translate3d(' + panX.toFixed(1) + 'px, ' + panY.toFixed(1) + 'px, 0)';
          if (ms.layerA) ms.layerA.style.transform = transformStr;
          if (ms.layerB) ms.layerB.style.transform = transformStr;

          drawPlateMotionFx(ms, timeSec, cycleNorm);
        });

        drawSimCanvas(timeSec);
        requestAnimationFrame(animateAll);
      }

      // ====================================================================
      // 6. OUR SIGNATURE 3D PORCELAIN HUMAN BODY MODEL FOR 9TH CARD (수정사항 3)
      // ====================================================================
      (async function initOur3DBodyModelInCard9() {
        const canvas = document.getElementById('diet-our-3d-body-canvas');
        const stageEl = document.getElementById('diet-our-3d-body-stage');
        const hintEl = document.getElementById('diet-3d-loading-hint');
        if (!canvas || !stageEl) return;

        try {
          const THREE = await import('https://esm.sh/three@0.166.0');
          const { GLTFLoader } = await import('https://esm.sh/three@0.166.0/examples/jsm/loaders/GLTFLoader.js');
          const { DRACOLoader } = await import('https://esm.sh/three@0.166.0/examples/jsm/loaders/DRACOLoader.js');
          const { OrbitControls } = await import('https://esm.sh/three@0.166.0/examples/jsm/controls/OrbitControls.js');

          const scene = new THREE.Scene();
          const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
          camera.position.set(0, 0.25, 3.35);

          const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer.outputColorSpace = THREE.SRGBColorSpace;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.15;

          const controls = new OrbitControls(camera, canvas);
          controls.enableDamping = true;
          controls.dampingFactor = 0.06;
          controls.enablePan = false;
          controls.minDistance = 1.8;
          controls.maxDistance = 4.6;
          controls.target.set(0, 0.12, 0);
          controls.autoRotate = true;
          controls.autoRotateSpeed = 1.25;

          function syncSize() {
            const r = stageEl.getBoundingClientRect();
            const w = Math.max(180, r.width);
            const h = Math.max(200, r.height);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
          }
          syncSize();
          window.addEventListener('resize', syncSize);
          setTimeout(syncSize, 250);
          setTimeout(syncSize, 800);

          const lightDir = new THREE.Vector3(0.45, 0.72, 0.85).normalize();

          function createPorcelainSkinMaterial(opacityVal) {
            return new THREE.ShaderMaterial({
              transparent: true,
              depthWrite: false,
              side: THREE.FrontSide,
              uniforms: {
                uBaseColor: { value: new THREE.Color('#FCF8F2') },
                uShadowColor: { value: new THREE.Color('#E5D5C3') },
                uRimColor: { value: new THREE.Color('#D4AF37') },
                uOpacity: { value: opacityVal },
                uLightDir: { value: lightDir }
              },
              vertexShader: [
                'varying vec3 vNormal;',
                'varying vec3 vViewDir;',
                'void main() {',
                '  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);',
                '  vNormal = normalize(normalMatrix * normal);',
                '  vViewDir = normalize(-mvPos.xyz);',
                '  gl_Position = projectionMatrix * mvPos;',
                '}'
              ].join('\\n'),
              fragmentShader: [
                'uniform vec3 uBaseColor;',
                'uniform vec3 uShadowColor;',
                'uniform vec3 uRimColor;',
                'uniform float uOpacity;',
                'uniform vec3 uLightDir;',
                'varying vec3 vNormal;',
                'varying vec3 vViewDir;',
                'void main() {',
                '  vec3 N = normalize(vNormal);',
                '  vec3 V = normalize(vViewDir);',
                '  vec3 L = normalize((viewMatrix * vec4(uLightDir, 0.0)).xyz);',
                '  float ndl = dot(N, L) * 0.5 + 0.5;',
                '  float toon = smoothstep(0.32, 0.65, ndl);',
                '  vec3 col = mix(uShadowColor, uBaseColor, toon);',
                '  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.3);',
                '  col = mix(col, uRimColor, fresnel * 0.42);',
                '  float alpha = clamp(uOpacity + fresnel * 0.36, 0.08, 0.92);',
                '  gl_FragColor = vec4(col, alpha);',
                '}'
              ].join('\\n')
            });
          }

          function createCelMaterial(baseHex, shadowHex, rimHex, opacityVal) {
            const isTrans = opacityVal < 0.99;
            return new THREE.ShaderMaterial({
              transparent: isTrans,
              depthWrite: !isTrans,
              side: THREE.DoubleSide,
              uniforms: {
                uBase: { value: new THREE.Color(baseHex) },
                uShadow: { value: new THREE.Color(shadowHex) },
                uRim: { value: new THREE.Color(rimHex || '#FFFDF9') },
                uOpacity: { value: opacityVal },
                uLightDir: { value: lightDir }
              },
              vertexShader: [
                'varying vec3 vNormal;',
                'varying vec3 vViewDir;',
                'void main() {',
                '  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);',
                '  vNormal = normalize(normalMatrix * normal);',
                '  vViewDir = normalize(-mvPos.xyz);',
                '  gl_Position = projectionMatrix * mvPos;',
                '}'
              ].join('\\n'),
              fragmentShader: [
                'uniform vec3 uBase;',
                'uniform vec3 uShadow;',
                'uniform vec3 uRim;',
                'uniform float uOpacity;',
                'uniform vec3 uLightDir;',
                'varying vec3 vNormal;',
                'varying vec3 vViewDir;',
                'void main() {',
                '  vec3 N = normalize(vNormal);',
                '  if (!gl_FrontFacing) N = -N;',
                '  vec3 V = normalize(vViewDir);',
                '  vec3 L = normalize((viewMatrix * vec4(uLightDir, 0.0)).xyz);',
                '  float ndl = dot(N, L) * 0.5 + 0.5;',
                '  float celBand = ndl > 0.66 ? 1.0 : (ndl > 0.36 ? 0.55 : 0.12);',
                '  vec3 col = mix(uShadow, uBase, celBand);',
                '  float rim = smoothstep(0.62, 0.92, 1.0 - max(dot(N, V), 0.0));',
                '  col = mix(col, uRim, rim * 0.35);',
                '  gl_FragColor = vec4(col, uOpacity);',
                '}'
              ].join('\\n')
            });
          }

          const bodyRoot = new THREE.Group();
          bodyRoot.position.set(0, -0.02, 0);
          scene.add(bodyRoot);

          const dracoLoader = new DRACOLoader();
          dracoLoader.setDecoderPath('draco/');
          const gltfLoader = new GLTFLoader();
          gltfLoader.setDRACOLoader(dracoLoader);

          let femaleModel = null;
          let maleModel = null;

          // 1) Female Porcelain Skin (Default)
          gltfLoader.load('models/skinF2.glb', (gltf) => {
            femaleModel = gltf.scene;
            const mat = createPorcelainSkinMaterial(0.38);
            femaleModel.traverse((c) => {
              if (c.isMesh) {
                c.material = mat;
                c.renderOrder = 3;
              }
            });
            bodyRoot.add(femaleModel);
            if (hintEl) hintEl.style.display = 'none';
            syncSize();
          });

          // 2) Male Porcelain Skin
          gltfLoader.load('models/skinMB2.glb', (gltf) => {
            maleModel = gltf.scene;
            const mat = createPorcelainSkinMaterial(0.38);
            maleModel.traverse((c) => {
              if (c.isMesh) {
                c.material = mat;
                c.renderOrder = 3;
              }
            });
            maleModel.visible = false;
            bodyRoot.add(maleModel);
          });

          // 3) Skeleton
          gltfLoader.load('models/Skeleton.glb', (gltf) => {
            const skel = gltf.scene;
            const skelMat = createCelMaterial('#F5EFE4', '#CBBBA4', '#FFFFFF', 0.58);
            skel.traverse((c) => {
              if (c.isMesh) {
                c.material = skelMat;
                c.renderOrder = 1;
              }
            });
            bodyRoot.add(skel);
          });

          // 4) Core Metabolic & Digestive Organs (Liver, Stomach, Intestine)
          const organConfigs = [
            { file: 'models/liver.glb', base: '#D47B6A', shadow: '#9B4B3E', rim: '#FADAD3', pos: [-0.07, 0.30, 0.05], scale: 0.04 },
            { file: 'models/stomach.glb', base: '#E99B72', shadow: '#B6633D', rim: '#FDE4D4', pos: [0.05, 0.25, 0.06], scale: 0.25 },
            { file: 'models/intestine.glb', base: '#E2A689', shadow: '#AD6E52', rim: '#FCE9DF', pos: [0.00, 0.06, 0.05], scale: 0.095 }
          ];
          organConfigs.forEach((cfg) => {
            gltfLoader.load(cfg.file, (gltf) => {
              const org = gltf.scene;
              org.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
              org.scale.setScalar(cfg.scale);
              const mat = createCelMaterial(cfg.base, cfg.shadow, cfg.rim, 0.96);
              org.traverse((c) => {
                if (c.isMesh) {
                  c.material = mat;
                  c.renderOrder = 2;
                }
              });
              bodyRoot.add(org);
            });
          });

          window.switchDietCard3DGender = function(gender) {
            if (femaleModel) femaleModel.visible = (gender === 'female');
            if (maleModel) maleModel.visible = (gender === 'male');
            document.getElementById('btn-diet-3d-female')?.classList.toggle('active', gender === 'female');
            document.getElementById('btn-diet-3d-male')?.classList.toggle('active', gender === 'male');
          };

          window.resetDietCard3DView = function() {
            camera.position.set(0, 0.25, 3.35);
            controls.target.set(0, 0.12, 0);
            controls.update();
          };

          function render3DLoop() {
            requestAnimationFrame(render3DLoop);
            controls.update();
            renderer.render(scene, camera);
          }
          render3DLoop();
        } catch (err) {
          console.warn('3D Body Model fallback:', err);
        }
      })();

      requestAnimationFrame(animateAll);
    })();
  </script>
  <!-- Floating Visibility Mode Small Icon Button (Bottom-Right) -->
  <button type="button" id="floating-hanji-mode-btn" class="floating-hanji-btn" onclick="window.cycleDetailVisibilityMode()" title="화면 시안성 모드 전환 (한지 베이지 / 다크 / 큰글씨)" aria-label="화면 모드 전환">
    <span class="hanji-icon">📜</span>
    <span class="hanji-tooltip" id="vis-mode-label">한지 베이지 (ON)</span>
  </button>
  <script src="visit-tracker.js"></script>
</body>
</html>`;
}

const outDir = __dirname;
const masterCfgPath = path.join(outDir, 'detail-pages-config.json');
let pagesSource = PAGES;
let globalCardStyle = null;
let globalNavTabs = null;
let globalDevCustom = null;

if (fs.existsSync(masterCfgPath)) {
  try {
    const parsedCfg = JSON.parse(fs.readFileSync(masterCfgPath, 'utf8'));
    if (parsedCfg && Array.isArray(parsedCfg.pages) && parsedCfg.pages.length > 0) {
      pagesSource = parsedCfg.pages;
      globalCardStyle = parsedCfg.globalCardStyle || null;
      globalNavTabs = Array.isArray(parsedCfg.headerNavTabs) && parsedCfg.headerNavTabs.length > 0 ? parsedCfg.headerNavTabs : null;
      globalDevCustom = parsedCfg.globalDevCustom || null;
    }
  } catch (err) {
    console.warn('[WARN] Failed to parse detail-pages-config.json, falling back to PAGES:', err.message);
  }
}

const cliPageArg = process.argv.find(a => a.startsWith('--page='));
const targetPageFilter = cliPageArg ? cliPageArg.split('=')[1].trim() : null;
const { buildPageHtml: compileUnifiedPageHtml } = require('./bareun-detail-compiler.js');
const { compileHomeStoryHtml } = require('./home-story-compiler.js');
const { buildGeoEntityDossierHtml } = require('./geo-entity-dossier.js');

pagesSource.forEach(p => {
  const isHome = Boolean(p.isHomeStory || p.file === 'index.html' || p.slug === 'home');
  if (targetPageFilter && p.file !== targetPageFilter && p.slug !== targetPageFilter && !(isHome && targetPageFilter === 'story-3d.html')) {
    return;
  }
  if (isHome) {
    const story3dPath = path.join(outDir, 'story-3d.html');
    const indexPath = path.join(outDir, 'index.html');
    const templatePath = fs.existsSync(story3dPath) ? story3dPath : indexPath;
    if (fs.existsSync(templatePath)) {
      const baseHtml = fs.readFileSync(templatePath, 'utf8');
      const homeHtml = compileHomeStoryHtml(Object.assign({}, p, { _globalDevCustom: globalDevCustom }), baseHtml);
      fs.writeFileSync(indexPath, homeHtml, 'utf8');
      fs.writeFileSync(story3dPath, homeHtml, 'utf8');
      console.log('Synced Home 3D Cinema page: index.html & story-3d.html (' + homeHtml.length + ' bytes)');
    }
    return;
  }
  const mergedPage = Object.assign({}, p, {
    cardStyle: Object.assign({}, globalCardStyle || {}, p.cardStyle || {}),
    _globalNavTabs: globalNavTabs,
    _globalDevCustom: globalDevCustom
  });
  let html = compileUnifiedPageHtml(mergedPage);
  const slugKey = p.slug || String(p.file || '').replace(/\.html$/i, '');
  const dossier = buildGeoEntityDossierHtml(slugKey);
  if (dossier && !/id=["']bareun-geo-ssr-top-dossier["']/i.test(html)) {
    html = html.replace(/(<body[^>]*>)/i, '$1\n  ' + dossier);
  }
  fs.writeFileSync(path.join(outDir, p.file), html, 'utf8');
  console.log('Generated Sample A / Home Story page:', p.file, '(' + html.length + ' bytes)');
});
