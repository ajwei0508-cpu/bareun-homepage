/**
 * ============================================================================
 * 바른한의원 대전본점 — 건강글 발행 · 노출(SEO/GEO/AI) 자동 점검 & 문자 보고 엔진
 * ============================================================================
 * 100% 읽기 전용 실측 진단 (동결 10종 파일 0줄 수정)
 *
 * 사용법:
 *   node health-seo-reporter.js               -> 실측 점검 + 마크다운/문자 미리보기 (미발송)
 *   node health-seo-reporter.js --send-sms    -> 원장님 휴대폰(010-5631-1275)으로 주간 요약 LMS 발송
 *   node health-seo-reporter.js --alert-only  -> 장애(발행 3일+ 지연 / 미답변 Q&A / 사이트맵 오류) 시에만 즉시 문자 발송
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const DIR = __dirname;
const SOLAPI_PATH = path.join(DIR, 'solapi-keys.json');
const CREDS_PATH = path.join(DIR, 'wp-reporter-creds.json');
const STATE_PATH = path.join(DIR, 'health-seo-report-state.json');
const LATEST_MD_PATH = path.join(DIR, 'health-seo-report-latest.md');
const KOREAN_LEDGER_PATH = path.join(DIR, 'korean-patient-history.json');
const { runAudit, classifyVisitor } = require('./cro-team-audit.js');

function loadJsonSafe(p) {
  try {
    if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) {}
  return {};
}

function kstDateOffsetString(offsetDays = 0) {
  const now = new Date();
  const kst = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 9 * 3600000 + offsetDays * 86400000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${kst.getFullYear()}-${pad(kst.getMonth() + 1)}-${pad(kst.getDate())}`;
}

function mapSlugToKoreanLabel(slug) {
  const s = String(slug || 'home').toLowerCase();
  if (s === 'prostate') return '전립선';
  if (s === 'body-explorer') return '3D인체';
  if (s === 'home') return '메인';
  if (s === 'gongjindan') return '공진단';
  if (s === 'growth') return '키성장';
  if (s === 'chuna' || s === 'chuna-yakchim') return '추나';
  if (s.startsWith('hairloss')) return '탈모';
  if (s.startsWith('diet')) return '다이어트';
  if (s === 'location') return '오시는길';
  if (s === 'director') return '원장소개';
  if (s.startsWith('health-note')) return '건강글';
  return s;
}

function mapPlatformToShortLabel(plat) {
  const p = String(plat || '');
  if (p.includes('네이버 통합검색')) return '네이버검색';
  if (p.includes('네이버 플레이스')) return '플레이스';
  if (p.includes('구글 검색')) return '구글';
  if (p.includes('네이버 앱')) return '네이버앱';
  if (p.includes('카카오톡')) return '카톡';
  if (p.includes('네이버 블로그')) return '블로그';
  if (p.includes('유튜브')) return '유튜브';
  if (p.includes('스레드')) return '스레드';
  if (p.includes('당근')) return '당근';
  if (p.includes('GEO AI')) return 'AI검색';
  if (p.includes('원내 페이지')) return '원내탐색';
  if (p.includes('직접')) return '직접';
  return p.slice(0, 10) || '기타';
}

function updateKoreanPatientLedger(recentLogs, kstTodayStr) {
  const store = loadJsonSafe(KOREAN_LEDGER_PATH);
  const prevEntries = Array.isArray(store.entries) ? store.entries : [];
  const byId = new Map();
  for (const e of prevEntries) {
    if (e && e.id != null) byId.set(String(e.id), e);
  }

  const logsArr = Array.isArray(recentLogs) ? recentLogs : [];
  let humanNowCount = 0;
  for (const log of logsArr) {
    if (classifyVisitor(log) !== 'real_human') continue;
    humanNowCount += 1;
    const idKey = String(log.id || `${log.createdAt || ''}_${log.pageSlug || ''}_${humanNowCount}`);
    const visitDate = String(log.createdAt || '').slice(0, 10) || kstTodayStr;
    const ipHash = crypto.createHash('sha256').update(String(log.clientIp || 'unknown')).digest('hex').slice(0, 12);
    byId.set(idKey, {
      id: Number(log.id) || 0,
      idKey,
      date: visitDate,
      createdAt: String(log.createdAt || ''),
      ipHash,
      deviceType: String(log.deviceType || 'mobile'),
      pageSlug: String(log.pageSlug || 'home'),
      platform: String(log.platform || ''),
      searchKeyword: String(log.searchKeyword || '')
    });
  }

  const cutoff30d = kstDateOffsetString(-29);
  const cutoff7d = kstDateOffsetString(-6);
  const merged = Array.from(byId.values())
    .filter((e) => !e.date || e.date >= cutoff30d)
    .sort((a, b) => (b.id || 0) - (a.id || 0));

  try {
    fs.writeFileSync(KOREAN_LEDGER_PATH, JSON.stringify({
      updatedAt: kstNowString(),
      entries: merged
    }, null, 2), 'utf8');
  } catch (e) {}

  const todayRows = merged.filter((e) => e.date === kstTodayStr);
  const todayUsers = new Set(todayRows.map((e) => e.ipHash)).size;

  const win7Rows = merged.filter((e) => e.date >= cutoff7d);
  const win7Users = new Set(win7Rows.map((e) => e.ipHash)).size;
  const win7Dates = win7Rows.map((e) => e.date).filter(Boolean).sort();
  let coveredDays = 1;
  if (win7Dates.length > 0) {
    const oldestMs = Date.parse(win7Dates[0] + 'T00:00:00Z');
    const todayMs = Date.parse(kstTodayStr + 'T00:00:00Z');
    if (!Number.isNaN(oldestMs) && !Number.isNaN(todayMs)) {
      coveredDays = Math.min(7, Math.max(1, Math.round((todayMs - oldestMs) / 86400000) + 1));
    }
  }

  const mobCnt = win7Rows.filter((e) => e.deviceType !== 'desktop').length;
  const pcCnt = win7Rows.length - mobCnt;
  const mobilePct = win7Rows.length > 0 ? Math.round((mobCnt / win7Rows.length) * 100) : 0;
  const desktopPct = win7Rows.length > 0 ? (100 - mobilePct) : 0;

  const chMap = {};
  const pgMap = {};
  for (const r of win7Rows) {
    const ch = mapPlatformToShortLabel(r.platform);
    const pg = mapSlugToKoreanLabel(r.pageSlug);
    chMap[ch] = (chMap[ch] || 0) + 1;
    pgMap[pg] = (pgMap[pg] || 0) + 1;
  }
  const topChannels = Object.entries(chMap).sort((a, b) => b[1] - a[1]).slice(0, 4)
    .map(([k, v]) => `${k} ${v}`).join(' · ') || '집계 중';
  const topPages = Object.entries(pgMap).sort((a, b) => b[1] - a[1]).slice(0, 4)
    .map(([k, v]) => `${k} ${v}`).join(' · ') || '집계 중';

  return {
    todayViews: todayRows.length,
    todayUsers,
    window7dViews: win7Rows.length,
    window7dUsers: win7Users,
    coveredDays,
    total30dViews: merged.length,
    mobilePct,
    desktopPct,
    topChannels,
    topPages,
    excludedNow: {
      totalRaw: logsArr.length,
      humanNow: humanNowCount,
      excluded: Math.max(0, logsArr.length - humanNowCount)
    }
  };
}

function kstNowString() {
  const now = new Date();
  const kst = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 9 * 3600000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${kst.getFullYear()}-${pad(kst.getMonth() + 1)}-${pad(kst.getDate())} ${pad(kst.getHours())}:${pad(kst.getMinutes())} KST`;
}

function httpsRequest(urlStr, opts = {}) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    try {
      const u = new URL(urlStr);
      const bodyStr = opts.body ? (typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body)) : '';
      const headers = Object.assign({
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/plain, */*'
      }, opts.headers || {});
      if (bodyStr && !headers['Content-Length']) {
        headers['Content-Length'] = Buffer.byteLength(bodyStr, 'utf8');
      }
      const req = https.request({
        hostname: u.hostname,
        port: u.port || 443,
        path: u.pathname + u.search,
        method: opts.method || 'GET',
        headers,
        timeout: opts.timeoutMs || 12000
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
            headers: res.headers,
            text,
            json
          });
        });
      });
      req.on('timeout', () => {
        req.destroy();
        resolve({ ok: false, status: 0, ms: Date.now() - t0, headers: {}, text: '', json: null, error: 'TIMEOUT' });
      });
      req.on('error', (err) => {
        resolve({ ok: false, status: 0, ms: Date.now() - t0, headers: {}, text: '', json: null, error: err.message });
      });
      if (bodyStr) req.write(bodyStr, 'utf8');
      req.end();
    } catch (err) {
      resolve({ ok: false, status: 0, ms: Date.now() - t0, headers: {}, text: '', json: null, error: err.message });
    }
  });
}

async function sendSolapiSms({ text, subject }) {
  const cfg = loadJsonSafe(SOLAPI_PATH);
  const apiKey = process.env.SOLAPI_API_KEY || cfg.apiKey || '';
  const apiSecret = process.env.SOLAPI_API_SECRET || cfg.apiSecret || '';
  const sender = (process.env.SOLAPI_SENDER || cfg.sender || '01056311275').replace(/[^0-9]/g, '');
  const to = (process.env.SOLAPI_DOCTOR_PHONE || cfg.doctorPhone || '01056311275').replace(/[^0-9]/g, '');

  if (!apiKey || !apiSecret) {
    return { ok: false, error: 'solapi-keys.json 또는 SOLAPI 환경변수가 설정되지 않았습니다.' };
  }

  const date = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const salt = crypto.randomBytes(16).toString('hex');
  const signature = crypto.createHmac('sha256', apiSecret).update(date + salt).digest('hex');
  const authHeader = `HMAC-SHA256 apiKey=${apiKey}, date=${date}, salt=${salt}, signature=${signature}`;

  const byteLen = Buffer.byteLength(text, 'utf8');
  const msgObj = {
    to,
    from: sender,
    text,
    type: byteLen > 88 ? 'LMS' : 'SMS'
  };
  if (msgObj.type === 'LMS' && subject) {
    msgObj.subject = subject.slice(0, 40);
  }

  const res = await httpsRequest('https://api.solapi.com/messages/v4/send', {
    method: 'POST',
    headers: {
      'Authorization': authHeader,
      'Content-Type': 'application/json; charset=utf-8'
    },
    body: { message: msgObj },
    timeoutMs: 12000
  });

  return {
    ok: res.ok && res.status >= 200 && res.status < 300,
    status: res.status,
    type: msgObj.type,
    to,
    groupId: (res.json && (res.json.groupId || res.json.messageId)) || '',
    response: res.json || res.text.slice(0, 300)
  };
}

async function collectLiveReport() {
  const creds = loadJsonSafe(CREDS_PATH);
  const ORIGIN = process.env.BAREUN_LIVE_ORIGIN || creds.liveOrigin || 'https://www.bareunhaniwon.com';
  const username = process.env.BAREUN_WP_USER || creds.username || '';
  const password = process.env.BAREUN_WP_PASS || creds.password || '';

  let masterToken = '';
  if (username && password) {
    const loginRes = await httpsRequest(`${ORIGIN}/wp-json/bareun/v1/auth/master-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: { username, password }
    });
    if (loginRes.ok && loginRes.json && loginRes.json.token) {
      masterToken = loginRes.json.token;
    }
  }

  const authHeaders = masterToken ? { 'X-Bareun-Token': masterToken } : {};
  const [postsRes, visitsRes, qnaRes, sitemapRes, llmsRes] = await Promise.all([
    httpsRequest(`${ORIGIN}/wp-json/wp/v2/posts?per_page=10&_fields=id,date,link,title,content`),
    httpsRequest(`${ORIGIN}/wp-json/bareun/v1/visits/master`, { headers: authHeaders }),
    httpsRequest(`${ORIGIN}/wp-json/bareun/v1/qna?part=all`, { headers: authHeaders }),
    httpsRequest(`${ORIGIN}/wp-sitemap-posts-post-1.xml`),
    httpsRequest(`${ORIGIN}/llms.txt`)
  ]);

  const totalPosts = Number((postsRes.headers && postsRes.headers['x-wp-total']) || 0);
  const rawPosts = Array.isArray(postsRes.json) ? postsRes.json : [];
  const forbiddenLawRegex = /(100%\s*완치|무조건\s*완치|부작용\s*전혀\s*없|최고의\s*명의|국내\s*유일\s*완치)/;

  const posts = rawPosts.map((p) => {
    const html = String((p.content && p.content.rendered) || '');
    const plain = html.replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ').trim();
    const title = String((p.title && p.title.rendered) || '')
      .replace(/&#8211;/g, '–').replace(/&#038;/g, '&').replace(/<[^>]+>/g, '').trim();
    return {
      id: p.id,
      date: String(p.date || '').slice(0, 10),
      dateTime: String(p.date || '').slice(0, 16).replace('T', ' '),
      title,
      link: p.link || '',
      charLen: plain.length,
      has042: /042-\d{3,4}-\d{4}/.test(html),
      hasLawRisk: forbiddenLawRegex.test(plain)
    };
  });

  let daysSinceLastPost = null;
  if (posts[0] && posts[0].date) {
    const lastMs = Date.parse(posts[0].date + 'T00:00:00+09:00');
    if (!Number.isNaN(lastMs)) {
      daysSinceLastPost = Math.max(0, Math.floor((Date.now() - lastMs) / 86400000));
    }
  }

  const lawRiskCount = posts.filter((p) => p.hasLawRisk).length;
  const legacy042Count = posts.filter((p) => p.has042).length;
  const sitemapUrlCount = (sitemapRes.text.match(/<loc>/g) || []).length;
  const sitemapOk = sitemapRes.status === 200 && sitemapUrlCount > 0;
  const llmsOk = llmsRes.status === 200 && llmsRes.text.length > 500;

  const mv = (visitsRes.json && visitsRes.json.ok) ? visitsRes.json : {};
  const geoAi = mv.geoAi || {};
  const botStats = geoAi.botStats || {};
  const byBot = Array.isArray(botStats.byBot) ? botStats.byBot : [];
  const findBot = (kw) => {
    const b = byBot.find((x) => String(x.bot || '').toLowerCase().includes(kw));
    return b ? { total: Number(b.total || 0), today: Number(b.todayCount || 0) } : { total: 0, today: 0 };
  };
  const platforms = Array.isArray(mv.platforms) ? mv.platforms : [];
  const findPlatform = (kw) => {
    const p = platforms.find((x) => String(x.platform || '').includes(kw));
    return p ? Number(p.count || 0) : 0;
  };
  const gscKeywords = (mv.searchKeywords && Array.isArray(mv.searchKeywords.gscKeywords)) ? mv.searchKeywords.gscKeywords : [];
  const extStatus = mv.externalConfigStatus || {};

  const qnaItems = (qnaRes.json && Array.isArray(qnaRes.json.items)) ? qnaRes.json.items : [];
  const waitingQnas = qnaItems.filter((q) => q.status !== 'answered');

  const alerts = [];
  if (daysSinceLastPost !== null && daysSinceLastPost > 3) {
    alerts.push(`2일 자동포스팅 ${daysSinceLastPost}일째 미발행 (최신 ${posts[0].date})`);
  }
  if (!sitemapOk) alerts.push(`사이트맵 응답 이상 (HTTP ${sitemapRes.status})`);
  if (!llmsOk) alerts.push(`llms.txt 응답 이상 (HTTP ${llmsRes.status})`);
  if (lawRiskCount > 0) alerts.push(`의료법 주의어 ${lawRiskCount}건 감지`);
  if (legacy042Count > 0) alerts.push(`구 042 번호 ${legacy042Count}건 감지`);
  if (waitingQnas.length > 0) {
    const firstTitle = waitingQnas[0].title || '비밀글';
    alerts.push(`미답변 Q&A ${waitingQnas.length}건 ("${firstTitle.slice(0, 24)}")`);
  }

  const checkedAt = kstNowString();
  const kstTodayStr = kstDateOffsetString(0);
  const koreanStats = updateKoreanPatientLedger(mv.recentLogs, kstTodayStr);

  let cro = null;
  try {
    const croRes = await runAudit();
    if (croRes && croRes.report) cro = croRes.report;
  } catch (e) {}

  const yeti = findBot('yeti');
  const bing = findBot('bingbot');
  const oai = findBot('oai-searchbot');
  const naverSearch = findPlatform('네이버 통합검색');
  const googleSearch = findPlatform('구글 검색');
  const aiHuman = Number(geoAi.totalHumanVisits || 0);
  const topGscLine = gscKeywords.length > 0
    ? gscKeywords.slice(0, 3).map((k) => `${k.keyword}(노출${k.impressions}/순위${k.position})`).join(', ')
    : (extStatus.lastSyncError ? 'GSC 권한 확인 필요' : '집계 대기');

  const latestTitleShort = posts[0] ? posts[0].title.slice(0, 32) : '확인 필요';
  const latestDateShort = posts[0] ? posts[0].date.slice(5).replace('-', '/') : '-';

  const smsSubject = alerts.length > 0
    ? '[바른한의원 긴급 점검 알림]'
    : '[바른한의원 진짜환자·전환 보고]';

  const croScoreStr = cro ? `${cro.scores.total}/100점` : '-';
  const convBlockLines = cro ? [
    `■ 예약·문의 클릭 (전환 ${croScoreStr})`,
    `  └ 카톡 ${cro.funnel.kakaoClicks} · 네이버예약 ${cro.funnel.naverClicks} · 전화 ${cro.funnel.telClicks} · 비급여미공개 ${cro.ux.zeroFeeCount}건`,
    ...(cro.funnel.topConvPages && cro.funnel.topConvPages !== '집계 중' ? [`  └ 기여TOP: ${cro.funnel.topConvPages}`] : [])
  ] : [];

  const smsLines = [
    alerts.length > 0
      ? `[바른한의원 긴급 알림] ${alerts.length}건 확인 필요`
      : `[바른한의원 진짜환자·전환 보고]`,
    `기준: ${checkedAt.replace(' KST', '')} (내부집계·봇/원내제외)`,
    `■ 진짜 한국 환자`,
    `  └ 오늘: ${koreanStats.todayUsers}명 (${koreanStats.todayViews}회) · 최근 ${koreanStats.coveredDays}일 누적: ${koreanStats.window7dUsers}명 (${koreanStats.window7dViews}회)`,
    `  └ 기기: 모바일 ${koreanStats.mobilePct}% · PC ${koreanStats.desktopPct}%`,
    `  └ 유입: ${koreanStats.topChannels}`,
    `  └ 관심진료: ${koreanStats.topPages}`,
    ...convBlockLines,
    `■ 건강글·검색: 총 ${totalPosts || posts.length}편 (최근 ${latestDateShort} · ${daysSinceLastPost ?? '-'}일전)`,
    `  └ ${latestTitleShort}`,
    `  └ 네이버Yeti ${yeti.total} · ChatGPT ${oai.total} · 미답변Q&A ${waitingQnas.length}건`,
    ...(alerts.length > 0 ? [`⚠️ 확인: ${alerts.join(' / ')}`] : []),
    `▶ 확인: https://www.bareunhaniwon.com/body-explorer/?tab=qna`
  ];
  const smsText = smsLines.join('\n');

  const croMdLines = cro ? [
    `- **CRO 전환 건강도**: **${cro.scores.total}/100점** (기술 ${cro.scores.tech} · 모바일 ${cro.scores.mobile} · UX ${cro.scores.ux} · 트래픽질 ${cro.scores.traffic})`,
    `- **진짜 한국인 유입 분리(원시 80건 중)**: 실제 한국인 **${koreanStats.excludedNow.humanNow}건** / 제외(봇·원내IP) **${koreanStats.excludedNow.excluded}건**`,
    `- **순수 한국 환자 누적장부**: 오늘 **${koreanStats.todayUsers}명(${koreanStats.todayViews}회)** · 최근 ${koreanStats.coveredDays}일 **${koreanStats.window7dUsers}명(${koreanStats.window7dViews}회)** · 유입(${koreanStats.topChannels}) · 관심(${koreanStats.topPages})`,
    `- **7일 UTM 전환 귀속**: ${cro.funnel.hasUtmBridge ? '✅ 가동 중' : '점검 필요'} · 기여 페이지: ${cro.funnel.topConvPages || '-'} · 기여 채널: ${cro.funnel.topConvPlatforms || '-'}`
  ] : [];

  const markdown = [
    `# 📰 바른한의원 대전본점 — 건강글 발행 · 노출 · 전환(CRO) 자동 리포트`,
    `- **점검 시각**: ${checkedAt}`,
    `- **종합 상태**: ${alerts.length === 0 ? '✅ 전 항목 정상 가동' : `🚨 주의/경보 ${alerts.length}건 (${alerts.join(' / ')})`}`,
    `- **누적 건강글**: **${totalPosts}편** (사이트맵 ${sitemapUrlCount}개 · llms.txt ${llmsRes.status})`,
    `- **최신 발행**: ${posts[0] ? `${posts[0].dateTime} — ${posts[0].title} (${daysSinceLastPost}일 전)` : '없음'}`,
    `- **실서버 유입**: 오늘 ${mv.todayPv || 0} PV (${mv.todayUv || 0} UV) · 최근 7일 ${mv.weekPv || 0} PV · 최근 30일 ${mv.monthPv || 0} PV`,
    `- **검색·AI 유입**: 네이버 ${naverSearch} · 구글 ${googleSearch} · GEO AI ${aiHuman}`,
    `- **검색·AI 봇 스캔**: 누적 ${botStats.totalHits || 0}회 (오늘 +${botStats.todayHits || 0} / Yeti ${yeti.total}, Bing ${bing.total}, OAI ${oai.total})`,
    ...croMdLines,
    `- **GSC 연동**: \`${extStatus.gscSiteUrl || '-'}\` · 상위 키워드: ${topGscLine}`,
    `- **미답변 Q&A**: **${waitingQnas.length}건**`,
    ``,
    `## 최근 건강글 5편`,
    ...posts.slice(0, 5).map((p) => `- [${p.date}] **${p.title}** (${p.charLen}자 · 의료법 ${p.hasLawRisk ? '주의' : '청정'} · 구042 ${p.has042 ? '검출' : '0건'})`),
    ``,
    `## 발송용 문자(LMS) 원문`,
    '```',
    smsText,
    '```'
  ].join('\n');

  try {
    fs.writeFileSync(LATEST_MD_PATH, markdown, 'utf8');
  } catch (e) {}

  return {
    checkedAt,
    totalPosts,
    daysSinceLastPost,
    latestPost: posts[0] || null,
    posts,
    sitemapOk,
    sitemapUrlCount,
    llmsOk,
    lawRiskCount,
    legacy042Count,
    waitingQnas,
    visits: {
      todayPv: Number(mv.todayPv || 0),
      todayUv: Number(mv.todayUv || 0),
      weekPv: Number(mv.weekPv || 0),
      monthPv: Number(mv.monthPv || 0),
      naverSearch,
      googleSearch,
      aiHuman
    },
    bots: {
      totalHits: Number(botStats.totalHits || 0),
      todayHits: Number(botStats.todayHits || 0),
      yeti,
      bing,
      oai
    },
    gsc: {
      siteUrl: extStatus.gscSiteUrl || '',
      keywordCount: gscKeywords.length,
      lastSyncError: extStatus.lastSyncError || '',
      topKeywords: gscKeywords.slice(0, 5)
    },
    alerts,
    koreanStats,
    smsSubject,
    smsText,
    markdown
  };
}

async function main() {
  const sendSmsFlag = process.argv.includes('--send-sms');
  const alertOnlyFlag = process.argv.includes('--alert-only');
  const jsonFlag = process.argv.includes('--json');

  const rep = await collectLiveReport();
  let smsResult = null;

  if (sendSmsFlag) {
    smsResult = await sendSolapiSms({ text: rep.smsText, subject: rep.smsSubject });
  } else if (alertOnlyFlag) {
    if (rep.alerts.length > 0) {
      const state = loadJsonSafe(STATE_PATH);
      const alertKey = rep.alerts.join('|');
      const lastSentAt = Number(state.lastAlertSentAt || 0);
      const sameRecent = state.lastAlertKey === alertKey && (Date.now() - lastSentAt < 12 * 3600 * 1000);
      if (!sameRecent) {
        smsResult = await sendSolapiSms({ text: rep.smsText, subject: rep.smsSubject });
        if (smsResult.ok) {
          fs.writeFileSync(STATE_PATH, JSON.stringify({
            lastAlertKey: alertKey,
            lastAlertSentAt: Date.now(),
            lastAlertAtKst: rep.checkedAt
          }, null, 2), 'utf8');
        }
      } else {
        smsResult = { ok: true, skipped: true, reason: '12시간 내 동일 경보 이미 발송됨' };
      }
    } else {
      smsResult = { ok: true, skipped: true, reason: '이상 없음 (정상 상태 무음 유지)' };
    }
  }

  if (jsonFlag) {
    console.log(JSON.stringify({ ok: true, report: rep, smsResult }, null, 2));
  } else {
    console.log(rep.markdown);
    if (smsResult) {
      console.log('\n--- SMS DISPATCH RESULT ---');
      console.log(JSON.stringify(smsResult, null, 2));
    }
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error('[HEALTH-SEO-REPORTER ERROR]', err);
    process.exit(1);
  });
}

module.exports = { collectLiveReport, sendSolapiSms };
