'use strict';
/**
 * (주)바른컨설팅 · 바른 메디웹 B2B 멀티테넌트 구독 권한(Entitlement) 저장소
 * - 영구 유지: 도메인 · 카페24 호스팅 · 납품된 기본 홈페이지 (basicHomepageMaintained: true 고정)
 * - 구독 제어: PAUSED / CANCELLED 시 셀프 수정 스튜디오 · 스레드 자동화 · 주간 칼럼 · 신규 템플릿 업데이트 · 3D 기능 전면 잠금
 * - 보안 원칙: 스튜디오 키는 scrypt 해시+timingSafeEqual 검증, Threads 토큰은 AES-256-GCM 암호화 저장
 * - 외부 패키지 의존성 0개 (Node.js 내장 crypto / fs / path 전용)
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const VALID_STATUSES = new Set(['ACTIVE', 'PAUSED', 'CANCELLED']);
const VALID_TIERS = new Set(['essential_99', 'signature_149']);
const FEATURE_KEYS = [
  'studio',
  'weekly_column_1x',
  'weekly_column_2x',
  'threads_auto',
  'free_template_updates',
  '3d_portal',
  'chairside_3d',
  'unlimited_pages',
  'ai_polish',
  'master_stats'
];

const DEFAULT_DATA_DIR = process.env.B2B_DATA_DIR
  ? path.resolve(process.env.B2B_DATA_DIR)
  : path.join(__dirname, 'data');

let ephemeralSecretWarned = false;
function deriveEncryptionKey(secretOverride) {
  const raw = secretOverride || process.env.B2B_TOKEN_SECRET || '';
  if (!raw) {
    if (!ephemeralSecretWarned) {
      ephemeralSecretWarned = true;
      console.warn('[B2B-CONTROL-PLANE] WARNING: B2B_TOKEN_SECRET is unset. Using process-local ephemeral key (DO NOT use in production).');
    }
    if (!deriveEncryptionKey._ephemeral) {
      deriveEncryptionKey._ephemeral = crypto.randomBytes(32);
    }
    return deriveEncryptionKey._ephemeral;
  }
  return crypto.createHash('sha256').update(String(raw), 'utf8').digest();
}

function encryptSecret(plaintext, secretOverride) {
  const key = deriveEncryptionKey(secretOverride);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(String(plaintext), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    alg: 'aes-256-gcm',
    iv: iv.toString('base64'),
    tag: tag.toString('base64'),
    ct: encrypted.toString('base64')
  };
}

function decryptSecret(blob, secretOverride) {
  if (!blob || blob.alg !== 'aes-256-gcm') {
    throw new Error('Invalid encrypted secret payload');
  }
  const key = deriveEncryptionKey(secretOverride);
  const iv = Buffer.from(blob.iv, 'base64');
  const tag = Buffer.from(blob.tag, 'base64');
  const ct = Buffer.from(blob.ct, 'base64');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ct), decipher.final()]).toString('utf8');
}

function hashStudioKey(rawKey, saltHex) {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(rawKey), salt, 32).toString('hex');
  return { salt, hash: derived };
}

function verifyStudioKeyHash(rawKey, stored) {
  if (!rawKey || !stored || !stored.salt || !stored.hash) return false;
  const derived = crypto.scryptSync(String(rawKey), stored.salt, 32);
  const expected = Buffer.from(stored.hash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function generateStudioKey() {
  return 'bm_studio_' + crypto.randomBytes(24).toString('hex');
}

function computeEntitlements(tenant) {
  const status = VALID_STATUSES.has(tenant && tenant.status) ? tenant.status : 'CANCELLED';
  const tier = VALID_TIERS.has(tenant && tenant.tier) ? tenant.tier : 'essential_99';
  const features = {};
  for (const k of FEATURE_KEYS) features[k] = false;

  if (status === 'ACTIVE') {
    features.studio = true;
    features.weekly_column_1x = true;
    features.threads_auto = true;
    features.free_template_updates = true;
    if (tier === 'signature_149') {
      features.weekly_column_2x = true;
      features['3d_portal'] = true;
      features.chairside_3d = true;
      features.unlimited_pages = true;
      features.ai_polish = true;
      features.master_stats = true;
    }
  }

  return {
    status,
    tier,
    features,
    basicHomepageMaintained: true,
    lockMessage: status === 'PAUSED'
      ? '결제 미납 또는 운영 일시중지(PAUSED) 상태로 셀프 수정 스튜디오 및 구독 전용 기능이 잠겼습니다. 기본 홈페이지는 원장님 카페24에서 정상 유지됩니다.'
      : status === 'CANCELLED'
        ? '구독이 해지(CANCELLED)되어 셀프 수정 서비스 및 구독 전용 기능이 사용 불가 상태입니다. 기본 홈페이지는 원장님 카페24에 100% 영구 유지됩니다.'
        : null
  };
}

function createEntitlementStore({ dataDir = DEFAULT_DATA_DIR, tokenSecret } = {}) {
  const storePath = path.join(dataDir, 'tenants.json');

  function loadDb() {
    if (!fs.existsSync(storePath)) {
      return { version: 1, updatedAt: new Date().toISOString(), tenants: {} };
    }
    return JSON.parse(fs.readFileSync(storePath, 'utf8'));
  }

  function saveDb(db) {
    fs.mkdirSync(dataDir, { recursive: true });
    db.updatedAt = new Date().toISOString();
    const tmp = storePath + '.tmp.' + process.pid;
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
    fs.renameSync(tmp, storePath);
  }

  function appendAudit(tenant, event) {
    if (!Array.isArray(tenant.auditLog)) tenant.auditLog = [];
    tenant.auditLog.push({
      at: new Date().toISOString(),
      ...event
    });
    if (tenant.auditLog.length > 200) {
      tenant.auditLog = tenant.auditLog.slice(-200);
    }
  }

  function sanitizeTenant(tenant) {
    if (!tenant) return null;
    const ent = computeEntitlements(tenant);
    const th = tenant.threads || null;
    const now = Date.now();
    const daysLeft = th && th.expiresAt ? Math.floor((new Date(th.expiresAt).getTime() - now) / 86400000) : null;
    return {
      slug: tenant.slug,
      clinicFull: tenant.clinicFull,
      directorName: tenant.directorName || '',
      tier: ent.tier,
      status: ent.status,
      billingProvider: tenant.billingProvider || 'steppay_pending',
      features: ent.features,
      basicHomepageMaintained: true,
      lockMessage: ent.lockMessage,
      createdAt: tenant.createdAt,
      updatedAt: tenant.updatedAt,
      customPagesCount: Array.isArray(tenant.customPages) ? tenant.customPages.length : 0,
      threads: th && th.encryptedToken
        ? {
            connected: true,
            username: th.username || null,
            userId: th.userId || null,
            connectedAt: th.connectedAt || null,
            refreshedAt: th.refreshedAt || null,
            expiresAt: th.expiresAt || null,
            daysLeft,
            expiringSoon: typeof daysLeft === 'number' && daysLeft <= 10
          }
        : {
            connected: false,
            username: null,
            userId: null,
            connectedAt: null,
            refreshedAt: null,
            expiresAt: null,
            daysLeft: null,
            expiringSoon: false
          }
    };
  }

  function registerTenant(input) {
    const slug = String(input && input.slug || '').trim().toLowerCase();
    if (!/^[a-z0-9][a-z0-9_-]{1,62}$/.test(slug)) {
      throw new Error('유효한 영문 소문자/숫자/하이픈 slug가 필요합니다 (2~63자).');
    }
    const tier = VALID_TIERS.has(input.tier) ? input.tier : 'essential_99';
    const status = VALID_STATUSES.has(input.status) ? input.status : 'ACTIVE';
    const db = loadDb();
    if (db.tenants[slug]) {
      throw new Error(`이미 등록된 slug입니다: ${slug}`);
    }
    const rawStudioKey = input.studioKey ? String(input.studioKey).trim() : generateStudioKey();
    const now = new Date().toISOString();
    const tenant = {
      slug,
      clinicFull: String(input.clinicFull || slug).trim(),
      directorName: String(input.directorName || '').trim(),
      tier,
      status,
      billingProvider: input.billingProvider || 'steppay_pending',
      studioKeyAuth: hashStudioKey(rawStudioKey),
      studioDraft: {},
      customPages: [],
      threads: null,
      createdAt: now,
      updatedAt: now,
      auditLog: []
    };
    appendAudit(tenant, { action: 'REGISTER', status, tier, actor: input.actor || 'cli' });
    db.tenants[slug] = tenant;
    saveDb(db);
    return {
      tenant: sanitizeTenant(tenant),
      studioKey: rawStudioKey
    };
  }

  function getTenant(slug) {
    const db = loadDb();
    return sanitizeTenant(db.tenants[String(slug || '').trim().toLowerCase()] || null);
  }

  function listTenants() {
    const db = loadDb();
    return Object.values(db.tenants).map(sanitizeTenant);
  }

  function setTenantStatus(slug, status, reason = '', actor = 'admin') {
    const key = String(slug || '').trim().toLowerCase();
    const next = String(status || '').trim().toUpperCase();
    if (!VALID_STATUSES.has(next)) {
      throw new Error(`허용되지 않는 상태입니다: ${status} (ACTIVE|PAUSED|CANCELLED)`);
    }
    const db = loadDb();
    const tenant = db.tenants[key];
    if (!tenant) {
      throw new Error(`등록되지 않은 slug입니다: ${key}`);
    }
    const prev = tenant.status;
    tenant.status = next;
    tenant.updatedAt = new Date().toISOString();
    appendAudit(tenant, { action: 'STATUS_CHANGE', from: prev, to: next, reason: String(reason || ''), actor });
    saveDb(db);
    return sanitizeTenant(tenant);
  }

  function verifyStudioKey(slug, rawKey) {
    const db = loadDb();
    const tenant = db.tenants[String(slug || '').trim().toLowerCase()];
    if (!tenant) return { ok: false, code: 'TENANT_NOT_FOUND', httpStatus: 404 };
    if (!verifyStudioKeyHash(rawKey, tenant.studioKeyAuth)) {
      return { ok: false, code: 'INVALID_STUDIO_KEY', httpStatus: 401 };
    }
    return { ok: true, tenant: sanitizeTenant(tenant) };
  }

  function assertFeatureAllowed(slug, featureKey) {
    const db = loadDb();
    const tenant = db.tenants[String(slug || '').trim().toLowerCase()];
    if (!tenant) {
      return {
        allowed: false,
        httpStatus: 404,
        code: 'TENANT_NOT_FOUND',
        message: '등록되지 않은 한의원 슬러그입니다.',
        basicHomepageMaintained: true
      };
    }
    const ent = computeEntitlements(tenant);
    if (ent.status === 'PAUSED') {
      return {
        allowed: false,
        httpStatus: 403,
        code: 'SUBSCRIPTION_PAUSED',
        status: ent.status,
        tier: ent.tier,
        features: ent.features,
        message: ent.lockMessage,
        basicHomepageMaintained: true
      };
    }
    if (ent.status === 'CANCELLED') {
      return {
        allowed: false,
        httpStatus: 403,
        code: 'SUBSCRIPTION_CANCELLED',
        status: ent.status,
        tier: ent.tier,
        features: ent.features,
        message: ent.lockMessage,
        basicHomepageMaintained: true
      };
    }
    if (featureKey && !ent.features[featureKey]) {
      return {
        allowed: false,
        httpStatus: 403,
        code: 'TIER_UPGRADE_REQUIRED',
        status: ent.status,
        tier: ent.tier,
        features: ent.features,
        message: `이 기능(${featureKey})은 고급(시그니처) 플랜 전용입니다.`,
        basicHomepageMaintained: true
      };
    }
    return {
      allowed: true,
      httpStatus: 200,
      status: ent.status,
      tier: ent.tier,
      features: ent.features,
      basicHomepageMaintained: true,
      tenant: sanitizeTenant(tenant)
    };
  }

  function getStudioDraft(slug) {
    const db = loadDb();
    const tenant = db.tenants[String(slug || '').trim().toLowerCase()];
    if (!tenant) return null;
    return {
      draft: tenant.studioDraft || {},
      customPages: Array.isArray(tenant.customPages) ? tenant.customPages : []
    };
  }

  function saveStudioDraft(slug, patch, actor = 'studio') {
    const key = String(slug || '').trim().toLowerCase();
    const db = loadDb();
    const tenant = db.tenants[key];
    if (!tenant) throw new Error(`TENANT_NOT_FOUND:${key}`);
    tenant.studioDraft = Object.assign({}, tenant.studioDraft || {}, patch || {});
    tenant.updatedAt = new Date().toISOString();
    appendAudit(tenant, { action: 'STUDIO_SAVE', keys: Object.keys(patch || {}), actor });
    saveDb(db);
    return {
      draft: tenant.studioDraft,
      updatedAt: tenant.updatedAt
    };
  }

  function addCustomPage(slug, page, actor = 'studio') {
    const key = String(slug || '').trim().toLowerCase();
    const db = loadDb();
    const tenant = db.tenants[key];
    if (!tenant) throw new Error(`TENANT_NOT_FOUND:${key}`);
    if (!Array.isArray(tenant.customPages)) tenant.customPages = [];
    const entry = {
      id: 'pg_' + crypto.randomBytes(6).toString('hex'),
      title: String(page && page.title || '신규 진료 페이지').trim(),
      slug: String(page && page.slug || '').trim() || ('custom-' + (tenant.customPages.length + 1)),
      createdAt: new Date().toISOString()
    };
    tenant.customPages.push(entry);
    tenant.updatedAt = entry.createdAt;
    appendAudit(tenant, { action: 'ADD_CUSTOM_PAGE', pageSlug: entry.slug, actor });
    saveDb(db);
    return { page: entry, totalCustomPages: tenant.customPages.length };
  }

  function saveThreadsToken(slug, { accessToken, userId, username, name, expiresInSeconds, refreshed = false }) {
    const key = String(slug || '').trim().toLowerCase();
    const db = loadDb();
    const tenant = db.tenants[key];
    if (!tenant) throw new Error(`TENANT_NOT_FOUND:${key}`);
    const now = Date.now();
    const ttlMs = (Number(expiresInSeconds) > 0 ? Number(expiresInSeconds) : 60 * 86400) * 1000;
    const prev = tenant.threads || {};
    tenant.threads = {
      encryptedToken: encryptSecret(accessToken, tokenSecret),
      userId: String(userId || prev.userId || ''),
      username: String(username || prev.username || ''),
      name: String(name || prev.name || ''),
      connectedAt: prev.connectedAt || new Date(now).toISOString(),
      refreshedAt: new Date(now).toISOString(),
      expiresAt: new Date(now + ttlMs).toISOString()
    };
    tenant.updatedAt = new Date(now).toISOString();
    appendAudit(tenant, {
      action: refreshed ? 'THREADS_TOKEN_REFRESH' : 'THREADS_CONNECTED',
      username: tenant.threads.username,
      expiresAt: tenant.threads.expiresAt
    });
    saveDb(db);
    return sanitizeTenant(tenant).threads;
  }

  function getDecryptedThreadsToken(slug) {
    const db = loadDb();
    const tenant = db.tenants[String(slug || '').trim().toLowerCase()];
    if (!tenant || !tenant.threads || !tenant.threads.encryptedToken) return null;
    return {
      accessToken: decryptSecret(tenant.threads.encryptedToken, tokenSecret),
      userId: tenant.threads.userId,
      username: tenant.threads.username,
      name: tenant.threads.name,
      connectedAt: tenant.threads.connectedAt,
      refreshedAt: tenant.threads.refreshedAt,
      expiresAt: tenant.threads.expiresAt
    };
  }

  function getPublicThreadsSummary(slug) {
    const t = getTenant(slug);
    if (!t) return null;
    return {
      slug: t.slug,
      subscriptionStatus: t.status,
      automationAllowed: Boolean(t.features.threads_auto),
      ...t.threads
    };
  }

  return {
    dataDir,
    storePath,
    registerTenant,
    getTenant,
    listTenants,
    setTenantStatus,
    verifyStudioKey,
    assertFeatureAllowed,
    getStudioDraft,
    saveStudioDraft,
    addCustomPage,
    saveThreadsToken,
    getDecryptedThreadsToken,
    getPublicThreadsSummary,
    computeEntitlements
  };
}

module.exports = {
  VALID_STATUSES,
  VALID_TIERS,
  FEATURE_KEYS,
  encryptSecret,
  decryptSecret,
  generateStudioKey,
  computeEntitlements,
  createEntitlementStore
};
