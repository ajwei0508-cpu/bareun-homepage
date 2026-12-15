/**
 * ============================================================================
 * 바른한의원 대전본점 — 실시간 신규 Q&A / 빠른예약 문자 감시자 (5분 주기)
 * ============================================================================
 * 100% 비동결 독립 워처 (동결 10종 파일 0줄 수정)
 *
 * 사용법:
 *   node qna-alert-watcher.js            -> 미답변 신규 접수 감지 시 원장님(010-5631-1275) 즉시 SMS/LMS 발송
 *   node qna-alert-watcher.js --dry-run  -> 미발송 · 상태파일 미변경 미리보기
 *   node qna-alert-watcher.js --seed     -> 현재 미답변 ID만 상태파일에 기준선 등록 (문자 미발송)
 *   node qna-alert-watcher.js --json     -> 기계 판독용 JSON 요약 출력
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const DIR = __dirname;
const CREDS_PATH = path.join(DIR, 'wp-reporter-creds.json');
const SOLAPI_PATH = path.join(DIR, 'solapi-keys.json');
const STATE_PATH = path.join(DIR, 'qna-watcher-state.json');

const PART_LABELS = {
  prostate: '전립선·배뇨',
  hairloss: '탈모',
  'hairloss-male': '남성탈모',
  'hairloss-female': '여성탈모',
  'hairloss-alopecia': '원형탈모',
  'hairloss-seborrheic': '지루성두피',
  chuna: '추나·척추',
  'chuna-yakchim': '추나·약침',
  'ultrasound-yakchim': '초음파·약침',
  lumbar: '허리·요통',
  cervical: '목·경추',
  knee: '무릎·관절',
  gongjindan: '공진단·보약',
  growth: '성장클리닉',
  'diet-zero': '다이어트',
  diet: '다이어트',
  infertility: '난임·여성',
  uterus: '여성·자궁',
  'cold-hands-feet': '수족냉증',
  'traffic-accident': '교통사고',
  'headache-dizziness': '두통·어지럼',
  syncope: '두통·어지럼',
  'gastritis-reflux': '위장·역류성식도염',
  digest: '위장·소화',
  gut: '장·과민성',
  rhinitis: '비염·호흡기',
  'tmj-asymmetry': '턱관절·안면비대칭',
  'hifu-lifting': '리프팅·피부',
  director: '대표원장 1:1 상담',
  general: '일반 상담'
};

function loadJsonSafe(filePath, fallback = {}) {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      if (raw && raw.trim()) return JSON.parse(raw);
    }
  } catch (e) {}
  return fallback;
}

function normalizeIds(ids) {
  if (!Array.isArray(ids)) return [];
  return Array.from(
    new Set(
      ids
        .map((v) => Number(v))
        .filter((n) => Number.isInteger(n) && n > 0)
    )
  )
    .sort((a, b) => a - b)
    .slice(-1000);
}

function loadState() {
  const raw = loadJsonSafe(STATE_PATH, null);
  if (!raw || typeof raw !== 'object') {
    return {
      notifiedIds: [],
      lastCheckedAt: null,
      lastDispatchedAt: null,
      lastError: null
    };
  }
  return {
    notifiedIds: normalizeIds(raw.notifiedIds),
    lastCheckedAt: typeof raw.lastCheckedAt === 'string' ? raw.lastCheckedAt : null,
    lastDispatchedAt: typeof raw.lastDispatchedAt === 'string' ? raw.lastDispatchedAt : null,
    lastError: typeof raw.lastError === 'string' ? raw.lastError : null
  };
}

function writeStateAtomic(state) {
  const payload = JSON.stringify(
    {
      notifiedIds: normalizeIds(state.notifiedIds),
      lastCheckedAt: state.lastCheckedAt || new Date().toISOString(),
      lastDispatchedAt: state.lastDispatchedAt || null,
      lastError: state.lastError || null
    },
    null,
    2
  ) + '\n';

  const tmpPath = `${STATE_PATH}.tmp.${process.pid}.${Date.now()}`;
  fs.writeFileSync(tmpPath, payload, 'utf8');
  try {
    fs.renameSync(tmpPath, STATE_PATH);
  } catch (err) {
    try {
      fs.writeFileSync(STATE_PATH, payload, 'utf8');
    } finally {
      try {
        if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
      } catch (e) {}
    }
  }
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
      const bodyStr = opts.body
        ? typeof opts.body === 'string'
          ? opts.body
          : JSON.stringify(opts.body)
        : '';
      const headers = Object.assign(
        {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          Accept: 'application/json, text/plain, */*'
        },
        opts.headers || {}
      );
      if (bodyStr && !headers['Content-Length']) {
        headers['Content-Length'] = Buffer.byteLength(bodyStr, 'utf8');
      }
      const req = https.request(
        {
          hostname: u.hostname,
          port: u.port || 443,
          path: u.pathname + u.search,
          method: opts.method || 'GET',
          headers,
          timeout: opts.timeoutMs || 15000
        },
        (res) => {
          const chunks = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () => {
            const text = Buffer.concat(chunks).toString('utf8');
            let json = null;
            try {
              json = JSON.parse(text);
            } catch (e) {}
            resolve({
              ok: res.statusCode >= 200 && res.statusCode < 400,
              status: res.statusCode || 0,
              ms: Date.now() - t0,
              headers: res.headers,
              text,
              json
            });
          });
        }
      );
      req.on('timeout', () => {
        req.destroy();
        resolve({
          ok: false,
          status: 0,
          ms: Date.now() - t0,
          headers: {},
          text: '',
          json: null,
          error: 'TIMEOUT'
        });
      });
      req.on('error', (err) => {
        resolve({
          ok: false,
          status: 0,
          ms: Date.now() - t0,
          headers: {},
          text: '',
          json: null,
          error: err.message
        });
      });
      if (bodyStr) req.write(bodyStr, 'utf8');
      req.end();
    } catch (err) {
      resolve({
        ok: false,
        status: 0,
        ms: Date.now() - t0,
        headers: {},
        text: '',
        json: null,
        error: err.message
      });
    }
  });
}

function getSolapiConfig() {
  const cfg = loadJsonSafe(SOLAPI_PATH, {});
  const apiKey = process.env.SOLAPI_API_KEY || cfg.apiKey || '';
  const apiSecret = process.env.SOLAPI_API_SECRET || cfg.apiSecret || '';
  const sender = String(process.env.SOLAPI_SENDER || cfg.sender || '01056311275').replace(
    /[^0-9]/g,
    ''
  );
  const to = String(
    process.env.SOLAPI_DOCTOR_PHONE || cfg.doctorPhone || '01056311275'
  ).replace(/[^0-9]/g, '');
  return { apiKey, apiSecret, sender, to };
}

function formatQnaAlertPayload(item, origin) {
  const rawTitle = String(item.title || '').replace(/\s+/g, ' ').trim();
  const isQuickReserve = rawTitle.includes('[빠른예약/상담]');
  const badge = isQuickReserve ? '[빠른예약/상담]' : '[1:1 신규질문]';
  const detail = item.memberDetail && typeof item.memberDetail === 'object' ? item.memberDetail : {};
  const patientName = String(detail.name || item.maskedAuthor || '미기재').trim() || '미기재';
  const patientPhone = String(detail.phone || '').trim() || '미기재';
  const partId = String(item.partId || 'general').trim() || 'general';
  const partLabel = PART_LABELS[partId] ? `${PART_LABELS[partId]}(${partId})` : partId;
  const titleWithoutBadge = rawTitle.replace(/^\[빠른예약\/상담\]\s*/, '').trim();
  const titleSnippet = (titleWithoutBadge || rawTitle || '(제목 없음)').slice(0, 56);
  const cleanOrigin = String(origin || 'https://www.bareunhaniwon.com').replace(/\/+$/, '');
  const link = `${cleanOrigin}/body-explorer/?tab=qna&qnaId=${item.id}`;
  const createdAt = String(item.createdAt || detail.createdAt || kstNowString()).slice(0, 16);

  const lines = [
    `[바른한의원] ${badge}`,
    `성함: ${patientName}`,
    `연락처: ${patientPhone}`,
    `진료분야: ${partLabel}`,
    `제목: ${titleSnippet}`,
    `접수: ${createdAt}`,
    `확인: ${link}`
  ];
  const text = lines.join('\n');
  const subject = `[바른한의원] ${badge} ${patientName}`.slice(0, 40);
  const byteLength = Buffer.byteLength(text, 'utf8');
  const type = byteLength > 88 ? 'LMS' : 'SMS';

  return {
    id: Number(item.id),
    badge,
    patientName,
    patientPhone,
    partId,
    partLabel,
    titleSnippet,
    link,
    type,
    byteLength,
    subject,
    text
  };
}

async function sendSolapiMessage({ text, subject, type }, solapiCfg) {
  const { apiKey, apiSecret, sender, to } = solapiCfg || getSolapiConfig();
  if (!apiKey || !apiSecret) {
    return {
      ok: false,
      status: 0,
      error: 'solapi-keys.json 또는 SOLAPI 환경변수가 설정되지 않았습니다.'
    };
  }
  if (!sender || !to) {
    return {
      ok: false,
      status: 0,
      error: '발신번호(sender) 또는 수신번호(doctorPhone)가 비어 있습니다.'
    };
  }

  const date = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const salt = crypto.randomBytes(16).toString('hex');
  const signature = crypto.createHmac('sha256', apiSecret).update(date + salt).digest('hex');
  const authHeader = `HMAC-SHA256 apiKey=${apiKey}, date=${date}, salt=${salt}, signature=${signature}`;

  const msgType = type || (Buffer.byteLength(text, 'utf8') > 88 ? 'LMS' : 'SMS');
  const message = {
    to,
    from: sender,
    text,
    type: msgType
  };
  if (msgType === 'LMS' && subject) {
    message.subject = String(subject).slice(0, 40);
  }

  const res = await httpsRequest('https://api.solapi.com/messages/v4/send', {
    method: 'POST',
    headers: {
      Authorization: authHeader,
      'Content-Type': 'application/json; charset=utf-8'
    },
    body: { message },
    timeoutMs: 15000
  });

  const hasErrorPayload = Boolean(res.json && res.json.errorCode);
  const isSuccess = Boolean(res.ok && res.status >= 200 && res.status < 300 && !hasErrorPayload);

  return {
    ok: isSuccess,
    status: res.status,
    type: msgType,
    to,
    from: sender,
    groupId: (res.json && (res.json.groupId || res.json.messageId)) || '',
    error: isSuccess
      ? null
      : (res.json && (res.json.errorMessage || res.json.message)) ||
        res.error ||
        `HTTP ${res.status}`,
    response: res.json || res.text.slice(0, 300)
  };
}

async function runWatcher(options = {}) {
  const dryRun = Boolean(options.dryRun);
  const seed = Boolean(options.seed);
  const mode = dryRun ? 'dry-run' : seed ? 'seed' : 'watch';
  const nowIso = new Date().toISOString();

  const creds = loadJsonSafe(CREDS_PATH, {});
  const ORIGIN = String(
    process.env.BAREUN_LIVE_ORIGIN || creds.liveOrigin || 'https://www.bareunhaniwon.com'
  ).replace(/\/+$/, '');
  const username = process.env.BAREUN_WP_USER || creds.username || '';
  const password = process.env.BAREUN_WP_PASS || creds.password || '';
  const solapiCfg = getSolapiConfig();

  const stateBefore = loadState();
  const stateExistsBefore = fs.existsSync(STATE_PATH);
  const notifiedSet = new Set(stateBefore.notifiedIds);

  const result = {
    ok: true,
    mode,
    checkedAt: nowIso,
    checkedAtKst: kstNowString(),
    origin: ORIGIN,
    statePath: STATE_PATH,
    stateFileExists: stateExistsBefore,
    totalQnaCount: 0,
    waitingCount: 0,
    alreadyNotifiedCount: 0,
    unnotifiedCount: 0,
    dispatched: [],
    wouldDispatch: [],
    seededIds: [],
    errors: []
  };

  if (!username || !password) {
    const errMsg = 'wp-reporter-creds.json 또는 BAREUN_WP_USER/PASS가 설정되지 않았습니다.';
    result.ok = false;
    result.errors.push(errMsg);
    if (!dryRun) {
      stateBefore.lastCheckedAt = nowIso;
      stateBefore.lastError = errMsg;
      writeStateAtomic(stateBefore);
      result.stateFileExists = true;
    }
    return result;
  }

  const loginRes = await httpsRequest(`${ORIGIN}/wp-json/bareun/v1/auth/master-login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: { username, password },
    timeoutMs: 15000
  });

  if (!loginRes.ok || !loginRes.json || !loginRes.json.token) {
    const errMsg = `마스터 로그인 실패 (HTTP ${loginRes.status}${loginRes.error ? ': ' + loginRes.error : ''})`;
    result.ok = false;
    result.errors.push(errMsg);
    if (!dryRun) {
      stateBefore.lastCheckedAt = nowIso;
      stateBefore.lastError = errMsg;
      writeStateAtomic(stateBefore);
      result.stateFileExists = true;
    }
    return result;
  }

  const token = loginRes.json.token;
  const qnaRes = await httpsRequest(`${ORIGIN}/wp-json/bareun/v1/qna?part=all`, {
    method: 'GET',
    headers: { 'X-Bareun-Token': token },
    timeoutMs: 15000
  });

  if (!qnaRes.ok || !qnaRes.json || !qnaRes.json.ok || !Array.isArray(qnaRes.json.items)) {
    const errMsg = `Q&A 조회 실패 (HTTP ${qnaRes.status}${qnaRes.error ? ': ' + qnaRes.error : ''})`;
    result.ok = false;
    result.errors.push(errMsg);
    if (!dryRun) {
      stateBefore.lastCheckedAt = nowIso;
      stateBefore.lastError = errMsg;
      writeStateAtomic(stateBefore);
      result.stateFileExists = true;
    }
    return result;
  }

  if (!qnaRes.json.isMaster) {
    const errMsg = 'Q&A API 응답이 마스터 권한(isMaster: true)이 아닙니다.';
    result.ok = false;
    result.errors.push(errMsg);
    if (!dryRun) {
      stateBefore.lastCheckedAt = nowIso;
      stateBefore.lastError = errMsg;
      writeStateAtomic(stateBefore);
      result.stateFileExists = true;
    }
    return result;
  }

  const allItems = qnaRes.json.items;
  const waitingItems = allItems
    .filter((item) => item && item.status !== 'answered' && Number.isInteger(Number(item.id)))
    .sort((a, b) => Number(a.id) - Number(b.id));

  const unnotifiedItems = waitingItems.filter((item) => !notifiedSet.has(Number(item.id)));

  result.totalQnaCount = allItems.length;
  result.waitingCount = waitingItems.length;
  result.unnotifiedCount = unnotifiedItems.length;
  result.alreadyNotifiedCount = waitingItems.length - unnotifiedItems.length;

  if (dryRun) {
    for (const item of unnotifiedItems) {
      const payload = formatQnaAlertPayload(item, ORIGIN);
      result.wouldDispatch.push({
        id: payload.id,
        badge: payload.badge,
        type: payload.type,
        byteLength: payload.byteLength,
        to: solapiCfg.to,
        from: solapiCfg.sender,
        subject: payload.subject,
        text: payload.text,
        link: payload.link
      });
    }
    return result;
  }

  if (seed) {
    for (const item of unnotifiedItems) {
      const id = Number(item.id);
      notifiedSet.add(id);
      result.seededIds.push(id);
    }
    const nextState = {
      notifiedIds: Array.from(notifiedSet),
      lastCheckedAt: nowIso,
      lastDispatchedAt: stateBefore.lastDispatchedAt,
      lastError: null
    };
    writeStateAtomic(nextState);
    result.stateFileExists = true;
    return result;
  }

  const workingState = {
    notifiedIds: Array.from(notifiedSet),
    lastCheckedAt: nowIso,
    lastDispatchedAt: stateBefore.lastDispatchedAt,
    lastError: null
  };

  for (const item of unnotifiedItems) {
    const payload = formatQnaAlertPayload(item, ORIGIN);
    const sendRes = await sendSolapiMessage(payload, solapiCfg);
    if (sendRes.ok) {
      notifiedSet.add(payload.id);
      workingState.notifiedIds = Array.from(notifiedSet);
      workingState.lastDispatchedAt = new Date().toISOString();
      workingState.lastError = result.errors.length > 0 ? result.errors.join(' | ') : null;
      writeStateAtomic(workingState);
      result.dispatched.push({
        id: payload.id,
        badge: payload.badge,
        type: sendRes.type,
        to: sendRes.to,
        groupId: sendRes.groupId,
        link: payload.link
      });
    } else {
      const errMsg = `Q&A #${payload.id} Solapi 발송 실패: ${sendRes.error || 'UNKNOWN'}`;
      result.ok = false;
      result.errors.push(errMsg);
      workingState.lastError = result.errors.join(' | ');
    }
  }

  workingState.lastCheckedAt = nowIso;
  workingState.lastError = result.errors.length > 0 ? result.errors.join(' | ') : null;
  writeStateAtomic(workingState);
  result.stateFileExists = true;

  return result;
}

function formatHumanSummary(res) {
  const lines = [
    `[바른한의원 Q&A 실시간 문자 감시자] (${res.mode})`,
    `- 점검 시각: ${res.checkedAtKst} (${res.checkedAt})`,
    `- 대상 서버: ${res.origin}`,
    `- 전체 Q&A: ${res.totalQnaCount}건 · 미답변 대기: ${res.waitingCount}건 · 기발송: ${res.alreadyNotifiedCount}건 · 신규 미발송: ${res.unnotifiedCount}건`
  ];

  if (res.mode === 'dry-run') {
    if (res.wouldDispatch.length === 0) {
      lines.push('- 발송 예정: 0건 (신규 미답변 문의 없음)');
    } else {
      lines.push(`- [DRY-RUN] 발송 예정 ${res.wouldDispatch.length}건 (실제 미발송 · 상태파일 미변경):`);
      for (const item of res.wouldDispatch) {
        lines.push(`  • #${item.id} ${item.badge} [${item.type}/${item.byteLength}B] -> ${item.to}`);
        lines.push(`    ${item.text.replace(/\n/g, ' | ')}`);
      }
    }
  } else if (res.mode === 'seed') {
    lines.push(`- [SEED] 기준선 등록 완료: ${res.seededIds.length}건 (${res.seededIds.join(', ') || '없음'})`);
  } else {
    lines.push(`- 발송 완료: ${res.dispatched.length}건`);
    for (const d of res.dispatched) {
      lines.push(`  • #${d.id} ${d.badge} [${d.type}] -> ${d.to} (groupId=${d.groupId || '-'})`);
    }
  }

  if (res.errors.length > 0) {
    lines.push(`- 오류(${res.errors.length}건): ${res.errors.join(' / ')}`);
  }

  return lines.join('\n');
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const seed = args.includes('--seed');
  const jsonFlag = args.includes('--json');

  if (dryRun && seed) {
    const errObj = { ok: false, error: '--dry-run 과 --seed 는 동시에 사용할 수 없습니다.' };
    if (jsonFlag) console.log(JSON.stringify(errObj, null, 2));
    else console.error(errObj.error);
    process.exit(1);
  }

  const res = await runWatcher({ dryRun, seed });
  if (jsonFlag) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    console.log(formatHumanSummary(res));
  }

  if (!res.ok) {
    process.exit(1);
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error('[QNA-ALERT-WATCHER ERROR]', err);
    process.exit(1);
  });
}

module.exports = {
  runWatcher,
  formatQnaAlertPayload,
  sendSolapiMessage,
  loadState,
  writeStateAtomic,
  normalizeIds
};
