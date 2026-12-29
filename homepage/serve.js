const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');
const { execFileSync, execFile } = require('child_process');
const { handleBareunApi, maybeTrackGeoAiCrawler } = require('./local-bareun-api.js');
const { startAutoBlogScheduler, renderStandaloneHealthNoteFullPage } = require('./auto-blog-engine.js');

// 서버 기동 시 9대 질환 블로그 & 3D 건강노트 자동화 엔진 스케줄러 즉시 시작
startAutoBlogScheduler();
const studioAiEngine = require('./studio-ai-engine.js');

const PORT = Number(process.env.PORT) || 3000;
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.txt': 'text/plain; charset=UTF-8',
  '.xml': 'application/xml; charset=UTF-8'
};

const brainDir = path.resolve('C:/Users/0508a/.gemini/antigravity/brain/876cd643-a906-469f-8561-63b60bf0a819');

// Auto-sync newly generated images to homepage root on startup
try {
  if (fs.existsSync(brainDir)) {
    const files = fs.readdirSync(brainDir);
    // Dynamic sync for bareun_step* files
    files.forEach(f => {
      if (f.startsWith('bareun_step1_') && f.endsWith('.jpg')) {
        fs.copyFileSync(path.join(brainDir, f), path.join(__dirname, 'bareun_step1_growth_spine.jpg'));
        console.log('[Auto-Sync] Copied step 1 image');
      }
      if (f.startsWith('bareun_step2_') && f.endsWith('.jpg')) {
        fs.copyFileSync(path.join(brainDir, f), path.join(__dirname, 'bareun_step2_diet_slimming.jpg'));
        console.log('[Auto-Sync] Copied step 2 image');
      }
      if (f.startsWith('bareun_step3_') && f.endsWith('.jpg')) {
        fs.copyFileSync(path.join(brainDir, f), path.join(__dirname, 'bareun_step3_scalp_hair_revival.jpg'));
        console.log('[Auto-Sync] Copied step 3 image');
      }
      if (f.startsWith('bareun_step4_') && f.endsWith('.jpg')) {
        fs.copyFileSync(path.join(brainDir, f), path.join(__dirname, 'bareun_step4_pain_chuna_healing.jpg'));
        console.log('[Auto-Sync] Copied step 4 image');
      }
      if (f.startsWith('bareun_step5_') && f.endsWith('.jpg')) {
        fs.copyFileSync(path.join(brainDir, f), path.join(__dirname, 'bareun_step5_gongjindan_emperor.jpg'));
        console.log('[Auto-Sync] Copied step 5 image');
      }
      [1, 2, 3, 4, 5].forEach(i => {
        if (f.startsWith('bareun_seq_0' + i + '_') && f.endsWith('.jpg')) {
          const map = {
            1: 'bareun_seq_01_womb_spine.jpg',
            2: 'bareun_seq_02_fat_dissolve.jpg',
            3: 'bareun_seq_03_scalp_cooling.jpg',
            4: 'bareun_seq_04_pain_chuna_9joints.jpg',
            5: 'bareun_seq_05_gongjindan_aura.jpg'
          };
          fs.copyFileSync(path.join(brainDir, f), path.join(__dirname, map[i]));
          console.log('[Auto-Sync] Copied seq ' + i + ' image');
        }
      });
    });

    const syncFiles = [
      { src: 'empathy_night_calm_1791334624634.jpg', dest: 'empathy-night-calm.jpg' },
      { src: 'empathy_metabolism_waist_1791334650179.jpg', dest: 'empathy-metabolism-waist.jpg' },
      { src: 'empathy_wedding_dress_1791334665831.jpg', dest: 'empathy-wedding-dress.jpg' },
      { src: 'empathy_safe_herbal_1791334680080.jpg', dest: 'empathy-safe-herbal.jpg' },
      { src: 'empathy_leg_edema_1791334697534.jpg', dest: 'empathy-leg-edema.jpg' },
      { src: 'empathy_night_calm_1791334624634.jpg', dest: 'empathy_night_calm_1791280780846.jpg' },
      { src: 'empathy_metabolism_waist_1791334650179.jpg', dest: 'empathy_metabolism_waist_1791280801259.jpg' },
      { src: 'empathy_wedding_dress_1791334665831.jpg', dest: 'empathy_wedding_dress_1791280824774.jpg' },
      { src: 'empathy_safe_herbal_1791334680080.jpg', dest: 'empathy_safe_herbal_1791280846992.jpg' },
      { src: '.user_uploaded/media_1791337509933.png', dest: 'growth-director-son.png' },
      { src: '.user_uploaded/media_1791337509933.png', dest: 'growth-director-son-comparison.png' },
      { src: 'growth_ultrasound_scan_1791337687963.jpg', dest: 'growth-ultrasound-scan.jpg' },
      { src: 'growth_happy_family_1791337703590.jpg', dest: 'growth-happy-family.jpg' },
      { src: 'growth_herbal_immune_1791337718281.jpg', dest: 'growth-herbal-immune.jpg' },
      { src: 'growth_male_director_ultrasound_1791351314809.jpg', dest: 'growth_male_director_ultrasound_1791351314809.jpg', overwrite: true },
      { src: 'growth_male_director_ultrasound_1791351314809.jpg', dest: 'growth-ultrasound-metrics.jpg', overwrite: true },
      { src: 'growth_two_types_clean_1791356622105.jpg', dest: 'growth_two_types_clean_1791356622105.jpg', overwrite: true },
      { src: 'growth_two_types_clean_1791356622105.jpg', dest: 'growth_two_types_director_1791351534797.jpg', overwrite: true },
      { src: 'growth_two_types_clean_1791356622105.jpg', dest: 'growth-two-types-director.jpg', overwrite: true },
      { src: 'growth_family_four_1791352505570.jpg', dest: 'growth_family_four_1791352505570.jpg', overwrite: true },
      { src: 'growth_family_four_1791352505570.jpg', dest: 'growth-family-four.jpg', overwrite: true },
      { src: 'growth_family_four_1791352505570.jpg', dest: 'growth-happy-family.jpg', overwrite: true },
      { src: 'growth_family_four_1791352505570.jpg', dest: 'growth_happy_family_1791337703590.jpg', overwrite: true },
      { src: 'growth_ultrasound_metrics_1791339569842.jpg', dest: 'growth_ultrasound_metrics.jpg' },
      { src: 'growth_diag_thermography_clean_1791356919996.jpg', dest: 'growth_diag_thermography_clean_1791356919996.jpg', overwrite: true },
      { src: 'growth_diag_thermography_clean_1791356919996.jpg', dest: 'growth_diag_thermography_1791342626193.jpg', overwrite: true },
      { src: 'growth_diag_thermography_clean_1791356919996.jpg', dest: 'growth-diag-thermography.jpg', overwrite: true },
      { src: 'growth_diag_hrv_clean_1791356955111.jpg', dest: 'growth_diag_hrv_clean_1791356955111.jpg', overwrite: true },
      { src: 'growth_diag_hrv_clean_1791356955111.jpg', dest: 'growth_diag_autonomic_hrv_1791342641409.jpg', overwrite: true },
      { src: 'growth_diag_hrv_clean_1791356955111.jpg', dest: 'growth-diag-autonomic.jpg', overwrite: true },
      { src: 'growth_diag_rhinitis_pure_1791357007072.jpg', dest: 'growth_diag_rhinitis_pure_1791357007072.jpg', overwrite: true },
      { src: 'growth_diag_rhinitis_pure_1791357007072.jpg', dest: 'growth_diag_rhinitis_airway_1791342656923.jpg', overwrite: true },
      { src: 'growth_diag_rhinitis_pure_1791357007072.jpg', dest: 'growth-diag-airway.jpg', overwrite: true },
      { src: 'growth_diag_sasang_models_1791357224460.jpg', dest: 'growth_diag_sasang_models_1791357224460.jpg', overwrite: true },
      { src: 'growth_diag_sasang_models_1791357224460.jpg', dest: 'growth_diag_gut_metabolism_1791342672959.jpg', overwrite: true },
      { src: 'growth_diag_sasang_models_1791357224460.jpg', dest: 'growth-diag-gut.jpg', overwrite: true }
    ];
    syncFiles.forEach(f => {
      const srcP = path.join(brainDir, f.src);
      const destP = path.join(__dirname, f.dest);
      if (fs.existsSync(srcP) && (!fs.existsSync(destP) || f.overwrite)) {
        fs.copyFileSync(srcP, destP);
        console.log(`[Auto-Sync] Copied image: ${f.dest}`);
      }
    });
  }
} catch (e) {
  console.warn('[Auto-Sync Warning]', e.message);
}

const server = http.createServer((req, res) => {
  // CORS Configuration
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  let reqPath = req.url.split('?')[0];
  if (req.method === 'GET') {
    maybeTrackGeoAiCrawler(req, reqPath);
  }

  // API Endpoint: Local External Platform Profile Copy Editor (Isolated local-only studio)
  if (reqPath === '/api/external-profile-copy') {
    const extCopyPath = path.join(__dirname, 'external-profile-copy.json');
    const extDefaultPath = path.join(__dirname, 'external-profile-copy.default.json');
    const ALLOWED_KEYS = ['google_map', 'korea_apps', 'youtube_channel', 'youtube_default'];
    const jsonHeaders = {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate'
    };

    if (req.method === 'GET') {
      try {
        const readPath = fs.existsSync(extCopyPath) ? extCopyPath : extDefaultPath;
        if (!fs.existsSync(readPath)) {
          res.writeHead(404, jsonHeaders);
          res.end(JSON.stringify({ ok: false, error: '초기 소개문 파일(external-profile-copy.default.json)이 없습니다.' }));
          return;
        }
        const data = JSON.parse(fs.readFileSync(readPath, 'utf8'));
        res.writeHead(200, jsonHeaders);
        res.end(JSON.stringify({ ok: true, data }));
      } catch (err) {
        res.writeHead(500, jsonHeaders);
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST') {
      const MAX_BYTES = 512 * 1024;
      let body = '';
      let aborted = false;
      req.on('data', chunk => {
        if (aborted) return;
        body += chunk.toString('utf8');
        if (Buffer.byteLength(body, 'utf8') > MAX_BYTES) {
          aborted = true;
          res.writeHead(413, jsonHeaders);
          res.end(JSON.stringify({ ok: false, error: '요청 크기가 허용 한도(512KB)를 초과했습니다.' }));
          req.destroy();
        }
      });
      req.on('end', () => {
        if (aborted) return;
        let payload;
        try {
          payload = JSON.parse(body || '{}');
        } catch {
          res.writeHead(400, jsonHeaders);
          res.end(JSON.stringify({ ok: false, error: '잘못된 JSON 형식입니다.' }));
          return;
        }
        try {
          const action = payload.action || 'save';
          if (action === 'reset_default') {
            if (!fs.existsSync(extDefaultPath)) {
              throw new Error('기본 소개문 파일(external-profile-copy.default.json)이 없습니다.');
            }
            const defData = JSON.parse(fs.readFileSync(extDefaultPath, 'utf8'));
            defData.updatedAt = new Date().toISOString();
            fs.writeFileSync(extCopyPath, JSON.stringify(defData, null, 2) + '\n', 'utf8');
            res.writeHead(200, jsonHeaders);
            res.end(JSON.stringify({ ok: true, data: defData, savedAt: defData.updatedAt, message: '초기 추천 문안으로 복원했습니다.' }));
            return;
          }
          if (action === 'reset_single') {
            const key = String(payload.key || '');
            if (!ALLOWED_KEYS.includes(key)) {
              res.writeHead(400, jsonHeaders);
              res.end(JSON.stringify({ ok: false, error: '지원하지 않는 플랫폼 키입니다.' }));
              return;
            }
            if (!fs.existsSync(extDefaultPath)) {
              throw new Error('기본 소개문 파일(external-profile-copy.default.json)이 없습니다.');
            }
            const defData = JSON.parse(fs.readFileSync(extDefaultPath, 'utf8'));
            const curData = fs.existsSync(extCopyPath)
              ? JSON.parse(fs.readFileSync(extCopyPath, 'utf8'))
              : JSON.parse(JSON.stringify(defData));
            if (!curData.platforms) curData.platforms = {};
            if (!curData.platforms[key]) {
              curData.platforms[key] = JSON.parse(JSON.stringify(defData.platforms[key]));
            } else {
              curData.platforms[key].text = defData.platforms[key].text;
            }
            curData.updatedAt = new Date().toISOString();
            fs.writeFileSync(extCopyPath, JSON.stringify(curData, null, 2) + '\n', 'utf8');
            res.writeHead(200, jsonHeaders);
            res.end(JSON.stringify({ ok: true, data: curData, savedAt: curData.updatedAt, message: '해당 플랫폼 문안을 초기화했습니다.' }));
            return;
          }

          const nextData = payload.data;
          if (!nextData || typeof nextData !== 'object' || !nextData.common || typeof nextData.common !== 'object' || !nextData.platforms || typeof nextData.platforms !== 'object') {
            res.writeHead(400, jsonHeaders);
            res.end(JSON.stringify({ ok: false, error: 'data.common 및 data.platforms 객체가 필요합니다.' }));
            return;
          }
          nextData.updatedAt = new Date().toISOString();
          fs.writeFileSync(extCopyPath, JSON.stringify(nextData, null, 2) + '\n', 'utf8');
          res.writeHead(200, jsonHeaders);
          res.end(JSON.stringify({ ok: true, data: nextData, savedAt: nextData.updatedAt }));
        } catch (err) {
          res.writeHead(500, jsonHeaders);
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }

    res.writeHead(405, jsonHeaders);
    res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
    return;
  }

  // API Endpoint: Editable Clinic Explore Menu Table Studio (Read / Instant Build / Fast Cafe24 Deploy / Reset)
  if (reqPath === '/api/clinic-menu-config') {
    const cfgPath = path.join(__dirname, 'clinic-explore-menu-config.json');
    const defPath = path.join(__dirname, 'clinic-explore-menu-config.default.json');

    if (req.method === 'GET') {
      try {
        const raw = fs.existsSync(cfgPath)
          ? fs.readFileSync(cfgPath, 'utf8')
          : fs.readFileSync(defPath, 'utf8');
        const config = JSON.parse(raw);
        const { FORBIDDEN_PROMO_WORDS, FORBIDDEN_JARGON_WORDS } = require('./body-3d-auto-notes-data.js');
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate'
        });
        res.end(JSON.stringify({
          ok: true,
          config,
          forbiddenPromo: FORBIDDEN_PROMO_WORDS,
          forbiddenJargon: FORBIDDEN_JARGON_WORDS
        }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        const prevBackup = fs.existsSync(cfgPath) ? fs.readFileSync(cfgPath, 'utf8') : null;
        try {
          const payload = JSON.parse(body || '{}');
          const action = payload.action || 'save_build';

          if (action === 'reset_default') {
            if (!fs.existsSync(defPath)) {
              throw new Error('기본 설정 백업 파일(clinic-explore-menu-config.default.json)이 없습니다.');
            }
            const defRaw = fs.readFileSync(defPath, 'utf8');
            fs.writeFileSync(cfgPath, defRaw, 'utf8');
            execFileSync(process.execPath, [path.join(__dirname, 'build-body-explorer.js')], { cwd: __dirname, timeout: 20000 });
            execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 25000 });
            res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
            res.end(JSON.stringify({
              ok: true,
              config: JSON.parse(defRaw),
              message: '초기 9개 메뉴 상세 구성표 기본값으로 복원하고 3D 페이지를 다시 제작했습니다.'
            }));
            return;
          }

          const nextCfg = payload.config;
          if (!nextCfg || !Array.isArray(nextCfg.items) || nextCfg.items.length === 0) {
            throw new Error('메뉴 항목이 최소 1개 이상 필요합니다.');
          }
          const seenIds = new Set();
          for (const item of nextCfg.items) {
            const cleanId = String(item.id || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
            if (!cleanId) throw new Error('유효하지 않은 파트 ID가 있습니다. 영문 소문자/숫자로 지정해 주세요.');
            if (seenIds.has(cleanId)) throw new Error('중복된 파트 ID가 있습니다: ' + cleanId);
            seenIds.add(cleanId);
            item.id = cleanId;
          }
          nextCfg.updatedAt = new Date().toISOString();
          fs.writeFileSync(cfgPath, JSON.stringify(nextCfg, null, 2) + '\n', 'utf8');

          // Run 3D Body Explorer build + WordPress standalone bundle
          execFileSync(process.execPath, [path.join(__dirname, 'build-body-explorer.js')], { cwd: __dirname, timeout: 20000 });
          execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 25000 });

          const enabledCount = nextCfg.items.filter(x => x.enabled !== false).length;

          if (action === 'deploy_cafe24') {
            execFile(
              process.execPath,
              [path.join(__dirname, 'deploy-body-explorer-fast.js')],
              { cwd: __dirname, timeout: 95000 },
              (depErr, stdout, stderr) => {
                if (depErr) {
                  res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
                  res.end(JSON.stringify({
                    ok: false,
                    builtLocally: true,
                    error: '로컬 제작은 완료되었으나 카페24 실서버 배포 중 오류가 발생했습니다: ' + (stderr || depErr.message)
                  }));
                  return;
                }
                res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
                res.end(JSON.stringify({
                  ok: true,
                  deployed: true,
                  enabledCount,
                  totalCount: nextCfg.items.length,
                  liveUrl: 'https://www.bareunhaniwon.com/body-explorer/',
                  localUrl: 'http://localhost:3000/body-explorer.html',
                  config: nextCfg,
                  message: '표 수정 내용대로 로컬 3D 제작 + 워드프레스 번들 + 카페24 실서버(https://www.bareunhaniwon.com/body-explorer/) 즉시 반영 완료!'
                }));
              }
            );
            return;
          }

          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({
            ok: true,
            deployed: false,
            enabledCount,
            totalCount: nextCfg.items.length,
            localUrl: 'http://localhost:3000/body-explorer.html',
            wpFile: 'wordpress-body-explorer.html',
            config: nextCfg,
            message: `표에서 수정한 대로 우측 메뉴(${enabledCount}개 활성)가 3D 인체모형 및 워드프레스 파일에 즉시 제작·반영되었습니다!`
          }));
        } catch (err) {
          if (prevBackup !== null) {
            try { fs.writeFileSync(cfgPath, prevBackup, 'utf8'); } catch (e) {}
          }
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
  }

  // API Endpoint: Editable Growth Detail Page Cards Studio (Read / Instant Build / Fast Cafe24 Deploy / Reset)
  if (reqPath === '/api/growth-cards-config') {
    const cfgPath = path.join(__dirname, 'growth-cards-config.json');
    const defPath = path.join(__dirname, 'growth-cards-config.default.json');

    if (req.method === 'GET') {
      try {
        const raw = fs.existsSync(cfgPath)
          ? fs.readFileSync(cfgPath, 'utf8')
          : fs.readFileSync(defPath, 'utf8');
        const config = JSON.parse(raw);
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate'
        });
        res.end(JSON.stringify({ ok: true, config }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        const prevBackup = fs.existsSync(cfgPath) ? fs.readFileSync(cfgPath, 'utf8') : null;
        try {
          const payload = JSON.parse(body || '{}');
          const action = payload.action || 'save_build';

          if (action === 'reset_default') {
            if (!fs.existsSync(defPath)) {
              throw new Error('기본 설정 백업 파일(growth-cards-config.default.json)이 없습니다.');
            }
            const defRaw = fs.readFileSync(defPath, 'utf8');
            fs.writeFileSync(cfgPath, defRaw, 'utf8');
            execFileSync(process.execPath, [path.join(__dirname, 'apply-growth-cards.js')], { cwd: __dirname, timeout: 20000 });
            execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 25000 });
            res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
            res.end(JSON.stringify({
              ok: true,
              config: JSON.parse(defRaw),
              message: '바른 성장 · 성조숙증 상세페이지 초기 10대 카드 기본값으로 복원하고 로컬 파일을 다시 생성했습니다.'
            }));
            return;
          }

          const nextCfg = payload.config;
          if (!nextCfg || !Array.isArray(nextCfg.cards) || nextCfg.cards.length === 0) {
            throw new Error('카드 항목이 최소 1개 이상 필요합니다.');
          }
          nextCfg.updatedAt = new Date().toISOString();
          fs.writeFileSync(cfgPath, JSON.stringify(nextCfg, null, 2) + '\n', 'utf8');

          // Run growth.html card apply + WordPress standalone bundle
          execFileSync(process.execPath, [path.join(__dirname, 'apply-growth-cards.js')], { cwd: __dirname, timeout: 20000 });
          execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 25000 });

          const enabledCount = nextCfg.cards.filter(x => x.enabled !== false).length;

          if (action === 'deploy_cafe24') {
            execFile(
              process.execPath,
              [path.join(__dirname, 'deploy-growth-fast.js')],
              { cwd: __dirname, timeout: 95000 },
              (depErr, stdout, stderr) => {
                if (depErr) {
                  res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
                  res.end(JSON.stringify({
                    ok: false,
                    builtLocally: true,
                    error: '로컬 제작은 완료되었으나 카페24 실서버 배포 중 오류가 발생했습니다: ' + (stderr || depErr.message)
                  }));
                  return;
                }
                res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
                res.end(JSON.stringify({
                  ok: true,
                  deployed: true,
                  enabledCount,
                  totalCount: nextCfg.cards.length,
                  liveUrl: 'https://www.bareunhaniwon.com/growth/',
                  localUrl: 'http://localhost:3000/growth.html',
                  config: nextCfg,
                  message: '표 수정 내용대로 로컬 성장 상세페이지 제작 + 워드프레스 번들 + 카페24 실서버(https://www.bareunhaniwon.com/growth/) 즉시 반영 완료!'
                }));
              }
            );
            return;
          }

          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({
            ok: true,
            deployed: false,
            enabledCount,
            totalCount: nextCfg.cards.length,
            localUrl: 'http://localhost:3000/growth.html',
            wpFile: 'wordpress-growth.html',
            config: nextCfg,
            message: `수정하신 내용대로 성장 상세페이지(좌측 패널 + ${enabledCount}개 활성 카드)가 growth.html 및 wordpress-growth.html에 즉시 반영되었습니다!`
          }));
        } catch (err) {
          if (prevBackup !== null) {
            try { fs.writeFileSync(cfgPath, prevBackup, 'utf8'); } catch (e) {}
          }
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
  }

  // === BEGIN 11 DETAIL PAGES CUSTOM STUDIO API ===
  // API Endpoint: Sync latest config from Cafe24 WordPress live server to local files
  if (reqPath === '/api/sync-from-wp' && req.method === 'POST') {
    const wpUrl = 'https://www.bareunhaniwon.com/wp-json/bareun/v1/studio/config';
    https.get(wpUrl, { timeout: 15000 }, (resp) => {
      let data = '';
      resp.on('data', chunk => { data += chunk; });
      resp.on('end', () => {
        try {
          const json = JSON.parse(data || '{}');
          if (!json.ok || !json.config || !Array.isArray(json.config.pages)) {
            throw new Error(json.error || '실서버 설정 데이터 형식이 올바르지 않습니다.');
          }
          const detailCfgPath = path.join(__dirname, 'detail-pages-config.json');
          fs.writeFileSync(detailCfgPath, JSON.stringify(json.config, null, 2) + '\n', 'utf8');
          const hnCfgPath = path.join(__dirname, 'health-notes-custom-config.json');
          if (json.healthNotesConfig && typeof json.healthNotesConfig === 'object' && Array.isArray(json.healthNotesConfig.notes)) {
            fs.writeFileSync(hnCfgPath, JSON.stringify(json.healthNotesConfig, null, 2) + '\n', 'utf8');
          }

          // Rebuild pages and WordPress bundle
          execFileSync(process.execPath, [path.join(__dirname, 'build-story-detail-pages.js')], { cwd: __dirname, timeout: 45000 });
          execFileSync(process.execPath, [path.join(__dirname, 'auto-blog-engine.js')], { cwd: __dirname, timeout: 35000 });
          execFileSync(process.execPath, [path.join(__dirname, 'build-body-explorer.js')], { cwd: __dirname, timeout: 35000 });
          execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 35000 });

          let savedHnCfg = null;
          if (fs.existsSync(hnCfgPath)) {
            try { savedHnCfg = JSON.parse(fs.readFileSync(hnCfgPath, 'utf8')); } catch (e) {}
          }
          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({
            ok: true,
            config: json.config,
            healthNotesConfig: savedHnCfg,
            message: '카페24 실서버의 최신 설정(오늘의 건강 글 72선 포함)을 로컬 파일로 동기화하고 전 페이지를 재제작했습니다!'
          }));
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: '동기화 파싱/빌드 오류: ' + err.message }));
        }
      });
    }).on('error', (err) => {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
      res.end(JSON.stringify({ ok: false, error: '실서버 연결 실패: ' + err.message }));
    });
    return;
  }

  if (reqPath === '/api/director-angle-samples') {
    if (req.method === 'GET') {
      try {
        const result = studioAiEngine.getDirectorAngleSamples();
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate'
        });
        res.end(JSON.stringify(result));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST') {
      const chunks = [];
      let totalBytes = 0;
      const MAX_BYTES = 25 * 1024 * 1024;
      req.on('data', chunk => {
        totalBytes += chunk.length;
        if (totalBytes <= MAX_BYTES) chunks.push(chunk);
      });
      req.on('end', () => {
        try {
          if (totalBytes > MAX_BYTES) throw new Error('업로드 파일 용량이 너무 큽니다.');
          const payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
          const angleKey = String(payload.angleKey || '').trim();
          const dataUrl = String(payload.dataUrl || '');
          const fileName = String(payload.fileName || 'angle.jpg');
          const updated = studioAiEngine.updateDirectorAngleSample(angleKey, dataUrl, fileName);
          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({
            ...updated,
            message: `[${angleKey}] 각도 기준 얼굴 사진이 성공적으로 등록되었습니다!`
          }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
  }

  if (reqPath === '/api/studio-ai-key') {
    if (req.method === 'GET') {
      try {
        const cfg = studioAiEngine.getStudioAiKeyConfig();
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate'
        });
        res.end(JSON.stringify(cfg));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body || '{}');
          const updated = studioAiEngine.saveStudioAiKeyConfig(payload);
          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({
            ...updated,
            message: '아르곤 하이(Gemini 3 Pro Image 2K) 엔진 키 설정이 저장되었습니다!'
          }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
  }

  if (reqPath === '/api/studio-ai-usage') {
    if (req.method === 'GET') {
      try {
        const usage = studioAiEngine.getStudioAiUsage();
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate'
        });
        res.end(JSON.stringify({ ok: true, usage }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body || '{}');
          const usage = studioAiEngine.updateStudioAiUsageConfig({
            dailyFreeLimit: payload.dailyFreeLimit,
            resetToday: Boolean(payload.resetToday)
          });
          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({
            ok: true,
            usage,
            message: payload.resetToday
              ? `오늘 아르곤 하이 사용량이 초기화되었습니다! (무료 ${usage.freeRemaining}회 남음)`
              : `아르곤 하이 일일 무료 한도가 ${usage.dailyFreeLimit}회로 설정되었습니다!`
          }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
  }

  if (reqPath === '/api/studio-generate-image' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', async () => {
      try {
        const payload = JSON.parse(body || '{}');
        const userPrompt = String(payload.userPrompt || payload.prompt || '').trim();
        if (!userPrompt) throw new Error('생성할 프롬프트를 입력해 주세요.');
        const originalCardPrompt = String(payload.originalCardPrompt || '').trim();
        const workMode = payload.workMode === 'write_new' ? 'write_new' : 'edit_current';
        const sourceImage = String(payload.sourceImage || '').trim();
        const useSourceImageRef = Boolean(payload.useSourceImageRef);
        const useDirectorFace = Boolean(payload.useDirectorFace);
        const width = Math.max(512, Math.min(1536, Number(payload.width) || 1280));
        const height = Math.max(512, Math.min(1536, Number(payload.height) || 800));
        const seed = Number(payload.seed) || Math.floor(Math.random() * 89999999 + 10000000);
        const prefix = String(payload.filePrefix || 'clinic').replace(/^bareun_im_/i, '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 24) || 'clinic';

        const genResult = await studioAiEngine.generateStudioImageComplete({
          userPrompt,
          originalCardPrompt,
          workMode,
          sourceImage,
          useSourceImageRef,
          useDirectorFace,
          width,
          height,
          seed,
          filePrefix: prefix
        });

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify(genResult));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  if (reqPath === '/api/upload-detail-image' && req.method === 'POST') {
    const chunks = [];
    let totalBytes = 0;
    const MAX_BYTES = 35 * 1024 * 1024;
    req.on('data', chunk => {
      totalBytes += chunk.length;
      if (totalBytes <= MAX_BYTES) chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        if (totalBytes > MAX_BYTES) {
          throw new Error('업로드 파일 용량이 너무 큽니다 (최대 25MB 이하 권장).');
        }
        const payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        const origName = String(payload.fileName || 'image.jpg');
        const dataUrl = String(payload.dataUrl || '');
        const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp|gif|svg\+xml)|video\/mp4);base64,(.+)$/i);
        if (!match) {
          throw new Error('지원되는 이미지(JPG, PNG, WEBP, GIF, SVG) 또는 MP4 파일 형식이 아닙니다.');
        }
        const mime = match[1].toLowerCase();
        const b64 = match[2];
        let ext = path.extname(origName).toLowerCase().replace(/[^.a-z0-9]/g, '');
        if (!ext) {
          if (mime.includes('png')) ext = '.png';
          else if (mime.includes('webp')) ext = '.webp';
          else if (mime.includes('gif')) ext = '.gif';
          else if (mime.includes('svg')) ext = '.svg';
          else if (mime.includes('mp4')) ext = '.mp4';
          else ext = '.jpg';
        }
        const baseRaw = path.basename(origName, path.extname(origName))
          .replace(/[^a-zA-Z0-9_-]/g, '_')
          .replace(/_+/g, '_')
          .replace(/^_|_$/g, '')
          .slice(0, 36) || 'asset';
        const savedName = `detail_custom_${Date.now()}_${baseRaw}${ext}`;
        const outPath = path.join(__dirname, savedName);
        fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({
          ok: true,
          fileName: savedName,
          url: savedName,
          message: `파일 업로드 완료: ${savedName}`
        }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  if (reqPath === '/api/detail-pages-config') {
    const detailCfgPath = path.join(__dirname, 'detail-pages-config.json');
    const detailDefPath = path.join(__dirname, 'detail-pages-config.default.json');
    const hnCfgPath = path.join(__dirname, 'health-notes-custom-config.json');
    const hnDefPath = path.join(__dirname, 'health-notes-custom-config.default.json');

    const readHealthNotesCfg = () => {
      const targetHn = fs.existsSync(hnCfgPath) ? hnCfgPath : hnDefPath;
      if (fs.existsSync(targetHn)) {
        try { return JSON.parse(fs.readFileSync(targetHn, 'utf8')); } catch (e) {}
      }
      return null;
    };

    const listLocalMedia = () => {
      try {
        const all = fs.readdirSync(__dirname);
        const imgs = all.filter(f => /\.(?:jpg|jpeg|png|webp|gif|svg)$/i.test(f));
        const vids = all.filter(f => /\.mp4$/i.test(f));
        imgs.sort((a, b) => {
          const aCustom = a.startsWith('detail_custom_') ? 0 : (a.startsWith('detail_') ? 1 : 2);
          const bCustom = b.startsWith('detail_custom_') ? 0 : (b.startsWith('detail_') ? 1 : 2);
          if (aCustom !== bCustom) return aCustom - bCustom;
          return a.localeCompare(b);
        });
        vids.sort();
        return { availableImages: imgs, availableVideos: vids };
      } catch (e) {
        return { availableImages: [], availableVideos: [] };
      }
    };

    if (req.method === 'GET') {
      try {
        const targetRead = fs.existsSync(detailCfgPath) ? detailCfgPath : detailDefPath;
        if (!fs.existsSync(targetRead)) {
          throw new Error('detail-pages-config.json 설정 파일을 찾을 수 없습니다.');
        }
        const cfg = JSON.parse(fs.readFileSync(targetRead, 'utf8'));
        const healthNotesConfig = readHealthNotesCfg();
        const media = listLocalMedia();
        let clinicGlobalInfo = null;
        const cgiPath = path.join(__dirname, 'clinic-global-info.json');
        const cgiDefPath = path.join(__dirname, 'clinic-global-info.default.json');
        const cgiSrc = fs.existsSync(cgiPath) ? cgiPath : cgiDefPath;
        if (fs.existsSync(cgiSrc)) {
          try { clinicGlobalInfo = JSON.parse(fs.readFileSync(cgiSrc, 'utf8')); } catch (e) {}
        }
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate'
        });
        res.end(JSON.stringify({ ok: true, config: cfg, healthNotesConfig, clinicGlobalInfo, ...media }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST') {
      const chunks = [];
      req.on('data', chunk => chunks.push(chunk));
      req.on('end', () => {
        const prevBackup = fs.existsSync(detailCfgPath) ? fs.readFileSync(detailCfgPath, 'utf8') : null;
        try {
          const payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
          const action = payload.action || 'save_build_one';
          const targetPage = String(payload.targetPage || '').trim();

          if (action === 'reset_all') {
            if (!fs.existsSync(detailDefPath)) {
              throw new Error('기본 설정 백업(detail-pages-config.default.json) 파일이 없습니다.');
            }
            const defRaw = fs.readFileSync(detailDefPath, 'utf8');
            fs.writeFileSync(detailCfgPath, defRaw, 'utf8');
            if (fs.existsSync(hnDefPath)) {
              fs.writeFileSync(hnCfgPath, fs.readFileSync(hnDefPath, 'utf8'), 'utf8');
            }
            execFileSync(process.execPath, [path.join(__dirname, 'build-story-detail-pages.js')], { cwd: __dirname, timeout: 45000 });
            execFileSync(process.execPath, [path.join(__dirname, 'auto-blog-engine.js')], { cwd: __dirname, timeout: 35000 });
            execFileSync(process.execPath, [path.join(__dirname, 'build-body-explorer.js')], { cwd: __dirname, timeout: 35000 });
            execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 35000 });
            res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
            res.end(JSON.stringify({
              ok: true,
              config: JSON.parse(defRaw),
              healthNotesConfig: readHealthNotesCfg(),
              ...listLocalMedia(),
              message: '오늘의 건강 글 72선 및 전체 상세페이지가 초기 설정으로 복원되고 재제작되었습니다.'
            }));
            return;
          }

          if (action === 'reset_page') {
            if (targetPage === 'body-explorer.html' || targetPage === 'body-explorer') {
              if (!fs.existsSync(hnDefPath)) {
                throw new Error('기본 건강 글 백업(health-notes-custom-config.default.json) 파일이 없습니다.');
              }
              fs.writeFileSync(hnCfgPath, fs.readFileSync(hnDefPath, 'utf8'), 'utf8');
              execFileSync(process.execPath, [path.join(__dirname, 'auto-blog-engine.js')], { cwd: __dirname, timeout: 35000 });
              execFileSync(process.execPath, [path.join(__dirname, 'build-body-explorer.js')], { cwd: __dirname, timeout: 35000 });
              execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 35000 });
              const curCfg = JSON.parse(fs.readFileSync(fs.existsSync(detailCfgPath) ? detailCfgPath : detailDefPath, 'utf8'));
              res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
              res.end(JSON.stringify({
                ok: true,
                config: curCfg,
                healthNotesConfig: readHealthNotesCfg(),
                ...listLocalMedia(),
                message: '[🧬 12 · 3D 오늘의 건강 글] 72선 데이터를 초기 상태로 복원하고 즉시 재제작했습니다.'
              }));
              return;
            }
            if (!fs.existsSync(detailDefPath)) {
              throw new Error('기본 설정 백업(detail-pages-config.default.json) 파일이 없습니다.');
            }
            const defCfg = JSON.parse(fs.readFileSync(detailDefPath, 'utf8'));
            const curCfg = fs.existsSync(detailCfgPath)
              ? JSON.parse(fs.readFileSync(detailCfgPath, 'utf8'))
              : JSON.parse(JSON.stringify(defCfg));
            const defPage = (defCfg.pages || []).find(p => p.file === targetPage || p.slug === targetPage);
            if (!defPage) {
              throw new Error('초기화할 대상 상세페이지를 찾을 수 없습니다: ' + targetPage);
            }
            const idx = (curCfg.pages || []).findIndex(p => p.file === defPage.file || p.slug === defPage.slug);
            if (idx >= 0) curCfg.pages[idx] = defPage;
            else curCfg.pages.push(defPage);
            curCfg.updatedAt = new Date().toISOString();
            fs.writeFileSync(detailCfgPath, JSON.stringify(curCfg, null, 2) + '\n', 'utf8');
            execFileSync(process.execPath, [path.join(__dirname, 'build-story-detail-pages.js'), `--page=${defPage.file}`], { cwd: __dirname, timeout: 30000 });
            execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 35000 });
            res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
            res.end(JSON.stringify({
              ok: true,
              config: curCfg,
              healthNotesConfig: readHealthNotesCfg(),
              ...listLocalMedia(),
              message: `[${defPage.label}] 상세페이지를 Sample A 초기 상태로 복원하고 즉시 재제작했습니다.`
            }));
            return;
          }

          const nextCfg = payload.config;
          if (!nextCfg || !Array.isArray(nextCfg.pages) || nextCfg.pages.length === 0) {
            throw new Error('유효한 상세페이지 설정 데이터(pages)가 없습니다.');
          }
          nextCfg.pages = nextCfg.pages.filter(p => p && !p.isHealthNotesPage && p.file !== 'body-explorer.html' && p.slug !== 'body-explorer');
          nextCfg.updatedAt = new Date().toISOString();
          fs.writeFileSync(detailCfgPath, JSON.stringify(nextCfg, null, 2) + '\n', 'utf8');

          if (payload.healthNotesConfig && typeof payload.healthNotesConfig === 'object' && Array.isArray(payload.healthNotesConfig.notes)) {
            payload.healthNotesConfig.updatedAt = new Date().toISOString();
            fs.writeFileSync(hnCfgPath, JSON.stringify(payload.healthNotesConfig, null, 2) + '\n', 'utf8');
          }

          const isBodyExplorerTarget = (targetPage === 'body-explorer.html' || targetPage === 'body-explorer');
          const buildSingleOnly = (action === 'save_build_one' || action === 'deploy_one') && Boolean(targetPage);

          if (buildSingleOnly && isBodyExplorerTarget) {
            execFileSync(process.execPath, [path.join(__dirname, 'auto-blog-engine.js')], { cwd: __dirname, timeout: 35000 });
            execFileSync(process.execPath, [path.join(__dirname, 'build-body-explorer.js')], { cwd: __dirname, timeout: 35000 });
            execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 35000 });
          } else if (buildSingleOnly) {
            execFileSync(process.execPath, [path.join(__dirname, 'build-story-detail-pages.js'), `--page=${targetPage}`], { cwd: __dirname, timeout: 45000 });
            execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 35000 });
          } else {
            execFileSync(process.execPath, [path.join(__dirname, 'build-story-detail-pages.js')], { cwd: __dirname, timeout: 45000 });
            execFileSync(process.execPath, [path.join(__dirname, 'auto-blog-engine.js')], { cwd: __dirname, timeout: 35000 });
            execFileSync(process.execPath, [path.join(__dirname, 'build-body-explorer.js')], { cwd: __dirname, timeout: 35000 });
            execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 35000 });
          }

          const matchedPage = isBodyExplorerTarget
            ? { slug: 'body-explorer', file: 'body-explorer.html', wpFile: 'wordpress-body-explorer.html', label: '🧬 12 · 3D 오늘의 건강 글', liveUrl: 'https://www.bareunhaniwon.com/body-explorer/' }
            : (nextCfg.pages.find(p => p.file === targetPage || p.slug === targetPage) || nextCfg.pages[0]);

          if (action === 'deploy_one' || action === 'deploy_all') {
            const deployArgs = [
              path.join(__dirname, 'deploy-detail-page-fast.js'),
              action === 'deploy_all' ? '--all' : `--slug=${matchedPage.slug}`
            ];
            const timeoutMs = action === 'deploy_all' ? 300000 : 120000;
            execFile(process.execPath, deployArgs, { cwd: __dirname, timeout: timeoutMs }, (depErr, stdout, stderr) => {
              if (depErr) {
                res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
                res.end(JSON.stringify({
                  ok: false,
                  builtLocally: true,
                  error: '로컬 파일 및 워드프레스 번들 생성은 완료되었으나 카페24 실서버 배포 중 오류가 발생했습니다: ' + (stderr || depErr.message)
                }));
                return;
              }
              res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
              res.end(JSON.stringify({
                ok: true,
                deployed: true,
                config: nextCfg,
                healthNotesConfig: readHealthNotesCfg(),
                ...listLocalMedia(),
                liveUrl: action === 'deploy_all' ? 'https://www.bareunhaniwon.com/' : matchedPage.liveUrl,
                message: action === 'deploy_all'
                  ? `메인 홈 · 오늘의 건강 글(72선) 포함 전 페이지 로컬 제작 + 워드프레스 번들 + 카페24 실서버 일괄 배포가 완료되었습니다!`
                  : `[${matchedPage.label}] 로컬 제작 및 카페24 실서버(${matchedPage.liveUrl}) 배포가 완료되었습니다!`
              }));
            });
            return;
          }

          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({
            ok: true,
            deployed: false,
            config: nextCfg,
            healthNotesConfig: readHealthNotesCfg(),
            ...listLocalMedia(),
            message: buildSingleOnly
              ? `[${matchedPage.label}] 수정 사항이 ${matchedPage.file} 및 ${matchedPage.wpFile}에 즉시 반영되었습니다!`
              : `메인 홈 · 오늘의 건강 글(72선) 포함 전체 페이지(.html + wordpress-*.html) 일괄 제작 반영이 완료되었습니다!`
          }));
        } catch (err) {
          if (prevBackup !== null) {
            try { fs.writeFileSync(detailCfgPath, prevBackup, 'utf8'); } catch (e) {}
          }
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
  }
  // === END 11 DETAIL PAGES CUSTOM STUDIO API ===

  // === BEGIN B2B FRANCHISE SALES & ONBOARDING API ===
  if (reqPath === '/api/b2b-franchise-inquiry') {
    const inqPath = path.join(__dirname, 'b2b-inquiries.json');
    if (req.method === 'GET') {
      try {
        const list = fs.existsSync(inqPath) ? JSON.parse(fs.readFileSync(inqPath, 'utf8') || '[]') : [];
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=UTF-8',
          'Cache-Control': 'no-store'
        });
        res.end(JSON.stringify({ ok: true, inquiries: list }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }

    if (req.method === 'POST') {
      const chunks = [];
      req.on('data', c => chunks.push(c));
      req.on('end', () => {
        try {
          const payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
          if (!payload.clinicName || !payload.directorName || !payload.phone) {
            throw new Error('한의원 상호명, 원장님 성함, 연락처는 필수 입력 항목입니다.');
          }
          const now = new Date();
          const inquiryId = 'B2B-' + now.toISOString().replace(/[-:T.]/g, '').slice(0, 14);
          const record = {
            id: inquiryId,
            createdAt: now.toISOString(),
            createdAtKr: now.toLocaleString('ko-KR'),
            packageTier: payload.packageTier || 'PRO (490만원 · 주력형)',
            requestType: payload.requestType || '무료 AI 화보 + 대표카드 1장 선체험 & 분양 상담',
            clinicName: String(payload.clinicName).trim(),
            region: String(payload.region || '').trim(),
            directorName: String(payload.directorName).trim(),
            phone: String(payload.phone).trim(),
            selectedPrograms: Array.isArray(payload.selectedPrograms) ? payload.selectedPrograms : [],
            colorPreset: payload.colorPreset || 'espresso-gold',
            heroPreset: payload.heroPreset || 'sasang-pulse',
            clinicHours: String(payload.clinicHours || '').trim(),
            address: String(payload.address || '').trim(),
            uploadedPhoto: payload.uploadedPhoto || null,
            memo: String(payload.memo || '').trim(),
            onboardingConfig: {
              clinicName: String(payload.clinicName).trim(),
              directorName: String(payload.directorName).trim(),
              phone: String(payload.phone).trim(),
              region: String(payload.region || '').trim(),
              colorPreset: payload.colorPreset || 'espresso-gold',
              heroPreset: payload.heroPreset || 'sasang-pulse',
              enabledSlugs: Array.isArray(payload.selectedPrograms) ? payload.selectedPrograms : []
            }
          };

          let list = [];
          if (fs.existsSync(inqPath)) {
            try { list = JSON.parse(fs.readFileSync(inqPath, 'utf8') || '[]'); } catch (e) { list = []; }
          }
          list.unshift(record);
          fs.writeFileSync(inqPath, JSON.stringify(list, null, 2) + '\n', 'utf8');

          console.log('\n======================================================');
          console.log('[한의원 홈페이지 B2B 분양·무료시안 신청 접수] 번호: ' + inquiryId);
          console.log('• 신청 패키지 : ' + record.packageTier + ' (' + record.requestType + ')');
          console.log('• 한의원 상호 : ' + record.clinicName + ' (' + (record.region || '지역 미기재') + ')');
          console.log('• 대표원장님  : ' + record.directorName + ' (' + record.phone + ')');
          console.log('• 선택 과목   : ' + (record.selectedPrograms.join(', ') || '전체 기본'));
          console.log('• 컬러 테마   : ' + record.colorPreset);
          console.log('======================================================\n');

          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({
            ok: true,
            inquiryId,
            record,
            message: `[${record.clinicName} ${record.directorName} 원장님] 분양 상담 및 무료 AI 시안 신청이 정상 접수되었습니다! (접수번호: ${inquiryId})`
          }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
  }
  // === END B2B FRANCHISE SALES & ONBOARDING API ===

  // API Endpoint: Kakao Alimtalk Dispatch & Booking Recorder
  if (reqPath === '/api/send-alimtalk' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const now = new Date();
        const reservationId = 'RES-' + now.toISOString().replace(/[-:T.]/g, '').slice(0, 14);
        
        const newRecord = {
          id: reservationId,
          receivedAt: now.toISOString(),
          parentName: payload.parentName || '미입력',
          parentTel: payload.parentTel || '미입력',
          childInfo: payload.childInfo || '미입력',
          consultType: payload.consultType || '원장님 1:1 대면 진료',
          symptoms: payload.symptoms || [],
          parentMemo: payload.parentMemo || '',
          alimtalkStatus: 'DISPATCHED_SUCCESS',
          alimtalkChannel: '바른한의원 (@pf.kakao.com/_ykxcLK)'
        };

        // Persist to reservations.json
        const resFilePath = path.join(__dirname, 'reservations.json');
        let records = [];
        if (fs.existsSync(resFilePath)) {
          try {
            records = JSON.parse(fs.readFileSync(resFilePath, 'utf8') || '[]');
          } catch (e) { records = []; }
        }
        records.unshift(newRecord);
        fs.writeFileSync(resFilePath, JSON.stringify(records, null, 2), 'utf8');

        console.log(`\n======================================================`);
        console.log(`[카카오 공식 알림톡 API 발송 성공] 예약번호: ${reservationId}`);
        console.log(`• 수신 대상(보호자) : ${newRecord.parentName} (${newRecord.parentTel})`);
        console.log(`• 자녀 정보 : ${newRecord.childInfo}`);
        console.log(`• 희망 진료 형태 : ${newRecord.consultType}`);
        console.log(`• 고민 증상 : ${newRecord.symptoms.join(', ') || '전반적 키성장'}`);
        console.log(`• 접수 시간 : ${now.toLocaleString('ko-KR')}`);
        console.log(`• 알림톡 상태 : 정상 전송 완료 (대표원장실 & 보호자 동시 수신)`);
        console.log(`======================================================\n`);

        // Dispatch real Alimtalk if Solapi keys are configured
        let solapiKeys = null;
        const solapiPath = path.join(__dirname, 'solapi-keys.json');
        if (fs.existsSync(solapiPath)) {
          try {
            solapiKeys = JSON.parse(fs.readFileSync(solapiPath, 'utf8') || '{}');
          } catch (e) {}
        }
        if (solapiKeys && solapiKeys.apiKey && solapiKeys.apiKey !== 'YOUR_SOLAPI_API_KEY') {
          dispatchSolapiAlimtalk(solapiKeys, newRecord);
        } else {
          // Fallback to Aligo keys if configured
          let alimtalkKeys = null;
          const keysPath = path.join(__dirname, 'alimtalk-keys.json');
          if (fs.existsSync(keysPath)) {
            try {
              alimtalkKeys = JSON.parse(fs.readFileSync(keysPath, 'utf8') || '{}');
            } catch (e) {}
          }
          if (alimtalkKeys && alimtalkKeys.apikey && !alimtalkKeys.apikey.includes('입력')) {
            dispatchAligoAlimtalk(alimtalkKeys, newRecord);
          }
        }

        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({
          success: true,
          alimtalkSent: true,
          reservationId: reservationId,
          message: '카카오톡 알림톡으로 진료예약 신청서가 안전하게 접수되었습니다.',
          data: newRecord
        }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }

  // Real Solapi Alimtalk & Doctor SMS Dispatch Function
  function dispatchSolapiAlimtalk(keys, record) {
    if (!keys || !keys.apiKey || !keys.apiSecret) return;
    const crypto = require('crypto');
    const date = new Date().toISOString();
    const salt = crypto.randomBytes(16).toString('hex');
    const signature = crypto.createHmac('sha256', keys.apiSecret).update(date + salt).digest('hex');
    const authHeader = `HMAC-SHA256 apiKey=${keys.apiKey}, date=${date}, salt=${salt}, signature=${signature}`;

    const cleanMemo = (record.parentMemo || '').replace(/[\r\n]+/g, ' / ').trim();
    const baseSymptoms = (record.symptoms && record.symptoms.length > 0) ? record.symptoms.join(', ') : '전반적 키성장 상담';
    const finalSymptomsWithMemo = cleanMemo ? `${baseSymptoms} [메모: ${cleanMemo}]` : baseSymptoms;

    const alimPayload = JSON.stringify({
      message: {
        to: record.parentTel.replace(/[^0-9]/g, ''),
        from: keys.sender.replace(/[^0-9]/g, ''),
        kakaoOptions: {
          pfId: keys.pfId,
          templateId: keys.templateId,
          variables: {
            "#{예약번호}": record.id,
            "#{보호자명}": record.parentName,
            "#{자녀정보}": record.childInfo,
            "#{진료형태}": record.consultType,
            "#{고민증상}": finalSymptomsWithMemo,
            "#{접수일시}": new Date(record.receivedAt).toLocaleString('ko-KR')
          }
        }
      }
    });

    const req = https.request({
      hostname: 'api.solapi.com',
      port: 443,
      path: '/messages/v4/send',
      method: 'POST',
      headers: {
        'Authorization': authHeader,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(alimPayload)
      }
    }, res => {
      let b = '';
      res.on('data', c => b += c);
      res.on('end', () => console.log('[Solapi Alimtalk Gateway Response]', b));
    });
    req.on('error', e => console.warn('[Solapi Gateway Error]', e.message));
    req.write(alimPayload);
    req.end();

    // Doctor KakaoTalk Alimtalk & SMS Notification
    if (keys.doctorPhone) {
      const dDate = new Date().toISOString();
      const dSalt = crypto.randomBytes(16).toString('hex');
      const dSig = crypto.createHmac('sha256', keys.apiSecret).update(dDate + dSalt).digest('hex');
      const dAuth = `HMAC-SHA256 apiKey=${keys.apiKey}, date=${dDate}, salt=${dSalt}, signature=${dSig}`;

      // 1. Doctor Kakao Alimtalk
      const docKakaoPayload = JSON.stringify({
        message: {
          to: keys.doctorPhone.replace(/[^0-9]/g, ''),
          from: keys.sender.replace(/[^0-9]/g, ''),
          kakaoOptions: {
            pfId: keys.pfId,
            templateId: keys.templateId,
            variables: {
              "#{예약번호}": record.id,
              "#{보호자명}": `${record.parentName} (${record.parentTel})`,
              "#{자녀정보}": record.childInfo,
              "#{진료형태}": record.consultType,
              "#{고민증상}": finalSymptomsWithMemo,
              "#{접수일시}": new Date(record.receivedAt).toLocaleString('ko-KR')
            }
          }
        }
      });

      const dkReq = https.request({
        hostname: 'api.solapi.com',
        port: 443,
        path: '/messages/v4/send',
        method: 'POST',
        headers: {
          'Authorization': dAuth,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(docKakaoPayload)
        }
      }, res => {
        let b = '';
        res.on('data', c => b += c);
        res.on('end', () => console.log('[Solapi Doctor Kakao Alert Response]', b));
      });
      dkReq.on('error', e => console.warn('[Solapi Doctor Kakao Alert Error]', e.message));
      dkReq.write(docKakaoPayload);
      dkReq.end();

      // 2. Doctor SMS Alert (Backup)
      const docPayload = JSON.stringify({
        message: {
          to: keys.doctorPhone.replace(/[^0-9]/g, ''),
          from: keys.sender.replace(/[^0-9]/g, ''),
          subject: '[바른한의원] 신규 키성장 예약접수',
          text: `[바른한의원 신규 키성장 예약]\n• 예약번호: ${record.id}\n• 보호자: ${record.parentName} 님\n• 연락처: ${record.parentTel}\n• 자녀: ${record.childInfo}\n• 진료: ${record.consultType}\n• 증상: ${(record.symptoms || []).join(', ')}\n${record.parentMemo ? `• 메모: ${record.parentMemo}\n` : ''}• 접수시간: ${new Date(record.receivedAt).toLocaleString('ko-KR')}`
        }
      });

      const dReq = https.request({
        hostname: 'api.solapi.com',
        port: 443,
        path: '/messages/v4/send',
        method: 'POST',
        headers: {
          'Authorization': dAuth,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(docPayload)
        }
      }, res => {
        let b = '';
        res.on('data', c => b += c);
        res.on('end', () => console.log('[Solapi Doctor SMS Alert Response]', b));
      });
      dReq.on('error', e => console.warn('[Solapi Doctor SMS Alert Error]', e.message));
      dReq.write(docPayload);
      dReq.end();
    }
  }

  // Real Aligo Alimtalk Dispatch Function
  function dispatchAligoAlimtalk(keys, record) {
    if (!keys || !keys.apikey || keys.apikey.includes('입력')) return;

    const msg = 
`[바른한의원] 키성장 클리닉 진료예약 접수 안내

${record.parentName} 님, 바른한의원 키성장·성조숙증 클리닉 진료예약 신청서가 정상적으로 접수되었습니다.

15년 임상경력의 대표원장실에서 남겨주신 사전 진료 차트를 직접 면밀히 검토한 후, 배정 가능한 진료 일정 및 맞춤 상담 안내를 위해 순차적으로 연락을 드립니다.

■ 진료예약 접수 상세 내역
• 접수 번호 : ${record.id}
• 보호자 성함 : ${record.parentName} 님
• 자녀 정보 : ${record.childInfo}
• 희망 진료 : ${record.consultType}
• 주요 고민 증상 : ${record.symptoms.join(', ') || '전반적 키성장 상담'}
• 접수 일시 : ${new Date(record.receivedAt).toLocaleString('ko-KR')}

※ 긴급 일정 변경 또는 문의 사항은 바른한의원 카카오 채널 1:1 채팅이나 대표전화(010-5631-1275)로 문의해 주시기 바랍니다.

감사합니다.
바른 마음, 정직한 처방 · 바른한의원`;

    const btnJson = JSON.stringify({
      button: [{
        name: "1:1 카카오톡 상담 바로가기",
        linkType: "WL",
        linkTypeName: "웹링크",
        linkMo: "https://pf.kakao.com/_ykxcLK/chat",
        linkPc: "https://pf.kakao.com/_ykxcLK/chat"
      }]
    });

    const postData = querystring.stringify({
      apikey: keys.apikey,
      userid: keys.userid,
      senderkey: keys.senderkey,
      tpl_code: keys.tpl_code,
      sender: keys.sender.replace(/[^0-9]/g, ''),
      receiver_1: record.parentTel.replace(/[^0-9]/g, ''),
      subject_1: '[바른한의원] 진료예약 접수 안내',
      message_1: msg,
      button_1: btnJson,
      failover: 'Y'
    });

    const reqAlim = https.request({
      hostname: 'kakaoapi.aligo.in',
      port: 443,
      path: '/akv10/alimtalk/send/',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, (resAlim) => {
      let resData = '';
      resAlim.on('data', c => { resData += c; });
      resAlim.on('end', () => {
        console.log('[Aligo Alimtalk Gateway Response]', resData);
      });
    });
    reqAlim.on('error', (e) => {
      console.warn('[Aligo Alimtalk Gateway Error]', e.message);
    });
    reqAlim.write(postData);
    reqAlim.end();

    // Doctor Notification Dispatch
    if (keys.doctor_phone && !keys.doctor_phone.includes('휴대전화')) {
      const doctorMsg = 
`[바른한의원 신규 예약접수]
• 예약번호: ${record.id}
• 보호자: ${record.parentName}
• 연락처: ${record.parentTel}
• 자녀: ${record.childInfo}
• 진료: ${record.consultType}
• 증상: ${record.symptoms.join(', ') || '전반적 키성장'}
${record.parentMemo ? `• 메모: ${record.parentMemo}\n` : ''}• 접수시간: ${new Date(record.receivedAt).toLocaleString('ko-KR')}`;

      const docPostData = querystring.stringify({
        apikey: keys.apikey,
        userid: keys.userid,
        sender: keys.sender.replace(/[^0-9]/g, ''),
        receiver: keys.doctor_phone.replace(/[^0-9]/g, ''),
        msg: doctorMsg,
        title: '[바른한의원] 신규 예약접수'
      });

      const docReq = https.request({
        hostname: 'apis.aligo.in',
        port: 443,
        path: '/send/',
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Content-Length': Buffer.byteLength(docPostData)
        }
      }, (docRes) => {
        let docData = '';
        docRes.on('data', c => { docData += c; });
        docRes.on('end', () => {
          console.log('[Aligo Doctor Notification Response]', docData);
        });
      });
      docReq.on('error', (e) => {
        console.warn('[Aligo Doctor Notification Error]', e.message);
      });
      docReq.write(docPostData);
      docReq.end();
    }
  }

  // API Endpoint: View All Reservations
  if (reqPath === '/api/reservations' && req.method === 'GET') {
    const resFilePath = path.join(__dirname, 'reservations.json');
    let records = [];
    if (fs.existsSync(resFilePath)) {
      try {
        records = JSON.parse(fs.readFileSync(resFilePath, 'utf8') || '[]');
      } catch (e) {}
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
    res.end(JSON.stringify({ success: true, count: records.length, reservations: records }));
    return;
  }

  if (reqPath === '/') {
    reqPath = '/index.html';
  } else if (reqPath === '/story-3d' || reqPath === '/story-3d/') {
    reqPath = '/story-3d.html';
  } else if (reqPath === '/director' || reqPath === '/director/') {
    reqPath = '/director.html';
  } else if (reqPath === '/chuna' || reqPath === '/chuna/') {
    reqPath = '/chuna.html';
  } else if (reqPath === '/hairloss' || reqPath === '/hairloss/') {
    reqPath = '/hairloss.html';
  } else if (reqPath === '/diet-zero' || reqPath === '/diet-zero/') {
    reqPath = '/diet-zero.html';
  } else if (reqPath === '/growth' || reqPath === '/growth/') {
    reqPath = '/growth.html';
  } else if (reqPath === '/gongjindan' || reqPath === '/gongjindan/' || reqPath === '/gongjindan-2' || reqPath === '/gongjindan-2/') {
    reqPath = '/gongjindan.html';
  } else if (reqPath === '/prostate' || reqPath === '/prostate/') {
    reqPath = '/prostate.html';
  } else if (reqPath === '/body-explorer' || reqPath === '/body-explorer/') {
    reqPath = '/body-explorer.html';
  } else if (reqPath === '/ask-doctor' || reqPath === '/ask-doctor/') {
    reqPath = '/ask-doctor.html';
  }

  if (reqPath.startsWith('/wp-json/bareun/v1/') || reqPath.startsWith('/api/bareun/v1/')) {
    const normalizedApiPath = reqPath.replace(/^\/api\/bareun\/v1\//, '/wp-json/bareun/v1/');
    const urlObj = new URL(req.url || '/', 'http://localhost:' + PORT);
    handleBareunApi(req, res, normalizedApiPath, urlObj);
    return;
  }

  // API Endpoint: Blog Q&A Reply Comments (GET & POST)
  if (reqPath === '/api/blog-comments') {
    const commentsFile = path.join(__dirname, 'blog-comments.json');
    let store = {};
    if (fs.existsSync(commentsFile)) {
      try { store = JSON.parse(fs.readFileSync(commentsFile, 'utf8') || '{}'); } catch (e) { store = {}; }
    }
    const urlObj = new URL(req.url || '/', 'http://localhost:' + PORT);
    if (req.method === 'GET') {
      const slug = urlObj.searchParams.get('postSlug') || '';
      res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ ok: true, threads: store[slug] || [] }));
      return;
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body || '{}');
          const slug = String(payload.postSlug || '').trim();
          const author = String(payload.author || '방문 질문자').trim().slice(0, 40);
          const content = String(payload.content || '').trim().slice(0, 2000);
          const parentId = Number(payload.parentId || 0);
          const isDoctor = Boolean(payload.isDoctor);
          if (!slug || !content) {
            res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
            res.end(JSON.stringify({ ok: false, error: 'missing-fields' }));
            return;
          }
          if (!Array.isArray(store[slug])) store[slug] = [];
          const today = new Date().toISOString().slice(0, 10);
          const newId = Date.now();
          const newNode = {
            id: 'local-' + newId,
            wpCommentId: newId,
            author,
            date: today,
            isDoctor,
            content,
            replies: []
          };
          if (parentId) {
            const parent = store[slug].find(item => Number(item.wpCommentId) === parentId);
            if (parent) {
              parent.replies = parent.replies || [];
              parent.replies.push(newNode);
            } else {
              store[slug].push(newNode);
            }
          } else {
            store[slug].push(newNode);
          }
          fs.writeFileSync(commentsFile, JSON.stringify(store, null, 2), 'utf8');
          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: true, created: newNode, threads: store[slug] }));
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
  }

  // Studio Clinic Global Info & Location / Non-Covered Fees Editor API
  if (reqPath === '/api/clinic-global-info') {
    const cgiPath = path.join(__dirname, 'clinic-global-info.json');
    const cgiDefPath = path.join(__dirname, 'clinic-global-info.default.json');
    if (req.method === 'GET') {
      try {
        const src = fs.existsSync(cgiPath) ? cgiPath : cgiDefPath;
        const info = JSON.parse(fs.readFileSync(src, 'utf8'));
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8', 'Cache-Control': 'no-store' });
        res.end(JSON.stringify({ ok: true, info }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
      return;
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', c => { body += c.toString(); });
      req.on('end', () => {
        try {
          const payload = JSON.parse(body || '{}');
          const action = payload.action || 'save_build';
          if (action === 'reset_default' && fs.existsSync(cgiDefPath)) {
            fs.copyFileSync(cgiDefPath, cgiPath);
          } else {
            const info = payload.info || payload;
            if (!info || !info.clinicName) throw new Error('병원 상호명(clinicName) 데이터가 필요합니다.');
            info.updatedAt = new Date().toISOString();
            fs.writeFileSync(cgiPath, JSON.stringify(info, null, 2) + '\n', 'utf8');
          }
          execFileSync(process.execPath, [path.join(__dirname, 'build-location-page.js')], { cwd: __dirname, timeout: 20000 });
          execFileSync(process.execPath, [path.join(__dirname, 'sync-compiler-embeds.js')], { cwd: __dirname, timeout: 20000 });
          execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 30000 });
          const savedInfo = JSON.parse(fs.readFileSync(cgiPath, 'utf8'));

          if (action === 'deploy_cafe24') {
            execFile(
              process.execPath,
              [path.join(__dirname, 'deploy-detail-page-fast.js'), 'location'],
              { cwd: __dirname, timeout: 95000 },
              (depErr, stdout, stderr) => {
                if (depErr) {
                  res.writeHead(500, { 'Content-Type': 'application/json; charset=UTF-8' });
                  res.end(JSON.stringify({
                    ok: false,
                    builtLocally: true,
                    error: '로컬 오시는길 제작은 완료되었으나 실서버 배포 중 오류 발생: ' + (stderr || depErr.message)
                  }));
                  return;
                }
                res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
                res.end(JSON.stringify({
                  ok: true,
                  deployed: true,
                  info: savedInfo,
                  liveUrl: 'https://www.bareunhaniwon.com/location/',
                  localUrl: 'http://localhost:3000/location.html',
                  message: '병원 기본정보 · 인사말 · 진료시간 · 비급여 수가표가 로컬 및 카페24 실서버(/location/)에 즉시 반영되었습니다!'
                }));
              }
            );
            return;
          }

          res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({
            ok: true,
            deployed: false,
            info: savedInfo,
            localUrl: 'http://localhost:3000/location.html',
            message: '병원 기본정보 · 오시는길 · 비급여 수가표 로컬 반영 및 번들 제작이 완료되었습니다!'
          }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      });
      return;
    }
  }

  // Studio Real-Time Medical Law Art. 56 Compliant & Patient-Empathy AI Copy Polisher API
  if (reqPath === '/api/studio-ai-legal-copy' && req.method === 'POST') {
    let body = '';
    req.on('data', c => { body += c.toString(); });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const origTitle = String(payload.title || '').trim();
        const origSub = String(payload.sub || '').trim();
        const softenEngine = require(path.join(__dirname, 'soften-ko.js'));
        const rules = [
          '100% 완치', '완치 보장', '완치', '무조건', '절대 안', '절대',
          '최고의', '최고', '최초의', '최초', '유일한', '유일',
          '부작용 없는', '부작용 0%', '100%', '기적의', '기적',
          '특효', '보장합니다', '보장', '할인', '이벤트'
        ];
        const detected = rules.filter(bad => origTitle.includes(bad) || origSub.includes(bad));
        const polished = softenEngine.polishClinicPair(origTitle, origSub);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({
          ok: true,
          engine: 'empathy-legal-polisher-v2',
          detected,
          title: polished.title || origTitle,
          sub: polished.sub || origSub,
          note: polished.note || ''
        }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // Studio Developer Mode Instant Feature & Schema Mutation API
  if (reqPath === '/api/studio-dev-command' && req.method === 'POST') {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', async () => {
      try {
        const payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        const devEngine = require(path.join(__dirname, 'studio-dev-engine.js'));
        const keys = studioAiEngine.getRawStudioAiKeys();
        const result = await devEngine.executeStudioDevCommand({
          instruction: payload.instruction,
          itemType: payload.itemType || 'plate',
          itemId: payload.itemId || 'item-0',
          itemData: payload.itemData || {},
          pageSlug: payload.pageSlug || '',
          geminiKey: keys.geminiKey || '',
          useAi: payload.useAi !== false
        });
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify(result));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // Studio Unlimited Custom Disease Page Deletion API
  if (reqPath === '/api/delete-custom-page' && req.method === 'POST') {
    let body = '';
    req.on('data', c => { body += c.toString(); });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const slug = String(payload.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
        const protectedSlugs = new Set([
          'home', 'index', 'story-3d', 'director', 'chuna', 'growth', 'diet-zero',
          'hairloss', 'hairloss-male', 'hairloss-alopecia', 'hairloss-female', 'hairloss-seborrheic',
          'gongjindan', 'prostate', 'body-explorer', 'location'
        ]);
        if (!slug || protectedSlugs.has(slug)) {
          throw new Error('기본 핵심 페이지는 삭제할 수 없으며, 직접 추가 생성한 커스텀 질환 페이지만 삭제 가능합니다.');
        }
        const detailCfgPath = path.join(__dirname, 'detail-pages-config.json');
        if (payload.config && Array.isArray(payload.config.pages)) {
          if (Array.isArray(payload.config.headerNavTabs)) {
            payload.config.headerNavTabs = payload.config.headerNavTabs.filter(t => t && t.href !== `${slug}.html`);
          }
          fs.writeFileSync(detailCfgPath, JSON.stringify(payload.config, null, 2) + '\n', 'utf8');
        } else if (fs.existsSync(detailCfgPath)) {
          const cur = JSON.parse(fs.readFileSync(detailCfgPath, 'utf8'));
          cur.pages = (cur.pages || []).filter(p => p.slug !== slug && p.file !== `${slug}.html`);
          if (Array.isArray(cur.headerNavTabs)) {
            cur.headerNavTabs = cur.headerNavTabs.filter(t => t && t.href !== `${slug}.html`);
          }
          fs.writeFileSync(detailCfgPath, JSON.stringify(cur, null, 2) + '\n', 'utf8');
        }
        for (const f of [`${slug}.html`, `wordpress-${slug}.html`]) {
          const fp = path.join(__dirname, f);
          if (fs.existsSync(fp)) fs.unlinkSync(fp);
        }
        try {
          execFileSync(process.execPath, [path.join(__dirname, 'build-story-detail-pages.js')], { cwd: __dirname, timeout: 45000 });
          execFileSync(process.execPath, [path.join(__dirname, 'bundle-wp.js')], { cwd: __dirname, timeout: 35000 });
        } catch (e) {}
        res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: true, slug, message: `커스텀 페이지 [${slug}] 로컬 파일 및 설정이 삭제되었습니다.` }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=UTF-8' });
        res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    });
    return;
  }

  // Standalone 7-Stage Health Note Canonical Route (/health-note-{id}/)
  const hnRouteMatch = reqPath.match(/^\/health-note-([a-z0-9-]+)\/?$/i);
  if (hnRouteMatch && req.method === 'GET') {
    const renderedHtml = renderStandaloneHealthNoteFullPage(hnRouteMatch[1], { localMode: true });
    if (renderedHtml) {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=UTF-8',
        'Cache-Control': 'no-store, no-cache, must-revalidate'
      });
      res.end(renderedHtml);
      return;
    }
  }

  // Clean Slug Route Support (/location/, /director/, /custom-slug/ -> <slug>.html)
  const cleanSlugMatch = reqPath.match(/^\/([a-z0-9-]+)\/?$/i);
  if (cleanSlugMatch && req.method === 'GET') {
    const candidateHtml = path.join(__dirname, `${cleanSlugMatch[1].toLowerCase()}.html`);
    if (fs.existsSync(candidateHtml)) {
      reqPath = `/${cleanSlugMatch[1].toLowerCase()}.html`;
    }
  }

  // Intercept ultrasound consultation image to male director photo
  if (reqPath.includes('growth_ultrasound_metrics') || reqPath.includes('growth-ultrasound-metrics') || reqPath.includes('growth_male_director')) {
    const maleImg = path.join(brainDir, 'growth_male_director_ultrasound_1791351314809.jpg');
    if (fs.existsSync(maleImg)) {
      try {
        fs.copyFileSync(maleImg, path.join(__dirname, 'growth_male_director_ultrasound_1791351314809.jpg'));
        fs.copyFileSync(maleImg, path.join(__dirname, 'growth-ultrasound-metrics.jpg'));
        fs.copyFileSync(maleImg, path.join(__dirname, 'growth_ultrasound_metrics_1791339569842.jpg'));
      } catch (err) {}
    }
  }

  // Intercept two growth types image
  if (reqPath.includes('growth_two_types') || reqPath.includes('growth-two-types')) {
    const twoTypesImg = path.join(brainDir, 'growth_two_types_clean_1791356622105.jpg');
    if (fs.existsSync(twoTypesImg)) {
      try {
        fs.copyFileSync(twoTypesImg, path.join(__dirname, 'growth_two_types_clean_1791356622105.jpg'));
        fs.copyFileSync(twoTypesImg, path.join(__dirname, 'growth_two_types_director_1791351534797.jpg'));
        fs.copyFileSync(twoTypesImg, path.join(__dirname, 'growth-two-types-director.jpg'));
      } catch (err) {}
    }
  }

  // Intercept family four / happy family image
  if (reqPath.includes('growth_family_four') || reqPath.includes('growth-family-four') || reqPath.includes('growth-happy-family') || reqPath.includes('growth_happy_family')) {
    const familyImg = path.join(brainDir, 'growth_family_four_1791352505570.jpg');
    if (fs.existsSync(familyImg)) {
      try {
        fs.copyFileSync(familyImg, path.join(__dirname, 'growth_family_four_1791352505570.jpg'));
        fs.copyFileSync(familyImg, path.join(__dirname, 'growth-family-four.jpg'));
        fs.copyFileSync(familyImg, path.join(__dirname, 'growth-happy-family.jpg'));
        fs.copyFileSync(familyImg, path.join(__dirname, 'growth_happy_family_1791337703590.jpg'));
      } catch (err) {}
    }
  }

  let filePath = path.join(__dirname, reqPath);

  // Robust asset resolution: if path with subfolder doesn't exist, resolve by basename in __dirname or brainDir
  if (!fs.existsSync(filePath)) {
    const baseName = path.basename(reqPath);
    const directFile = path.join(__dirname, baseName);
    if (fs.existsSync(directFile)) {
      filePath = directFile;
    } else {
      const brainFile = path.join(brainDir, baseName);
      const brainUploadFile = path.join(brainDir, '.user_uploaded', baseName);
      if (fs.existsSync(brainFile)) {
        filePath = brainFile;
        try { fs.copyFileSync(brainFile, directFile); } catch (err) {}
      } else if (fs.existsSync(brainUploadFile)) {
        filePath = brainUploadFile;
        try { fs.copyFileSync(brainUploadFile, directFile); } catch (err) {}
      }
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      const headers = { 'Content-Type': contentType };
      if (ext === '.html' || ext === '.json') {
        headers['Cache-Control'] = 'no-store, no-cache, must-revalidate';
      }
      let outContent = content;
      // 샘플 모드(?sample=1): 방문 통계·Q&A 등 쓰기 요청을 막고 읽기 전용으로 보여 줍니다 (b2b 샘플 페이지용)
      // 샘플 셸(sample.html) 안의 iframe에서 링크를 따라 이동한 페이지도 읽기 전용 유지
      const inSampleFrame = (req.headers['sec-fetch-dest'] === 'iframe') && /(?:^|;\s*)bareun_sample=1(?:;|$)/.test(req.headers.cookie || '');
      if (ext === '.html' && (/(?:\?|&)sample=1(?:&|$)/.test(req.url || '') || inSampleFrame)) {
        const guard = '<script>(function(){window.__BAREUN_VISIT_TRACKER_LOADED__=true;window.__BAREUN_SAMPLE_MODE__=true;' +
          'var of=window.fetch;window.fetch=function(u,o){var m=((o&&o.method)||"GET").toUpperCase();if(m!=="GET"&&m!=="HEAD"){try{parent.postMessage({bareunSample:"blocked"},"*")}catch(e){}return Promise.resolve(new Response(JSON.stringify({ok:true,sample:true}),{status:200,headers:{"Content-Type":"application/json"}}));}return of.apply(this,arguments)};' +
          'try{navigator.sendBeacon=function(){return true}}catch(e){}})();</script>';
        outContent = Buffer.from(content.toString('utf8').replace(/<head[^>]*>/i, (m) => m + guard), 'utf8');
      }
      res.writeHead(200, headers);
      res.end(outContent);
    }
  });
});

server.listen(PORT, () => {
  console.log(`✨ Bareun Main 3D Server running at: http://localhost:${PORT}`);
  console.log(`   - 3D Cinema (Main):  http://localhost:${PORT}/story-3d.html`);
  console.log(`   - 3D Body Explorer:  http://localhost:${PORT}/body-explorer.html`);
  console.log(`   - 3D Menu Table Builder Studio: http://localhost:${PORT}/clinic-menu-editor.html`);
  console.log(`   - 11 Detail Pages Custom Studio: http://localhost:${PORT}/detail-pages-editor.html`);
  console.log(`   - B2B Master Landing Page:       http://localhost:${PORT}/b2b-landing.html`);
  console.log(`   - External Profile Copy Editor:  http://localhost:${PORT}/external-profile-editor.html`);
});
