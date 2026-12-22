'use strict';
/**
 * (주)바른컨설팅 · 바른 메디웹 멀티테넌트 Meta Threads 공식 API 클라이언트
 * - 문서: https://developers.facebook.com/docs/threads
 * - 외부 패키지 의존성 0개 (Node.js 내장 fetch / crypto 전용)
 * - 모든 토큰 저장/연장/발행 전 구독 상태(ACTIVE + threads_auto)를 강제 검증합니다.
 */
const crypto = require('crypto');

const GRAPH_BASE = 'https://graph.threads.net';
const GRAPH_VERSION = 'v1.0';
const THREADS_SCOPES = [
  'threads_basic',
  'threads_content_publish',
  'threads_read_replies',
  'threads_manage_replies',
  'threads_manage_mentions',
  'threads_manage_insights'
];

function isOAuthConfigured(env = process.env) {
  return Boolean(env.THREADS_APP_ID && env.THREADS_APP_SECRET && env.THREADS_REDIRECT_URI);
}

function getStateSecret(env = process.env) {
  return env.B2B_TOKEN_SECRET || env.THREADS_APP_SECRET || '';
}

function toBase64Url(buf) {
  return Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str) {
  const padded = String(str).replace(/-/g, '+').replace(/_/g, '/');
  return Buffer.from(padded + '='.repeat((4 - (padded.length % 4)) % 4), 'base64');
}

function createSignedState(slug, secret) {
  if (!secret) throw new Error('State signing secret is required.');
  const payload = toBase64Url(JSON.stringify({
    slug: String(slug || '').trim().toLowerCase(),
    ts: Date.now(),
    nonce: crypto.randomBytes(8).toString('hex')
  }));
  const sig = toBase64Url(crypto.createHmac('sha256', String(secret)).update(payload).digest());
  return `${payload}.${sig}`;
}

function verifySignedState(state, secret, maxAgeMs = 900000) {
  if (!state || !secret || typeof state !== 'string' || !state.includes('.')) {
    return { valid: false, reason: 'INVALID_FORMAT' };
  }
  const [payload, sig] = state.split('.');
  if (!payload || !sig) return { valid: false, reason: 'INVALID_FORMAT' };
  const expectedSig = toBase64Url(crypto.createHmac('sha256', String(secret)).update(payload).digest());
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false, reason: 'BAD_SIGNATURE' };
  }
  let parsed;
  try {
    parsed = JSON.parse(fromBase64Url(payload).toString('utf8'));
  } catch (_) {
    return { valid: false, reason: 'BAD_PAYLOAD' };
  }
  if (!parsed || !parsed.slug || !parsed.ts) {
    return { valid: false, reason: 'MISSING_FIELDS' };
  }
  if (Date.now() - Number(parsed.ts) > maxAgeMs) {
    return { valid: false, reason: 'EXPIRED' };
  }
  return { valid: true, slug: parsed.slug, ts: parsed.ts };
}

function buildAuthorizeUrl({ slug, env = process.env, stateSecret } = {}) {
  if (!isOAuthConfigured(env)) {
    const err = new Error('THREADS_OAUTH_UNCONFIGURED: THREADS_APP_ID / THREADS_APP_SECRET / THREADS_REDIRECT_URI 환경변수가 필요합니다.');
    err.code = 'THREADS_OAUTH_UNCONFIGURED';
    throw err;
  }
  const secret = stateSecret || getStateSecret(env);
  const state = createSignedState(slug, secret);
  const u = new URL('https://threads.net/oauth/authorize');
  u.searchParams.set('client_id', env.THREADS_APP_ID);
  u.searchParams.set('redirect_uri', env.THREADS_REDIRECT_URI);
  u.searchParams.set('scope', THREADS_SCOPES.join(','));
  u.searchParams.set('response_type', 'code');
  u.searchParams.set('state', state);
  return { authorizeUrl: u.toString(), state, scopes: THREADS_SCOPES };
}

async function graphCall(method, endpoint, params = {}, { versioned = true, fetchImpl = fetch } = {}) {
  const url = new URL(`${GRAPH_BASE}${versioned ? '/' + GRAPH_VERSION : ''}${endpoint}`);
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null));
  const init = { method, signal: AbortSignal.timeout(20000) };
  if (method === 'GET') {
    for (const [k, v] of Object.entries(clean)) url.searchParams.set(k, String(v));
  } else {
    init.body = new URLSearchParams(clean);
  }
  const res = await fetchImpl(url.toString(), init);
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) {
    const e = json.error || {};
    const err = new Error(e.error_user_msg || e.message || `Threads API HTTP ${res.status}`);
    err.status = res.status;
    err.code = e.code;
    throw err;
  }
  return json;
}

async function exchangeCodeForLongLived({ code, env = process.env, fetchImpl = fetch }) {
  if (!isOAuthConfigured(env)) {
    const err = new Error('THREADS_OAUTH_UNCONFIGURED');
    err.code = 'THREADS_OAUTH_UNCONFIGURED';
    throw err;
  }
  const shortRes = await graphCall('POST', '/oauth/access_token', {
    client_id: env.THREADS_APP_ID,
    client_secret: env.THREADS_APP_SECRET,
    grant_type: 'authorization_code',
    redirect_uri: env.THREADS_REDIRECT_URI,
    code: String(code || '').replace(/#_$/, '').trim()
  }, { versioned: false, fetchImpl });

  const longRes = await graphCall('GET', '/access_token', {
    grant_type: 'th_exchange_token',
    client_secret: env.THREADS_APP_SECRET,
    access_token: shortRes.access_token
  }, { versioned: false, fetchImpl });

  const me = await graphCall('GET', '/me', {
    fields: 'id,username,name',
    access_token: longRes.access_token
  }, { versioned: true, fetchImpl });

  return {
    accessToken: longRes.access_token,
    expiresInSeconds: longRes.expires_in || 60 * 86400,
    userId: me.id,
    username: me.username,
    name: me.name || ''
  };
}

async function validateAndStoreToken({ store, slug, rawToken, env = process.env, fetchImpl = fetch }) {
  const gate = store.assertFeatureAllowed(slug, 'threads_auto');
  if (!gate.allowed) return { ok: false, ...gate };

  let token = String(rawToken || '').trim();
  if (!token) {
    return { ok: false, httpStatus: 400, code: 'EMPTY_TOKEN', message: '연결할 스레드 토큰을 입력해 주세요.' };
  }
  let expiresInSeconds = 60 * 86400;

  if (env.THREADS_APP_SECRET) {
    try {
      const ex = await graphCall('GET', '/access_token', {
        grant_type: 'th_exchange_token',
        client_secret: env.THREADS_APP_SECRET,
        access_token: token
      }, { versioned: false, fetchImpl });
      if (ex && ex.access_token) {
        token = ex.access_token;
        expiresInSeconds = ex.expires_in || expiresInSeconds;
      }
    } catch (_) {
      // 이미 장기 토큰일 수 있으므로 /me 검증으로 계속 진행
    }
  }

  const me = await graphCall('GET', '/me', {
    fields: 'id,username,name',
    access_token: token
  }, { versioned: true, fetchImpl });

  const summary = store.saveThreadsToken(slug, {
    accessToken: token,
    userId: me.id,
    username: me.username,
    name: me.name || '',
    expiresInSeconds,
    refreshed: false
  });
  return { ok: true, httpStatus: 200, threads: summary };
}

async function refreshDueTokens({ store, minAgeDays = 7, fetchImpl = fetch }) {
  const tenants = store.listTenants();
  const report = [];
  const now = Date.now();

  for (const t of tenants) {
    if (!t.threads || !t.threads.connected) {
      report.push({ slug: t.slug, result: 'skipped_unconnected' });
      continue;
    }
    if (t.status !== 'ACTIVE') {
      report.push({ slug: t.slug, result: 'skipped_inactive', status: t.status });
      continue;
    }
    const expiresMs = t.threads.expiresAt ? new Date(t.threads.expiresAt).getTime() : 0;
    const refreshedMs = t.threads.refreshedAt ? new Date(t.threads.refreshedAt).getTime() : 0;
    const ageDays = (now - refreshedMs) / 86400000;
    if (expiresMs && now >= expiresMs) {
      report.push({ slug: t.slug, result: 'expired_needs_reconnect' });
      continue;
    }
    if (ageDays < minAgeDays) {
      report.push({ slug: t.slug, result: 'not_due', ageDays: Number(ageDays.toFixed(1)) });
      continue;
    }
    try {
      const dec = store.getDecryptedThreadsToken(t.slug);
      const r = await graphCall('GET', '/refresh_access_token', {
        grant_type: 'th_refresh_token',
        access_token: dec.accessToken
      }, { versioned: false, fetchImpl });
      const updated = store.saveThreadsToken(t.slug, {
        accessToken: r.access_token,
        userId: dec.userId,
        username: dec.username,
        name: dec.name,
        expiresInSeconds: r.expires_in || 60 * 86400,
        refreshed: true
      });
      report.push({ slug: t.slug, result: 'refreshed', expiresAt: updated.expiresAt });
    } catch (err) {
      report.push({ slug: t.slug, result: 'error', message: err.message });
    }
  }
  return report;
}

async function publishThreadsPostGuarded({ store, slug, text, dryRun = false, fetchImpl = fetch }) {
  const gate = store.assertFeatureAllowed(slug, 'threads_auto');
  if (!gate.allowed) return { ok: false, ...gate };

  const cleanText = String(text || '').trim();
  if (!cleanText) {
    return { ok: false, httpStatus: 400, code: 'EMPTY_TEXT', message: '발행할 스레드 본문이 비어 있습니다.' };
  }
  const summary = store.getPublicThreadsSummary(slug);
  if (!summary || !summary.connected) {
    return { ok: false, httpStatus: 409, code: 'THREADS_NOT_CONNECTED', message: '스레드 계정이 아직 연결되지 않았습니다.' };
  }
  if (typeof summary.daysLeft === 'number' && summary.daysLeft < 0) {
    return { ok: false, httpStatus: 409, code: 'THREADS_TOKEN_EXPIRED', message: '스레드 토큰이 만료되어 재연결이 필요합니다.' };
  }
  if (dryRun) {
    return {
      ok: true,
      httpStatus: 200,
      allowed: true,
      dryRun: true,
      readyToPublish: true,
      username: summary.username,
      daysLeft: summary.daysLeft
    };
  }

  const dec = store.getDecryptedThreadsToken(slug);
  const container = await graphCall('POST', `/${dec.userId}/threads`, {
    media_type: 'TEXT',
    text: cleanText,
    access_token: dec.accessToken
  }, { versioned: true, fetchImpl });

  const published = await graphCall('POST', `/${dec.userId}/threads_publish`, {
    creation_id: container.id,
    access_token: dec.accessToken
  }, { versioned: true, fetchImpl });

  return {
    ok: true,
    httpStatus: 200,
    allowed: true,
    dryRun: false,
    mediaId: published.id,
    username: dec.username
  };
}

module.exports = {
  THREADS_SCOPES,
  isOAuthConfigured,
  createSignedState,
  verifySignedState,
  buildAuthorizeUrl,
  exchangeCodeForLongLived,
  validateAndStoreToken,
  refreshDueTokens,
  publishThreadsPostGuarded
};
