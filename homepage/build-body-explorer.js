/**
 * 바른한의원 대전본점 · 풀스크린 3D 인체모형(우측 진료 살펴보기 + 하단 근육·신경·관절·혈관 4대 계통 모션 & 머리~발가락 해부학 핵심 요약) 빌더 (v5.6)
 *
 * [핵심 설계]
 * 1. 전체화면(100vw × 100vh) 3D 인체모형 & 내부 장기 기본 감춤 / 메뉴 클릭 시 활성
 * 2. 우측 소형 수직 메뉴 나열: 『바른한의원 진료 살펴보기』 9개 파트 + 3탭 정보 팝업 유지
 * 3. 하단 4대 해부학 계통 메뉴 추가: [근육 | 신경 | 관절 | 혈관]
 *    - 선택 시 해당 계통 전용 3D 해부 시각화 및 실시간 전신 인체 모션(수축·호흡 / 신경전도·반사 / 관절 ROM / 심박·종아리펌프)으로 즉시 전환
 *    - 해부학 교재 기준 머리(01 머리·얼굴·턱)에서 발가락(12 발목·발바닥·발가락)까지 전 부위 한글 핵심 요약 제공:
 *      [1. 기능·역할 / 2. 통증 / 3. 운동법]
 * 4. 화이트 · 블랙 · 골드(White · Black · Champagne Gold) 하이엔드 배색 일관 적용
 */
const fs = require('fs');
const path = require('path');

const BODY_PARTS = require('./body-parts-source.json');
const { partA: WEBGL_PART_A, partB: WEBGL_PART_B } = require('./body-3d-webgl-engine.js');
const {
  CLINIC_EXPLORE_MENUS,
  BODY_3D_AUTO_NOTES,
  FORBIDDEN_PROMO_WORDS,
  FORBIDDEN_JARGON_WORDS,
  auditNoteThreeStage,
  normalizeNoteSections,
  auditCustomLeadNote
} = require('./body-3d-auto-notes-data.js');
const {
  ANATOMY_SYSTEM_TABS,
  ANATOMY_REGIONS_META,
  ANATOMY_SYSTEMS_CONTENT,
  auditAnatomySystemsData
} = require('./body-3d-anatomy-systems-data.js');
const {
  INITIAL_DISEASE_BLOG_POSTS
} = require('./disease-blog-seed-data.js');

const CLINICAL_BLOGS_LITE = (Array.isArray(INITIAL_DISEASE_BLOG_POSTS) ? INITIAL_DISEASE_BLOG_POSTS : []).map(p => ({
  slug: p.slug,
  partId: p.partId,
  categoryName: p.categoryName,
  title: p.title,
  date: p.date,
  readTime: p.readTime,
  badge: p.badge,
  isEncyclopediaMaster: Boolean(p.isEncyclopediaMaster),
  summary: p.summary,
  keywords: Array.isArray(p.keywords) ? p.keywords.slice(0, 3) : []
}));

function escAttrServer(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Editable Single-Source-of-Truth Menu Config (clinic-explore-menu-config.json)
const MENU_CONFIG_PATH = path.join(__dirname, 'clinic-explore-menu-config.json');
const MENU_CONFIG = fs.existsSync(MENU_CONFIG_PATH)
  ? JSON.parse(fs.readFileSync(MENU_CONFIG_PATH, 'utf8'))
  : {
      header: { title: '바른한의원 진료 살펴보기', subMode: 'auto2day', customSubText: '2일 주기 신규 글 업데이트' },
      items: CLINIC_EXPLORE_MENUS.map(m => ({ ...m, enabled: true, shortLabel: m.partLabel }))
    };

const ALL_CONFIG_ITEMS = Array.isArray(MENU_CONFIG.items) && MENU_CONFIG.items.length > 0
  ? MENU_CONFIG.items
  : CLINIC_EXPLORE_MENUS;
const ENABLED_MENUS = ALL_CONFIG_ITEMS.filter(m => m && m.enabled !== false);
if (ENABLED_MENUS.length === 0 && ALL_CONFIG_ITEMS.length > 0) {
  ENABLED_MENUS.push(ALL_CONFIG_ITEMS[0]);
}
const MENU_CFG_BY_ID = Object.fromEntries(ALL_CONFIG_ITEMS.map(m => [m.id, m]));

    // 빌드 시점 보이지 않는 내부 3단계 자가 검수 게이트 실행 + 실제 DB 조회수(noteViews) 연동 + 커스텀 스튜디오 설정(health-notes-custom-config.json) 단일 진실 공급원 연동
    const LOCAL_DB_PATH = path.join(__dirname, 'private-qna-db.json');
    let SAVED_NOTE_VIEWS = {};
    if (fs.existsSync(LOCAL_DB_PATH)) {
      try {
        const parsedDb = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf8'));
        if (parsedDb && parsedDb.noteViews && typeof parsedDb.noteViews === 'object') {
          SAVED_NOTE_VIEWS = parsedDb.noteViews;
        }
      } catch (e) {}
    }

    const HEALTH_NOTES_CUSTOM_CFG_PATH = path.join(__dirname, 'health-notes-custom-config.json');
    let CUSTOM_HEALTH_NOTES_CFG = null;
    if (fs.existsSync(HEALTH_NOTES_CUSTOM_CFG_PATH)) {
      try {
        CUSTOM_HEALTH_NOTES_CFG = JSON.parse(fs.readFileSync(HEALTH_NOTES_CUSTOM_CFG_PATH, 'utf8'));
      } catch (e) {
        CUSTOM_HEALTH_NOTES_CFG = null;
      }
    }
    if (!CUSTOM_HEALTH_NOTES_CFG || !Array.isArray(CUSTOM_HEALTH_NOTES_CFG.notes)) {
      const { generateInitialHealthNotesConfig } = require('./init-health-notes-config.js');
      CUSTOM_HEALTH_NOTES_CFG = generateInitialHealthNotesConfig();
    }

    let BE_VISUAL_OV = { headHtml: '', bodyHtml: '' };
    try {
      const hsc = require('./home-story-compiler.js');
      if (hsc && typeof hsc.buildVisualOverridesBundle === 'function') {
        BE_VISUAL_OV = hsc.buildVisualOverridesBundle(CUSTOM_HEALTH_NOTES_CFG.elementOverrides, CUSTOM_HEALTH_NOTES_CFG.pageThemeOverride);
      }
    } catch (e) {}

    const HEALTH_NOTE_GLOBAL_CFG = CUSTOM_HEALTH_NOTES_CFG.globalSettings || {
      detailBtnLabel: '상세히',
      expandBarTitle: '이 주제의 깊은 원리가 더 궁금하신가요?',
      expandBarSub: '해부학 일러스트 · 우리 몸 생리 원리 · 놓치기 쉬운 생활 신호 3가지',
      expandedBarTitle: '심층 건강 칼럼 열람 중',
      bestReadCount: 2,
      bestReadBadge: '이어서 읽기 BEST 2',
      bestReadSub: '편 많이 읽은 글',
      channelBarLabel: '더 많은 건강 이야기 · 편하게 물어보기',
      channels: {
        youtube: { enabled: true, label: '유튜브', url: 'https://www.youtube.com/@bareunhaniwon' },
        naver: { enabled: true, label: '네이버플레이스', url: 'https://m.place.naver.com/hospital/70885113/booking' },
        threads: { enabled: true, label: '스레드', url: 'https://www.threads.net/@bareun_oriental' },
        instagram: { enabled: true, label: '인스타그램', url: 'https://www.instagram.com/bareun_oriental/' },
        kakao: { enabled: true, label: '카카오톡', url: 'https://pf.kakao.com/_ykxcLK/chat' }
      }
    };

    const HEALTH_NOTE_PART_DEFAULTS = {};
    if (Array.isArray(CUSTOM_HEALTH_NOTES_CFG.parts)) {
      for (const p of CUSTOM_HEALTH_NOTES_CFG.parts) {
        if (p && p.id) {
          HEALTH_NOTE_PART_DEFAULTS[p.id] = {
            defaultIllustImg: p.defaultIllustImg || '',
            defaultIllustCaption: p.defaultIllustCaption || ''
          };
        }
      }
    }

    const FLATTENED_SEED_NOTES = [];
    for (const cn of CUSTOM_HEALTH_NOTES_CFG.notes) {
      if (!cn || cn.enabled === false) continue;
      const partId = cn.partId || 'knee';
      const overridePartLabel = (MENU_CFG_BY_ID[partId] && MENU_CFG_BY_ID[partId].partLabel) || cn.partLabel || '주요 부위';
      FLATTENED_SEED_NOTES.push({
        id: cn.id,
        partId,
        partLabel: overridePartLabel,
        enabled: cn.enabled !== false,
        isStudioManaged: true,
        theme: cn.theme || '',
        keyword: cn.keyword || '',
        academicBasis: cn.academicBasis || '국제 의학 학술지 및 통합생리학 연구 보고',
        publishDate: cn.publishDate || '2026-10-27',
        views: Number(SAVED_NOTE_VIEWS[cn.id]) || 0,
        pinnedTop: Boolean(cn.pinnedTop),
        title: cn.questionTitle || cn.title || '',
        empathy: Array.isArray(cn.empathyLines) ? cn.empathyLines : (Array.isArray(cn.empathy) ? cn.empathy : []),
        truth: Array.isArray(cn.truthLines) ? cn.truthLines : (Array.isArray(cn.truth) ? cn.truth : []),
        myth: Array.isArray(cn.mythLines) ? cn.mythLines : (Array.isArray(cn.myth) ? cn.myth : []),
        check: Array.isArray(cn.checkList) ? cn.checkList : (Array.isArray(cn.check) ? cn.check : []),
        deepEnabled: cn.deepEnabled !== false,
        empathyIllustImg: cn.empathyIllustImg || '',
        empathyIllustCaption: cn.empathyIllustCaption || '',
        empathyIllustAlt: cn.empathyIllustAlt || '',
        deepIllustImg: cn.deepIllustImg || '',
        deepIllustCaption: cn.deepIllustCaption || '',
        deepIllustAlt: cn.deepIllustAlt || '',
        routineIllustImg: cn.routineIllustImg || '',
        routineIllustCaption: cn.routineIllustCaption || '',
        routineIllustAlt: cn.routineIllustAlt || '',
        consumerKeywords: Array.isArray(cn.consumerKeywords) ? cn.consumerKeywords : [],
        deepTitle: cn.deepTitle || '',
        deepParagraphs: Array.isArray(cn.deepParagraphs) ? cn.deepParagraphs : [],
        deepReference: cn.deepReference || '',
        deepSignalsTitle: cn.deepSignalsTitle || '가정에서 함께 살펴보면 좋은 3가지 신호',
        deepSignals: Array.isArray(cn.deepSignals) ? cn.deepSignals : [],
        seoTitle: cn.seoTitle || '',
        directAnswer: cn.directAnswer || '',
        clinicalObservation: cn.clinicalObservation || '',
        comparisonTable: cn.comparisonTable || null,
        selfCheckItems: Array.isArray(cn.selfCheckItems) ? cn.selfCheckItems : [],
        redFlags: Array.isArray(cn.redFlags) ? cn.redFlags : [],
        lastReviewed: cn.lastReviewed || cn.publishDate || '2026-11-04'
      });
    }

// 표(clinic-explore-menu-config.json)에서 직접 수정하거나 새로 추가한 대표 건강 글 반영 (자유 제목·구조·레이아웃·색감 커스텀 지원)
for (const m of ALL_CONFIG_ITEMS) {
  const isCustomRow = !BODY_3D_AUTO_NOTES[m.id];
  if ((m.leadNoteOverride || isCustomRow) && m.leadNote) {
    const candidate = {
      partLabel: m.partLabel || m.shortLabel || '주요 부위',
      badgeOverride: m.leadNote.badgeOverride || '',
      subTitle: m.leadNote.subTitle || '',
      strictQuestionMark: Boolean(m.leadNote.strictQuestionMark),
      keyword: m.leadNote.keyword || '',
      questionTitle: m.leadNote.questionTitle || '',
      sections: Array.isArray(m.leadNote.sections) ? m.leadNote.sections : null,
      empathyLines: Array.isArray(m.leadNote.empathyLines) ? m.leadNote.empathyLines : [],
      truthLines: Array.isArray(m.leadNote.truthLines) ? m.leadNote.truthLines : [],
      mythLines: Array.isArray(m.leadNote.mythLines) ? m.leadNote.mythLines : [],
      checkList: Array.isArray(m.leadNote.checkList) ? m.leadNote.checkList : []
    };
    const res = auditCustomLeadNote(candidate);
    if (!res.passed) {
      throw new Error(`[표 대표 건강 글 검수 확인 - ${m.shortLabel || m.id}] ${res.errors.join(' | ')}`);
    }
    const normSecs = normalizeNoteSections(candidate, m.popupDesign && m.popupDesign.defaultSectionHeadings);
    const existingIdx = FLATTENED_SEED_NOTES.findIndex(
      x => x.partId === m.id && (x.title === candidate.questionTitle || x.id === `${m.id}-20261027`)
    );
    if (existingIdx >= 0) {
      FLATTENED_SEED_NOTES[existingIdx] = {
        ...FLATTENED_SEED_NOTES[existingIdx],
        partLabel: candidate.partLabel,
        badgeOverride: candidate.badgeOverride,
        subTitle: candidate.subTitle,
        keyword: candidate.keyword,
        pinnedTop: false,
        isCustomLead: true,
        title: candidate.questionTitle,
        sections: normSecs,
        empathy: candidate.empathyLines,
        truth: candidate.truthLines,
        myth: candidate.mythLines,
        check: candidate.checkList
      };
    } else {
      FLATTENED_SEED_NOTES.push({
        id: `${m.id}-table-lead`,
        partId: m.id,
        partLabel: candidate.partLabel,
        badgeOverride: candidate.badgeOverride,
        subTitle: candidate.subTitle,
        keyword: candidate.keyword,
        publishDate: '2026-10-27',
        pinnedTop: true,
        isCustomLead: true,
        title: candidate.questionTitle,
        sections: normSecs,
        empathy: candidate.empathyLines,
        truth: candidate.truthLines,
        myth: candidate.mythLines,
        check: candidate.checkList
      });
    }
  }
}

// 4대 해부학 계통(근육·신경·관절·혈관 × 12부위 = 48개 항목) 무결성 및 의료법 게이트 검증
const sysAudit = auditAnatomySystemsData();
if (!sysAudit.passed) {
  throw new Error(`[Anatomy Systems Audit Failed] ${sysAudit.errors.join(' | ')}`);
}

function buildBodyExplorerHtml() {
  const headerCfg = MENU_CONFIG.header || {};
  const rightHeaderTitle = headerCfg.title || '바른한의원 진료 살펴보기';
  const rightHeaderSubInitial = headerCfg.subMode === 'custom'
    ? (headerCfg.customSubText || '')
    : '2일 주기 신규 글 업데이트';
  const rightHeaderSubStyle = headerCfg.subMode === 'hidden' ? ' style="display:none;"' : '';

  // Open ALL enabled disease parts (all 9 clinical areas) in the right-side quicknav & mobile chip dock
  const rightCompactButtonsHtml = ENABLED_MENUS.map((m, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const shortTitle = m.shortLabel || m.partLabel || m.id;
    return `<button type="button" class="vh-part-chip" data-part="${escAttrServer(m.id)}" title="${escAttrServer(m.menuTitle || shortTitle)} (${escAttrServer(m.partLabel || shortTitle)})"><span class="rcm-num">${num}</span><span class="rcm-label">${escAttrServer(shortTitle)}</span><span class="rcm-arrow">&rsaquo;</span></button>`;
  }).join('\n      ');

  const bottomSystemButtonsHtml = '';

  // SEO · AEO · GEO 통합 구조화 데이터 (Schema.org @graph: MedicalWebPage + SpeakableSpecification + ItemList → 72편 독립 정본 허브)
  const explorerSchemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': 'https://www.bareunhaniwon.com/body-explorer/#webpage',
        'name': '3D 인체모형 · 근육·신경·관절·혈관 해부 가이드 & 바른한의원 오늘의 건강 글(72선)',
        'url': 'https://www.bareunhaniwon.com/body-explorer/',
        'inLanguage': 'ko-KR',
        'description': '풀스크린 3D 인체모형으로 살펴보는 전신 근육·신경·관절·혈관 해부학 가이드 및 안정위 한의사 직접 감수 9대 부위별 오늘의 건강 글(72편) 토픽 클러스터 허브입니다.',
        'isPartOf': { '@id': 'https://www.bareunhaniwon.com/#website' },
        'reviewedBy': {
          '@type': 'Person',
          '@id': 'https://www.bareunhaniwon.com/director/#physician',
          'name': '안정위',
          'jobTitle': '바른한의원 대전본점 대표원장 (한의사)'
        },
        'speakable': {
          '@type': 'SpeakableSpecification',
          'cssSelector': ['.seo-anatomy-summary-drawer', '.seo-health-note-ssr-item', '.hip-question-title']
        }
      },
      {
        '@type': 'ItemList',
        '@id': 'https://www.bareunhaniwon.com/body-explorer/#health-notes-list',
        'name': '바른한의원 9대 부위별 오늘의 건강 글 72선 아카이브',
        'numberOfItems': FLATTENED_SEED_NOTES.length,
        'itemListElement': FLATTENED_SEED_NOTES.map((n, idx) => ({
          '@type': 'ListItem',
          'position': idx + 1,
          'name': n.seoTitle || `[${n.partLabel}] ${n.title}`,
          'url': `https://www.bareunhaniwon.com/health-note-${n.id}/`
        }))
      }
    ]
  };

  const ssrHealthNotesDirectoryHtml = FLATTENED_SEED_NOTES.map(n => {
    const standaloneUrl = `https://www.bareunhaniwon.com/health-note-${escAttrServer(n.id)}/`;
    const checkItemsHtml = ((n.selfCheckItems && n.selfCheckItems.length ? n.selfCheckItems : n.check) || []).map(c => `<li>${escAttrServer(c)}</li>`).join('');
    const leadSummary = n.directAnswer || `${(n.truth || []).join(' ')} ${(n.myth && n.myth[1]) || ''}`;
    return `<article class="seo-health-note-ssr-item">
          <h3><a href="${standaloneUrl}">[${escAttrServer(n.partLabel)} · ${escAttrServer(n.keyword)}] ${escAttrServer(n.title)}</a></h3>
          <p>${escAttrServer(leadSummary)}</p>
          <ul>${checkItemsHtml}</ul>
        </article>`;
  }).join('\n        ');

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
  <title>바른한의원 대전본점 | 3D 인체모형 · 근육·신경·관절·혈관 &amp; 오늘의 건강 글(72선)</title>
  <meta name="description" content="풀스크린 3D 인체모형으로 살펴보는 전신 근육·신경·관절·혈관 해부학 가이드 및 해외 SCI 의학 학술지 근거 기반 9대 부위별 오늘의 건강 글(72편) 포털입니다." />
  <link rel="canonical" href="https://www.bareunhaniwon.com/body-explorer/" />
  <link rel="alternate" type="text/plain" title="AI / LLM Knowledge Index (GEO)" href="https://www.bareunhaniwon.com/llms.txt" />
  <link rel="alternate" type="text/plain" title="AI / LLM Full Medical Corpus (GEO)" href="https://www.bareunhaniwon.com/llms-full.txt" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">
  <script type="application/ld+json">${JSON.stringify(explorerSchemaGraph)}</script>
  <style>
    :root {
      --lux-white: #FFFFFF;
      --lux-white-glass: rgba(255, 255, 255, 0.95);
      --lux-ivory: #FCFBF8;
      --lux-gold-tint: #FAF5EA;
      --lux-black: #0D0D0F;
      --lux-charcoal: #1A1A1E;
      --lux-ink: #141416;
      --lux-sub: #57534E;
      --lux-gold: #C5A059;
      --lux-gold-bright: #E5C67E;
      --lux-gold-deep: #967128;
      --lux-gold-border: #DFC99B;
      --lux-border-soft: #EAE3D5;
      --lux-shadow: 0 22px 50px rgba(13, 13, 15, 0.16);
      --lux-shadow-sm: 0 8px 22px rgba(13, 13, 15, 0.08);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100% !important;
      height: 100% !important;
      margin: 0 !important;
      padding: 0 !important;
      overflow: hidden !important;
      background: #F5EFE2;
      color: var(--lux-ink);
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    /* 1. FULLSCREEN 3D HUMAN BODY MODEL STAGE (100vw × 100vh) */
    .vibrant-workspace {
      position: fixed;
      inset: 0;
      width: 100vw !important;
      height: 100vh !important;
      height: 100dvh !important;
      margin: 0 !important;
      padding: 0 !important;
      overflow: hidden;
      z-index: 1;
    }
    .vibrant-3d-stage {
      position: fixed;
      inset: 0;
      width: 100vw !important;
      height: 100vh !important;
      height: 100dvh !important;
      min-width: 100vw !important;
      min-height: 100vh !important;
      margin: 0 !important;
      padding: 0 !important;
      background: radial-gradient(circle at 50% 44%, #FFFEFA 0%, #F5EFE2 66%, #E8DEC9 100%);
      overflow: hidden;
      user-select: none;
      z-index: 1;
    }
    #vibrant-body-canvas {
      position: absolute;
      inset: 0;
      width: 100% !important;
      height: 100% !important;
      display: block;
      z-index: 2;
      cursor: grab;
    }
    #vibrant-body-canvas:active { cursor: grabbing; }

    /* 2. FLOATING MINIMAL TOP HEADER (WHITE · BLACK · GOLD) */
    .vibrant-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 220;
      padding: 14px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      pointer-events: none;
      background: transparent;
      border: none;
      box-shadow: none;
    }
    .vh-brand {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 5px 15px 5px 6px;
      border-radius: 999px;
      background: var(--lux-white-glass);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid var(--lux-gold-border);
      box-shadow: var(--lux-shadow-sm);
      text-decoration: none;
      color: var(--lux-black);
      transition: all 0.18s ease;
    }
    .vh-brand:hover {
      border-color: var(--lux-gold);
      background: var(--lux-white);
    }
    .vh-brand-mark {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: var(--lux-black);
      border: 1px solid var(--lux-gold);
      color: var(--lux-gold-bright);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 0.71rem;
      letter-spacing: -0.02em;
    }
    .vh-brand-title {
      font-size: 0.82rem;
      font-weight: 800;
      color: var(--lux-black);
      letter-spacing: -0.02em;
      white-space: nowrap;
    }

    .vh-right-actions {
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .vh-pill-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 6px 13px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 800;
      text-decoration: none;
      border: 1px solid var(--lux-gold-border);
      background: var(--lux-white-glass);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: var(--lux-black);
      cursor: pointer;
      transition: all 0.18s ease;
      white-space: nowrap;
      font-family: 'Pretendard', sans-serif;
      box-shadow: var(--lux-shadow-sm);
    }
    .vh-pill-btn:hover {
      background: var(--lux-black);
      border-color: var(--lux-gold);
      color: var(--lux-gold-bright);
    }

    /* Override visit-tracker.js pill inside header to White · Black · Gold */
    html body header.vibrant-header .bareun-visit-pill-btn {
      background: var(--lux-black) !important;
      color: var(--lux-white) !important;
      border: 1px solid var(--lux-gold) !important;
      box-shadow: var(--lux-shadow-sm) !important;
      padding: 6px 13px !important;
      font-size: 0.74rem !important;
    }
    html body header.vibrant-header .bareun-visit-pill-btn:hover {
      background: var(--lux-charcoal) !important;
      border-color: var(--lux-gold-bright) !important;
    }
    html body header.vibrant-header .bareun-visit-pill-btn .bareun-visit-live-dot,
    html body header.vibrant-header .bareun-visit-pill-btn .bareun-visit-pill-dot {
      background: var(--lux-gold-bright) !important;
      box-shadow: 0 0 8px rgba(229, 198, 126, 0.65) !important;
    }
    html body header.vibrant-header .bareun-visit-pill-btn .bareun-visit-pill-label,
    html body header.vibrant-header .bareun-visit-pill-btn .bareun-visit-pill-sep {
      color: rgba(255, 255, 255, 0.88) !important;
    }
    html body header.vibrant-header .bareun-visit-pill-btn .bareun-visit-pill-num {
      color: var(--lux-gold-bright) !important;
    }

    /* 3. COMPACT RIGHT-SIDE VERTICAL MENU STACK (우측 소형 나열 · 9대 전 질환 오픈 · WHITE · BLACK · GOLD) */
    .right-compact-menu {
      position: fixed;
      right: 18px;
      top: 50%;
      transform: translateY(-50%);
      z-index: 215;
      width: 184px;
      max-height: calc(100vh - 96px);
      overflow-y: auto;
      scrollbar-width: thin;
      display: flex;
      flex-direction: column;
      gap: 3.5px;
      padding: 7px;
      border-radius: 15px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid var(--lux-gold-border);
      box-shadow: 0 14px 36px rgba(13, 13, 15, 0.11);
    }
    .rcm-head {
      background: var(--lux-black);
      color: var(--lux-white);
      border: 1px solid rgba(197, 160, 89, 0.55);
      border-radius: 10px;
      padding: 8px 10px;
      margin-bottom: 2px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .rcm-head-title {
      font-size: 0.73rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--lux-white);
      line-height: 1.25;
    }
    .rcm-head-sub {
      font-size: 0.63rem;
      font-weight: 700;
      color: var(--lux-gold-bright);
      letter-spacing: -0.01em;
    }

    .vh-part-chip {
      appearance: none;
      width: 100%;
      border: 1px solid var(--lux-border-soft);
      background: var(--lux-white);
      color: var(--lux-ink);
      font-family: 'Pretendard', sans-serif;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 7px 9px;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      text-align: left;
      transition: all 0.16s ease;
      line-height: 1.2;
    }
    .vh-part-chip .rcm-num {
      font-size: 0.65rem;
      font-weight: 800;
      color: var(--lux-gold-deep);
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }
    .vh-part-chip .rcm-label {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      letter-spacing: -0.02em;
    }
    .vh-part-chip .rcm-arrow {
      font-size: 0.84rem;
      font-weight: 700;
      color: var(--lux-gold);
      flex-shrink: 0;
      line-height: 1;
    }
    .vh-part-chip:hover {
      background: var(--lux-gold-tint);
      border-color: var(--lux-gold);
      color: var(--lux-black);
      transform: translateX(-2px);
    }
    .vh-part-chip.active {
      background: var(--lux-black);
      border: 1px solid var(--lux-gold);
      color: var(--lux-white);
      box-shadow: 0 7px 18px rgba(13, 13, 15, 0.24);
      transform: translateX(-3px);
    }
    .vh-part-chip.active .rcm-num,
    .vh-part-chip.active .rcm-arrow {
      color: var(--lux-gold-bright);
    }

    /* 4. TOP STATUS & BOTTOM 3D CONTROLS + 4-SYSTEM ANATOMY DOCK (WHITE · BLACK · GOLD) */
    .stage-top-badge {
      position: fixed;
      top: 15px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 205;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 15px;
      border-radius: 999px;
      background: var(--lux-white-glass);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid var(--lux-gold-border);
      box-shadow: var(--lux-shadow-sm);
      pointer-events: none;
      transition: left 0.28s ease;
    }
    .stage-top-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--lux-gold);
    }
    .stage-top-text {
      font-size: 0.74rem;
      font-weight: 800;
      color: var(--lux-black);
      white-space: nowrap;
      letter-spacing: -0.01em;
    }

    .stage-bottom-bar {
      position: fixed;
      bottom: 18px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 205;
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 5px 8px;
      border-radius: 999px;
      background: var(--lux-white-glass);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1.5px solid var(--lux-gold);
      box-shadow: 0 12px 30px rgba(13, 13, 15, 0.13);
      transition: left 0.28s ease;
    }
    @media (min-width: 961px) {
      body.popup-open-mode .stage-bottom-bar {
        left: 30%;
      }
      body.popup-open-mode .stage-top-badge {
        left: 30%;
      }
    }
    .stage-bar-sep {
      width: 1px;
      height: 18px;
      background: var(--lux-gold-border);
      margin: 0 2px;
      flex-shrink: 0;
    }
    .stage-ctrl-btn {
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: var(--lux-sub);
      font-family: 'Pretendard', sans-serif;
      font-size: 0.74rem;
      font-weight: 800;
      padding: 6px 12px;
      border-radius: 999px;
      cursor: pointer;
      transition: all 0.18s ease;
      white-space: nowrap;
    }
    .stage-ctrl-btn:hover {
      color: var(--lux-black);
      background: var(--lux-gold-tint);
    }
    .stage-ctrl-btn.active {
      background: var(--lux-black);
      border-color: var(--lux-gold);
      color: var(--lux-gold-bright);
    }
    .stage-ctrl-btn.sys-mode-btn {
      color: var(--lux-black);
      background: var(--lux-ivory);
      border: 1px solid var(--lux-gold-border);
      padding: 6px 14px;
      font-size: 0.76rem;
      letter-spacing: -0.01em;
    }
    .stage-ctrl-btn.sys-mode-btn:hover {
      background: var(--lux-gold-tint);
      border-color: var(--lux-gold);
      transform: translateY(-1px);
    }
    .stage-ctrl-btn.sys-mode-btn.active {
      background: var(--lux-black);
      border-color: var(--lux-gold);
      color: var(--lux-gold-bright);
      box-shadow: 0 4px 14px rgba(13, 13, 15, 0.24);
    }
    .stage-ctrl-btn.reset-btn {
      background: var(--lux-gold-tint);
      color: var(--lux-black);
      border: 1px solid var(--lux-gold-border);
    }
    .stage-ctrl-btn.reset-btn:hover {
      background: var(--lux-black);
      border-color: var(--lux-gold);
      color: var(--lux-gold-bright);
    }

    /* 5. 3D HOTSPOTS & LOADER (WHITE · BLACK · GOLD) */
    #hotspot-overlay-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 20;
      overflow: hidden;
    }
    .body-3d-hotspot {
      position: absolute;
      transform: translate(-11px, -50%);
      pointer-events: auto;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 4px;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
      transition: opacity 0.22s ease, transform 0.22s ease;
    }
    .body-3d-hotspot.align-left {
      flex-direction: row-reverse;
      transform: translate(calc(-100% + 15px), -50%);
    }
    .hotspot-pulse-ring {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.97);
      border: 1.8px solid var(--lux-gold);
      box-shadow: 0 0 0 3px rgba(197, 160, 89, 0.22), 0 4px 12px rgba(13, 13, 15, 0.20);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1.5px;
      flex-shrink: 0;
      animation: hotspotRingPulse 2.2s ease-in-out infinite;
      transition: all 0.2s ease;
    }
    @keyframes hotspotRingPulse {
      0%, 100% { box-shadow: 0 0 0 2px rgba(197, 160, 89, 0.18), 0 4px 12px rgba(13, 13, 15, 0.18); }
      50% { box-shadow: 0 0 0 6px rgba(197, 160, 89, 0.34), 0 4px 14px rgba(13, 13, 15, 0.24); }
    }
    .hotspot-core-dot {
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: var(--lux-black);
    }
    .body-3d-hotspot:hover .hotspot-pulse-ring,
    .body-3d-hotspot:active .hotspot-pulse-ring {
      transform: scale(1.16);
      border-color: var(--lux-black);
    }
    .body-3d-hotspot.active .hotspot-pulse-ring {
      background: var(--lux-black);
      border-color: var(--lux-gold-bright);
      box-shadow: 0 0 0 6px rgba(197, 160, 89, 0.38), 0 4px 16px rgba(13, 13, 15, 0.38);
    }
    .body-3d-hotspot.active .hotspot-core-dot { background: var(--lux-gold-bright); }
    .hotspot-tag-pill {
      display: inline-flex;
      align-items: center;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(13, 13, 15, 0.84);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(229, 198, 126, 0.68);
      color: #FAF6EC;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      white-space: nowrap;
      box-shadow: 0 4px 12px rgba(13, 13, 15, 0.22);
      transition: all 0.18s ease;
    }
    .body-3d-hotspot:hover .hotspot-tag-pill,
    .body-3d-hotspot.active .hotspot-tag-pill {
      background: linear-gradient(135deg, #E7C983 0%, #C59E50 100%);
      color: #0D0D0F;
      border-color: #FFFDF7;
    }
    #motion-link-banner {
      position: fixed;
      top: 58px;
      left: 50%;
      transform: translate(-50%, -10px) scale(0.96);
      z-index: 265;
      padding: 9px 16px;
      border-radius: 999px;
      background: rgba(13, 13, 15, 0.94);
      border: 1.5px solid #E5C67E;
      color: #FAF6EC;
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: -0.01em;
      white-space: nowrap;
      max-width: calc(100vw - 24px);
      overflow: hidden;
      text-overflow: ellipsis;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.30);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.2s ease;
    }
    #motion-link-banner.show {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, 0) scale(1);
    }
    .mobile-3d-touch-hint {
      display: none;
    }
    .mobile-back-3d-strip {
      display: none;
    }

    /* System 12 Head-to-Toe Numbered 3D Markers */
    .hotspot-pulse-ring.sys-ring {
      width: 22px;
      height: 22px;
      background: rgba(13, 13, 15, 0.88);
      border: 1.5px solid var(--lux-gold-bright);
    }
    .sys-hotspot-num {
      font-size: 0.62rem;
      font-weight: 800;
      color: var(--lux-gold-bright);
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .sys-hotspot-label {
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.94);
      border: 1px solid var(--lux-gold-border);
      color: var(--lux-black);
      font-size: 0.66rem;
      font-weight: 800;
      white-space: nowrap;
      box-shadow: 0 3px 10px rgba(13, 13, 15, 0.12);
      opacity: 0;
      transform: translateX(-3px);
      transition: all 0.16s ease;
      pointer-events: none;
    }
    .system-region-hotspot:hover .sys-hotspot-label,
    .system-region-hotspot.active .sys-hotspot-label {
      opacity: 1;
      transform: translateX(0);
    }
    .system-region-hotspot.active .hotspot-pulse-ring.sys-ring {
      background: var(--lux-gold);
      border-color: var(--lux-black);
      transform: scale(1.18);
    }
    .system-region-hotspot.active .sys-hotspot-num {
      color: var(--lux-black);
    }
    .system-region-hotspot.active .sys-hotspot-label {
      background: var(--lux-black);
      border-color: var(--lux-gold);
      color: var(--lux-gold-bright);
    }

    #dongin-loader-overlay {
      position: absolute;
      inset: 0;
      z-index: 60;
      background: rgba(247, 242, 232, 0.90);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: opacity 0.4s ease, visibility 0.4s ease;
    }
    #dongin-loader-overlay.hidden { opacity: 0; visibility: hidden; pointer-events: none; }
    .loader-spinner {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 2.5px solid var(--lux-gold-border);
      border-top-color: var(--lux-gold-deep);
      animation: spin 0.85s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* 6. FLOATING WHITE · BLACK · GOLD INFO & ANATOMY SYSTEM POPUP PANEL */
    .explore-floating-popup {
      --popup-custom-width: 520px;
      position: fixed;
      right: 208px;
      top: 60px;
      max-height: calc(100vh - 80px);
      max-height: calc(100dvh - 80px);
      width: min(var(--popup-custom-width, 520px), calc(100vw - 228px));
      z-index: 218;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: var(--tmn-accent, var(--lux-gold)) transparent;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translateX(14px) scale(0.99);
      transition: opacity 0.22s ease, transform 0.22s ease, visibility 0.22s ease, width 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .explore-floating-popup.open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateX(0) scale(1);
    }
    .explore-floating-popup::-webkit-scrollbar { width: 5px; }
    .explore-floating-popup::-webkit-scrollbar-thumb { background: var(--tmn-accent, var(--lux-gold)); border-radius: 999px; }

    .popup-shell-wrap {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    /* THE 3 CORE CLINIC MENUS TAB BAR & 4-SYSTEM SWITCHER BAR */
    .three-menu-nav {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      padding: 5px;
      border-radius: 13px;
      background: rgba(255, 255, 255, 0.97);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1.5px solid var(--tmn-accent, var(--lux-gold));
      box-shadow: var(--lux-shadow-sm);
    }
    .four-system-nav {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 5px;
      padding: 5px;
      border-radius: 13px;
      background: rgba(255, 255, 255, 0.97);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1.5px solid var(--lux-gold);
      box-shadow: var(--lux-shadow-sm);
    }
    .three-menu-btn {
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: var(--lux-ink);
      font-family: 'Pretendard', sans-serif;
      padding: 8px 6px;
      border-radius: 9px;
      cursor: pointer;
      transition: all 0.16s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1px;
      text-align: center;
    }
    .three-menu-btn:hover {
      background: var(--lux-gold-tint);
    }
    .three-menu-btn.active {
      background: var(--tmn-active-bg, var(--lux-black));
      border-color: var(--tmn-accent, var(--lux-gold));
      color: var(--tmn-active-text, var(--lux-white));
    }
    .tmb-step {
      font-size: 0.63rem;
      font-weight: 800;
      letter-spacing: 0.02em;
      color: var(--lux-gold-deep);
    }
    .three-menu-btn.active .tmb-step {
      color: var(--tmn-step-active, var(--lux-gold-bright));
    }
    .tmb-label {
      font-size: 0.82rem;
      font-weight: 800;
      word-break: keep-all;
      letter-spacing: -0.02em;
    }

    /* CLEAN CUSTOMIZABLE OUTPUT BOX FOR MENU 1, ARCHIVE READER & 4-SYSTEM ANATOMY PANEL */
    .health-info-popup-box {
      --hip-header-bg: #0D0D0F;
      --hip-header-text: #FFFFFF;
      --hip-accent: #C5A059;
      --hip-accent-ink: #0D0D0F;
      --hip-body-bg: #FFFFFF;
      --hip-card-bg: #FCFBF8;
      --hip-body-text: #262522;
      --hip-radius: 16px;
      --hip-card-radius: 11px;
      --hip-pad-hdr: 13px 16px;
      --hip-pad-body: 13px 15px 15px;
      --hip-pad-card: 10px 13px;
      --hip-gap: 9px;
      --hip-font-size: 0.83rem;
      --hip-heading-size: 0.82rem;
      --hip-title-size: 1.00rem;

      background: var(--hip-body-bg);
      border: 1.5px solid var(--hip-accent);
      border-radius: var(--hip-radius);
      overflow: hidden;
      box-shadow: var(--lux-shadow);
      color: var(--hip-body-text);
    }
    .hip-header {
      position: relative;
      background: var(--hip-header-bg);
      color: var(--hip-header-text);
      padding: var(--hip-pad-hdr);
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      border-bottom: 2px solid var(--hip-accent);
    }
    .hip-header-main {
      display: flex;
      flex-direction: column;
      gap: 5px;
      min-width: 0;
      flex: 1;
    }
    .hip-header-title-wrap {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      min-width: 0;
    }
    .health-info-popup-box.hdr-stacked .hip-header {
      flex-direction: column;
      align-items: stretch;
      gap: 8px;
    }
    .health-info-popup-box.hdr-stacked .hip-top-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
    }
    .health-info-popup-box.hdr-centered .hip-header {
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding-top: 18px;
      padding-bottom: 16px;
      gap: 7px;
    }
    .health-info-popup-box.hdr-centered .hip-header-main {
      align-items: center;
      padding: 0 36px;
    }
    .health-info-popup-box.hdr-centered .hip-header-title-wrap {
      justify-content: center;
      flex-direction: column;
      gap: 7px;
    }
    .health-info-popup-box.hdr-centered .hip-header-actions {
      position: absolute;
      top: 11px;
      right: 12px;
    }
    .hip-part-bracket,
    .hip-num-chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 3px 9px;
      border-radius: 6px;
      background-color: var(--hip-accent);
      color: var(--hip-accent-ink, #0D0D0F);
      font-size: 0.74rem;
      font-weight: 800;
      white-space: nowrap;
    }
    @supports (color: oklch(from red l c h)) {
      .hip-part-bracket,
      .hip-num-chip {
        --threshold: 0.623;
        --l: max(0, sign(var(--threshold) - l));
        color: oklch(from var(--hip-accent) var(--l) 0 h);
      }
    }
    @supports (color: contrast-color(red)) {
      .hip-part-bracket,
      .hip-num-chip {
        color: contrast-color(var(--hip-accent));
      }
    }
    .hip-motion-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(229, 198, 126, 0.14);
      border: 1px solid rgba(229, 198, 126, 0.55);
      color: var(--lux-gold-bright);
      font-size: 0.69rem;
      font-weight: 700;
      white-space: nowrap;
    }
    .hip-motion-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--lux-gold-bright);
      animation: pulseGold 1.4s ease-in-out infinite;
    }
    @keyframes pulseGold {
      0%, 100% { opacity: 0.45; transform: scale(0.9); }
      50% { opacity: 1; transform: scale(1.2); }
    }
    .hip-divider {
      color: color-mix(in srgb, var(--hip-accent) 65%, transparent);
      font-weight: 600;
      font-size: 0.82rem;
    }
    .hip-question-title {
      font-family: 'Noto Serif KR', serif;
      font-size: var(--hip-title-size);
      font-weight: 800;
      color: var(--hip-header-text);
      line-height: 1.42;
      word-break: keep-all;
      margin: 0;
    }
    .health-info-popup-box.title-sans .hip-question-title {
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
      letter-spacing: -0.02em;
    }
    .hip-subtitle {
      font-size: 0.77rem;
      font-weight: 600;
      color: color-mix(in srgb, var(--hip-header-text) 78%, transparent);
      line-height: 1.4;
      word-break: keep-all;
      margin: 0;
    }
    .hip-close-btn {
      appearance: none;
      border: 1px solid color-mix(in srgb, var(--hip-accent) 68%, transparent);
      background: color-mix(in srgb, var(--hip-header-text) 8%, transparent);
      color: var(--hip-header-text);
      font-family: 'Pretendard', sans-serif;
      font-size: 0.74rem;
      font-weight: 800;
      padding: 5px 10px;
      border-radius: 7px;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      transition: all 0.16s ease;
    }
    .hip-close-btn:hover {
      background: var(--hip-accent);
      color: var(--hip-accent-ink, #0D0D0F);
      border-color: var(--hip-accent);
    }

    /* 6-B. INLINE [🔍 상세히] DEEP HEALTH EDITORIAL DRAWER & ICON CHANNELS (ONE-PAGE PURE INFO) */
    .hip-header-actions {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .hip-view-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--hip-header-text) 10%, transparent);
      border: 1px solid color-mix(in srgb, var(--hip-accent) 45%, transparent);
      color: color-mix(in srgb, var(--hip-header-text) 88%, transparent);
      font-size: 0.69rem;
      font-weight: 700;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .hip-share-link-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      border: 1px solid var(--hip-accent);
      background: linear-gradient(135deg, #E7C983 0%, #C59E50 100%);
      color: #0D0D0F;
      font-family: 'Pretendard', sans-serif;
      font-size: 0.73rem;
      font-weight: 800;
      padding: 5px 10px;
      border-radius: 7px;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      box-shadow: 0 2px 8px rgba(197, 160, 89, 0.30);
      transition: all 0.16s ease;
    }
    .hip-share-link-btn:hover {
      filter: brightness(1.07);
      transform: translateY(-1px);
    }
    .hip-share-link-btn.is-copied {
      background: #065F46 !important;
      border-color: #34D399 !important;
      color: #FFFFFF !important;
    }
    .iyb-right-group {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .iyb-share-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px;
      border-radius: 999px;
      background: #FFFFFF;
      color: #14110F;
      border: 1px solid #C5A059;
      font-family: 'Pretendard', sans-serif;
      font-size: 0.69rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.16s ease;
    }
    .iyb-share-btn:hover {
      background: #FDF7E8;
      transform: translateY(-1px);
    }
    .iyb-share-btn.is-copied {
      background: #065F46 !important;
      border-color: #34D399 !important;
      color: #FFFFFF !important;
    }
    .detail-toggle-pill {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 11px;
      border-radius: 999px;
      background: linear-gradient(135deg, #E5C67E 0%, #C5A059 100%);
      color: #0D0D0F;
      border: 1px solid #F2DFA8;
      font-family: 'Pretendard', sans-serif;
      font-size: 0.74rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 3px 10px rgba(197, 160, 89, 0.35);
      transition: all 0.18s ease;
    }
    .detail-toggle-pill:hover {
      filter: brightness(1.06);
      transform: translateY(-1px);
    }
    .detail-toggle-pill.is-open {
      background: rgba(255, 255, 255, 0.14);
      color: #E5C67E;
      border-color: #C5A059;
      box-shadow: none;
    }
    .detail-expand-bar {
      margin: 0 15px 14px;
      padding: 11px 14px;
      border-radius: 12px;
      background: linear-gradient(135deg, #FBF7EE 0%, #F4EBDA 100%);
      border: 1px solid #DFC99B;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      transition: all 0.18s ease;
    }
    .detail-expand-bar:hover {
      border-color: #C5A059;
      box-shadow: 0 4px 12px rgba(197, 160, 89, 0.16);
    }
    .deb-left {
      display: flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
    }
    .deb-icon {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #0D0D0F;
      color: #E5C67E;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.85rem;
      flex-shrink: 0;
    }
    .deb-text {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
      text-align: left;
    }
    .deb-title {
      font-size: 0.81rem;
      font-weight: 800;
      color: #0D0D0F;
      line-height: 1.35;
      word-break: keep-all;
    }
    .deb-sub {
      font-size: 0.70rem;
      font-weight: 600;
      color: #6B6459;
      line-height: 1.35;
      word-break: keep-all;
    }
    .deb-btn {
      padding: 6px 12px;
      border-radius: 999px;
      background: #0D0D0F;
      color: #E5C67E;
      font-size: 0.73rem;
      font-weight: 800;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .deep-editorial-drawer {
      margin: 0 15px 15px;
      padding-top: 14px;
      border-top: 1px dashed #DFC99B;
      display: none;
      flex-direction: column;
      gap: 12px;
    }
    .deep-editorial-drawer.open {
      display: flex;
      animation: hipFadeSlideIn 0.22s ease;
    }
    @keyframes hipFadeSlideIn {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .deep-illust-card {
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #E5DEC9;
      background: #F8F6F1;
      margin: 0;
    }
    .deep-illust-card img {
      width: 100%;
      height: auto;
      max-height: 235px;
      object-fit: cover;
      display: block;
    }
    .deep-illust-cap {
      padding: 8px 12px;
      font-size: 0.72rem;
      color: #5C564E;
      background: #FCFBF8;
      border-top: 1px solid #EFE9DA;
      font-weight: 600;
      line-height: 1.45;
      word-break: keep-all;
    }
    .deep-pure-block {
      background: #FCFBF8;
      border: 1px solid #EAE3D5;
      border-radius: 12px;
      padding: 14px 15px;
    }
    .dpb-heading {
      font-size: 0.88rem;
      font-weight: 800;
      color: #0D0D0F;
      margin: 0 0 8px;
      display: flex;
      align-items: center;
      gap: 6px;
      line-height: 1.4;
      word-break: keep-all;
    }
    .dpb-p {
      font-size: 0.81rem;
      line-height: 1.72;
      color: #2C2A26;
      margin: 0 0 9px;
      word-break: keep-all;
    }
    .dpb-p:last-child {
      margin-bottom: 0;
    }
    .dpb-ref-note {
      margin-top: 8px;
      padding-top: 7px;
      border-top: 1px solid #EFEAE0;
      font-size: 0.69rem;
      color: #7D766B;
      font-weight: 600;
      line-height: 1.4;
    }
    .inline-ymyl-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 9px 12px;
      border-radius: 10px;
      background: #F7F3E9;
      border: 1px solid #E3D7BE;
      flex-wrap: wrap;
    }
    .iyb-left {
      font-size: 0.72rem;
      font-weight: 700;
      color: #3A352F;
      line-height: 1.4;
    }
    .iyb-left strong { color: #161412; font-weight: 800; }
    .iyb-full-link {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 10px;
      border-radius: 999px;
      background: #14110F;
      color: #F4DFB0;
      border: 1px solid #C5A059;
      font-size: 0.69rem;
      font-weight: 800;
      text-decoration: none;
      white-space: nowrap;
    }
    .iyb-full-link:hover { filter: brightness(1.1); }
    .inline-direct-answer {
      background: linear-gradient(180deg, #FFFDF8 0%, #FDF7E8 100%);
      border: 1.5px solid #C5A059;
      border-left: 4px solid #9E772B;
      border-radius: 12px;
      padding: 12px 14px;
    }
    .ida-kicker {
      font-size: 0.72rem;
      font-weight: 800;
      color: #9E772B;
      margin-bottom: 5px;
    }
    .ida-body {
      margin: 0;
      font-size: 0.81rem;
      font-weight: 600;
      color: #161412;
      line-height: 1.66;
      word-break: keep-all;
    }
    .inline-consumer-kws {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
      margin-top: 9px;
      padding-top: 8px;
      border-top: 1px dashed #E5D4B0;
    }
    .ick-label {
      font-size: 0.68rem;
      font-weight: 800;
      color: #9E772B;
      margin-right: 2px;
    }
    .ick-chip {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 999px;
      background: #FFFFFF;
      border: 1px solid #E5D4B0;
      color: #4A4237;
      font-size: 0.68rem;
      font-weight: 700;
    }
    .hip-empathy-hero-card {
      margin: 12px 14px 2px;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #E6DECB;
      background: #FCFBF8;
      box-shadow: 0 4px 14px rgba(18, 15, 12, 0.05);
    }
    .hip-empathy-hero-card img {
      width: 100%;
      height: auto;
      max-height: 225px;
      object-fit: cover;
      display: block;
    }
    .hip-empathy-cap {
      padding: 8px 11px;
      background: #F8F4EA;
      border-top: 1px solid #E6DECB;
      font-size: 0.72rem;
      font-weight: 600;
      color: #3A352F;
      line-height: 1.48;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .slot-pill-badge {
      display: inline-flex;
      align-items: center;
      padding: 1.5px 7px;
      border-radius: 999px;
      font-size: 0.64rem;
      font-weight: 800;
      flex-shrink: 0;
    }
    .spb-empathy { background: #14110F; color: #F4DFB0; border: 1px solid #C5A059; }
    .spb-mechanism { background: #9E772B; color: #FFFFFF; }
    .spb-routine { background: #065F46; color: #ECFDF5; }
    .inline-clinical-obs {
      margin-top: 10px;
      padding: 11px 13px;
      border-radius: 10px;
      background: #FAF5E8;
      border: 1px solid #E5D4B0;
    }
    .ico-title {
      font-size: 0.74rem;
      font-weight: 800;
      color: #8F6A20;
      margin-bottom: 4px;
    }
    .ico-text {
      margin: 0;
      font-size: 0.78rem;
      color: #23201C;
      line-height: 1.64;
      word-break: keep-all;
    }
    .inline-comp-table-wrap {
      overflow-x: auto;
      border-radius: 10px;
      border: 1px solid #E5DEC9;
      margin-top: 8px;
    }
    table.inline-comp-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 440px;
      font-size: 0.74rem;
      background: #FFFFFF;
    }
    table.inline-comp-table th {
      background: #1D1916;
      color: #F5E3B8;
      text-align: left;
      padding: 8px 9px;
      font-weight: 800;
    }
    table.inline-comp-table td {
      padding: 8px 9px;
      border-top: 1px solid #ECE5D5;
      color: #2C2A26;
      vertical-align: top;
      line-height: 1.5;
    }
    table.inline-comp-table tr.rec-row td {
      background: #FFFDF6;
      color: #14110F;
      font-weight: 600;
    }
    .ict-good { display: inline-block; padding: 1px 5px; border-radius: 4px; background: #DCFCE7; color: #166534; font-size: 0.66rem; font-weight: 800; margin-right: 3px; }
    .ict-warn { display: inline-block; padding: 1px 5px; border-radius: 4px; background: #FFE4E6; color: #9F1239; font-size: 0.66rem; font-weight: 800; margin-right: 3px; }
    .inline-selfcheck-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 7px;
    }
    .inline-sc-item {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 9px;
      border: 1px solid #E8E1D3;
      background: #FFFFFF;
      font-size: 0.78rem;
      line-height: 1.5;
      color: #161412;
      cursor: pointer;
      word-break: keep-all;
    }
    .inline-sc-item.checked {
      background: #FDF8EC;
      border-color: #C5A059;
      font-weight: 700;
    }
    .inline-sc-item input[type="checkbox"] {
      width: 15px;
      height: 15px;
      margin-top: 2px;
      accent-color: #9E772B;
      flex-shrink: 0;
    }
    .inline-sc-result {
      margin-top: 8px;
      padding: 10px 12px;
      border-radius: 9px;
      background: #171411;
      color: #F6F1E6;
      border: 1px solid #C5A059;
      font-size: 0.75rem;
      line-height: 1.55;
    }
    .inline-redflag-box {
      padding: 11px 13px;
      border-radius: 10px;
      background: #F8FAFC;
      border: 1px solid #CBD5E1;
      border-left: 3.5px solid #334155;
    }
    .inline-redflag-box ul {
      margin: 5px 0 0;
      padding-left: 16px;
      font-size: 0.76rem;
      color: #334155;
      line-height: 1.55;
    }
    .inline-redflag-box li { margin-bottom: 4px; }
    .signal-list {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .signal-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      font-size: 0.80rem;
      line-height: 1.56;
      color: #262522;
      background: #FFFFFF;
      padding: 9px 11px;
      border-radius: 9px;
      border: 1px solid #EDE7DA;
      word-break: keep-all;
    }
    .sig-dot {
      width: 19px;
      height: 19px;
      border-radius: 50%;
      background: #F6EFE0;
      border: 1px solid #D9C08C;
      color: #8A651B;
      font-size: 0.68rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }
    .best2-box {
      background: #FFFFFF;
      border: 1px solid #DFC99B;
      border-radius: 12px;
      padding: 12px 13px;
    }
    .best2-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 9px;
    }
    .best2-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 6px;
      background: #0D0D0F;
      color: #E5C67E;
      font-size: 0.67rem;
      font-weight: 800;
    }
    .best2-list {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .best2-item {
      appearance: none;
      width: 100%;
      text-align: left;
      font-family: 'Pretendard', sans-serif;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 9px;
      padding: 9px 11px;
      border-radius: 9px;
      background: #FCFBF8;
      border: 1px solid #EAE3D5;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .best2-item:hover {
      border-color: #C5A059;
      background: #FBF6EA;
    }
    .b2-meta {
      font-size: 0.66rem;
      font-weight: 800;
      color: #967128;
      margin-bottom: 2px;
    }
    .b2-title {
      font-size: 0.79rem;
      font-weight: 700;
      color: #141416;
      line-height: 1.38;
      word-break: keep-all;
    }
    .b2-arrow {
      font-size: 0.72rem;
      font-weight: 800;
      color: #967128;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .channel-icon-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 13px;
      border-radius: 12px;
      background: #F8F6F1;
      border: 1px solid #E5DEC9;
      flex-wrap: wrap;
    }
    .cib-label {
      font-size: 0.75rem;
      font-weight: 700;
      color: #4A453E;
    }
    .cib-icons {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .ch-icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      padding: 0;
      border-radius: 50%;
      text-decoration: none;
      font-size: 0.73rem;
      font-weight: 800;
      border: 1px solid rgba(0, 0, 0, 0.08);
      transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
      background: #FFFFFF;
      color: #18181B;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
      flex-shrink: 0;
    }
    .ch-icon-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
      border-color: #C5A059;
    }
    .ch-sym {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .ch-yt .ch-sym { background: #FF0000; color: #FFFFFF; }
    .ch-nv .ch-sym { background: #03C75A; color: #FFFFFF; font-weight: 900; font-size: 0.74rem; font-family: Arial, sans-serif; }
    .ch-th .ch-sym { background: #000000; color: #FFFFFF; }
    .ch-ig .ch-sym { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%); color: #FFFFFF; }
    .ch-kk .ch-sym { background: #FEE500; color: #3C1E1E; }
    button.ch-icon-btn.ch-copy {
      appearance: none;
      font-family: 'Pretendard', sans-serif;
      cursor: pointer;
      border: 1px solid #C5A059;
      background: linear-gradient(135deg, #161412 0%, #26211B 100%);
      color: #F5DFB0;
    }
    button.ch-icon-btn.ch-copy .ch-sym {
      background: linear-gradient(135deg, #E7C983 0%, #C59E50 100%);
      color: #0D0D0F;
    }
    button.ch-icon-btn.ch-copy.is-copied {
      background: #065F46 !important;
      border-color: #34D399 !important;
      color: #FFFFFF !important;
    }
    .archive-right-actions {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      flex-shrink: 0;
    }
    .archive-share-mini-btn {
      appearance: none;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 9px;
      border-radius: 999px;
      border: 1px solid var(--lux-gold-border);
      background: #FFFFFF;
      color: #161412;
      font-family: 'Pretendard', sans-serif;
      font-size: 0.69rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.15s ease;
    }
    .archive-share-mini-btn:hover {
      background: var(--lux-black);
      border-color: var(--lux-gold);
      color: var(--lux-gold-bright);
    }
    .archive-share-mini-btn.is-copied {
      background: #065F46 !important;
      border-color: #34D399 !important;
      color: #FFFFFF !important;
    }
    .vh-share-pill-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      border-color: var(--lux-gold) !important;
      background: linear-gradient(135deg, #161412 0%, #24201A 100%) !important;
      color: var(--lux-gold-bright) !important;
    }
    .vh-share-pill-btn:hover {
      filter: brightness(1.08);
    }
    .vh-share-pill-btn.is-copied {
      background: #065F46 !important;
      border-color: #34D399 !important;
      color: #FFFFFF !important;
    }
    #bareunShareToast {
      position: fixed;
      left: 50%;
      bottom: 72px;
      transform: translate(-50%, 16px);
      z-index: 9999;
      padding: 11px 18px;
      border-radius: 999px;
      background: rgba(13, 13, 15, 0.96);
      color: #F7E5BA;
      border: 1.5px solid #C5A059;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
      font-family: 'Pretendard', sans-serif;
      font-size: 0.80rem;
      font-weight: 800;
      letter-spacing: -0.01em;
      white-space: nowrap;
      max-width: calc(100vw - 24px);
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 0.22s ease, transform 0.22s ease, visibility 0.22s ease;
    }
    #bareunShareToast.show {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, 0);
    }
    .hip-quick-detail-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 15px;
      background: linear-gradient(90deg, #FBF6EA 0%, #F5EBDA 100%);
      border-bottom: 1px solid #E5D6B5;
    }
    .hqd-caption {
      font-size: 0.72rem;
      font-weight: 700;
      color: #5C5346;
      line-height: 1.35;
      word-break: keep-all;
    }
    .hqd-btn {
      appearance: none;
      border: 1px solid #C5A059;
      background: #0D0D0F;
      color: #E5C67E;
      font-family: 'Pretendard', sans-serif;
      font-size: 0.72rem;
      font-weight: 800;
      padding: 6px 12px;
      border-radius: 999px;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      touch-action: manipulation;
      transition: all 0.16s ease;
    }
    .hqd-btn:hover,
    .hqd-btn:active {
      background: #C5A059;
      color: #0D0D0F;
    }
    @media (max-width: 640px) {
      .hip-header,
      .health-info-popup-box.hdr-centered .hip-header,
      .health-info-popup-box.hdr-inline .hip-header {
        flex-direction: column !important;
        align-items: stretch !important;
        text-align: left !important;
        padding: 12px 13px !important;
        gap: 8px !important;
      }
      .health-info-popup-box.hdr-centered .hip-header-main {
        align-items: flex-start !important;
        padding: 0 !important;
      }
      .health-info-popup-box.hdr-centered .hip-header-title-wrap {
        justify-content: flex-start !important;
        flex-direction: row !important;
      }
      .health-info-popup-box.hdr-centered .hip-header-actions {
        position: static !important;
        align-self: flex-end;
      }
      .hip-header-actions {
        width: 100%;
        justify-content: flex-end;
        gap: 6px;
      }
      .hip-share-link-btn,
      .hip-close-btn {
        min-height: 34px;
        padding: 6px 11px;
        touch-action: manipulation;
      }
      .hip-quick-detail-strip {
        padding: 8px 12px;
      }
      .hqd-btn {
        min-height: 36px;
        padding: 7px 13px;
        font-size: 0.74rem;
      }
      .detail-expand-bar {
        margin: 2px 12px 16px;
        padding: 12px 13px;
        flex-direction: column;
        align-items: stretch;
        gap: 9px;
        position: relative;
        z-index: 6;
        touch-action: manipulation;
      }
      .deb-btn {
        width: 100%;
        min-height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.80rem;
        border-radius: 10px;
      }
      .deep-editorial-drawer { margin: 0 12px 16px; }
      .inline-ymyl-bar { flex-direction: column; align-items: stretch; gap: 7px; }
      .iyb-full-link {
        width: 100%;
        min-height: 38px;
        justify-content: center;
        font-size: 0.74rem;
      }
      .channel-icon-bar { flex-direction: column; align-items: flex-start; gap: 8px; }
      .cib-icons { width: 100%; justify-content: flex-start; }
    }

    /* 7. HEAD-TO-TOE 12-REGION ANATOMY EXPLORER STYLES (WHITE · BLACK · GOLD) */
    .sys-region-bar {
      padding: 11px 14px 10px;
      background: var(--lux-ivory);
      border-bottom: 1px solid var(--lux-border-soft);
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .sys-region-bar-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.72rem;
      font-weight: 800;
      color: var(--lux-sub);
    }
    .sys-region-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .sys-reg-chip {
      appearance: none;
      border: 1px solid var(--lux-border-soft);
      background: var(--lux-white);
      color: var(--lux-ink);
      font-family: 'Pretendard', sans-serif;
      font-size: 0.71rem;
      font-weight: 800;
      padding: 5px 8px;
      border-radius: 7px;
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
    }
    .sys-reg-chip:hover {
      border-color: var(--lux-gold);
      background: var(--lux-gold-tint);
    }
    .sys-reg-chip.active {
      background: var(--lux-black);
      border-color: var(--lux-gold);
      color: var(--lux-gold-bright);
    }

    .sys-cards-body {
      padding: 12px 14px 15px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: var(--lux-white);
    }
    .sys-region-card {
      border-radius: 12px;
      border: 1px solid var(--lux-gold-border);
      background: var(--lux-ivory);
      overflow: hidden;
      transition: border-color 0.16s ease, box-shadow 0.16s ease;
    }
    .sys-region-card.focused {
      border: 1.5px solid var(--lux-gold);
      background: #FFFEFA;
      box-shadow: 0 10px 24px rgba(13, 13, 15, 0.08);
    }
    .src-head {
      padding: 10px 13px;
      background: var(--lux-black);
      color: var(--lux-white);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      border-bottom: 1px solid rgba(197, 160, 89, 0.45);
    }
    .src-head-left {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
    }
    .src-num-badge {
      padding: 2px 7px;
      border-radius: 5px;
      background: linear-gradient(135deg, #E7C983 0%, #C59E50 100%);
      color: var(--lux-black);
      font-size: 0.69rem;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }
    .src-region-title {
      font-size: 0.88rem;
      font-weight: 800;
      color: var(--lux-white);
      letter-spacing: -0.02em;
    }
    .src-zoom-btn {
      appearance: none;
      border: 1px solid rgba(229, 198, 126, 0.55);
      background: rgba(255, 255, 255, 0.07);
      color: var(--lux-gold-bright);
      font-family: 'Pretendard', sans-serif;
      font-size: 0.69rem;
      font-weight: 800;
      padding: 4px 9px;
      border-radius: 999px;
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      transition: all 0.15s ease;
    }
    .src-zoom-btn:hover {
      background: var(--lux-gold);
      color: var(--lux-black);
    }
    .src-structures-bar {
      padding: 7px 13px;
      background: var(--lux-gold-tint);
      border-bottom: 1px solid var(--lux-border-soft);
      font-size: 0.74rem;
      font-weight: 700;
      color: var(--lux-ink);
      line-height: 1.42;
      word-break: keep-all;
    }
    .src-structures-bar strong {
      color: var(--lux-gold-deep);
      font-weight: 800;
      margin-right: 4px;
    }
    .src-points {
      padding: 10px 12px 11px;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .src-point-row {
      padding: 8px 10px;
      border-radius: 9px;
      background: var(--lux-white);
      border: 1px solid var(--lux-border-soft);
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .src-point-row.pt-exercise {
      border-left: 3px solid var(--lux-gold);
      background: #FFFEFA;
    }
    .src-point-tag {
      font-size: 0.74rem;
      font-weight: 800;
      color: var(--lux-black);
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .src-point-tag .pt-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: var(--lux-black);
      color: var(--lux-gold-bright);
      font-size: 0.64rem;
      font-weight: 800;
    }
    .src-point-desc {
      margin: 0 !important;
      font-size: 0.81rem;
      font-weight: 600;
      color: #262522;
      line-height: 1.5;
      word-break: keep-all;
    }
    .sys-step-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding-top: 2px;
    }

    /* CLINIC NOTE SECTIONS (CUSTOMIZABLE STRUCTURE · LAYOUT · TYPES · COLORS) */
    .hip-sections {
      padding: var(--hip-pad-body);
      display: flex;
      flex-direction: column;
      gap: var(--hip-gap);
      background: var(--hip-body-bg);
    }
    .health-info-popup-box.layout-bento2 .hip-sections {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: stretch;
    }
    .health-info-popup-box.layout-bento2 .hip-sec-card.span-full {
      grid-column: 1 / -1;
    }
    @media (max-width: 580px) {
      .health-info-popup-box.layout-bento2 .hip-sections {
        grid-template-columns: 1fr;
      }
    }
    .hip-sec-card {
      border-radius: var(--hip-card-radius);
      padding: var(--hip-pad-card);
      border: 1px solid color-mix(in srgb, var(--hip-accent) 28%, rgba(13, 13, 15, 0.08));
      background: var(--hip-card-bg);
      color: var(--hip-body-text);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .hip-sec-card.sec-highlight,
    .hip-sec-card.sec-truth {
      background: color-mix(in srgb, var(--hip-accent) 8%, var(--hip-card-bg));
      border: 1px solid color-mix(in srgb, var(--hip-accent) 52%, transparent);
      border-left: 3.5px solid var(--hip-accent);
    }
    .health-info-popup-box.layout-minimal .hip-sec-card {
      background: transparent;
      border: none;
      border-bottom: 1px solid color-mix(in srgb, var(--hip-accent) 30%, rgba(13, 13, 15, 0.1));
      border-radius: 0;
      padding-left: 2px;
      padding-right: 2px;
    }
    .health-info-popup-box.layout-minimal .hip-sec-card:last-child {
      border-bottom: none;
      padding-bottom: 2px;
    }
    .health-info-popup-box.layout-minimal .hip-sec-card.sec-highlight,
    .health-info-popup-box.layout-minimal .hip-sec-card.sec-truth {
      border-left: 3px solid var(--hip-accent);
      padding-left: 11px;
      background: color-mix(in srgb, var(--hip-accent) 6%, transparent);
      border-radius: 6px;
    }
    details.hip-sec-card.hip-acc-card {
      padding: 0;
      overflow: hidden;
    }
    details.hip-sec-card.hip-acc-card > summary.hip-sec-heading {
      margin: 0;
      padding: var(--hip-pad-card);
      cursor: pointer;
      list-style: none;
      justify-content: space-between;
      user-select: none;
    }
    details.hip-sec-card.hip-acc-card > summary.hip-sec-heading::-webkit-details-marker {
      display: none;
    }
    .hip-acc-chevron {
      font-size: 0.72rem;
      color: var(--hip-accent);
      transition: transform 0.18s ease;
      flex-shrink: 0;
    }
    details.hip-sec-card.hip-acc-card[open] .hip-acc-chevron {
      transform: rotate(180deg);
    }
    details.hip-sec-card.hip-acc-card .hip-acc-body {
      padding: 0 13px 11px;
      border-top: 1px solid color-mix(in srgb, var(--hip-accent) 18%, transparent);
      padding-top: 9px;
    }
    .hip-sec-heading {
      font-size: var(--hip-heading-size);
      font-weight: 800;
      color: var(--hip-body-text);
      margin-bottom: 1px;
      display: flex;
      align-items: center;
      gap: 6px;
      line-height: 1.38;
    }
    .hip-sec-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .hip-two-lines {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .hip-line {
      margin: 0 !important;
      font-size: var(--hip-font-size);
      font-weight: 600;
      color: var(--hip-body-text);
      line-height: 1.54;
      word-break: keep-all;
    }
    .hip-bullet-row,
    .hip-num-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      font-size: var(--hip-font-size);
      font-weight: 600;
      color: var(--hip-body-text);
      line-height: 1.5;
      word-break: keep-all;
    }
    .hip-bullet-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--hip-accent);
      margin-top: 7px;
      flex-shrink: 0;
    }
    .hip-num-chip {
      padding: 1px 6px;
      border-radius: 5px;
      font-size: 0.68rem;
      min-width: 22px;
      margin-top: 2px;
      flex-shrink: 0;
      font-variant-numeric: tabular-nums;
    }
    .hip-qa-pair {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .hip-qa-q,
    .hip-qa-a {
      display: flex;
      align-items: flex-start;
      gap: 7px;
      padding: 7px 10px;
      border-radius: 8px;
      font-size: var(--hip-font-size);
      font-weight: 600;
      line-height: 1.48;
      word-break: keep-all;
    }
    .hip-qa-q {
      background: color-mix(in srgb, var(--hip-body-text) 5%, var(--hip-body-bg));
      color: color-mix(in srgb, var(--hip-body-text) 85%, transparent);
    }
    .hip-qa-a {
      background: color-mix(in srgb, var(--hip-accent) 11%, var(--hip-body-bg));
      border-left: 3px solid var(--hip-accent);
      color: var(--hip-body-text);
    }
    .hip-qa-tag {
      font-size: 0.68rem;
      font-weight: 800;
      padding: 1px 6px;
      border-radius: 4px;
      white-space: nowrap;
      margin-top: 2px;
      flex-shrink: 0;
    }
    .hip-qa-q .hip-qa-tag {
      background: color-mix(in srgb, var(--hip-body-text) 14%, transparent);
      color: var(--hip-body-text);
    }
    .hip-qa-a .hip-qa-tag {
      background: var(--hip-accent);
      color: var(--hip-accent-ink, #0D0D0F);
    }
    .hip-check-item {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 7px 10px;
      border-radius: 8px;
      background: var(--hip-body-bg);
      border: 1px solid color-mix(in srgb, var(--hip-accent) 26%, rgba(13, 13, 15, 0.08));
      cursor: pointer;
      font-size: calc(var(--hip-font-size) - 0.01rem);
      font-weight: 600;
      color: var(--hip-body-text);
      line-height: 1.46;
      word-break: keep-all;
      transition: border-color 0.14s ease, background 0.14s ease;
    }
    .hip-check-item:has(input:checked) {
      border-color: var(--hip-accent);
      background: color-mix(in srgb, var(--hip-accent) 10%, var(--hip-body-bg));
    }
    .hip-check-item input[type="checkbox"] {
      width: 15px;
      height: 15px;
      margin-top: 2px;
      accent-color: var(--hip-accent);
      flex-shrink: 0;
      cursor: pointer;
    }

    .latest-red-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 6px;
      background: #E11D48;
      color: #FFFFFF;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.02em;
      box-shadow: 0 2px 8px rgba(225, 29, 72, 0.35);
      white-space: nowrap;
    }
    .latest-red-dot {
      display: inline-block;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #FF4D6D;
      box-shadow: 0 0 6px #FF4D6D;
    }
    .archive-date-pill.is-latest-red {
      background: #E11D48 !important;
      color: #FFFFFF !important;
      box-shadow: 0 2px 6px rgba(225, 29, 72, 0.28);
    }
    .qna-inline-composer {
      background: #FFFEFA;
      border: 1.5px solid var(--lux-gold);
      border-radius: 13px;
      padding: 14px;
      margin-bottom: 10px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      box-shadow: 0 8px 20px rgba(13, 13, 15, 0.07);
    }
    .qic-row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .qic-input, .qic-select, .qic-textarea {
      width: 100%;
      padding: 8px 11px;
      border-radius: 8px;
      border: 1px solid var(--lux-gold-border);
      background: #FFFFFF;
      font-family: 'Pretendard', sans-serif;
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--lux-ink);
      outline: none;
    }
    .qic-input:focus, .qic-select:focus, .qic-textarea:focus {
      border-color: var(--lux-black);
    }
    .qic-submit-btn {
      width: 100%;
      padding: 10px 14px;
      border-radius: 9px;
      border: 1px solid var(--lux-gold);
      background: var(--lux-black);
      color: var(--lux-gold-bright);
      font-family: 'Pretendard', sans-serif;
      font-size: 0.82rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .qic-submit-btn:hover {
      background: var(--lux-gold);
      color: var(--lux-black);
    }
    .qna-menu-panel,
    .archive-menu-panel {
      background: var(--lux-white);
      border: 1.5px solid var(--lux-gold);
      border-radius: 16px;
      padding: 18px;
      box-shadow: var(--lux-shadow);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .qna-panel-top,
    .archive-filter-bar {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--lux-border-soft);
    }
    .qna-write-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 999px;
      background: var(--lux-black);
      border: 1px solid var(--lux-gold);
      color: var(--lux-gold-bright);
      font-size: 0.78rem;
      font-weight: 800;
      text-decoration: none;
      transition: all 0.16s ease;
    }
    .qna-write-btn:hover {
      background: var(--lux-gold);
      color: var(--lux-black);
    }
    .ptc-back-btn {
      appearance: none;
      border: 1px solid var(--lux-gold-border);
      background: var(--lux-white);
      color: var(--lux-black);
      font-family: 'Pretendard', sans-serif;
      font-size: 0.74rem;
      font-weight: 800;
      padding: 6px 11px;
      border-radius: 999px;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .ptc-back-btn:hover {
      border-color: var(--lux-gold);
      background: var(--lux-black);
      color: var(--lux-gold-bright);
    }
    .qna-item-row {
      padding: 12px 14px;
      border-radius: 11px;
      background: var(--lux-ivory);
      border: 1px solid var(--lux-border-soft);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .qna-item-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--lux-sub);
    }
    .qna-status-badge {
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.68rem;
      font-weight: 800;
    }
    .qna-status-badge.answered {
      background: var(--lux-black);
      border: 1px solid var(--lux-gold);
      color: var(--lux-gold-bright);
    }
    .qna-status-badge.waiting {
      background: var(--lux-gold-tint);
      border: 1px solid var(--lux-gold-border);
      color: var(--lux-gold-deep);
    }
    .qna-item-title {
      font-size: 0.86rem;
      font-weight: 800;
      color: var(--lux-ink);
      line-height: 1.42;
    }

    /* MENU 3: 더 궁금하세요? 누적 아카이브 */
    .archive-scope-pills {
      display: flex;
      gap: 5px;
      flex-wrap: wrap;
    }
    .archive-scope-btn {
      appearance: none;
      border: 1px solid var(--lux-gold-border);
      background: var(--lux-ivory);
      color: var(--lux-ink);
      font-family: 'Pretendard', sans-serif;
      font-size: 0.74rem;
      font-weight: 800;
      padding: 5px 11px;
      border-radius: 999px;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .archive-scope-btn.active {
      background: var(--lux-black);
      border-color: var(--lux-gold);
      color: var(--lux-gold-bright);
    }
    .archive-list {
      display: flex;
      flex-direction: column;
      gap: 7px;
      max-height: 52vh;
      overflow-y: auto;
      padding-right: 4px;
      scrollbar-width: thin;
    }
    .archive-card-btn {
      appearance: none;
      width: 100%;
      text-align: left;
      background: var(--lux-ivory);
      border: 1px solid var(--lux-border-soft);
      border-radius: 11px;
      padding: 11px 13px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-family: 'Pretendard', sans-serif;
      transition: all 0.16s ease;
    }
    .archive-card-btn:hover {
      border-color: var(--lux-gold);
      background: var(--lux-gold-tint);
      transform: translateX(-2px);
    }
    .archive-card-tags {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 5px;
      margin-bottom: 4px;
      font-size: 0.69rem;
      font-weight: 800;
    }
    .archive-date-pill {
      padding: 2px 7px;
      border-radius: 5px;
      background: var(--lux-black);
      color: var(--lux-gold-bright);
    }
    .archive-part-pill {
      padding: 2px 7px;
      border-radius: 5px;
      background: var(--lux-white);
      border: 1px solid var(--lux-gold-border);
      color: var(--lux-ink);
    }
    .archive-card-title {
      font-size: 0.87rem;
      font-weight: 800;
      color: var(--lux-ink);
      line-height: 1.4;
      word-break: keep-all;
    }
    .archive-read-arrow {
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--lux-gold-deep);
      white-space: nowrap;
      flex-shrink: 0;
    }

    @media (max-width: 1180px) {
      .stage-top-badge { display: none; }
    }

    @media (max-width: 960px) {
      .vibrant-header {
        padding: 8px 10px;
        gap: 6px;
        flex-wrap: nowrap;
      }
      .vh-brand {
        padding: 4px 10px 4px 5px;
        gap: 6px;
        min-width: 0;
        flex-shrink: 1;
      }
      .vh-brand-mark { width: 22px; height: 22px; font-size: 0.63rem; flex-shrink: 0; }
      .vh-brand-title {
        font-size: 0.72rem;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .vh-right-actions {
        flex-wrap: nowrap;
        gap: 4px;
        flex-shrink: 0;
      }
      html body header.vibrant-header .bareun-visit-pill-btn {
        display: none !important;
      }
      html body header.vibrant-header .bareun-loc-pill-btn,
      .vh-pill-btn {
        padding: 5px 9px !important;
        font-size: 0.68rem !important;
        min-height: 30px;
      }
      #motion-link-banner {
        top: 50px;
        font-size: 0.72rem;
        padding: 7px 13px;
      }
      body.motion-banner-open .mobile-3d-touch-hint {
        opacity: 0 !important;
        visibility: hidden !important;
      }
      .hip-clinic-bridge-strip {
        margin: 0 0 10px;
        padding: 9px 11px;
        border-radius: 11px;
        background: linear-gradient(135deg, rgba(45, 90, 67, 0.08) 0%, rgba(200, 167, 102, 0.12) 100%);
        border: 1px solid rgba(45, 90, 67, 0.25);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
      }
      .hip-clinic-bridge-links {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }
      .hip-cb-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 10px;
        border-radius: 999px;
        font-size: 0.71rem;
        font-weight: 800;
        text-decoration: none;
        white-space: nowrap;
      }
      .hip-cb-btn.is-clinic {
        background: #1B2B23;
        color: #FDE68A;
        border: 1px solid rgba(212, 175, 55, 0.45);
      }
      .hip-cb-btn.is-naver {
        background: #03C75A;
        color: #FFFFFF;
      }
      .hip-cb-btn.is-kakao {
        background: #FEE500;
        color: #171614;
      }
      .hip-cb-btn.is-tel {
        background: #FFFFFF;
        color: #171614;
        border: 1px solid rgba(23, 22, 20, 0.22);
      }
      .inline-sc-actions-row {
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px dashed rgba(15, 23, 42, 0.16);
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .mobile-3d-touch-hint {
        position: fixed;
        top: 48px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 210;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 11px;
        border-radius: 999px;
        background: rgba(13, 13, 15, 0.76);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border: 1px solid rgba(229, 198, 126, 0.58);
        color: #FAF6EC;
        font-size: 0.66rem;
        font-weight: 800;
        white-space: nowrap;
        pointer-events: none;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.16);
      }
      body.in-sample-frame .mobile-3d-touch-hint {
        top: 84px;
      }
      .hotspot-pulse-ring {
        width: 22px;
        height: 22px;
      }
      .hotspot-tag-pill {
        font-size: 0.64rem;
        padding: 2.5px 7px;
      }
      /* Convert right menu into sleek horizontal bottom-docked part chips so 3D body fills 100% of mobile screen */
      .right-compact-menu {
        left: 8px;
        right: 8px;
        top: auto;
        bottom: calc(64px + env(safe-area-inset-bottom, 0px));
        transform: none;
        width: auto;
        flex-direction: row;
        align-items: center;
        overflow-x: auto;
        overflow-y: hidden;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-x;
        padding: 5px 7px;
        gap: 5px;
        border-radius: 999px;
        z-index: 215;
      }
      .right-compact-menu::-webkit-scrollbar { display: none; }
      .rcm-head { display: none; }
      .vh-part-chip {
        width: auto;
        flex: 0 0 auto;
        padding: 6px 11px;
        border-radius: 999px;
        font-size: 0.71rem;
        gap: 4px;
        touch-action: manipulation;
      }
      .vh-part-chip:hover,
      .vh-part-chip.active {
        transform: none;
      }
      .vh-part-chip .rcm-num { display: inline; font-size: 0.62rem; }
      .stage-bottom-bar {
        bottom: calc(104px + env(safe-area-inset-bottom, 0px));
        left: auto;
        right: 8px;
        transform: none;
        border-radius: 999px;
        flex-wrap: nowrap;
        justify-content: center;
        gap: 3px;
        padding: 4px 6px;
        z-index: 214;
      }
      .stage-bar-sep { display: none; }
      .stage-ctrl-btn,
      .stage-ctrl-btn.sys-mode-btn {
        padding: 4px 8px;
        font-size: 0.66rem;
        touch-action: manipulation;
      }
      .bareun-explorer-legal-footer {
        left: 8px !important;
        right: auto !important;
        bottom: calc(104px + env(safe-area-inset-bottom, 0px)) !important;
        max-width: calc(100vw - 205px) !important;
        z-index: 213 !important;
      }
      .bareun-explorer-legal-footer details.seo-anatomy-summary-drawer:not([open]) {
        padding: 4px 9px !important;
        border-radius: 999px !important;
        font-size: 0.60rem !important;
      }
      .bareun-explorer-legal-footer details.seo-anatomy-summary-drawer:not([open]) summary > span:first-child {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 92px;
      }
      .bareun-explorer-legal-footer details.seo-anatomy-summary-drawer[open] {
        position: fixed;
        left: 8px;
        right: 8px;
        bottom: calc(64px + env(safe-area-inset-bottom, 0px));
        z-index: 14600;
      }
      /* When Health Article / Q&A Popup is open on mobile: ZERO overlapping background menus! */
      body.popup-open-mode .right-compact-menu,
      body.popup-open-mode .stage-bottom-bar,
      body.popup-open-mode .bareun-explorer-legal-footer,
      body.popup-open-mode .mobile-3d-touch-hint,
      body.popup-open-mode #hotspot-overlay-layer {
        opacity: 0 !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
      .explore-floating-popup {
        left: 8px;
        right: 8px;
        top: auto;
        bottom: calc(66px + env(safe-area-inset-bottom, 0px)) !important;
        width: auto !important;
        max-height: calc(100dvh - 166px - env(safe-area-inset-bottom, 0px));
        z-index: 14500;
        padding-bottom: 8px;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-y;
        transform: translateY(18px);
      }
      .explore-floating-popup.detail-expanded {
        max-height: calc(100dvh - 120px - env(safe-area-inset-bottom, 0px));
      }
      body.in-sample-frame .explore-floating-popup.detail-expanded {
        max-height: calc(100dvh - 142px - env(safe-area-inset-bottom, 0px));
      }
      .explore-floating-popup.open {
        transform: translateY(0);
      }
      .mobile-back-3d-strip {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 11px;
        border-radius: 999px;
        background: rgba(13, 13, 15, 0.90);
        border: 1px solid #C5A059;
        color: #FAF6EC;
        font-size: 0.71rem;
        font-weight: 800;
      }
      .mobile-back-3d-btn {
        appearance: none;
        border: 1px solid #E5C67E;
        background: linear-gradient(135deg, #E7C983 0%, #C59E50 100%);
        color: #0D0D0F;
        font-family: 'Pretendard', sans-serif;
        font-size: 0.70rem;
        font-weight: 800;
        padding: 4px 10px;
        border-radius: 999px;
        cursor: pointer;
        white-space: nowrap;
        touch-action: manipulation;
      }
      .three-menu-nav {
        gap: 4px;
        padding: 4px;
      }
      .three-menu-btn {
        min-height: 44px;
        padding: 6px 4px;
        touch-action: manipulation;
      }
      .tmb-step { font-size: 0.58rem; }
      .tmb-label { font-size: 0.74rem; }
    }
  </style>
  <link rel="icon" href="data:,">
  ${BE_VISUAL_OV.headHtml || ''}
</head>
<body>

  <!-- MINIMAL FLOATING TOP BAR (WHITE · BLACK · GOLD) -->
  <header class="vibrant-header">
    <a href="story-3d.html" class="vh-brand">
      <div class="vh-brand-mark">3D</div>
      <h1 class="vh-brand-title" style="margin:0;font-size:inherit;line-height:inherit;">바른한의원 대전본점 · 3D 인체모형</h1>
    </a>

    <div class="vh-right-actions">
      <button type="button" onclick="window.openQnaInPopup()" class="vh-pill-btn" id="vh-ask-doctor-link" style="cursor:pointer;">무엇이든 물어보세요</button>
      <a href="story-3d.html" class="vh-pill-btn">&larr; 메인 홈</a>
    </div>
  </header>

  <div class="mobile-3d-touch-hint" id="mobile-3d-touch-hint">👆 움직이는 3D 아픈 부위를 터치하면 건강글로 연결됩니다</div>
  <div id="motion-link-banner" role="status" aria-live="polite"></div>

  <!-- CENTER STATUS PILL -->
  <div class="stage-top-badge">
    <span class="stage-top-dot"></span>
    <span class="stage-top-text" id="stage-active-part-label">우측 진료 살펴보기 메뉴 또는 부위별 포인트를 선택해 보세요</span>
  </div>

  <!-- COMPACT RIGHT-SIDE VERTICAL MENU (우측 소형 나열 · WHITE · BLACK · GOLD · EDITABLE CONFIG DRIVEN) -->
  <aside class="right-compact-menu" id="vh-part-quicknav" aria-label="${escAttrServer(rightHeaderTitle)} 우측 소형 메뉴">
    <div class="rcm-head">
      <span class="rcm-head-title" id="rcm-head-title">${escAttrServer(rightHeaderTitle)}</span>
      <span class="rcm-head-sub" id="rcm-cycle-sub"${rightHeaderSubStyle}>${escAttrServer(rightHeaderSubInitial)}</span>
    </div>
    ${rightCompactButtonsHtml}
  </aside>

  <!-- FULLSCREEN 100vw × 100vh 3D HUMAN BODY WORKSPACE -->
  <main class="vibrant-workspace">
    <section class="vibrant-3d-stage" id="vibrant-3d-stage">
      <div id="dongin-loader-overlay">
        <div class="loader-spinner"></div>
        <div style="font-size:0.82rem;font-weight:800;color:#0D0D0F;">3D 인체모형 준비 중...</div>
      </div>

      <canvas id="vibrant-body-canvas"></canvas>
      <div id="hotspot-overlay-layer"></div>
    </section>
  </main>

  <!-- BOTTOM-CENTER 3D CONTROLS -->
  <div class="stage-bottom-bar" role="toolbar" aria-label="3D 인체 체형 선택">
    <button type="button" class="stage-ctrl-btn active" id="btn-gender-male" onclick="window.setDonginGender('male')">남성 체형</button>
    <button type="button" class="stage-ctrl-btn" id="btn-gender-female" onclick="window.setDonginGender('female')">여성 체형</button>
    <span class="stage-bar-sep" aria-hidden="true"></span>
    <button type="button" class="stage-ctrl-btn reset-btn" id="btn-cam-reset" onclick="window.closeInfoPopup()">&#8634; 전체 보기</button>
  </div>

  <!-- FLOATING WHITE · BLACK · GOLD INFO & ANATOMY SYSTEM POPUP PANEL -->
  <section class="explore-floating-popup" id="encyclopedia-scroll-panel" aria-live="polite">
    <div id="encyclopedia-dynamic-content"></div>
  </section>
  <div id="bareunShareToast" role="status" aria-live="polite"></div>

  <!-- OFFICIAL BUSINESS REGISTRATION & SEMANTIC AEO/GEO ARCHIVE DRAWER (NO 1PX CLIP / NO ARIA-HIDDEN) -->
  <footer class="bareun-explorer-legal-footer" aria-label="바른한의원 대전본점 사업자 정보 및 72선 건강백과 아카이브" style="position:fixed;left:18px;bottom:14px;z-index:112;max-width:min(420px,calc(100vw - 36px));font-family:'Pretendard',sans-serif;pointer-events:auto;">
    <details class="seo-anatomy-summary-drawer" style="background:rgba(255,255,255,0.92);backdrop-filter:blur(12px);border:1px solid rgba(197,160,89,0.45);border-radius:12px;padding:6px 11px;box-shadow:0 6px 20px rgba(13,13,15,0.08);font-size:0.68rem;color:#3F3B36;line-height:1.45;">
      <summary style="cursor:pointer;font-weight:700;color:#141416;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span>바른한의원 대전본점 · 대표 안정위 · 사업자등록번호 <strong>211-91-10479</strong></span>
        <span style="color:#967128;font-weight:800;white-space:nowrap;">건강글 72선 ▾</span>
      </summary>
      <div style="margin-top:8px;padding-top:8px;border-top:1px solid #EAE3D5;max-height:42vh;overflow-y:auto;">
        <p style="margin:0 0 6px;font-size:0.70rem;color:#57534E;">상호명: 바른한의원 대전본점 | 대표원장: 안정위 | 사업자등록번호: 211-91-10479 | 소재지: 대전광역시 대덕구 비래동로7번길 1, 2층 (우편번호 34417) | 대표전화: 010-5631-1275</p>
        <h2 style="margin:6px 0 4px;font-size:0.76rem;font-weight:800;color:#0D0D0F;">전신 4대 해부 계통 및 9대 부위별 오늘의 건강 글(72선) 아카이브</h2>
        <p style="margin:0 0 8px;font-size:0.70rem;color:#57534E;">바른한의원 대전본점 풀스크린 3D 인체모형 포털은 전신 근육계, 자율·말초 신경계, 척추·사지 관절계, 심혈관 순환계의 입체적 상호작용을 실시간 3D 그래픽 모션으로 시각화하고 해외 SCI 학술지 근거 기반 생활 건강 정보를 제공합니다.</p>
        <div class="seo-health-notes-ssr-list" style="display:flex;flex-direction:column;gap:8px;">
          ${ssrHealthNotesDirectoryHtml}
        </div>
      </div>
    </details>
  </footer>

  <script>
  (async function() {
    const BODY_PARTS_DATA = ${JSON.stringify(BODY_PARTS)};
    const CLINIC_HEADER_CFG = ${JSON.stringify(MENU_CONFIG.header || {})};
    const CLINIC_MENUS = ${JSON.stringify(ENABLED_MENUS)};
    const SEED_NOTES = ${JSON.stringify(FLATTENED_SEED_NOTES)};
    let HEALTH_NOTE_GLOBAL_CFG = ${JSON.stringify(HEALTH_NOTE_GLOBAL_CFG)};
    let HEALTH_NOTE_PART_DEFAULTS = ${JSON.stringify(HEALTH_NOTE_PART_DEFAULTS)};
    let expandedDetailNoteIds = {};
    let isStudioPreviewMode = false;
    let explicitRequestedNoteId = '';

    function applyLiveHealthNotesConfig(liveCfg) {
      if (!liveCfg || typeof liveCfg !== 'object') return;
      if (liveCfg.globalSettings && typeof liveCfg.globalSettings === 'object') {
        HEALTH_NOTE_GLOBAL_CFG = Object.assign({}, HEALTH_NOTE_GLOBAL_CFG, liveCfg.globalSettings);
      }
      if (Array.isArray(liveCfg.parts)) {
        liveCfg.parts.forEach(p => {
          if (p && p.id) {
            HEALTH_NOTE_PART_DEFAULTS[p.id] = {
              defaultIllustImg: p.defaultIllustImg || '',
              defaultIllustCaption: p.defaultIllustCaption || ''
            };
          }
        });
      }
      if (Array.isArray(liveCfg.notes)) {
        const menuLabelById = {};
        CLINIC_MENUS.forEach(m => { if (m && m.id) menuLabelById[m.id] = m.partLabel || m.shortLabel || '주요 부위'; });
        SEED_NOTES.length = 0;
        liveCfg.notes.forEach(cn => {
          if (!cn || cn.enabled === false) return;
          const pId = cn.partId || 'knee';
          SEED_NOTES.push({
            id: cn.id,
            partId: pId,
            partLabel: menuLabelById[pId] || cn.partLabel || '주요 부위',
            enabled: cn.enabled !== false,
            isStudioManaged: true,
            theme: cn.theme || '',
            keyword: cn.keyword || '',
            academicBasis: cn.academicBasis || '국제 의학 학술지 및 통합생리학 연구 보고',
            publishDate: cn.publishDate || '2026-10-27',
            views: Number(noteViewsMap && noteViewsMap[cn.id] != null ? noteViewsMap[cn.id] : cn.views) || 0,
            pinnedTop: Boolean(cn.pinnedTop),
            title: cn.questionTitle || cn.title || '',
            empathy: Array.isArray(cn.empathyLines) ? cn.empathyLines : (Array.isArray(cn.empathy) ? cn.empathy : []),
            truth: Array.isArray(cn.truthLines) ? cn.truthLines : (Array.isArray(cn.truth) ? cn.truth : []),
            myth: Array.isArray(cn.mythLines) ? cn.mythLines : (Array.isArray(cn.myth) ? cn.myth : []),
            check: Array.isArray(cn.checkList) ? cn.checkList : (Array.isArray(cn.check) ? cn.check : []),
            deepEnabled: cn.deepEnabled !== false,
            empathyIllustImg: cn.empathyIllustImg || '',
            empathyIllustCaption: cn.empathyIllustCaption || '',
            empathyIllustAlt: cn.empathyIllustAlt || '',
            deepIllustImg: cn.deepIllustImg || '',
            deepIllustCaption: cn.deepIllustCaption || '',
            deepIllustAlt: cn.deepIllustAlt || '',
            routineIllustImg: cn.routineIllustImg || '',
            routineIllustCaption: cn.routineIllustCaption || '',
            routineIllustAlt: cn.routineIllustAlt || '',
            consumerKeywords: Array.isArray(cn.consumerKeywords) ? cn.consumerKeywords : [],
            deepTitle: cn.deepTitle || '',
            deepParagraphs: Array.isArray(cn.deepParagraphs) ? cn.deepParagraphs : [],
            deepReference: cn.deepReference || '',
            deepSignalsTitle: cn.deepSignalsTitle || '가정에서 함께 살펴보면 좋은 3가지 신호',
            deepSignals: Array.isArray(cn.deepSignals) ? cn.deepSignals : [],
            seoTitle: cn.seoTitle || '',
            directAnswer: cn.directAnswer || '',
            clinicalObservation: cn.clinicalObservation || '',
            comparisonTable: cn.comparisonTable || null,
            selfCheckItems: Array.isArray(cn.selfCheckItems) ? cn.selfCheckItems : [],
            redFlags: Array.isArray(cn.redFlags) ? cn.redFlags : [],
            lastReviewed: cn.lastReviewed || cn.publishDate || '2026-11-04'
          });
        });
      }
    }
    const FORBIDDEN_PROMO = ${JSON.stringify(FORBIDDEN_PROMO_WORDS)};
    const FORBIDDEN_JARGON = ${JSON.stringify(FORBIDDEN_JARGON_WORDS)};
    const SYSTEM_TABS = ${JSON.stringify(ANATOMY_SYSTEM_TABS)};
    const ANATOMY_REGIONS = ${JSON.stringify(ANATOMY_REGIONS_META)};
    const SYSTEM_CONTENT = ${JSON.stringify(ANATOMY_SYSTEMS_CONTENT)};
    const CLINICAL_BLOGS = ${JSON.stringify(CLINICAL_BLOGS_LITE)};

    const earlyParams = new URLSearchParams(window.location.search);

    function getTodayKst() {
      try {
        return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date());
      } catch (e) {
        return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
      }
    }

    function computeNextUpdateKst(todayStr) {
      const anchor = Date.parse('2026-10-23T00:00:00Z');
      const cur = Date.parse(todayStr + 'T00:00:00Z');
      if (isNaN(cur) || cur < anchor) return '2026-10-23';
      const diffDays = Math.floor((cur - anchor) / 86400000);
      const addDays = (diffDays % 2 === 0) ? 2 : 1;
      return new Date(cur + addDays * 86400000).toISOString().slice(0, 10);
    }

    function fmtDotDate(d) {
      return String(d || '2026-10-27').replace(/-/g, '.');
    }

    function applyRightHeaderSubText() {
      if (!cycleSubEl) return;
      if (CLINIC_HEADER_CFG && CLINIC_HEADER_CFG.subMode === 'hidden') {
        cycleSubEl.style.display = 'none';
      } else if (CLINIC_HEADER_CFG && CLINIC_HEADER_CFG.subMode === 'custom') {
        cycleSubEl.style.display = '';
        cycleSubEl.textContent = CLINIC_HEADER_CFG.customSubText || '';
      } else {
        cycleSubEl.style.display = '';
        cycleSubEl.textContent = '2일 주기 · 다음 ' + fmtDotDate(nextUpdateKst);
      }
    }

    function escHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function passThreeStageGate(note) {
      if (!note || note.enabled === false || !note.title || !String(note.title).trim()) return false;
      if (note.isStudioManaged) return true;
      if (note.isCustomLead || (Array.isArray(note.sections) && note.sections.length > 0)) {
        const secs = Array.isArray(note.sections) ? note.sections.filter(s => s && s.enabled !== false && Array.isArray(s.lines) && s.lines.some(l => String(l || '').trim())) : [];
        if (secs.length === 0) return false;
        const allCustom = [
          note.title,
          note.subTitle || '',
          note.badgeOverride || '',
          ...secs.flatMap(s => [s.heading || '', ...(s.lines || [])])
        ].join(' ');
        for (const w of FORBIDDEN_PROMO) { if (allCustom.includes(w)) return false; }
        return true;
      }
      if (!String(note.title).includes('?')) return false;
      if (!Array.isArray(note.empathy) || note.empathy.length < 2) return false;
      if (!Array.isArray(note.truth) || note.truth.length < 2) return false;
      if (!Array.isArray(note.myth) || note.myth.length < 2) return false;
      if (!Array.isArray(note.check) || note.check.length < 2) return false;
      const all = [note.title, ...note.empathy, ...note.truth, ...note.myth, ...note.check].join(' ');
      for (const w of FORBIDDEN_PROMO) { if (all.includes(w)) return false; }
      for (const j of FORBIDDEN_JARGON) { if (all.includes(j)) return false; }
      return true;
    }

    let todayKst = getTodayKst();
    let nextUpdateKst = computeNextUpdateKst(todayKst);
    let dynamicNotes = [];
    let noteViewsMap = {};
    if (typeof window !== 'undefined' && window.__BAREUN_LIVE_HEALTH_NOTES_CFG__) {
      applyLiveHealthNotesConfig(window.__BAREUN_LIVE_HEALTH_NOTES_CFG__);
    }
    SEED_NOTES.forEach(n => {
      if (n && n.id) noteViewsMap[n.id] = Number(n.views) || 0;
    });
    let lastViewedNoteIdSession = '';
    let isPopupOpen = false;
    let currentPartId = earlyParams.get('part') || (CLINIC_MENUS[0] ? CLINIC_MENUS[0].id : 'knee');
    let currentMenuTab = 0; // 0: 오늘의 건강 글, 1: 무엇이든 물어보세요, 2: 더 궁금하세요?
    let archiveScope = 'part';
    let selectedArchiveNoteId = earlyParams.get('note') || null;
    if (selectedArchiveNoteId) {
      currentMenuTab = 2;
    }
    let qnaCacheByPart = {};
    let isQnaComposerOpen = false;
    let qnaWriteFeedback = '';
    let qnaSearchKeyword = '';
    let qnaUnlockTargetId = null;
    let qnaIsMaster = false;
    let isQnaMasterLoginOpen = false;
    let qnaStatusFilter = 'all';
    let qnaReplyOpenId = null;
    let qnaReplyDrafts = {};
    let qnaMasterPwdVisible = false;

    // 4-System Bottom Menu State ('muscle' | 'nerve' | 'joint' | 'vessel' | null)
    let currentSystemMode = null;
    let currentSystemRegionId = 'all';

    const popupDrawer = document.getElementById('encyclopedia-scroll-panel');
    const contentBox = document.getElementById('encyclopedia-dynamic-content');
    const quickNavButtons = document.querySelectorAll('#vh-part-quicknav .vh-part-chip');
    const bottomSysButtons = document.querySelectorAll('.stage-bottom-bar .sys-mode-btn');
    const stageLabelEl = document.getElementById('stage-active-part-label');
    const cycleSubEl = document.getElementById('rcm-cycle-sub');
    const stageEl = document.getElementById('vibrant-3d-stage');
    const canvas = document.getElementById('vibrant-body-canvas');
    const hotspotLayer = document.getElementById('hotspot-overlay-layer');
    const loaderOverlay = document.getElementById('dongin-loader-overlay');
    const topAskLink = document.getElementById('vh-ask-doctor-link');

    function syncBottomSystemButtons() {
      bottomSysButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-sys') === currentSystemMode);
      });
    }

    function getMenuMeta(id) {
      return CLINIC_MENUS.find(m => m.id === id) || CLINIC_MENUS[0];
    }

    function getSystemMeta(sysId) {
      return SYSTEM_TABS.find(s => s.id === sysId) || SYSTEM_TABS[0];
    }

    function normalizeDynamicNote(raw) {
      if (!raw || typeof raw !== 'object') return null;
      const m = CLINIC_MENUS.find(x => x.id === raw.partId);
      const nid = String(raw.id || '').trim();
      const realV = (nid && noteViewsMap[nid] != null) ? Number(noteViewsMap[nid]) : (Number(raw.views) || 0);
      return {
        id: nid,
        partId: raw.partId || 'knee',
        partLabel: (m && m.partLabel) || raw.partLabel || '무릎 성장판',
        keyword: raw.keyword || '',
        academicBasis: raw.academicBasis || '',
        publishDate: raw.publishDate || todayKst,
        views: realV,
        pinnedTop: Boolean(raw.pinnedTop),
        title: raw.title || raw.questionTitle || '',
        empathy: raw.empathy || raw.empathyLines || [],
        truth: raw.truth || raw.truthLines || [],
        myth: raw.myth || raw.mythLines || [],
        check: raw.check || raw.checkList || [],
        seoTitle: raw.seoTitle || '',
        directAnswer: raw.directAnswer || '',
        clinicalObservation: raw.clinicalObservation || '',
        comparisonTable: raw.comparisonTable || null,
        selfCheckItems: Array.isArray(raw.selfCheckItems) ? raw.selfCheckItems : [],
        redFlags: Array.isArray(raw.redFlags) ? raw.redFlags : [],
        empathyIllustImg: raw.empathyIllustImg || '',
        empathyIllustCaption: raw.empathyIllustCaption || '',
        empathyIllustAlt: raw.empathyIllustAlt || '',
        deepIllustImg: raw.deepIllustImg || '',
        deepIllustCaption: raw.deepIllustCaption || '',
        deepIllustAlt: raw.deepIllustAlt || '',
        routineIllustImg: raw.routineIllustImg || '',
        routineIllustCaption: raw.routineIllustCaption || '',
        routineIllustAlt: raw.routineIllustAlt || '',
        consumerKeywords: Array.isArray(raw.consumerKeywords) ? raw.consumerKeywords : [],
        deepTitle: raw.deepTitle || '',
        deepParagraphs: Array.isArray(raw.deepParagraphs) ? raw.deepParagraphs : [],
        deepReference: raw.deepReference || '',
        deepSignalsTitle: raw.deepSignalsTitle || '가정에서 함께 살펴보면 좋은 3가지 신호',
        deepSignals: Array.isArray(raw.deepSignals) ? raw.deepSignals : [],
        deepEnabled: raw.deepEnabled !== false,
        source: raw.source || '',
        lastReviewed: raw.lastReviewed || raw.publishDate || todayKst
      };
    }

    const viewedNoteIdsSession = new Set();

    function hasViewedNoteInSession(nid) {
      if (viewedNoteIdsSession.has(nid)) return true;
      try {
        return sessionStorage.getItem('bareun_viewed_hn_' + nid) === '1';
      } catch (e) {
        return false;
      }
    }

    function markViewedNoteInSession(nid) {
      viewedNoteIdsSession.add(nid);
      try {
        sessionStorage.setItem('bareun_viewed_hn_' + nid, '1');
      } catch (e) {}
    }

    let shareToastTimer = null;
    function showBareunShareToast(msg) {
      const toastEl = document.getElementById('bareunShareToast');
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      if (shareToastTimer) clearTimeout(shareToastTimer);
      shareToastTimer = setTimeout(() => {
        toastEl.classList.remove('show');
      }, 2800);
    }

    async function copyTextToClipboardSafe(text) {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch (e) {}
      }
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch (e) {
        return false;
      }
    }

    function flashShareBtnCopied(btnEl, copiedLabel) {
      if (!btnEl) return;
      const lblEl = btnEl.querySelector('[data-share-label="1"]') || btnEl.querySelector('span:last-child');
      const prevText = lblEl ? lblEl.textContent : '';
      btnEl.classList.add('is-copied');
      if (lblEl && copiedLabel) lblEl.textContent = copiedLabel;
      setTimeout(() => {
        btnEl.classList.remove('is-copied');
        if (lblEl && prevText) lblEl.textContent = prevText;
      }, 2000);
    }

    window.copyHealthNoteShareLink = async function(noteId, btnEl, ev) {
      if (ev) {
        if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
        if (typeof ev.preventDefault === 'function') ev.preventDefault();
      }
      const nid = String(noteId || '').trim().toLowerCase();
      if (!nid) return;
      const shareUrl = 'https://www.bareunhaniwon.com/health-note-' + encodeURIComponent(nid) + '/';
      const ok = await copyTextToClipboardSafe(shareUrl);
      if (ok) {
        flashShareBtnCopied(btnEl, '✓ 복사됨');
        showBareunShareToast('🔗 건강 글 링크가 복사되었습니다! 카톡·블로그·스레드에 바로 붙여넣기 하세요');
      } else {
        window.prompt('아래 건강 글 링크를 복사해 주세요:', shareUrl);
      }
    };

    window.copyActiveExplorerLink = async function(btnEl, ev) {
      if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
      let activeNoteId = '';
      if (isPopupOpen && !currentSystemMode) {
        if (currentMenuTab === 2 && selectedArchiveNoteId) {
          activeNoteId = selectedArchiveNoteId;
        } else if (currentMenuTab === 0) {
          const pNotes = getPublishedNotes(currentPartId);
          const aNotes = getPublishedNotes('all');
          const topNote = pNotes[0] || aNotes[0];
          if (topNote && topNote.id) activeNoteId = topNote.id;
        }
      }
      if (activeNoteId) {
        return window.copyHealthNoteShareLink(activeNoteId, btnEl, ev);
      }
      const hubUrl = 'https://www.bareunhaniwon.com/body-explorer/';
      const ok = await copyTextToClipboardSafe(hubUrl);
      if (ok) {
        flashShareBtnCopied(btnEl, '✓ 복사됨');
        showBareunShareToast('🔗 3D 인체모형 · 오늘의 건강글 허브 링크가 복사되었습니다!');
      } else {
        window.prompt('아래 링크를 복사해 주세요:', hubUrl);
      }
    };

    async function recordActualNoteView(noteId) {
      const nid = String(noteId || '').trim().toLowerCase();
      if (!nid || lastViewedNoteIdSession === nid || hasViewedNoteInSession(nid)) return;
      if (typeof navigator !== 'undefined' && /bot|crawl|spider|slurp|yeti|daumoa|lighthouse|pagespeed/i.test(navigator.userAgent || '')) {
        return;
      }
      lastViewedNoteIdSession = nid;
      markViewedNoteInSession(nid);
      noteViewsMap[nid] = (Number(noteViewsMap[nid]) || 0) + 1;
      document.querySelectorAll('[data-note-view-id="' + nid + '"]').forEach(el => {
        el.textContent = '조회수 ' + Number(noteViewsMap[nid]).toLocaleString() + '회';
      });
      try {
        const res = await fetch('/wp-json/bareun/v1/body-notes/view', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ noteId: nid })
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.ok) {
          if (data.noteViews && typeof data.noteViews === 'object') {
            Object.entries(data.noteViews).forEach(([k, v]) => {
              const lk = String(k || '').toLowerCase();
              noteViewsMap[lk] = Math.max(Number(noteViewsMap[lk]) || 0, Number(v) || 0);
            });
          } else if (typeof data.views === 'number') {
            noteViewsMap[nid] = Math.max(Number(noteViewsMap[nid]) || 0, data.views);
          }
          document.querySelectorAll('[data-note-view-id]').forEach(el => {
            const tid = String(el.getAttribute('data-note-view-id') || '').toLowerCase();
            if (tid && noteViewsMap[tid] != null) {
              el.textContent = '조회수 ' + Number(noteViewsMap[tid] || 0).toLocaleString() + '회';
            }
          });
        }
      } catch (e) {}
    }

    function getPublishedNotes(partFilter) {
      const mergedMap = new Map();
      for (const n of SEED_NOTES) {
        if (passThreeStageGate(n)) {
          mergedMap.set(n.id, Object.assign({}, n, {
            views: Number(noteViewsMap[n.id] != null ? noteViewsMap[n.id] : n.views) || 0
          }));
        }
      }
      for (const raw of dynamicNotes) {
        const n = normalizeDynamicNote(raw);
        if (n && passThreeStageGate(n)) {
          if (mergedMap.has(n.id)) {
            const existing = mergedMap.get(n.id);
            existing.views = Number(noteViewsMap[n.id] != null ? noteViewsMap[n.id] : (n.views || existing.views)) || 0;
          } else {
            mergedMap.set(n.id, Object.assign({}, n, {
              views: Number(noteViewsMap[n.id] != null ? noteViewsMap[n.id] : n.views) || 0
            }));
          }
        }
      }
      const rawList = Array.from(mergedMap.values()).filter(n => {
        if (n.publishDate === '2026-10-28' || String(n.id || '').includes('20261028')) return false;
        if (!isStudioPreviewMode && n.id !== explicitRequestedNoteId && !n.pinnedTop && n.publishDate && n.publishDate > todayKst) return false;
        if (partFilter && partFilter !== 'all' && n.partId !== partFilter) return false;
        return true;
      });
      rawList.sort((a, b) => {
        if (Boolean(b.pinnedTop) !== Boolean(a.pinnedTop)) return b.pinnedTop ? 1 : -1;
        const da = a.publishDate || '2026-10-27';
        const db = b.publishDate || '2026-10-27';
        if (db !== da) return db.localeCompare(da);
        return String(b.id).localeCompare(String(a.id));
      });
      const seenPartTitle = new Set();
      const list = [];
      for (const n of rawList) {
        const key = String(n.partId || '') + '|' + String(n.title || '').trim();
        if (seenPartTitle.has(key)) continue;
        seenPartTitle.add(key);
        list.push(n);
      }
      return list;
    }

    const DEFAULT_POPUP_DESIGN = {
      themePreset: 'lux-gold',
      headerBg: '#0D0D0F',
      headerText: '#FFFFFF',
      accentColor: '#C5A059',
      bodyBg: '#FFFFFF',
      cardBg: '#FCFBF8',
      bodyText: '#262522',
      widthMode: 'standard',
      headerLayout: 'inline',
      sectionLayout: 'stack',
      density: 'standard',
      radius: 'rounded',
      fontScale: 'md',
      titleFont: 'serif',
      titleQuotes: true,
      showPartBadge: true,
      tab01Step: '01 · 최신 글 1편',
      tab01Label: '오늘의 건강 글'
    };

    function computeContrastInk(hex) {
      const clean = String(hex || '').replace('#', '').trim();
      if (clean.length !== 6) return '#0D0D0F';
      const r = parseInt(clean.slice(0, 2), 16) / 255;
      const g = parseInt(clean.slice(2, 4), 16) / 255;
      const b = parseInt(clean.slice(4, 6), 16) / 255;
      if (isNaN(r) || isNaN(g) || isNaN(b)) return '#0D0D0F';
      const toLin = c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      const lum = 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
      return lum > 0.36 ? '#0D0D0F' : '#FFFFFF';
    }

    function getPopupDesign(menuMeta) {
      const raw = (menuMeta && menuMeta.popupDesign && typeof menuMeta.popupDesign === 'object') ? menuMeta.popupDesign : {};
      return Object.assign({}, DEFAULT_POPUP_DESIGN, raw);
    }

    function getPopupWidthPx(widthMode) {
      if (widthMode === 'compact') return '440px';
      if (widthMode === 'wide') return '640px';
      if (widthMode === 'ultrawide') return '740px';
      return '520px';
    }

    function getNoteRenderSections(note, design) {
      if (note && Array.isArray(note.sections) && note.sections.length > 0) {
        return note.sections.filter(s => s && s.enabled !== false && Array.isArray(s.lines) && s.lines.some(l => String(l || '').trim()));
      }
      const dh = (design && Array.isArray(design.defaultSectionHeadings)) ? design.defaultSectionHeadings : [];
      const emp = Array.isArray(note.empathy) ? note.empathy : [];
      const tru = Array.isArray(note.truth) ? note.truth : [];
      const myt = Array.isArray(note.myth) ? note.myth : [];
      const chk = Array.isArray(note.check) ? note.check : [];
      if (dh.length > 0 && dh.length !== 4) {
        return dh.map((dSec, idx) => {
          let lines = [];
          if (dh.length === 1) {
            lines = [emp[0], tru[0], chk[0]].filter(Boolean);
          } else if (dh.length === 2) {
            lines = idx === 0 ? (dSec.type === 'qa' ? myt : (dSec.type === 'highlight' ? tru : emp)) : (dSec.type === 'checklist' ? chk : tru);
          } else if (dh.length === 3) {
            lines = idx === 0 ? (dSec.type === 'qa' ? myt : (emp[0] ? [emp[0]] : emp)) : (idx === 1 ? tru : chk);
          } else {
            const pool = [emp, tru, myt, chk];
            lines = pool[idx] || (Array.isArray(dSec.lines) ? dSec.lines : [tru[0] || emp[0]].filter(Boolean));
          }
          return {
            id: 'sec_' + (idx + 1),
            enabled: dSec.enabled !== false,
            icon: dSec.icon != null ? dSec.icon : '',
            heading: dSec.heading || ('섹션 ' + (idx + 1)),
            type: dSec.type || 'text',
            spanFull: Boolean(dSec.spanFull),
            lines
          };
        }).filter(s => s.enabled !== false && Array.isArray(s.lines) && s.lines.some(l => String(l || '').trim()));
      }
      const fallbackSecs = [
        {
          id: 'sec_1',
          enabled: !(dh[0] && dh[0].enabled === false),
          icon: (dh[0] && dh[0].icon != null) ? dh[0].icon : '🎒',
          heading: (dh[0] && dh[0].heading) ? dh[0].heading : '1. 일상 속 공감 상황',
          type: (dh[0] && dh[0].type) ? dh[0].type : 'text',
          spanFull: Boolean(dh[0] && dh[0].spanFull),
          lines: emp
        },
        {
          id: 'sec_2',
          enabled: !(dh[1] && dh[1].enabled === false),
          icon: (dh[1] && dh[1].icon != null) ? dh[1].icon : '💡',
          heading: (dh[1] && dh[1].heading) ? dh[1].heading : '2. 몸속 연골/신경이 알려주는 진실',
          type: (dh[1] && dh[1].type) ? dh[1].type : 'highlight',
          spanFull: Boolean(dh[1] && dh[1].spanFull),
          lines: tru
        },
        {
          id: 'sec_3',
          enabled: !(dh[2] && dh[2].enabled === false),
          icon: (dh[2] && dh[2].icon != null) ? dh[2].icon : '❌',
          heading: (dh[2] && dh[2].heading) ? dh[2].heading : '3. 흔히 하는 오해 바로잡기',
          type: (dh[2] && dh[2].type) ? dh[2].type : 'text',
          spanFull: Boolean(dh[2] && dh[2].spanFull),
          lines: myt
        },
        {
          id: 'sec_4',
          enabled: !(dh[3] && dh[3].enabled === false),
          icon: (dh[3] && dh[3].icon != null) ? dh[3].icon : '🔍',
          heading: (dh[3] && dh[3].heading) ? dh[3].heading : '4. 오늘 밤 집에서 해보는 1분 체크',
          type: (dh[3] && dh[3].type) ? dh[3].type : 'checklist',
          spanFull: Boolean(dh[3] && dh[3].spanFull),
          lines: chk
        }
      ];
      return fallbackSecs.filter(s => s.enabled !== false && Array.isArray(s.lines) && s.lines.some(l => String(l || '').trim()));
    }

    function buildSectionBodyHtml(sec) {
      const lines = (Array.isArray(sec.lines) ? sec.lines : []).map(l => String(l || '').trim()).filter(Boolean);
      const t = sec.type || 'text';
      if (t === 'checklist') {
        return '<div class="hip-two-lines">' + lines.map(line =>
          '<label class="hip-check-item"><input type="checkbox" /><span>' + escHtml(line) + '</span></label>'
        ).join('') + '</div>';
      }
      if (t === 'bullets') {
        return '<div class="hip-two-lines">' + lines.map(line =>
          '<div class="hip-bullet-row"><span class="hip-bullet-dot"></span><span>' + escHtml(line) + '</span></div>'
        ).join('') + '</div>';
      }
      if (t === 'numbered') {
        return '<div class="hip-two-lines">' + lines.map((line, i) =>
          '<div class="hip-num-row"><span class="hip-num-chip">' + String(i + 1).padStart(2, '0') + '</span><span>' + escHtml(line) + '</span></div>'
        ).join('') + '</div>';
      }
      if (t === 'qa') {
        return '<div class="hip-qa-pair">' + lines.map((line, i) => {
          const isQ = (i === 0 && lines.length > 1);
          return '<div class="' + (isQ ? 'hip-qa-q' : 'hip-qa-a') + '">' +
            '<span class="hip-qa-tag">' + (isQ ? '통념 · Q' : '핵심 · A') + '</span>' +
            '<span>' + escHtml(line) + '</span>' +
          '</div>';
        }).join('') + '</div>';
      }
      return '<div class="hip-two-lines">' + lines.map(line =>
        '<p class="hip-line">' + escHtml(line) + '</p>'
      ).join('') + '</div>';
    }

    function buildStandardNoteBoxHtml(note, closeActionJs, closeLabel, menuMetaOverride) {
      const mMeta = menuMetaOverride || getMenuMeta(note.partId || currentPartId);
      const d = getPopupDesign(mMeta);
      const accentInk = computeContrastInk(d.accentColor);
      const radiusMap = {
        sharp: { box: '6px', card: '5px' },
        rounded: { box: '16px', card: '11px' },
        soft: { box: '24px', card: '16px' }
      };
      const densityMap = {
        compact: { hdr: '10px 13px', body: '10px 12px 12px', card: '8px 10px', gap: '7px' },
        standard: { hdr: '13px 16px', body: '13px 15px 15px', card: '10px 13px', gap: '9px' },
        relaxed: { hdr: '17px 20px', body: '17px 19px 20px', card: '13px 16px', gap: '12px' }
      };
      const fontMap = {
        sm: { body: '0.78rem', heading: '0.78rem', title: '0.93rem' },
        md: { body: '0.83rem', heading: '0.82rem', title: '1.00rem' },
        lg: { body: '0.91rem', heading: '0.90rem', title: '1.10rem' }
      };
      const rSet = radiusMap[d.radius] || radiusMap.rounded;
      const pSet = densityMap[d.density] || densityMap.standard;
      const fSet = fontMap[d.fontScale] || fontMap.md;

      const inlineVars = [
        '--hip-header-bg:' + escHtml(d.headerBg || '#0D0D0F'),
        '--hip-header-text:' + escHtml(d.headerText || '#FFFFFF'),
        '--hip-accent:' + escHtml(d.accentColor || '#C5A059'),
        '--hip-accent-ink:' + accentInk,
        '--hip-body-bg:' + escHtml(d.bodyBg || '#FFFFFF'),
        '--hip-card-bg:' + escHtml(d.cardBg || '#FCFBF8'),
        '--hip-body-text:' + escHtml(d.bodyText || '#262522'),
        '--hip-radius:' + rSet.box,
        '--hip-card-radius:' + rSet.card,
        '--hip-pad-hdr:' + pSet.hdr,
        '--hip-pad-body:' + pSet.body,
        '--hip-pad-card:' + pSet.card,
        '--hip-gap:' + pSet.gap,
        '--hip-font-size:' + fSet.body,
        '--hip-heading-size:' + fSet.heading,
        '--hip-title-size:' + fSet.title
      ].join(';');

      const hdrMode = d.headerLayout || 'inline';
      const secLayout = d.sectionLayout || 'stack';
      const tFont = d.titleFont === 'sans' ? 'title-sans' : 'title-serif';
      const boxClasses = ['health-info-popup-box', 'hdr-' + hdrMode, 'layout-' + secLayout, tFont].join(' ');

      const badgeText = (note.badgeOverride && String(note.badgeOverride).trim())
        ? String(note.badgeOverride).trim()
        : (note.partLabel || (mMeta && mMeta.partLabel) || '주요 부위');
      const showBadge = d.showPartBadge !== false;
      const isLatestRed = Boolean(note._isLatestRed);
      const latestRedTagHtml = isLatestRed
        ? '<span class="latest-red-badge"><span class="latest-red-dot"></span>NEW 최신글</span>'
        : '';
      const curNoteViews = Number((note.id && noteViewsMap[String(note.id).toLowerCase()] != null) ? noteViewsMap[String(note.id).toLowerCase()] : (note.views || 0)) || 0;
      const viewPillHtml = note && note.id
        ? '<span class="hip-view-pill" data-note-view-id="' + escHtml(String(note.id).toLowerCase()) + '">조회수 ' + curNoteViews.toLocaleString() + '회</span>'
        : '';
      const useQuotes = d.titleQuotes !== false;
      const titleInner = useQuotes ? ('&ldquo;' + escHtml(note.title) + '&rdquo;') : escHtml(note.title);
      const effSubTitle = (note.subTitle && String(note.subTitle).trim())
        ? String(note.subTitle).trim()
        : ((d.commonSubTitle && String(d.commonSubTitle).trim()) ? String(d.commonSubTitle).trim() : '');
      const subTitleHtml = effSubTitle
        ? '<p class="hip-subtitle">' + escHtml(effSubTitle) + '</p>'
        : '';
      const shareBtnHtml = (note && note.id)
        ? '<button type="button" class="hip-share-link-btn" onclick="window.copyHealthNoteShareLink(\\'' + escHtml(note.id) + '\\', this, event)" title="이 건강 글 링크 복사·퍼가기">' +
            '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>' +
            '<span data-share-label="1">퍼가기</span>' +
          '</button>'
        : '';
      const closeBtnHtml = '<button type="button" class="hip-close-btn" onclick="' + closeActionJs + '">' + escHtml(closeLabel || '✕ 닫기') + '</button>';
      const hasDeepContent = note && note.deepEnabled !== false && (
        (Array.isArray(note.deepParagraphs) && note.deepParagraphs.some(p => String(p || '').trim())) ||
        (note.deepIllustImg && String(note.deepIllustImg).trim()) ||
        (Array.isArray(note.deepSignals) && note.deepSignals.some(s => String(s || '').trim()))
      );
      const isExpanded = Boolean(note && note.id && expandedDetailNoteIds[note.id]);
      const headerRightActionsHtml = '<div class="hip-header-actions">' + shareBtnHtml + closeBtnHtml + '</div>';

      let headerInnerHtml = '';
      if (hdrMode === 'stacked') {
        headerInnerHtml =
          '<div class="hip-top-strip">' +
            '<span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
              (showBadge ? '<span class="hip-part-bracket">[' + escHtml(badgeText) + ']</span>' : '') +
              latestRedTagHtml +
              viewPillHtml +
            '</span>' +
            headerRightActionsHtml +
          '</div>' +
          '<div class="hip-header-main">' +
            '<h2 class="hip-question-title">' + titleInner + '</h2>' +
            subTitleHtml +
          '</div>';
      } else if (hdrMode === 'centered') {
        headerInnerHtml =
          headerRightActionsHtml +
          '<div class="hip-header-main">' +
            '<div class="hip-header-title-wrap">' +
              (showBadge ? '<span class="hip-part-bracket">[' + escHtml(badgeText) + ']</span>' : '') +
              latestRedTagHtml +
              viewPillHtml +
              '<h2 class="hip-question-title">' + titleInner + '</h2>' +
            '</div>' +
            subTitleHtml +
          '</div>';
      } else {
        headerInnerHtml =
          '<div class="hip-header-main">' +
            '<div class="hip-header-title-wrap">' +
              (showBadge ? '<span class="hip-part-bracket">[' + escHtml(badgeText) + ']</span><span class="hip-divider">|</span>' : '') +
              latestRedTagHtml +
              viewPillHtml +
              '<h2 class="hip-question-title">' + titleInner + '</h2>' +
            '</div>' +
            subTitleHtml +
          '</div>' +
          headerRightActionsHtml;
      }

      const secs = getNoteRenderSections(note, d);
      const sectionsHtml = secs.map((sec, idx) => {
        const isHi = sec.type === 'highlight';
        const spanCls = sec.spanFull ? ' span-full' : '';
        const hiCls = isHi ? ' sec-highlight' : '';
        const iconSpan = renderBespokeNoteEmblem(sec.icon, idx);
        const bodyContent = buildSectionBodyHtml(sec);
        if (secLayout === 'accordion') {
          const openAttr = idx < 2 ? ' open' : '';
          return (
            '<details class="hip-sec-card hip-acc-card' + hiCls + spanCls + '"' + openAttr + '>' +
              '<summary class="hip-sec-heading">' +
                '<span style="display:inline-flex;align-items:center;gap:7px;">' + iconSpan + '<span>' + escHtml(stripAiEmojisJs(sec.heading || '')) + '</span></span>' +
                '<span class="hip-acc-chevron">&#9662;</span>' +
              '</summary>' +
              '<div class="hip-acc-body">' + bodyContent + '</div>' +
            '</details>'
          );
        }
        return (
          '<section class="hip-sec-card' + hiCls + spanCls + '">' +
            (sec.heading ? '<div class="hip-sec-heading" style="display:flex;align-items:center;gap:7px;">' + iconSpan + '<span>' + escHtml(stripAiEmojisJs(sec.heading)) + '</span></div>' : '') +
            bodyContent +
          '</section>'
        );
      }).join('');

      const pIdForHero = note.partId || currentPartId || 'knee';
      const empSrc = resolveDeepIllustSrc(note.empathyIllustImg, pIdForHero, false);
      const empCap = stripAiEmojisJs(note.empathyIllustCaption || '');
      const empAlt = stripAiEmojisJs(note.empathyIllustAlt || ((note.partLabel || '') + ' 일상 공감 장면'));
      const empathyHeroHtml = empSrc
        ? '<figure class="hip-empathy-hero-card">' +
            '<img src="' + escHtml(empSrc) + '" alt="' + escHtml(empAlt) + '" decoding="async" />' +
            (empCap ? '<figcaption class="hip-empathy-cap"><span class="slot-pill-badge spb-empathy">일상 공감 01</span><span>' + escHtml(empCap) + '</span></figcaption>' : '') +
          '</figure>'
        : '';

      const quickDetailBarHtml = (hasDeepContent && note && note.id)
        ? '<div class="hip-quick-detail-strip">' +
            '<span class="hqd-caption" style="display:inline-flex;align-items:center;gap:6px;">' + renderBespokeNoteEmblem('mechanism') + '<span>해부 원리 · 일러스트 · 생활 비교표 ' + (isExpanded ? '열람 중' : '바로 보기') + '</span></span>' +
            '<button type="button" class="hqd-btn" style="display:inline-flex;align-items:center;gap:5px;" onclick="window.toggleHealthNoteDetail(\\'' + escHtml(note.id) + '\\')">' +
              (isExpanded ? '<span>심층 칼럼 접기 ▲</span>' : (renderBespokeNoteEmblem('scan') + '<span>상세히 보기 ▼</span>')) +
            '</button>' +
          '</div>'
        : '';

      const bridgeInfo = getClinicBridgeForPart(note.partId || currentPartId);
      const clinicBridgeHtml =
        '<div class="hip-clinic-bridge-strip" role="group" aria-label="관련 진료과목 및 빠른 상담">' +
          '<a class="hip-cb-btn is-clinic" href="' + escHtml(bridgeInfo.href) + '">' + escHtml(bridgeInfo.label) + ' →</a>' +
          '<div class="hip-clinic-bridge-links">' +
            '<a class="hip-cb-btn is-naver" href="https://m.place.naver.com/hospital/70885113/booking" target="_blank" rel="noopener noreferrer">📅 네이버예약</a>' +
            '<a class="hip-cb-btn is-kakao" href="https://pf.kakao.com/_ykxcLK/chat" target="_blank" rel="noopener noreferrer">💬 카톡 1줄</a>' +
            '<a class="hip-cb-btn is-tel" href="tel:01056311275">📞 010-5631-1275</a>' +
          '</div>' +
        '</div>';

      const deepSectionHtml = hasDeepContent ? buildDeepEditorialSectionHtml(note, mMeta, isExpanded) : '';

      return (
        '<article class="' + boxClasses + '" style="' + inlineVars + '" aria-label="부위별 건강 정보 팝업">' +
          '<div class="hip-header">' + headerInnerHtml + '</div>' +
          quickDetailBarHtml +
          clinicBridgeHtml +
          empathyHeroHtml +
          '<div class="hip-sections">' + sectionsHtml + '</div>' +
          deepSectionHtml +
        '</article>'
      );
    }

    function getClinicBridgeForPart(partId) {
      const p = String(partId || '').toLowerCase();
      if (p.includes('knee') || p.includes('growth')) return { href: 'growth.html', label: '소아·청소년 키성장 / 관절 클리닉' };
      if (p.includes('lumbar') || p.includes('cervical') || p.includes('spine') || p.includes('shoulder') || p.includes('chuna')) return { href: 'chuna.html', label: '바른 추나·척추교정 클리닉' };
      if (p.includes('head') || p.includes('scalp') || p.includes('hair')) return { href: 'hairloss.html', label: '4대 유형 탈모·두피열 클리닉' };
      if (p.includes('prostate') || p.includes('pelvis')) return { href: 'prostate.html', label: '전립선·남성활력 클리닉' };
      if (p.includes('digest') || p.includes('gut') || p.includes('stomach')) return { href: 'gastritis-reflux.html', label: '위염·역류성식도염 클리닉' };
      if (p.includes('uterus') || p.includes('infert')) return { href: 'infertility.html', label: '난임·착상 클리닉' };
      if (p.includes('gongjindan') || p.includes('syncope')) return { href: 'gongjindan.html', label: '황제공진단·자율신경 클리닉' };
      if (p.includes('diet')) return { href: 'diet-zero.html', label: '식욕ZERO 대사 다이어트 클리닉' };
      return { href: 'director.html', label: '대표원장 9대 정밀검진 보기' };
    }

    function stripAiEmojisJs(raw) {
      return String(raw == null ? '' : raw)
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    }

    function renderBespokeNoteEmblem(iconOrKey, secIdx) {
      const raw = String(iconOrKey || '').trim();
      let key = 'insight';
      if (raw === 'empathy' || raw === '🎒' || (secIdx === 0 && (!raw || /[\u{1F300}-\u{1FAFF}]/u.test(raw)))) key = 'empathy';
      else if (raw === 'truth' || raw === '⭕' || (secIdx === 1 && (!raw || raw === '💡'))) key = 'truth';
      else if (raw === 'myth' || raw === '❌' || secIdx === 2) key = 'myth';
      else if (raw === 'scan' || raw === '🔍' || secIdx === 3) key = 'scan';
      else if (raw === 'insight' || raw === '💡') key = 'insight';
      else if (raw === 'keyword' || raw === '🔎') key = 'keyword';
      else if (raw === 'mechanism' || raw === '📖') key = 'mechanism';
      else if (raw === 'clinical' || raw === '🩺') key = 'clinical';
      else if (raw === 'matrix' || raw === '📊') key = 'matrix';
      else if (raw === 'check' || raw === '✅') key = 'check';
      else if (raw === 'guard' || raw === '⚠️' || raw === '⚠') key = 'guard';
      else if (raw === 'archive' || raw === '📚') key = 'archive';

      const baseStyle = 'width:21px;height:21px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;vertical-align:middle;';
      const map = {
        empathy:   '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:linear-gradient(135deg,#1D1814,#2E251D);color:#E9C97E;border:1px solid #C5A059;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg></span>',
        truth:     '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:linear-gradient(135deg,#065F46,#047857);color:#ECFDF5;border:1px solid #34D399;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2.5L19.5 5.8V11.8C19.5 16.8 16.2 20.8 12 22.2C7.8 20.8 4.5 16.8 4.5 11.8V5.8L12 2.5Z" stroke="currentColor" stroke-width="2"/><path d="M8.5 12.3L11 14.8L15.8 9.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',
        myth:      '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:linear-gradient(135deg,#9F1239,#BE123C);color:#FFF1F2;border:1px solid #FDA4AF;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><polygon points="7.8,2 16.2,2 22,7.8 22,16.2 16.2,22 7.8,22 2,16.2 2,7.8" stroke="currentColor" stroke-width="2"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span>',
        scan:      '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:#F5EFE2;color:#7A591D;border:1px solid #DEC89A;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/></svg></span>',
        insight:   '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:linear-gradient(135deg,#1D1814,#2E251D);color:#E9C97E;border:1px solid #C5A059;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.1" fill="currentColor"/></svg></span>',
        keyword:   '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:#F7F3E9;color:#8C6822;border:1px solid #E2D2AF;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/></svg></span>',
        mechanism: '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:linear-gradient(135deg,#FAF6EC,#EFE5CE);color:#7C5A1A;border:1px solid #D8C08E;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M4 5.5C4 4.4 4.9 3.5 6 3.5H11C12.1 3.5 13 4.4 13 5.5V19.5C13 18.7 12.1 18 11 18H6C4.9 18 4 18.7 4 19.5V5.5Z" stroke="currentColor" stroke-width="1.9"/><path d="M20 5.5C20 4.4 19.1 3.5 18 3.5H13C11.9 3.5 11 4.4 11 5.5V19.5C11 18.7 11.9 18 13 18H18C19.1 18 20 18.7 20 19.5V5.5Z" stroke="currentColor" stroke-width="1.9"/></svg></span>',
        clinical:  '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:linear-gradient(135deg,#1D1814,#2E251D);color:#E9C97E;border:1px solid #C5A059;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 12H8L10.2 7.5L13.5 16.5L15.8 10.5L17.2 12H19.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',
        matrix:    '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:linear-gradient(135deg,#FAF6EC,#EFE5CE);color:#7C5A1A;border:1px solid #D8C08E;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.9"/><line x1="3" y1="9.5" x2="21" y2="9.5" stroke="currentColor" stroke-width="1.8"/><line x1="10" y1="9.5" x2="10" y2="20" stroke="currentColor" stroke-width="1.8"/></svg></span>',
        check:     '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:linear-gradient(135deg,#065F46,#047857);color:#ECFDF5;border:1px solid #34D399;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.9"/><path d="M8.6 12.2L11 14.6L15.6 9.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',
        guard:     '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:linear-gradient(135deg,#1E293B,#334155);color:#F8FAFC;border:1px solid #94A3B8;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"><polygon points="12,2.2 21.8,12 12,21.8 2.2,12" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><line x1="12" y1="7.8" x2="12" y2="13.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.4" r="1.2" fill="currentColor"/></svg></span>',
        archive:   '<span class="hip-bespoke-emblem" style="' + baseStyle + 'background:#F7F3E9;color:#8C6822;border:1px solid #E2D2AF;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 3L21 7.5L12 12L3 7.5L12 3Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M5 11.2V16.5C5 18.4 8.1 20 12 20C15.9 20 19 18.4 19 16.5V11.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></span>'
      };
      return map[key] || map.insight;
    }

    function resolveDeepIllustSrc(rawSrc, partId, allowPartFallback = true) {
      let s = String(rawSrc || '').trim();
      if (!s && allowPartFallback && HEALTH_NOTE_PART_DEFAULTS && HEALTH_NOTE_PART_DEFAULTS[partId]) {
        s = String(HEALTH_NOTE_PART_DEFAULTS[partId].defaultIllustImg || '').trim();
      }
      if (!s) return '';
      const low = s.toLowerCase();
      if (low.startsWith('http://') || low.startsWith('https://') || low.startsWith('data:') || low.startsWith('blob:') || low.startsWith('/wp-content/')) {
        return s;
      }
      let clean = s;
      while (clean.startsWith('./') || clean.startsWith('/')) {
        clean = clean.startsWith('./') ? clean.slice(2) : clean.slice(1);
      }
      const host = String(window.location.hostname || '');
      if (host && host !== 'localhost' && host !== '127.0.0.1') {
        const ghRoot = 'https://raw.githubusercontent.com/ajwei0508-cpu/bareun-homepage/main/homepage/';
        if (clean.toLowerCase().startsWith('webp/')) {
          return ghRoot + clean;
        }
        const webpName = clean.replace(/\\.(png|jpe?g)$/i, '.webp');
        return ghRoot + 'webp/' + webpName;
      }
      return clean;
    }

    function formatInlineTableCell(rawCell) {
      const s = String(rawCell == null ? '' : rawCell).trim();
      if (s.indexOf('[권장]') === 0) {
        return '<span class="ict-good">권장</span>' + escHtml(s.slice(4).trim());
      }
      if (s.indexOf('[주의]') === 0) {
        return '<span class="ict-warn">주의</span>' + escHtml(s.slice(4).trim());
      }
      if (s.indexOf('[특징]') === 0) {
        return '<span class="ict-good">특징</span>' + escHtml(s.slice(4).trim());
      }
      return escHtml(s);
    }

    window.updateInlineHnCheck = function(noteId) {
      const wrap = document.querySelector('[data-inline-sc-wrap="' + noteId + '"]');
      if (!wrap) return;
      const boxes = wrap.querySelectorAll('input[type="checkbox"]');
      const total = boxes.length || 5;
      let count = 0;
      boxes.forEach(cb => {
        const lbl = cb.closest('.inline-sc-item');
        if (cb.checked) {
          count++;
          if (lbl) lbl.classList.add('checked');
        } else if (lbl) {
          lbl.classList.remove('checked');
        }
      });
      const resEl = wrap.querySelector('.inline-sc-result');
      if (!resEl) return;
      if (count === 0) {
        resEl.innerHTML = '<strong>현재 선택: 0 / ' + total + '개 해당</strong> · 안정적인 생활 리듬입니다. 위 비교표의 권장 습관을 꾸준히 이어 가세요.';
      } else if (count <= 2) {
        resEl.innerHTML = '<strong>현재 선택: ' + count + ' / ' + total + '개 해당 (2주 리듬 조정 구간)</strong> · 비교표의 권장 실천법을 2주간 먼저 적용해 몸의 긴장을 완화해 보세요.';
      } else {
        const bridge = getClinicBridgeForPart(currentPartId);
        resEl.innerHTML =
          '<strong>현재 선택: ' + count + ' / ' + total + '개 해당 (안정위 대표원장 1:1 점검 권장)</strong> · 여러 생활 피로 신호가 겹쳐 있습니다. 대전 비래동 바른한의원에서 정확한 원인 검진을 받아보세요.' +
          '<div class="inline-sc-actions-row">' +
            '<a class="hip-cb-btn is-clinic" href="' + escHtml(bridge.href) + '">' + escHtml(bridge.label) + ' →</a>' +
            '<a class="hip-cb-btn is-naver" href="https://m.place.naver.com/hospital/70885113/booking" target="_blank" rel="noopener noreferrer">📅 네이버 10초 예약</a>' +
            '<a class="hip-cb-btn is-kakao" href="https://pf.kakao.com/_ykxcLK/chat" target="_blank" rel="noopener noreferrer">💬 카톡 1줄 문의</a>' +
            '<a class="hip-cb-btn is-tel" href="tel:01056311275">📞 010-5631-1275</a>' +
          '</div>';
      }
    };

    function buildDeepEditorialSectionHtml(note, mMeta, isExpanded) {
      const gCfg = HEALTH_NOTE_GLOBAL_CFG || {};
      const partId = note.partId || currentPartId || 'knee';
      const partLabel = note.partLabel || (mMeta && mMeta.partLabel) || '주요 부위';
      const partDef = (HEALTH_NOTE_PART_DEFAULTS && HEALTH_NOTE_PART_DEFAULTS[partId]) || {};

      const expandBarTitle = isExpanded
        ? (gCfg.expandedBarTitle || '7단 심층 건강 칼럼 열람 중')
        : (gCfg.expandBarTitle || '이 주제의 깊은 원리가 더 궁금하신가요?');
      const expandBarSub = gCfg.expandBarSub || '30초 핵심 결론 · 해부학 일러스트 · 생활 비교표 · 1분 자가점검';
      const detailBtnBase = String(gCfg.detailBtnLabel || '상세히').trim() || '상세히';
      const barRightLabel = isExpanded ? '접기 ▲' : (detailBtnBase + ' 보기 ▼');

      const expandBarHtml =
        '<div class="detail-expand-bar" role="button" tabindex="0" onclick="window.toggleHealthNoteDetail(\\'' + escHtml(note.id) + '\\')" onkeydown="if(event.key===\\'Enter\\'||event.key===\\' \\'){event.preventDefault();window.toggleHealthNoteDetail(\\'' + escHtml(note.id) + '\\');}">' +
          '<div class="deb-left">' +
            renderBespokeNoteEmblem('scan') +
            '<div class="deb-text">' +
              '<span class="deb-title">' + escHtml(stripAiEmojisJs(expandBarTitle)) + '</span>' +
              '<span class="deb-sub">' + escHtml(stripAiEmojisJs(expandBarSub)) + '</span>' +
            '</div>' +
          '</div>' +
          '<span class="deb-btn">' + escHtml(barRightLabel) + '</span>' +
        '</div>';

      const host = String(window.location.hostname || '');
      const isLocalHost = (!host || host === 'localhost' || host === '127.0.0.1');
      const fullArticleHref = isLocalHost
        ? ('/health-note-' + encodeURIComponent(note.id) + '/')
        : ('https://www.bareunhaniwon.com/health-note-' + encodeURIComponent(note.id) + '/');
      const revDateStr = fmtDotDate(note.lastReviewed || note.publishDate || '2026-11-15');

      const ymylBarHtml =
        '<div class="inline-ymyl-bar">' +
          '<div class="iyb-left"><strong>집필·감수: 안정위 한의사</strong> · 검토 ' + escHtml(revDateStr) + '</div>' +
        '</div>';

      const directAnsTxt = stripAiEmojisJs(note.directAnswer || '');
      const cKws = (Array.isArray(note.consumerKeywords) ? note.consumerKeywords : []).map(k => stripAiEmojisJs(k || '')).filter(Boolean);
      const cKwsHtml = cKws.length > 0
        ? '<div class="inline-consumer-kws">' +
            '<span class="ick-label" style="display:inline-flex;align-items:center;gap:5px;">' + renderBespokeNoteEmblem('keyword') + '<span>일상 키워드</span></span>' +
            cKws.map(kw => '<span class="ick-chip">#' + escHtml(kw) + '</span>').join('') +
          '</div>'
        : '';
      const directAnswerHtml = directAnsTxt
        ? '<section class="inline-direct-answer">' +
            '<div class="ida-kicker" style="display:inline-flex;align-items:center;gap:6px;">' + renderBespokeNoteEmblem('insight') + '<span>바쁜 일상을 위한 30초 핵심 결론</span></div>' +
            '<p class="ida-body">' + escHtml(directAnsTxt) + '</p>' +
            cKwsHtml +
          '</section>'
        : '';

      const illustSrc = resolveDeepIllustSrc(note.deepIllustImg, partId, true);
      const illustCap = stripAiEmojisJs(note.deepIllustCaption || partDef.defaultIllustCaption || '');
      const illustAlt = stripAiEmojisJs(note.deepIllustAlt || ((note.keyword || partLabel) + ' 해부 생리 일러스트'));
      const illustHtml = illustSrc
        ? '<figure class="deep-illust-card">' +
            '<img src="' + escHtml(illustSrc) + '" alt="' + escHtml(illustAlt) + '" decoding="async" />' +
            (illustCap ? '<figcaption class="deep-illust-cap" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span class="slot-pill-badge spb-mechanism">원리 도해 02</span><span>' + escHtml(illustCap) + '</span></figcaption>' : '') +
          '</figure>'
        : '';

      const routineSrc = resolveDeepIllustSrc(note.routineIllustImg, partId, false);
      const routineCap = stripAiEmojisJs(note.routineIllustCaption || '');
      const routineAlt = stripAiEmojisJs(note.routineIllustAlt || ((note.keyword || partLabel) + ' 전후 실천 루틴 비교'));
      const routineHtml = routineSrc
        ? '<figure class="deep-illust-card routine-illust-card">' +
            '<img src="' + escHtml(routineSrc) + '" alt="' + escHtml(routineAlt) + '" loading="lazy" decoding="async" />' +
            (routineCap ? '<figcaption class="deep-illust-cap" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span class="slot-pill-badge spb-routine">임상 가이드 03</span><span>' + escHtml(routineCap) + '</span></figcaption>' : '') +
          '</figure>'
        : '';

      const deepHeading = stripAiEmojisJs(note.deepTitle || ((note.theme || note.keyword || partLabel) + ', 우리 몸속에서는 어떤 변화가 일어날까요?'));
      const deepParas = (Array.isArray(note.deepParagraphs) ? note.deepParagraphs : []).map(p => stripAiEmojisJs(p || '')).filter(Boolean);
      const clinObs = stripAiEmojisJs(note.clinicalObservation || '');
      const deepRef = stripAiEmojisJs(note.deepReference || (note.academicBasis ? ('참고 문헌 · ' + note.academicBasis) : ''));
      const pureBlockHtml = (deepParas.length > 0 || clinObs)
        ? '<section class="deep-pure-block">' +
            '<h3 class="dpb-heading" style="display:flex;align-items:center;gap:7px;">' + renderBespokeNoteEmblem('mechanism') + '<span>' + escHtml(deepHeading) + '</span></h3>' +
            deepParas.map(p => '<p class="dpb-p">' + escHtml(p) + '</p>').join('') +
            (clinObs
              ? '<div class="inline-clinical-obs">' +
                  '<div class="ico-title" style="display:flex;align-items:center;gap:6px;">' + renderBespokeNoteEmblem('clinical') + '<span>진료실 생활 리듬 관찰 포인트</span></div>' +
                  '<p class="ico-text">' + escHtml(clinObs) + '</p>' +
                '</div>'
              : '') +
            (deepRef ? '<div class="dpb-ref-note" style="display:flex;align-items:center;gap:6px;">' + renderBespokeNoteEmblem('archive') + '<span>' + escHtml(deepRef) + '</span></div>' : '') +
          '</section>'
        : '';

      const ct = note.comparisonTable;
      const compTableHtml = (ct && Array.isArray(ct.headers) && Array.isArray(ct.rows) && ct.rows.length > 0)
        ? '<section class="deep-pure-block">' +
            '<h3 class="dpb-heading" style="display:flex;align-items:center;gap:7px;">' + renderBespokeNoteEmblem('matrix') + '<span>' + escHtml(stripAiEmojisJs(ct.heading || ((note.keyword || partLabel) + ' 생활 기준 한눈에 비교하기'))) + '</span></h3>' +
            (ct.intro ? '<p class="dpb-p">' + escHtml(stripAiEmojisJs(ct.intro)) + '</p>' : '') +
            '<div class="inline-comp-table-wrap">' +
              '<table class="inline-comp-table">' +
                '<thead><tr>' + ct.headers.map(h => '<th>' + escHtml(stripAiEmojisJs(h)) + '</th>').join('') + '</tr></thead>' +
                '<tbody>' +
                  ct.rows.map((row, rIdx) =>
                    '<tr class="' + (rIdx === ct.recommendedRowIndex ? 'rec-row' : '') + '">' +
                      (Array.isArray(row) ? row : []).map((cell, cIdx) =>
                        '<td>' + (cIdx === 0 ? ('<strong>' + escHtml(stripAiEmojisJs(cell)) + '</strong>') : formatInlineTableCell(stripAiEmojisJs(cell))) + '</td>'
                      ).join('') +
                    '</tr>'
                  ).join('') +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</section>'
        : '';

      const scItems = (Array.isArray(note.selfCheckItems) && note.selfCheckItems.length > 0)
        ? note.selfCheckItems.map(x => stripAiEmojisJs(x || '')).filter(Boolean)
        : [];
      const selfCheckHtml = scItems.length > 0
        ? '<section class="deep-pure-block" data-inline-sc-wrap="' + escHtml(note.id) + '">' +
            '<h3 class="dpb-heading" style="display:flex;align-items:center;gap:7px;">' + renderBespokeNoteEmblem('check') + '<span>1분 자가점검 스코어카드 (' + scItems.length + '문항)</span></h3>' +
            '<div class="inline-selfcheck-list">' +
              scItems.map(item =>
                '<label class="inline-sc-item">' +
                  '<input type="checkbox" onchange="window.updateInlineHnCheck(\\'' + escHtml(note.id) + '\\')" />' +
                  '<span>' + escHtml(item) + '</span>' +
                '</label>'
              ).join('') +
            '</div>' +
            '<div class="inline-sc-result"><strong>현재 선택: 0 / ' + scItems.length + '개 해당</strong> · 위 항목을 직접 눌러 현재 생활 리듬을 점검해 보세요.</div>' +
          '</section>'
        : '';

      const sigTitle = stripAiEmojisJs(note.deepSignalsTitle || '가정에서 함께 살펴보면 좋은 3가지 신호');
      const sigList = (Array.isArray(note.deepSignals) ? note.deepSignals : []).map(s => stripAiEmojisJs(s || '')).filter(Boolean);
      const signalsHtml = sigList.length > 0
        ? '<section class="deep-pure-block">' +
            '<h3 class="dpb-heading" style="display:flex;align-items:center;gap:7px;">' + renderBespokeNoteEmblem('scan') + '<span>' + escHtml(sigTitle) + '</span></h3>' +
            '<div class="signal-list">' +
              sigList.map((s, idx) =>
                '<div class="signal-row"><span class="sig-dot">' + (idx + 1) + '</span><span>' + escHtml(s) + '</span></div>'
              ).join('') +
            '</div>' +
          '</section>'
        : '';

      const redFlagsList = (Array.isArray(note.redFlags) ? note.redFlags : []).map(r => stripAiEmojisJs(r || '')).filter(Boolean);
      const redFlagsHtml = redFlagsList.length > 0
        ? '<div class="inline-redflag-box">' +
            '<strong style="font-size:0.78rem;color:#0F172A;display:flex;align-items:center;gap:6px;">' + renderBespokeNoteEmblem('guard') + '<span>세심한 대면 확인을 권해 드리는 경우</span></strong>' +
            '<ul>' + redFlagsList.map(rf => '<li>' + escHtml(rf) + '</li>').join('') + '</ul>' +
          '</div>'
        : '';

      const bestCount = Math.max(0, Math.min(3, gCfg.bestReadCount != null ? Number(gCfg.bestReadCount) : 2));
      let bestBoxHtml = '';
      if (bestCount > 0) {
        const partPeerNotes = getPublishedNotes(partId).filter(n => n && n.id !== note.id);
        partPeerNotes.sort((a, b) => {
          const vDiff = (Number(b.views) || 0) - (Number(a.views) || 0);
          if (vDiff !== 0) return vDiff;
          return String(b.publishDate || '').localeCompare(String(a.publishDate || ''));
        });
        const pickedBest = partPeerNotes.slice(0, bestCount);
        if (pickedBest.length > 0) {
          const badgeTxt = gCfg.bestReadBadge || ('이어서 읽기 BEST ' + pickedBest.length);
          const subTxt = '[' + partLabel + '] ' + (gCfg.bestReadSub || '편 많이 읽은 글');
          bestBoxHtml =
            '<section class="best2-box">' +
              '<div class="best2-head">' +
                '<span class="best2-badge">' + escHtml(badgeTxt) + '</span>' +
                '<span style="font-size:0.71rem;font-weight:700;color:#7A7368;">' + escHtml(subTxt) + '</span>' +
              '</div>' +
              '<div class="best2-list">' +
                pickedBest.map((bn, idx) =>
                  '<button type="button" class="best2-item" onclick="window.openNoteFromBest(\\'' + escHtml(bn.id) + '\\')">' +
                    '<div style="min-width:0;flex:1;">' +
                      '<div class="b2-meta">BEST 0' + (idx + 1) + ' · ' + escHtml(bn.partLabel || partLabel) + ' · <span data-note-view-id="' + escHtml(String(bn.id).toLowerCase()) + '">조회수 ' + Number(bn.views || 0).toLocaleString() + '회</span></div>' +
                      '<div class="b2-title">&ldquo;' + escHtml(bn.title) + '&rdquo;</div>' +
                    '</div>' +
                    '<span class="b2-arrow">읽기 &rsaquo;</span>' +
                  '</button>'
                ).join('') +
              '</div>' +
            '</section>';
        }
      }

      const chCfg = (gCfg && gCfg.channels) || {};
      const yt = chCfg.youtube || { enabled: true, label: '유튜브', url: 'https://www.youtube.com/@bareunhaniwon' };
      const nv = typeof chCfg.naver === 'string'
        ? { enabled: true, label: '네이버플레이스', url: chCfg.naver }
        : (chCfg.naver || { enabled: true, label: '네이버플레이스', url: 'https://m.place.naver.com/hospital/70885113/booking' });
      const th = chCfg.threads || { enabled: true, label: '스레드', url: 'https://www.threads.net/@bareun_oriental' };
      const ig = chCfg.instagram || { enabled: true, label: '인스타그램', url: 'https://www.instagram.com/bareun_oriental/' };
      const kk = chCfg.kakao || { enabled: true, label: '카카오톡', url: 'https://pf.kakao.com/_ykxcLK/chat' };
      const chBtns = [];
      if (note && note.id) {
        chBtns.push(
          '<button type="button" class="ch-icon-btn ch-copy" onclick="window.copyHealthNoteShareLink(\\'' + escHtml(note.id) + '\\', this, event)" aria-label="이 건강 글 링크 복사·퍼가기">' +
            '<span class="ch-sym"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>' +
            '</button>'
        );
      }
      if (yt.enabled !== false && yt.url) {
        chBtns.push(
          '<a class="ch-icon-btn ch-yt" href="' + escHtml(yt.url) + '" target="_blank" rel="noopener noreferrer" aria-label="유튜브 건강 채널 바로가기">' +
            '<span class="ch-sym"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' +
          '</a>'
        );
      }
      if (nv.enabled !== false && nv.url) {
        chBtns.push(
          '<a class="ch-icon-btn ch-nv" href="' + escHtml(nv.url) + '" target="_blank" rel="noopener noreferrer" aria-label="네이버플레이스 지도·위치 바로가기">' +
            '<span class="ch-sym">N</span>' +
            '</a>'
        );
      }
      if (th.enabled !== false && th.url) {
        chBtns.push(
          '<a class="ch-icon-btn ch-th" href="' + escHtml(th.url) + '" target="_blank" rel="noopener noreferrer" aria-label="스레드 바로가기">' +
            '<span class="ch-sym"><svg width="12" height="12" viewBox="0 0 192 192" fill="currentColor"><path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.4619 44.745C97.1824 44.7432 96.9018 44.7432 96.6213 44.745C75.2514 44.8824 59.9882 56.4026 54.0664 76.8407C50.6095 88.7712 51.5235 106.012 61.2721 117.847C69.0494 127.287 80.4912 132.846 93.3082 133.409C106.286 133.978 118.064 129.564 125.753 121.144C133.447 112.718 136.634 100.835 135.297 87.7126C134.792 82.756 133.468 78.0108 131.397 73.6158L121.758 78.1633C123.111 81.0347 123.979 84.1441 124.316 87.4398C125.323 97.3239 122.868 106.262 117.389 112.259C111.968 118.192 103.541 121.353 93.6845 120.92C83.8967 120.491 74.9684 116.275 69.0147 109.055C61.854 100.373 61.0844 87.0398 63.8447 77.4996C68.3971 61.7699 80.2016 52.8804 96.6433 52.7753C116.143 52.899 127.604 65.5786 128.796 87.9712C122.426 85.8078 115.398 84.6644 107.975 84.6644C81.8213 84.6644 67.2419 98.7183 67.2419 117.75C67.2419 133.003 78.4357 143.916 93.8166 143.916C108.971 143.916 120.598 136.142 126.963 123.82C130.697 131.547 136.962 137.697 144.975 141.488L149.917 131.905C141.678 127.994 135.539 120.315 133.434 110.021C137.491 103.526 140.407 96.2238 141.537 88.9883ZM93.8166 135.916C82.8809 135.916 75.2419 127.978 75.2419 117.75C75.2419 103.473 85.7483 92.6644 107.975 92.6644C113.681 92.6644 119.068 93.5358 124.035 95.1437C121.733 118.232 110.428 135.916 93.8166 135.916Z"/></svg></span>' +
            '</a>'
        );
      }
      if (ig.enabled !== false && ig.url) {
        chBtns.push(
          '<a class="ch-icon-btn ch-ig" href="' + escHtml(ig.url) + '" target="_blank" rel="noopener noreferrer" aria-label="인스타그램 바로가기">' +
            '<span class="ch-sym"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></span>' +
            '</a>'
        );
      }
      if (kk.enabled !== false && kk.url) {
        chBtns.push(
          '<a class="ch-icon-btn ch-kk" href="' + escHtml(kk.url) + '" target="_blank" rel="noopener noreferrer" aria-label="카카오톡 채널 연결하기">' +
            '<span class="ch-sym"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.84 1.87 5.33 4.68 6.73l-.98 3.62c-.08.3.26.54.52.37l4.31-2.85c.48.07.97.13 1.47.13 5.52 0 10-3.58 10-8s-4.48-8-10-8z"/></svg></span>' +
            '</a>'
        );
      }
      const channelBarHtml = chBtns.length > 0
        ? '<div class="channel-icon-bar">' +
            '<span class="cib-label">' + escHtml(gCfg.channelBarLabel || '더 많은 건강 이야기 · 편하게 물어보기') + '</span>' +
            '<div class="cib-icons">' + chBtns.join('') + '</div>' +
          '</div>'
        : '';

      return (
        expandBarHtml +
        '<div class="deep-editorial-drawer' + (isExpanded ? ' open' : '') + '" data-deep-drawer="' + escHtml(note.id) + '">' +
          ymylBarHtml +
          directAnswerHtml +
          illustHtml +
          pureBlockHtml +
          compTableHtml +
          routineHtml +
          selfCheckHtml +
          signalsHtml +
          redFlagsHtml +
          bestBoxHtml +
          channelBarHtml +
        '</div>'
      );
    }

    // Build Head-to-Toe Region Card HTML (1. 기능·역할 / 2. 통증 / 3. 운동법)
    function buildSystemRegionCardHtml(reg, item, isSingleFocused) {
      const btnHtml = isSingleFocused
        ? '<button type="button" class="src-zoom-btn" onclick="window.selectSystemRegion(\\'all\\', true)">전신 모션 보기</button>'
        : '<button type="button" class="src-zoom-btn" onclick="window.selectSystemRegion(\\'' + reg.id + '\\', true)">3D 부위 확대 &rsaquo;</button>';
      return (
        '<section class="sys-region-card' + (isSingleFocused ? ' focused' : '') + '" data-reg-card="' + reg.id + '">' +
          '<div class="src-head">' +
            '<div class="src-head-left">' +
              '<span class="src-num-badge">' + escHtml(reg.num) + '</span>' +
              '<h3 class="src-region-title">' + escHtml(reg.regionLabel) + '</h3>' +
            '</div>' +
            btnHtml +
          '</div>' +
          '<div class="src-structures-bar"><strong>해부학 기준 ·</strong>' + escHtml(item.structures) + '</div>' +
          '<div class="src-points">' +
            '<div class="src-point-row">' +
              '<div class="src-point-tag"><span class="pt-num">1</span>기능 · 역할</div>' +
              '<p class="src-point-desc">' + escHtml(item.role) + '</p>' +
            '</div>' +
            '<div class="src-point-row">' +
              '<div class="src-point-tag"><span class="pt-num">2</span>통증</div>' +
              '<p class="src-point-desc">' + escHtml(item.pain) + '</p>' +
            '</div>' +
            '<div class="src-point-row pt-exercise">' +
              '<div class="src-point-tag"><span class="pt-num">3</span>운동법</div>' +
              '<p class="src-point-desc">' + escHtml(item.exercise) + '</p>' +
            '</div>' +
          '</div>' +
        '</section>'
      );
    }

    let applyCameraFraming = function() {};

    function renderIdleState() {
      isPopupOpen = false;
      currentSystemMode = null;
      currentSystemRegionId = 'all';
      document.body.classList.remove('popup-open-mode');
      if (popupDrawer) {
        popupDrawer.classList.remove('open');
        popupDrawer.style.setProperty('--popup-custom-width', '520px');
        popupDrawer.style.removeProperty('--tmn-accent');
      }
      quickNavButtons.forEach(btn => btn.classList.remove('active'));
      syncBottomSystemButtons();
      if (stageLabelEl) {
        stageLabelEl.textContent = '우측 진료 살펴보기 메뉴 또는 부위별 포인트를 선택해 보세요';
      }
      applyRightHeaderSubText();
      applyCameraFraming();
    }

    function renderSystemAnatomyPanel() {
      if (!currentSystemMode) return;
      isPopupOpen = true;
      document.body.classList.add('popup-open-mode');
      if (popupDrawer) {
        popupDrawer.classList.add('open');
        popupDrawer.style.setProperty('--popup-custom-width', '520px');
        popupDrawer.style.removeProperty('--tmn-accent');
      }
      quickNavButtons.forEach(btn => btn.classList.remove('active'));
      syncBottomSystemButtons();

      const sysMeta = getSystemMeta(currentSystemMode);
      const sysDataMap = SYSTEM_CONTENT[currentSystemMode] || {};
      const activeReg = currentSystemRegionId !== 'all'
        ? ANATOMY_REGIONS.find(r => r.id === currentSystemRegionId)
        : null;

      if (stageLabelEl) {
        stageLabelEl.textContent = activeReg
          ? '[' + sysMeta.label + ' 계통 · ' + activeReg.num + ' ' + activeReg.regionLabel + '] · ' + sysMeta.motionBadge
          : '[' + sysMeta.fullTitle + '] · ' + sysMeta.motionBadge;
      }
      applyCameraFraming();

      const topTabsHtml = SYSTEM_TABS.map(t =>
        '<button type="button" class="three-menu-btn' + (t.id === currentSystemMode ? ' active' : '') + '" onclick="window.selectAnatomySystem(\\'' + t.id + '\\')">' +
          '<span class="tmb-step">해부 계통</span>' +
          '<span class="tmb-label">' + escHtml(t.label) + '</span>' +
        '</button>'
      ).join('');

      const regionChipsHtml =
        '<button type="button" class="sys-reg-chip' + (currentSystemRegionId === 'all' ? ' active' : '') + '" onclick="window.selectSystemRegion(\\'all\\', true)">전체 12부위</button>' +
        ANATOMY_REGIONS.map(r =>
          '<button type="button" class="sys-reg-chip' + (currentSystemRegionId === r.id ? ' active' : '') + '" onclick="window.selectSystemRegion(\\'' + r.id + '\\', true)">' +
            escHtml(r.num + ' ' + r.shortLabel) +
          '</button>'
        ).join('');

      let cardsHtml = '';
      if (activeReg) {
        const regIdx = ANATOMY_REGIONS.findIndex(r => r.id === activeReg.id);
        const prevReg = ANATOMY_REGIONS[(regIdx - 1 + ANATOMY_REGIONS.length) % ANATOMY_REGIONS.length];
        const nextReg = ANATOMY_REGIONS[(regIdx + 1) % ANATOMY_REGIONS.length];
        const item = sysDataMap[activeReg.id];
        cardsHtml =
          buildSystemRegionCardHtml(activeReg, item, true) +
          '<div class="sys-step-footer">' +
            '<button type="button" class="ptc-back-btn" onclick="window.selectSystemRegion(\\'' + prevReg.id + '\\', true)">&larr; ' + escHtml(prevReg.num + ' ' + prevReg.shortLabel) + '</button>' +
            '<button type="button" class="ptc-back-btn" onclick="window.selectSystemRegion(\\'all\\', true)">머리~발가락 전체 보기</button>' +
            '<button type="button" class="ptc-back-btn" onclick="window.selectSystemRegion(\\'' + nextReg.id + '\\', true)">' + escHtml(nextReg.num + ' ' + nextReg.shortLabel) + ' &rarr;</button>' +
          '</div>';
      } else {
        cardsHtml = ANATOMY_REGIONS.map(r => buildSystemRegionCardHtml(r, sysDataMap[r.id], false)).join('');
      }

      contentBox.innerHTML =
        '<div class="popup-shell-wrap">' +
          '<nav class="four-system-nav" role="tablist" aria-label="4대 인체 해부학 계통 전환">' +
            topTabsHtml +
          '</nav>' +
          '<article class="health-info-popup-box" aria-label="' + escHtml(sysMeta.fullTitle) + ' 가이드">' +
            '<div class="hip-header">' +
              '<div style="display:flex;flex-direction:column;gap:6px;min-width:0;">' +
                '<div class="hip-header-title-wrap">' +
                  '<span class="hip-part-bracket">[' + escHtml(sysMeta.label) + ' 계통]</span>' +
                  '<span class="hip-motion-pill"><span class="hip-motion-dot"></span>' + escHtml(sysMeta.motionBadge) + '</span>' +
                '</div>' +
                '<h2 class="hip-question-title">머리에서 발가락까지 · 기능 · 통증 · 운동법 핵심 요약</h2>' +
              '</div>' +
              '<button type="button" class="hip-close-btn" onclick="window.closeInfoPopup()">✕ 닫기</button>' +
            '</div>' +
            '<div class="sys-region-bar">' +
              '<div class="sys-region-bar-top">' +
                '<span>해부학 교재 기준 12구간 (클릭 시 3D 부위 확대)</span>' +
                '<span style="color:#967128;">머리 &rarr; 발가락</span>' +
              '</div>' +
              '<div class="sys-region-grid">' + regionChipsHtml + '</div>' +
            '</div>' +
            '<div class="sys-cards-body">' + cardsHtml + '</div>' +
          '</article>' +
        '</div>';

      if (popupDrawer) popupDrawer.scrollTop = 0;
    }

    function getBareunQnaToken() {
      try { return localStorage.getItem('bareun_member_token_v5') || ''; } catch (e) { return ''; }
    }

    function setBareunQnaToken(tok) {
      try {
        if (tok) localStorage.setItem('bareun_member_token_v5', tok);
        else localStorage.removeItem('bareun_member_token_v5');
      } catch (e) {}
    }

    async function loadQnaForPart(partId) {
      try {
        const headers = { 'Accept': 'application/json' };
        const tok = getBareunQnaToken();
        if (tok) headers['X-Bareun-Token'] = tok;
        const res = await fetch('/wp-json/bareun/v1/qna?part=all&_t=' + Date.now(), {
          cache: 'no-store',
          credentials: 'same-origin',
          headers
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data && Array.isArray(data.items)) {
          qnaIsMaster = Boolean(data.isMaster);
          if (qnaIsMaster) isQnaComposerOpen = false;
          qnaCacheByPart['all'] = data.items;
          if (partId) qnaCacheByPart[partId] = data.items;
          if (qnaIsMaster && qnaReplyOpenId === null) {
            const firstWaiting = data.items.find(x => x.status !== 'answered');
            if (firstWaiting) qnaReplyOpenId = firstWaiting.id;
          }
          if (isPopupOpen && !currentSystemMode && currentMenuTab === 1) {
            renderPopupPanel();
          }
        }
      } catch (e) {}
    }

    window.reloadBareunQnaMaster = function() {
      loadQnaForPart('all');
    };

    function renderPopupPanel() {
      currentSystemMode = null;
      currentSystemRegionId = 'all';
      syncBottomSystemButtons();
      isPopupOpen = true;
      document.body.classList.add('popup-open-mode');
      const menuMeta = getMenuMeta(currentPartId);
      const pDesign = getPopupDesign(menuMeta);
      if (popupDrawer) {
        popupDrawer.classList.add('open');
        popupDrawer.style.setProperty('--popup-custom-width', getPopupWidthPx(pDesign.widthMode));
        popupDrawer.style.setProperty('--tmn-accent', pDesign.accentColor || '#C5A059');
        popupDrawer.style.setProperty('--tmn-active-bg', pDesign.headerBg || '#0D0D0F');
        popupDrawer.style.setProperty('--tmn-active-text', pDesign.headerText || '#FFFFFF');
        popupDrawer.style.setProperty('--tmn-step-active', pDesign.accentColor || '#E5C67E');
      }
      const qnaPartKey = menuMeta.qnaPartId || currentPartId;
      const prePartNotes = getPublishedNotes(currentPartId);
      const preAllNotes = getPublishedNotes('all');
      const preLatestNote = prePartNotes[0] || preAllNotes[0];

      if (currentMenuTab === 0 && preLatestNote && preLatestNote.id) {
        recordActualNoteView(preLatestNote.id);
      } else if (currentMenuTab === 2 && selectedArchiveNoteId) {
        recordActualNoteView(selectedArchiveNoteId);
      }

      const partNotes = getPublishedNotes(currentPartId);
      const allNotes = getPublishedNotes('all');
      const latestNote = partNotes[0] || allNotes[0];

      quickNavButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-part') === currentPartId);
      });
      if (stageLabelEl) {
        stageLabelEl.textContent = '[' + menuMeta.partLabel + '] · ' + menuMeta.menuTitle;
      }
      applyRightHeaderSubText();
      applyCameraFraming();

      let activeBodyHtml = '';

      if (currentMenuTab === 0) {
        const displayNote = latestNote ? Object.assign({}, latestNote, { _isLatestRed: true }) : null;
        if (displayNote && displayNote.title) {
          document.title = '[' + (menuMeta.partLabel || '건강백과') + '] ' + displayNote.title + ' | 바른한의원 대전본점';
        }
        activeBodyHtml = displayNote
          ? buildStandardNoteBoxHtml(displayNote, 'window.closeInfoPopup()', '✕ 닫기', menuMeta)
          : '<div class="archive-menu-panel">등록된 건강 정보가 없습니다.</div>';
      } else if (currentMenuTab === 1) {
        const items = qnaCacheByPart['all'];
        if (!items) {
          loadQnaForPart('all');
        }
        const partLabelLookup = {};
        CLINIC_MENUS.forEach(m => {
          partLabelLookup[m.id] = m.partLabel || m.shortLabel || m.id;
          if (m.qnaPartId) partLabelLookup[m.qnaPartId] = m.partLabel || m.shortLabel || m.id;
        });

        const composerHtml = isQnaComposerOpen
          ? '<form class="qna-inline-composer" onsubmit="window.submitInlineQna(event)">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                '<strong style="font-size:0.84rem;font-weight:800;color:#0D0D0F;">✍️ 현재 페이지에서 바로 1:1 질문 작성하기</strong>' +
                '<button type="button" onclick="window.toggleInlineQnaComposer(false)" style="border:none;background:transparent;font-size:0.74rem;font-weight:800;color:#57534E;cursor:pointer;">접기 ▲</button>' +
              '</div>' +
              '<div class="qic-row-2">' +
                '<select id="qic-part" class="qic-select">' +
                  CLINIC_MENUS.map(m => {
                    const pVal = m.qnaPartId || m.id;
                    const sel = (pVal === qnaPartKey) ? ' selected' : '';
                    return '<option value="' + escHtml(pVal) + '"' + sel + '>[' + escHtml(m.partLabel || m.shortLabel) + '] 관련 질문</option>';
                  }).join('') +
                '</select>' +
                '<input type="text" id="qic-name" class="qic-input" placeholder="작성자 성함 (또는 닉네임) *" required />' +
              '</div>' +
              '<div class="qic-row-2">' +
                '<input type="tel" id="qic-phone" class="qic-input" placeholder="연락처 (카톡 답변 알림용)" />' +
                '<input type="email" id="qic-email" class="qic-input" placeholder="이메일 (메일 답변 알림용)" />' +
              '</div>' +
              '<div class="qic-row-2" style="align-items:center;">' +
                '<label style="display:inline-flex;align-items:center;gap:6px;font-size:0.76rem;font-weight:700;color:#0D0D0F;cursor:pointer;">' +
                  '<input type="checkbox" id="qic-secret" checked onchange="window.toggleInlineQnaSecretInput(this.checked)" />' +
                  '<span>🔒 비밀글로 보호 (체크 해제 시 공개글)</span>' +
                '</label>' +
                '<input type="password" id="qic-password" class="qic-input" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="new-password" placeholder="비밀글 열람 4자리 숫자 비밀번호 (필수)" />' +
              '</div>' +
              '<div id="qic-inline-error" role="alert" style="display:none;padding:8px 11px;border-radius:8px;background:#FEF2F2;border:1px solid #FCA5A5;color:#991B1B;font-size:0.75rem;font-weight:800;"></div>' +
              '<input type="text" id="qic-title" class="qic-input" placeholder="질문 제목을 입력해 주세요 *" required />' +
              '<textarea id="qic-content" class="qic-textarea" rows="3" placeholder="불편하신 증상과 궁금한 점을 편하게 남겨주시면 대표원장님의 답변이 카톡·메일로 전송됩니다. *" required></textarea>' +
              '<button type="submit" class="qic-submit-btn" id="qic-submit-btn">1:1 질문 즉시 등록하기 &rarr;</button>' +
            '</form>'
          : '';

        const feedbackHtml = qnaWriteFeedback
          ? '<div style="padding:9px 12px;border-radius:9px;background:#ECFDF5;border:1px solid #6EE7B7;color:#065F46;font-size:0.78rem;font-weight:800;">' + escHtml(qnaWriteFeedback) + '</div>'
          : '';

        const allItemsArr = items || [];
        const waitingCount = allItemsArr.filter(x => x.status !== 'answered').length;
        const answeredCount = allItemsArr.filter(x => x.status === 'answered').length;

        const masterLoginDrawerHtml = (!qnaIsMaster && isQnaMasterLoginOpen)
          ? '<form onsubmit="window.submitQnaMasterLogin(event)" style="padding:12px 14px;border-radius:11px;background:#111815;border:1px solid #C5A059;color:#F8F5EE;display:flex;flex-direction:column;gap:8px;">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                '<strong style="font-size:0.82rem;color:#E5C67E;">👑 대표원장 마스터 인증 (비밀글 전체 열람 · 1:1 답변 작성)</strong>' +
                '<button type="button" onclick="window.toggleQnaMasterLogin(false)" style="border:none;background:transparent;color:#A8B5AF;font-size:0.74rem;font-weight:700;cursor:pointer;">닫기 ✕</button>' +
              '</div>' +
              '<div class="qic-row-2">' +
                '<div style="display:flex;flex-direction:column;gap:3px;">' +
                  '<label for="qna-master-user" style="font-size:0.7rem;color:#C8D3CE;font-weight:700;">관리자 아이디</label>' +
                  '<input type="text" id="qna-master-user" name="username" autocomplete="username" spellcheck="false" autocorrect="off" autocapitalize="none" enterkeyhint="next" class="qic-input" placeholder="워드프레스 관리자 아이디" required />' +
                '</div>' +
                '<div style="display:flex;flex-direction:column;gap:3px;">' +
                  '<label for="qna-master-pass" style="font-size:0.7rem;color:#C8D3CE;font-weight:700;">비밀번호</label>' +
                  '<div style="display:flex;gap:5px;">' +
                    '<input type="' + (qnaMasterPwdVisible ? 'text' : 'password') + '" id="qna-master-pass" name="password" autocomplete="current-password" enterkeyhint="done" class="qic-input" style="flex:1;min-width:0;" placeholder="비밀번호 입력" required />' +
                    '<button type="button" onclick="window.toggleQnaMasterPwd()" style="border:1px solid rgba(200,167,102,0.5);background:rgba(200,167,102,0.14);color:#E5C67E;border-radius:7px;padding:0 9px;font-size:0.7rem;font-weight:700;cursor:pointer;white-space:nowrap;">' + (qnaMasterPwdVisible ? '숨기기' : '보기') + '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div style="display:flex;justify-content:flex-end;">' +
                '<button type="submit" id="qna-master-login-btn" style="border:none;border-radius:8px;background:#C5A059;color:#0E1512;padding:7px 14px;font-size:0.76rem;font-weight:800;cursor:pointer;">마스터 로그인</button>' +
              '</div>' +
            '</form>'
          : '';

        const masterToolbarHtml = qnaIsMaster
          ? '<div style="padding:10px 12px;border-radius:10px;background:#12201A;border:1px solid #C5A059;color:#F5F1E8;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
              '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:0.75rem;">' +
                '<span style="padding:2px 8px;border-radius:999px;background:#C5A059;color:#0E1512;font-weight:900;">👑 원장실 마스터 모드</span>' +
                '<button type="button" onclick="window.setQnaStatusFilter(\\'all\\')" style="border:1px solid ' + (qnaStatusFilter === 'all' ? '#E5C67E' : 'rgba(255,255,255,0.22)') + ';background:' + (qnaStatusFilter === 'all' ? 'rgba(229,198,126,0.2)' : 'transparent') + ';color:#F5F1E8;border-radius:999px;padding:2px 9px;font-size:0.71rem;font-weight:700;cursor:pointer;">전체 (' + allItemsArr.length + ')</button>' +
                '<button type="button" onclick="window.setQnaStatusFilter(\\'waiting\\')" style="border:1px solid ' + (qnaStatusFilter === 'waiting' ? '#FCA5A5' : 'rgba(252,165,165,0.4)') + ';background:' + (qnaStatusFilter === 'waiting' ? 'rgba(225,29,72,0.35)' : 'rgba(225,29,72,0.14)') + ';color:#FFE4E6;border-radius:999px;padding:2px 9px;font-size:0.71rem;font-weight:800;cursor:pointer;">🔴 답변 대기 (' + waitingCount + ')</button>' +
                '<button type="button" onclick="window.setQnaStatusFilter(\\'answered\\')" style="border:1px solid ' + (qnaStatusFilter === 'answered' ? '#6EE7B7' : 'rgba(255,255,255,0.22)') + ';background:' + (qnaStatusFilter === 'answered' ? 'rgba(16,185,129,0.25)' : 'transparent') + ';color:#D1FAE5;border-radius:999px;padding:2px 9px;font-size:0.71rem;font-weight:700;cursor:pointer;">✅ 답변 완료 (' + answeredCount + ')</button>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:5px;">' +
                '<button type="button" onclick="window.reloadBareunQnaMaster()" style="border:1px solid rgba(255,255,255,0.25);background:transparent;color:#F5F1E8;border-radius:7px;padding:3px 8px;font-size:0.7rem;font-weight:700;cursor:pointer;">🔄 새로고침</button>' +
                '<button type="button" onclick="window.logoutQnaMaster()" style="border:1px solid rgba(255,255,255,0.25);background:transparent;color:#CBD5E1;border-radius:7px;padding:3px 8px;font-size:0.7rem;font-weight:700;cursor:pointer;">로그아웃</button>' +
              '</div>' +
            '</div>'
          : '';

        const filteredQnaItems = allItemsArr.filter(q => {
          if (qnaIsMaster && qnaStatusFilter === 'waiting' && q.status === 'answered') return false;
          if (qnaIsMaster && qnaStatusFilter === 'answered' && q.status !== 'answered') return false;
          const kw = String(qnaSearchKeyword || '').trim().toLowerCase();
          if (!kw) return true;
          const pName = (partLabelLookup[q.partId] || '통합 건강').toLowerCase();
          const t = String(q.title || '').toLowerCase();
          const c = String(q.content || '').toLowerCase();
          const r = String(q.masterReply || '').toLowerCase();
          const a = String((q.memberDetail && q.memberDetail.name) || q.maskedAuthor || '').toLowerCase();
          return pName.includes(kw) || t.includes(kw) || c.includes(kw) || r.includes(kw) || a.includes(kw);
        });

        const searchBarHtml =
          '<div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;">' +
            '<input type="search" id="qna-kw-input" class="qic-input" style="flex:1;padding:7px 11px;font-size:0.78rem;" placeholder="🔍 질환명·증상·작성자 키워드 검색 (예: 항문, 성장, 허리, 두피...)" value="' + escHtml(qnaSearchKeyword) + '" oninput="window.setInlineQnaKeyword(this.value)" />' +
            (qnaSearchKeyword ? '<button type="button" class="ptc-back-btn" onclick="window.setInlineQnaKeyword(\\'\\')">초기화</button>' : '') +
          '</div>';

        const qnaListHtml = (filteredQnaItems && filteredQnaItems.length > 0)
          ? filteredQnaItems.map(q => {
              const pName = partLabelLookup[q.partId] || '통합 건강';
              const isLockedSecret = Boolean(q.isSecret && !q.canRead);
              const md = q.memberDetail || null;
              const authorLabel = (qnaIsMaster && md && md.name) ? md.name : (q.maskedAuthor || '회원');
              const unlockFormHtml = (isLockedSecret && qnaUnlockTargetId === q.id)
                ? '<form onsubmit="window.submitUnlockQna(event, ' + Number(q.id) + ')" style="margin-top:6px;display:flex;align-items:center;gap:6px;">' +
                    '<input type="password" id="qna-unlock-pw-' + Number(q.id) + '" class="qic-input" style="flex:1;padding:5px 9px;font-size:0.75rem;" placeholder="작성 시 설정한 비밀번호 입력" required />' +
                    '<button type="submit" class="qna-write-btn" style="padding:5px 11px;font-size:0.74rem;cursor:pointer;">열람</button>' +
                  '</form>'
                : '';

              const masterInfoBarHtml = (qnaIsMaster && md)
                ? '<div style="margin-top:5px;padding:6px 9px;border-radius:7px;background:#F4F1EA;border:1px solid #E5DEC9;font-size:0.71rem;color:#3F3B34;display:flex;flex-wrap:wrap;gap:6px 12px;">' +
                    '<span><strong>작성자:</strong> ' + escHtml(md.name || '-') + '</span>' +
                    (md.email ? '<span><strong>이메일:</strong> ' + escHtml(md.email) + '</span>' : '') +
                    (md.phone ? '<span><strong>연락처:</strong> ' + escHtml(md.phone) + '</span>' : '') +
                    (md.ageGroup ? '<span><strong>연령:</strong> ' + escHtml(md.ageGroup) + '</span>' : '') +
                    (md.symptomDuration ? '<span><strong>기간:</strong> ' + escHtml(md.symptomDuration) + '</span>' : '') +
                    '<span><strong>공개:</strong> ' + (q.isSecret ? '🔒 비밀글' : '🌐 공개글') + '</span>' +
                  '</div>'
                : '';

              const draftVal = (qnaReplyDrafts[q.id] !== undefined) ? qnaReplyDrafts[q.id] : (q.masterReply || '');
              const isReplyOpen = qnaIsMaster && qnaReplyOpenId === q.id;
              const masterActionsHtml = qnaIsMaster
                ? '<div style="margin-top:7px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                    '<button type="button" onclick="window.toggleQnaMasterReply(' + Number(q.id) + ')" style="border:1px solid #1C352A;background:' + (q.status === 'answered' ? '#FFFFFF' : '#1C352A') + ';color:' + (q.status === 'answered' ? '#1C352A' : '#F5F1E8') + ';border-radius:7px;padding:4px 10px;font-size:0.72rem;font-weight:800;cursor:pointer;">' + (isReplyOpen ? '답변창 접기 ▲' : (q.status === 'answered' ? '✏️ 답변 수정' : '✍️ 1:1 답변 작성하기')) + '</button>' +
                    '<button type="button" onclick="window.deleteQnaMasterItem(' + Number(q.id) + ')" style="border:1px solid #FECDD3;background:#FFF1F2;color:#9F1239;border-radius:7px;padding:4px 9px;font-size:0.71rem;font-weight:700;cursor:pointer;">삭제</button>' +
                  '</div>'
                : '';

              const masterReplyFormHtml = isReplyOpen
                ? '<form onsubmit="window.submitQnaMasterReply(event, ' + Number(q.id) + ')" style="margin-top:8px;padding:10px 11px;border-radius:9px;background:#FAF6ED;border:1.5px solid #C5A059;display:flex;flex-direction:column;gap:7px;">' +
                    '<label for="qna-master-reply-' + Number(q.id) + '" style="font-size:0.74rem;font-weight:800;color:#161816;">대표원장 1:1 전문 답변 입력 (저장 시 작성자 이메일·카톡으로 자동 알림 발송)</label>' +
                    '<textarea id="qna-master-reply-' + Number(q.id) + '" rows="5" class="qic-textarea" style="background:#FFFFFF;font-size:0.8rem;line-height:1.58;" oninput="window.cacheQnaReplyDraft(' + Number(q.id) + ', this.value)" placeholder="환자분께 전달할 1:1 의학 답변을 작성해 주세요..." required>' + escHtml(draftVal) + '</textarea>' +
                    '<div style="display:flex;align-items:center;justify-content:flex-end;gap:6px;">' +
                      '<button type="button" onclick="window.toggleQnaMasterReply(' + Number(q.id) + ')" class="ptc-back-btn">취소</button>' +
                      '<button type="submit" id="qna-reply-submit-' + Number(q.id) + '" class="qic-submit-btn" style="padding:7px 14px;font-size:0.76rem;">답변 저장 및 알림 발송 &rarr;</button>' +
                    '</div>' +
                  '</form>'
                : '';

              return '<div class="qna-item-row" id="qna-row-' + Number(q.id) + '" style="' + (qnaIsMaster && q.status !== 'answered' ? 'border-color:#E11D48;background:#FFFDFC;' : '') + '">' +
                '<div class="qna-item-meta">' +
                  '<span><strong style="color:#967128;">[' + escHtml(pName) + ']</strong> · #' + Number(q.id) + ' · 작성자 ' + escHtml(authorLabel) + ' · ' + escHtml(q.createdAt || '') + '</span>' +
                  '<span class="qna-status-badge ' + (q.status === 'answered' ? 'answered' : 'waiting') + '">' +
                    (q.status === 'answered' ? '답변 완료' : '답변 대기') +
                  '</span>' +
                '</div>' +
                '<div class="qna-item-title" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                  '<span>' + (q.isSecret && qnaIsMaster ? '🔓 ' : '') + escHtml(q.title) + '</span>' +
                  (isLockedSecret && q.hasPassword
                    ? '<button type="button" onclick="window.toggleUnlockQna(' + Number(q.id) + ')" style="border:1px solid #DFC99B;background:#FAF5EA;color:#967128;border-radius:6px;padding:2px 7px;font-size:0.68rem;font-weight:800;cursor:pointer;flex-shrink:0;">🔑 비밀번호 열람</button>'
                    : '') +
                '</div>' +
                masterInfoBarHtml +
                unlockFormHtml +
                (q.canRead && q.content
                  ? '<div style="margin-top:6px;padding:9px 11px;border-radius:8px;background:#FAF8F4;border:1px solid #EDE7DA;font-size:0.78rem;color:#2E2B26;line-height:1.58;white-space:pre-wrap;word-break:keep-all;">' + escHtml(q.content) + '</div>'
                  : '') +
                (q.canRead && q.masterReply
                  ? '<div style="margin-top:6px;padding:9px 11px;border-radius:8px;background:#FFFFFF;border-left:3px solid #C5A059;font-size:0.78rem;color:#262522;line-height:1.56;white-space:pre-wrap;word-break:keep-all;"><strong>원장실 답변 ·</strong> ' + escHtml(q.masterReply) + '</div>'
                  : '') +
                masterActionsHtml +
                masterReplyFormHtml +
              '</div>';
            }).join('')
          : '<div class="qna-item-row"><div class="qna-item-title">' + (qnaSearchKeyword ? '검색어와 일치하는 질문이 없습니다.' : '조건에 맞는 질문이 없습니다.') + '</div></div>';

        activeBodyHtml =
          '<div class="qna-menu-panel">' +
            '<div class="qna-panel-top">' +
              '<div>' +
                '<div style="font-size:0.72rem;font-weight:800;color:#967128;margin-bottom:3px;">전 질환 통합 게시판 · 1:1 건강 Q&amp;A (' + allItemsArr.length + '건' + (waitingCount > 0 ? ' · 대기 ' + waitingCount + '건' : '') + ')</div>' +
                '<h2 style="font-size:1.12rem;font-weight:800;color:#0D0D0F;">무엇이든 물어보세요</h2>' +
                '<p style="font-size:0.8rem;color:#57534E;margin-top:3px;">모든 질환 질문이 하나로 모여 있으며, 페이지 이동 없이 현재 창에서 바로 작성·답변 가능합니다.</p>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                (!qnaIsMaster ? '<button type="button" onclick="window.toggleQnaMasterLogin()" style="border:1px solid #C5A059;background:#12201A;color:#E5C67E;border-radius:8px;padding:6px 10px;font-size:0.73rem;font-weight:800;cursor:pointer;">👑 원장님 관리</button>' : '') +
                '<button type="button" onclick="window.toggleInlineQnaComposer()" class="qna-write-btn" style="cursor:pointer;">' + (isQnaComposerOpen ? '✕ 작성창 닫기' : '✍️ 1:1 질문 남기기 &rarr;') + '</button>' +
                '<button type="button" class="ptc-back-btn" onclick="window.closeInfoPopup()">✕ 닫기</button>' +
              '</div>' +
            '</div>' +
            masterLoginDrawerHtml +
            masterToolbarHtml +
            feedbackHtml +
            composerHtml +
            searchBarHtml +
            '<div style="display:flex;flex-direction:column;gap:8px;max-height:' + (qnaIsMaster ? 'min(64dvh, 620px)' : '46vh') + ';overflow-y:auto;padding-right:2px;">' + qnaListHtml + '</div>' +
          '</div>';
      } else {
        const targetList = archiveScope === 'all' ? allNotes : partNotes;
        const pickedNote = selectedArchiveNoteId
          ? targetList.find(n => n.id === selectedArchiveNoteId) || allNotes.find(n => n.id === selectedArchiveNoteId)
          : null;

        if (pickedNote) {
          const pickedMeta = getMenuMeta(pickedNote.partId || currentPartId);
          if (pickedNote.title) {
            document.title = '[' + (pickedNote.partLabel || (pickedMeta && pickedMeta.partLabel) || '건강백과') + '] ' + pickedNote.title + ' | 바른한의원 대전본점';
          }
          const isPickedLatest = latestNote && pickedNote.id === latestNote.id;
          const pickedWithRed = Object.assign({}, pickedNote, { _isLatestRed: isPickedLatest });
          activeBodyHtml =
            '<div style="margin-bottom:2px;">' +
              '<button type="button" class="ptc-back-btn" onclick="window.backToArchiveList()">&larr; 누적 글 목록으로 돌아가기</button>' +
            '</div>' +
            buildStandardNoteBoxHtml(pickedWithRed, 'window.backToArchiveList()', '✕ 목록으로', pickedMeta);
        } else {
          // Open ALL published articles for this part / all 9 parts (zero 3-item cap!)
          const rowsHtml = targetList.map((n, idx) => {
            const isRowLatest = (idx === 0 && archiveScope === 'part') || (latestNote && n.id === latestNote.id);
            return '<div role="button" tabindex="0" class="archive-card-btn" onclick="window.openArchivedNote(\\'' + n.id + '\\')" onkeydown="if(event.key===\\'Enter\\'||event.key===\\' \\'){event.preventDefault();window.openArchivedNote(\\'' + n.id + '\\');}">' +
              '<div style="min-width:0;flex:1;">' +
                '<div class="archive-card-tags">' +
                  '<span class="archive-date-pill' + (isRowLatest ? ' is-latest-red' : '') + '">' + fmtDotDate(n.publishDate) + (isRowLatest ? ' · NEW 최신' : '') + '</span>' +
                  '<span class="archive-part-pill">[' + escHtml(n.partLabel) + ']</span>' +
                  '<span data-note-view-id="' + escHtml(String(n.id).toLowerCase()) + '" style="font-size:0.68rem;color:#6E685F;font-weight:700;">조회수 ' + Number(n.views || 0).toLocaleString() + '회</span>' +
                '</div>' +
                '<div class="archive-card-title">&ldquo;' + escHtml(n.title) + '&rdquo;</div>' +
              '</div>' +
              '<span class="archive-right-actions">' +
                '<button type="button" class="archive-share-mini-btn" onclick="window.copyHealthNoteShareLink(\\'' + escHtml(n.id) + '\\', this, event)" title="이 건강 글 링크 퍼가기">' +
                  '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>' +
                  '<span data-share-label="1">퍼가기</span>' +
                '</button>' +
                '<span class="archive-read-arrow">읽기 &rarr;</span>' +
              '</span>' +
            '</div>';
          }).join('');

          activeBodyHtml =
            '<div class="archive-menu-panel">' +
              '<div class="archive-filter-bar">' +
                '<div>' +
                  '<div style="font-size:0.72rem;font-weight:800;color:#967128;margin-bottom:2px;">2일 주기 자동 누적 아카이브</div>' +
                  '<h2 style="font-size:1.12rem;font-weight:800;color:#0D0D0F;">더 궁금하세요?</h2>' +
                '</div>' +
                '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                  '<div class="archive-scope-pills">' +
                    '<button type="button" class="archive-scope-btn' + (archiveScope === 'part' ? ' active' : '') + '" onclick="window.setArchiveScope(\\'part\\')">[' + escHtml(menuMeta.partLabel) + '] (' + partNotes.length + ')</button>' +
                    '<button type="button" class="archive-scope-btn' + (archiveScope === 'all' ? ' active' : '') + '" onclick="window.setArchiveScope(\\'all\\')">전체 부위 (' + allNotes.length + ')</button>' +
                  '</div>' +
                  '<button type="button" class="ptc-back-btn" onclick="window.closeInfoPopup()">✕ 닫기</button>' +
                '</div>' +
              '</div>' +
              '<div class="archive-list">' + rowsHtml + '</div>' +
            '</div>';
        }
      }

      const tab01StepText = (pDesign.tab01Step && String(pDesign.tab01Step).trim()) ? pDesign.tab01Step : '01 · 최신 글 1편';
      const tab01LabelText = (pDesign.tab01Label && String(pDesign.tab01Label).trim()) ? pDesign.tab01Label : '오늘의 건강 글';

      const activeNoteForExpandCheck = (currentMenuTab === 0)
        ? latestNote
        : (currentMenuTab === 2 && selectedArchiveNoteId ? (allNotes.find(n => n.id === selectedArchiveNoteId) || null) : null);
      if (popupDrawer) {
        popupDrawer.classList.toggle('detail-expanded', Boolean(activeNoteForExpandCheck && expandedDetailNoteIds[activeNoteForExpandCheck.id]));
      }

      contentBox.innerHTML =
        '<div class="popup-shell-wrap">' +
          '<div class="mobile-back-3d-strip">' +
            '<span>✨ <strong>[' + escHtml(menuMeta.partLabel || menuMeta.shortLabel || '주요 부위') + ']</strong> 3D 모션 포커스</span>' +
            '<button type="button" class="mobile-back-3d-btn" onclick="window.closeInfoPopup()">&#8634; 3D 전신 모션 보기</button>' +
          '</div>' +
          '<nav class="three-menu-nav" role="tablist" aria-label="정보 팝업 3대 메뉴">' +
            '<button type="button" class="three-menu-btn' + (currentMenuTab === 0 ? ' active' : '') + '" onclick="window.switchPopupMenu(0)">' +
              '<span class="tmb-step" style="display:inline-flex;align-items:center;gap:4px;"><span class="latest-red-dot"></span><span style="color:#E11D48;font-weight:900;">' + escHtml(tab01StepText) + '</span></span>' +
              '<span class="tmb-label">' + escHtml(tab01LabelText) + '</span>' +
            '</button>' +
            '<button type="button" class="three-menu-btn' + (currentMenuTab === 1 ? ' active' : '') + '" onclick="window.switchPopupMenu(1)">' +
              '<span class="tmb-step">02 · 1:1 질문</span>' +
              '<span class="tmb-label">무엇이든 물어보세요</span>' +
            '</button>' +
            '<button type="button" class="three-menu-btn' + (currentMenuTab === 2 ? ' active' : '') + '" onclick="window.switchPopupMenu(2)">' +
              '<span class="tmb-step">03 · 누적 ' + partNotes.length + '편</span>' +
              '<span class="tmb-label">더 궁금하세요?</span>' +
            '</button>' +
          '</nav>' +
          activeBodyHtml +
        '</div>';
    }

    window.openQnaInPopup = function() {
      currentMenuTab = 1;
      isQnaComposerOpen = true;
      renderPopupPanel();
    };

    window.switchPopupMenu = function(tabIdx) {
      currentMenuTab = tabIdx;
      if (tabIdx !== 2) selectedArchiveNoteId = null;
      renderPopupPanel();
    };

    window.setArchiveScope = function(scope) {
      archiveScope = scope;
      selectedArchiveNoteId = null;
      renderPopupPanel();
    };

    window.openArchivedNote = function(noteId) {
      selectedArchiveNoteId = noteId;
      renderPopupPanel();
    };

    window.openNoteFromTop3 = function(noteId) {
      currentMenuTab = 2;
      selectedArchiveNoteId = noteId;
      renderPopupPanel();
    };

    window.toggleHealthNoteDetail = function(noteId, forceState) {
      const nid = String(noteId || '').trim();
      if (!nid) return;
      const prevScroll = popupDrawer ? popupDrawer.scrollTop : 0;
      const nextOpen = typeof forceState === 'boolean' ? forceState : !Boolean(expandedDetailNoteIds[nid]);
      expandedDetailNoteIds[nid] = nextOpen;
      renderPopupPanel();
      if (popupDrawer) {
        popupDrawer.scrollTop = prevScroll;
        if (nextOpen) {
          setTimeout(() => {
            const drawerEl = contentBox && contentBox.querySelector('[data-deep-drawer="' + nid + '"]');
            if (drawerEl && typeof drawerEl.scrollIntoView === 'function') {
              drawerEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
          }, 40);
        }
      }
    };

    window.openNoteFromBest = function(noteId) {
      const nid = String(noteId || '').trim();
      if (!nid) return;
      explicitRequestedNoteId = nid;
      const pNotes = getPublishedNotes(currentPartId);
      if (pNotes[0] && pNotes[0].id === nid) {
        currentMenuTab = 0;
        selectedArchiveNoteId = null;
      } else {
        currentMenuTab = 2;
        selectedArchiveNoteId = nid;
      }
      renderPopupPanel();
      if (popupDrawer) popupDrawer.scrollTop = 0;
    };

    window.toggleInlineQnaComposer = function(forceState) {
      if (typeof forceState === 'boolean') {
        isQnaComposerOpen = forceState;
      } else {
        isQnaComposerOpen = !isQnaComposerOpen;
      }
      qnaWriteFeedback = '';
      renderPopupPanel();
    };

    window.setInlineQnaKeyword = function(val) {
      qnaSearchKeyword = String(val || '');
      renderPopupPanel();
      const inp = document.getElementById('qna-kw-input');
      if (inp) {
        inp.focus();
        try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {}
      }
    };

    window.toggleUnlockQna = function(qId) {
      qnaUnlockTargetId = (qnaUnlockTargetId === qId) ? null : qId;
      renderPopupPanel();
    };

    window.submitUnlockQna = async function(ev, qId) {
      ev.preventDefault();
      const pwInput = document.getElementById('qna-unlock-pw-' + qId);
      const password = (pwInput && pwInput.value || '').trim();
      if (!password) return;
      try {
        const res = await fetch('/wp-json/bareun/v1/qna/unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: qId, password })
        });
        const data = await res.json();
        if (data && data.ok && data.item) {
          const allList = qnaCacheByPart['all'] || [];
          const idx = allList.findIndex(x => x.id === qId);
          if (idx >= 0) allList[idx] = data.item;
          qnaUnlockTargetId = null;
          renderPopupPanel();
        } else {
          alert((data && data.message) || '비밀번호가 일치하지 않습니다.');
        }
      } catch (e) {
        alert('비밀글 확인 중 오류가 발생했습니다.');
      }
    };

    window.toggleInlineQnaSecretInput = function(isChecked) {
      const passEl = document.getElementById('qic-password');
      const errEl = document.getElementById('qic-inline-error');
      if (errEl) {
        errEl.style.display = 'none';
        errEl.textContent = '';
      }
      if (!passEl) return;
      if (isChecked) {
        passEl.disabled = false;
        passEl.placeholder = '비밀글 열람 4자리 숫자 비밀번호 (필수)';
        passEl.style.opacity = '1';
      } else {
        passEl.disabled = true;
        passEl.value = '';
        passEl.placeholder = '공개글은 비밀번호가 필요 없습니다';
        passEl.style.opacity = '0.65';
      }
    };

    window.submitInlineQna = async function(ev) {
      ev.preventDefault();
      const partEl = document.getElementById('qic-part');
      const nameEl = document.getElementById('qic-name');
      const phoneEl = document.getElementById('qic-phone');
      const emailEl = document.getElementById('qic-email');
      const secEl = document.getElementById('qic-secret');
      const passEl = document.getElementById('qic-password');
      const titleEl = document.getElementById('qic-title');
      const contentEl = document.getElementById('qic-content');
      const btnEl = document.getElementById('qic-submit-btn');
      const errEl = document.getElementById('qic-inline-error');
      if (errEl) {
        errEl.style.display = 'none';
        errEl.textContent = '';
      }

      const name = (nameEl && nameEl.value || '').trim();
      const title = (titleEl && titleEl.value || '').trim();
      const content = (contentEl && contentEl.value || '').trim();
      if (!name || !title || !content) return;

      const isSecret = secEl ? Boolean(secEl.checked) : true;
      const secretPassword = (passEl && passEl.value || '').trim();
      let tok = '';
      try { tok = localStorage.getItem('bareun_member_token_v5') || ''; } catch (e) {}

      if (isSecret && !tok && !/^\\d{4}$/.test(secretPassword)) {
        if (errEl) {
          errEl.textContent = '비밀글 보호를 위해 답변 확인용 숫자 4자리 비밀번호를 입력해 주세요.';
          errEl.style.display = 'block';
        }
        if (passEl) {
          passEl.disabled = false;
          passEl.focus();
        }
        return;
      }

      if (btnEl) {
        btnEl.disabled = true;
        btnEl.textContent = '질문 등록 중...';
      }

      const payload = {
        partId: (partEl && partEl.value) || currentPartId,
        name,
        phone: (phoneEl && phoneEl.value || '').trim(),
        email: (emailEl && emailEl.value || '').trim(),
        isSecret,
        secretPassword: isSecret ? secretPassword : '',
        title,
        content
      };

      try {
        const headers = { 'Content-Type': 'application/json' };
        if (tok) headers['X-Bareun-Token'] = tok;

        const res = await fetch('/wp-json/bareun/v1/qna', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data && data.ok) {
          isQnaComposerOpen = false;
          qnaWriteFeedback = '✅ 질문이 성공적으로 등록되었습니다! 대표원장님 답변 등록 시 입력하신 연락처(카카오톡)·이메일로 즉시 안내해 드립니다.';
          await loadQnaForPart('all');
          renderPopupPanel();
        } else {
          const msg = (data && data.message) || '질문 등록 중 오류가 발생했습니다.';
          if (errEl) {
            errEl.textContent = msg;
            errEl.style.display = 'block';
          } else {
            alert(msg);
          }
          if (btnEl) {
            btnEl.disabled = false;
            btnEl.textContent = '1:1 질문 즉시 등록하기 →';
          }
        }
      } catch (err) {
        const netMsg = '네트워크 통신 중 오류가 발생했습니다.';
        if (errEl) {
          errEl.textContent = netMsg;
          errEl.style.display = 'block';
        } else {
          alert(netMsg);
        }
        if (btnEl) {
          btnEl.disabled = false;
          btnEl.textContent = '1:1 질문 즉시 등록하기 →';
        }
      }
    };

    window.toggleQnaMasterLogin = function(force) {
      isQnaMasterLoginOpen = typeof force === 'boolean' ? force : !isQnaMasterLoginOpen;
      renderPopupPanel();
      if (isQnaMasterLoginOpen) {
        const u = document.getElementById('qna-master-user');
        if (u) u.focus();
      }
    };

    window.toggleQnaMasterPwd = function() {
      qnaMasterPwdVisible = !qnaMasterPwdVisible;
      const inp = document.getElementById('qna-master-pass');
      const curVal = inp ? inp.value : '';
      const uInp = document.getElementById('qna-master-user');
      const curUser = uInp ? uInp.value : '';
      renderPopupPanel();
      const u2 = document.getElementById('qna-master-user');
      const p2 = document.getElementById('qna-master-pass');
      if (u2) u2.value = curUser;
      if (p2) { p2.value = curVal; p2.focus(); }
    };

    window.submitQnaMasterLogin = async function(ev) {
      ev.preventDefault();
      const userEl = document.getElementById('qna-master-user');
      const passEl = document.getElementById('qna-master-pass');
      const btnEl = document.getElementById('qna-master-login-btn');
      const username = (userEl && userEl.value || '').trim();
      const password = (passEl && passEl.value || '');
      if (!username || !password) return;
      if (btnEl) { btnEl.disabled = true; btnEl.textContent = '인증 중...'; }
      try {
        const res = await fetch('/wp-json/bareun/v1/auth/master-login?_t=' + Date.now(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (data && data.ok && data.token) {
          setBareunQnaToken(data.token);
          qnaIsMaster = true;
          isQnaMasterLoginOpen = false;
          isQnaComposerOpen = false;
          qnaWriteFeedback = '👑 원장실 마스터 로그인 완료! 모든 비밀글 원문과 작성자 연락처가 열렸습니다.';
          await loadQnaForPart('all');
          renderPopupPanel();
        } else {
          alert((data && data.message) || '마스터 계정 정보를 다시 확인해 주세요.');
          if (btnEl) { btnEl.disabled = false; btnEl.textContent = '마스터 로그인'; }
        }
      } catch (e) {
        alert('마스터 인증 통신 중 오류가 발생했습니다.');
        if (btnEl) { btnEl.disabled = false; btnEl.textContent = '마스터 로그인'; }
      }
    };

    window.logoutQnaMaster = async function() {
      setBareunQnaToken('');
      qnaIsMaster = false;
      qnaReplyOpenId = null;
      qnaStatusFilter = 'all';
      qnaWriteFeedback = '마스터 모드에서 안전하게 로그아웃되었습니다.';
      await loadQnaForPart('all');
      renderPopupPanel();
    };

    window.setQnaStatusFilter = function(st) {
      qnaStatusFilter = st || 'all';
      renderPopupPanel();
    };

    window.toggleQnaMasterReply = function(qId) {
      qnaReplyOpenId = (qnaReplyOpenId === qId) ? null : qId;
      renderPopupPanel();
      if (qnaReplyOpenId === qId) {
        const ta = document.getElementById('qna-master-reply-' + qId);
        if (ta) ta.focus();
      }
    };

    window.cacheQnaReplyDraft = function(qId, val) {
      qnaReplyDrafts[qId] = String(val || '');
    };

    window.submitQnaMasterReply = async function(ev, qId) {
      ev.preventDefault();
      const ta = document.getElementById('qna-master-reply-' + qId);
      const btn = document.getElementById('qna-reply-submit-' + qId);
      const reply = (ta && ta.value || '').trim();
      if (!reply) return;
      if (btn) { btn.disabled = true; btn.textContent = '답변 저장 · 알림 발송 중...'; }
      try {
        const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
        const tok = getBareunQnaToken();
        if (tok) headers['X-Bareun-Token'] = tok;
        const res = await fetch('/wp-json/bareun/v1/qna/reply?_t=' + Date.now(), {
          method: 'POST',
          headers,
          credentials: 'same-origin',
          body: JSON.stringify({ id: qId, reply })
        });
        const data = await res.json();
        if (data && data.ok) {
          delete qnaReplyDrafts[qId];
          qnaReplyOpenId = null;
          qnaWriteFeedback = '✅ ' + (data.message || '1:1 답변이 저장되었으며 이메일·카카오톡 알림이 발송되었습니다.');
          await loadQnaForPart('all');
          renderPopupPanel();
        } else {
          alert((data && data.message) || '답변 저장 중 오류가 발생했습니다.');
          if (btn) { btn.disabled = false; btn.textContent = '답변 저장 및 알림 발송 →'; }
        }
      } catch (e) {
        alert('네트워크 통신 중 오류가 발생했습니다.');
        if (btn) { btn.disabled = false; btn.textContent = '답변 저장 및 알림 발송 →'; }
      }
    };

    window.deleteQnaMasterItem = async function(qId) {
      if (!confirm('질문 #' + qId + '을(를) 영구 삭제하시겠습니까?')) return;
      try {
        const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
        const tok = getBareunQnaToken();
        if (tok) headers['X-Bareun-Token'] = tok;
        const res = await fetch('/wp-json/bareun/v1/qna/delete?_t=' + Date.now(), {
          method: 'POST',
          headers,
          credentials: 'same-origin',
          body: JSON.stringify({ id: qId })
        });
        const data = await res.json();
        if (data && data.ok) {
          qnaWriteFeedback = '🗑️ 질문 #' + qId + '이(가) 삭제되었습니다.';
          if (qnaReplyOpenId === qId) qnaReplyOpenId = null;
          await loadQnaForPart('all');
          renderPopupPanel();
        } else {
          alert((data && data.message) || '삭제 권한을 확인해 주세요.');
        }
      } catch (e) {
        alert('삭제 요청 중 오류가 발생했습니다.');
      }
    };

    window.backToArchiveList = function() {
      selectedArchiveNoteId = null;
      renderPopupPanel();
    };

    // 하단 [근육 · 신경 · 관절 · 혈관] 계통 선택 핸들러
    window.selectAnatomySystem = function(sysId, keepRegion) {
      const valid = SYSTEM_TABS.some(s => s.id === sysId);
      if (!valid) return;
      currentSystemMode = sysId;
      if (!keepRegion) currentSystemRegionId = 'all';
      selectedArchiveNoteId = null;
      renderSystemAnatomyPanel();
      if (typeof majorHotspotNodes !== 'undefined' && Array.isArray(majorHotspotNodes)) {
        majorHotspotNodes.forEach(h => h.dom.classList.remove('active'));
      }
      if (currentSystemRegionId === 'all') {
        if (typeof window.flyDonginCameraTo === 'function') {
          window.flyDonginCameraTo([0.0, 2.28, 5.65], [0.0, 2.26, 0.0], true);
        }
      }
      if (typeof window.syncDonginAnatomy === 'function') {
        window.syncDonginAnatomy();
      }
    };

    // 머리~발가락 12개 부위 선택 핸들러 (3D 카메라 이동 + 골드 포커스 하이라이트)
    window.selectSystemRegion = function(regId, shouldFly) {
      if (!currentSystemMode) return;
      currentSystemRegionId = regId || 'all';
      renderSystemAnatomyPanel();
      if (shouldFly && typeof window.flyDonginCameraTo === 'function') {
        if (currentSystemRegionId === 'all') {
          window.flyDonginCameraTo([0.0, 2.28, 5.65], [0.0, 2.26, 0.0], true);
        } else {
          const reg = ANATOMY_REGIONS.find(r => r.id === currentSystemRegionId);
          if (reg) {
            window.flyDonginCameraTo(reg.camPos, reg.camTarget, false);
          }
        }
      }
      if (typeof window.syncDonginAnatomy === 'function') {
        window.syncDonginAnatomy();
      }
    };

    let isMotionFocusing = false;
    let motionLinkTimer = null;
    const motionBannerEl = document.getElementById('motion-link-banner');
    if (window.self !== window.top) {
      document.body.classList.add('in-sample-frame');
    }

    function showMotionLinkBanner(text) {
      if (!motionBannerEl) return;
      motionBannerEl.textContent = text;
      motionBannerEl.classList.add('show');
      document.body.classList.add('motion-banner-open');
    }
    function hideMotionLinkBanner() {
      if (!motionBannerEl) return;
      motionBannerEl.classList.remove('show');
      document.body.classList.remove('motion-banner-open');
    }

    window.closeInfoPopup = function() {
      if (motionLinkTimer) {
        clearTimeout(motionLinkTimer);
        motionLinkTimer = null;
      }
      isMotionFocusing = false;
      hideMotionLinkBanner();
      selectedArchiveNoteId = null;
      if (popupDrawer) popupDrawer.classList.remove('detail-expanded');
      renderIdleState();
      if (typeof window.resetDonginView === 'function') {
        window.resetDonginView();
      }
      if (typeof majorHotspotNodes !== 'undefined' && Array.isArray(majorHotspotNodes)) {
        majorHotspotNodes.forEach(h => h.dom.classList.remove('active'));
      }
    };

    async function syncLiveServerNotes() {
      try {
        const res = await fetch('/wp-json/bareun/v1/body-notes', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.ok) {
          if (data.todayKst) todayKst = data.todayKst;
          if (data.nextUpdateKst) nextUpdateKst = data.nextUpdateKst;
          if (data.noteViews && typeof data.noteViews === 'object') {
            Object.entries(data.noteViews).forEach(([k, v]) => {
              const lk = String(k || '').toLowerCase();
              noteViewsMap[lk] = Math.max(Number(noteViewsMap[lk]) || 0, Number(v) || 0);
            });
          }
          if (Array.isArray(data.notes) && data.notes.length > 0) {
            dynamicNotes = data.notes;
          }
          if (isPopupOpen) {
            if (currentSystemMode) renderSystemAnatomyPanel();
            else renderPopupPanel();
          } else if (!isMotionFocusing) {
            renderIdleState();
          }
        }
      } catch (e) {}
    }

    if (earlyParams.get('system')) {
      currentSystemMode = earlyParams.get('system');
      renderSystemAnatomyPanel();
    } else if (earlyParams.get('note') || earlyParams.get('studioPreview') === '1') {
      renderPopupPanel();
    } else {
      renderIdleState();
    }
    syncLiveServerNotes();

    setTimeout(() => {
      if (loaderOverlay) loaderOverlay.classList.add('hidden');
    }, 2400);

${WEBGL_PART_A}

    // 풀스크린 전 해상도(모바일 세로 풀스크린 포함)에서 머리끝~발끝 3D 모션이 꽉 차게 들어오도록 시야각·오프셋 제어
    camera.setFocalLength = function() {
      const w = Math.max(300, stageEl ? (stageEl.clientWidth || window.innerWidth) : window.innerWidth);
      const h = Math.max(300, stageEl ? (stageEl.clientHeight || window.innerHeight) : window.innerHeight);
      const aspect = w / Math.max(1, h);
      this.aspect = aspect;

      if (w <= 960) {
        // 모바일 세로형: 3D 인체모형이 화면 중앙을 크고 역동적으로 꽉 채우도록 정밀 계산된 vFOV
        const tanHalfV = Math.max(0.515, 0.205 / Math.max(0.40, aspect));
        this.fov = Math.min(62, (Math.atan(tanHalfV) * 2 * 180) / Math.PI);
        if (isPopupOpen) {
          // 건강글 시트가 올라왔을 때 상단 열린 3D 창 중앙에 확대된 부위가 선명하게 위치하도록 상향 오프셋
          this.setViewOffset(w, h, 0, Math.round(h * 0.25), w, h);
        } else {
          // 풀스크린 3D 감상 모드: 하단 칩 도크 위로 발끝까지 시원하게 보이도록 미세 상향 오프셋
          this.setViewOffset(w, h, 0, Math.round(h * 0.045), w, h);
        }
      } else {
        this.fov = aspect < 0.65 ? Math.min(64, 54 * (0.65 / Math.max(0.42, aspect)) * 0.90) : 54;
        if (isPopupOpen) {
          let shiftRatio = 0.19;
          if (!currentSystemMode) {
            const d = getPopupDesign(getMenuMeta(currentPartId));
            if (d.widthMode === 'compact') shiftRatio = 0.16;
            else if (d.widthMode === 'wide') shiftRatio = 0.22;
            else if (d.widthMode === 'ultrawide') shiftRatio = 0.25;
          }
          this.setViewOffset(w, h, Math.round(w * shiftRatio), 0, w, h);
        } else {
          this.clearViewOffset();
        }
      }
      this.updateProjectionMatrix();
    };

    applyCameraFraming = function() {
      if (!camera) return;
      camera.setFocalLength(38);
    };

    window.selectBodyPart = function(partId, shouldFlyCamera = true, options = {}) {
      if (motionLinkTimer) {
        clearTimeout(motionLinkTimer);
        motionLinkTimer = null;
      }
      currentSystemMode = null;
      currentSystemRegionId = 'all';
      syncBottomSystemButtons();
      const menuMeta = getMenuMeta(partId);
      currentPartId = menuMeta ? menuMeta.id : partId;
      currentMenuTab = 0;
      archiveScope = 'part';
      selectedArchiveNoteId = null;

      if (menuMeta && menuMeta.autoGender === 'female') {
        window.setDonginGender('female');
      } else if (menuMeta && menuMeta.autoGender === 'male') {
        window.setDonginGender('male');
      }

      if (shouldFlyCamera && menuMeta && Array.isArray(menuMeta.camPos) && Array.isArray(menuMeta.camTarget)) {
        isOverviewCamera = Boolean(menuMeta.isOverview);
        camGoalPos.set(menuMeta.camPos[0], menuMeta.camPos[1], menuMeta.camPos[2]);
        camGoalTarget.set(menuMeta.camTarget[0], menuMeta.camTarget[1], menuMeta.camTarget[2]);
        isCameraFlying = true;
      }

      majorHotspotNodes.forEach(h => {
        h.dom.classList.toggle('active', h.id === currentPartId);
      });
      quickNavButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-part') === currentPartId);
      });

      const instantOpen = Boolean(options && options.instant) || isStudioPreviewMode || !shouldFlyCamera;
      if (instantOpen) {
        isMotionFocusing = false;
        hideMotionLinkBanner();
        renderPopupPanel();
        updateAnatomyHighlight();
        return;
      }

      // 1단계: 풀스크린 3D 부위 확대 모션 & 내부 장기/척추 X-Ray 골드 포커스 연출 후 → 2단계: 건강글 시트 슬라이드업 연계
      isPopupOpen = false;
      isMotionFocusing = true;
      document.body.classList.remove('popup-open-mode');
      if (popupDrawer) {
        popupDrawer.classList.remove('open', 'detail-expanded');
      }
      const pLabel = (menuMeta && (menuMeta.partLabel || menuMeta.shortLabel)) || '선택 부위';
      showMotionLinkBanner('✨ [' + pLabel + '] 3D 모션 포커스 · 건강 글로 이동합니다');
      applyCameraFraming();
      updateAnatomyHighlight();

      motionLinkTimer = setTimeout(() => {
        motionLinkTimer = null;
        isMotionFocusing = false;
        hideMotionLinkBanner();
        renderPopupPanel();
        if (popupDrawer) popupDrawer.scrollTop = 0;
        updateAnatomyHighlight();
      }, 480);
    };

${WEBGL_PART_B}

    // Live Preview Bridge for Unified Custom Studio (detail-pages-editor.html & clinic-menu-editor.html)
    window.addEventListener('message', (ev) => {
      const msg = ev && ev.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'BAREUN_PREVIEW_SELECT_PART' && msg.partId) {
        window.selectBodyPart(msg.partId, true);
      } else if (msg.type === 'BAREUN_PREVIEW_RESET') {
        window.closeInfoPopup();
      } else if (msg.type === 'SYNC_HEALTH_NOTE_PREVIEW') {
        isStudioPreviewMode = true;
        if (msg.healthNotesConfig) {
          applyLiveHealthNotesConfig(msg.healthNotesConfig);
        }
        const targetPart = msg.partId || currentPartId || 'knee';
        const targetNote = msg.noteId || '';
        if (targetNote) {
          explicitRequestedNoteId = targetNote;
          if (typeof msg.detailExpanded === 'boolean') {
            expandedDetailNoteIds[targetNote] = msg.detailExpanded;
          }
        }
        if (targetPart !== currentPartId || !isPopupOpen) {
          window.selectBodyPart(targetPart, Boolean(msg.flyCamera), { instant: true });
        }
        if (targetNote) {
          const pNotes = getPublishedNotes(targetPart);
          if (pNotes[0] && pNotes[0].id === targetNote) {
            currentMenuTab = 0;
            selectedArchiveNoteId = null;
          } else {
            currentMenuTab = 2;
            selectedArchiveNoteId = targetNote;
          }
        }
        const prevScroll = popupDrawer ? popupDrawer.scrollTop : 0;
        renderPopupPanel();
        if (popupDrawer && !msg.resetScroll) popupDrawer.scrollTop = prevScroll;
      }
    });

    const urlSys = earlyParams.get('system');
    const urlPart = earlyParams.get('part');
    const urlNote = earlyParams.get('note');
    const urlDetail = earlyParams.get('detail');
    const urlStudioPreview = earlyParams.get('studioPreview');
    const urlTab = earlyParams.get('tab');
    const urlQnaId = earlyParams.get('qnaId');
    if (urlStudioPreview === '1') {
      isStudioPreviewMode = true;
    }
    if (urlNote) {
      explicitRequestedNoteId = urlNote;
    }
    if (urlSys && SYSTEM_TABS.some(s => s.id === urlSys)) {
      window.selectAnatomySystem(urlSys);
    } else if (urlTab === 'qna' || urlQnaId) {
      if (urlPart && urlPart !== 'all') {
        const menuMeta = getMenuMeta(urlPart);
        currentPartId = menuMeta ? menuMeta.id : urlPart;
      }
      currentMenuTab = 1;
      isQnaComposerOpen = !urlQnaId;
      renderPopupPanel();
    } else if (urlPart || urlNote) {
      const targetPart = urlPart || (urlNote ? String(urlNote).split('-')[0] : 'knee');
      const pNotes = getPublishedNotes(targetPart);
      const resolvedNoteId = urlNote || (pNotes[0] && pNotes[0].id) || '';
      if (urlDetail === '1' && resolvedNoteId) {
        expandedDetailNoteIds[resolvedNoteId] = true;
      }
      if (urlNote || urlDetail === '1' || isStudioPreviewMode) {
        window.selectBodyPart(targetPart, true, { instant: true });
        if (urlNote && (!pNotes[0] || pNotes[0].id !== urlNote)) {
          currentMenuTab = 2;
          selectedArchiveNoteId = urlNote;
        }
        renderPopupPanel();
      } else {
        window.selectBodyPart(targetPart, true);
      }
    } else {
      window.resetDonginView();
      majorHotspotNodes.forEach(h => h.dom.classList.remove('active'));
    }
    window.addEventListener('resize', applyCameraFraming);
    applyCameraFraming();
    animate();
  })();
  </script>
  <script src="visit-tracker.js"></script>
  ${BE_VISUAL_OV.bodyHtml || ''}
</body>
</html>`;
}

const outPath = path.join(__dirname, 'body-explorer.html');
const html = buildBodyExplorerHtml();
fs.writeFileSync(outPath, html, 'utf8');
console.log('✅ Generated Fullscreen 3D Body Explorer (Custom Title/Layout/Structure/Color Popup + 4-System Motions v5.8):', outPath, '(' + html.length + ' bytes)');
