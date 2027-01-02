#!/usr/bin/env node
'use strict';

/**
 * Weekly Automated Health-Note Survival, Visual Hygiene & Medical-Law Monitor
 * Target: https://www.bareunhaniwon.com/
 * Cost: 0 KRW (strictly read-only public HTML + REST inspection; zero paid API calls)
 *
 * Checks:
 *  1. 2-day auto-publishing survival (flags stall >= 4 days or HTTP 402/429 credit errors)
 *  2. Latest 5 published health-note pages:
 *     - HTTP 200 & 0 PHP fatal/warning errors
 *     - 0 internal slot-label leaks (`슬롯 ①/②/③`)
 *     - 0 sanitizer typo artifacts (`정변화`, `주변화으로`, `장변화으로`, `뇌 뇌`)
 *     - 0 legacy `042-` phone numbers
 *     - All 3 rendered article images exist & load cleanly (HTTP 200, >= 8 KB)
 *  3. Public REST feed (`bareun/v1/body-notes`) returns ok=true with 0 slot-label leaks
 */

const fs = require('fs');
const os = require('os');
const path = require('path');

const ORIGIN = process.env.BAREUN_LIVE_ORIGIN || 'https://www.bareunhaniwon.com';
const MAX_STALE_DAYS = Number(process.env.BAREUN_MAX_STALE_DAYS || 4);
const INSPECT_COUNT = Number(process.env.BAREUN_INSPECT_COUNT || 5);
const VISUAL_AUDIT_POST_COUNT = Number(process.env.BAREUN_VISUAL_AUDIT_COUNT || 3);
const VISUAL_AUDIT_DIR = path.resolve(__dirname, '..', 'docs', 'weekly-visual-audit');
const FORBIDDEN_IMAGE_PATTERNS = [
  /bareun_hn_.*_dir_/i,
  /detail_director_consult\.webp/i,
  /director_exam_card1_ultrasound\.webp/i,
  /director_exam_card5_bodyfat_inbody\.webp/i
];

const checks = [];
function record(name, pass, detail) {
  checks.push({ name, pass: Boolean(pass), detail: String(detail || '') });
  console.log(`[${pass ? 'PASS' : 'FAIL'}] ${name}${detail ? ' — ' + detail : ''}`);
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 20000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...options,
      signal: ctrl.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; BareunWeeklyHealthNoteMonitor/1.0)',
        'Cache-Control': 'no-cache',
        ...(options.headers || {})
      }
    });
  } finally {
    clearTimeout(timer);
  }
}

function getKstTodayDate() {
  const now = new Date();
  const kstMs = now.getTime() + 9 * 60 * 60 * 1000;
  return new Date(kstMs).toISOString().slice(0, 10);
}

function diffDays(dateStrA, dateStrB) {
  const a = Date.parse(dateStrA + 'T00:00:00Z');
  const b = Date.parse(dateStrB + 'T00:00:00Z');
  if (Number.isNaN(a) || Number.isNaN(b)) return 999;
  return Math.floor((a - b) / (24 * 60 * 60 * 1000));
}

async function checkImageAlive(imgUrl) {
  try {
    let res = await fetchWithTimeout(imgUrl, { method: 'HEAD' }, 15000);
    let len = Number(res.headers.get('content-length') || 0);
    if (!res.ok || len === 0) {
      res = await fetchWithTimeout(imgUrl, { method: 'GET' }, 15000);
      const buf = await res.arrayBuffer();
      len = buf.byteLength;
    }
    return { ok: res.ok && len >= 8000, status: res.status, bytes: len, url: imgUrl };
  } catch (err) {
    return { ok: false, status: 0, bytes: 0, url: imgUrl, error: err.message };
  }
}

async function main() {
  const todayKst = getKstTodayDate();
  console.log(`=== Bareun Weekly Health-Note Monitor (${todayKst} KST) ===`);

  // 1. Fetch public REST body-notes feed & cron log
  const notesRes = await fetchWithTimeout(`${ORIGIN}/wp-json/bareun/v1/body-notes`);
  const notesData = notesRes.ok ? await notesRes.json() : null;
  const cronLog = notesData && notesData.lastCronLog ? notesData.lastCronLog : null;
  const cronLogStr = JSON.stringify(cronLog || {});
  const hasBillingError = /\b(402|429)\b|credit|quota|billing|RESOURCE_EXHAUSTED/i.test(cronLogStr);
  record(
    'REST body-notes API & Auto-Cron Credit Health',
    Boolean(notesRes.ok && notesData && notesData.ok && !hasBillingError),
    `HTTP ${notesRes.status}, autoReady=${notesData?.autoReady}, billingAlert=${hasBillingError}, lastCron=${cronLogStr.slice(0, 140)}`
  );

  // Check REST captions for slot prefix leaks
  const recentNotes = Array.isArray(notesData?.notes) ? notesData.notes.slice(-6) : [];
  const restCaptionsStr = recentNotes
    .map((n) => [n.empathyIllustCaption, n.deepIllustCaption, n.routineIllustCaption].filter(Boolean).join(' '))
    .join(' ');
  const restSlotLeaks = (restCaptionsStr.match(/슬롯\s*[①②③]/g) || []).length;
  record(
    'REST body-notes Captions Clean (0 slot prefixes)',
    restSlotLeaks === 0,
    `recentChecked=${recentNotes.length}, slotLeaks=${restSlotLeaks}`
  );

  // 2. Fetch latest WordPress published posts
  const postsRes = await fetchWithTimeout(`${ORIGIN}/wp-json/wp/v2/posts?per_page=10&_fields=id,date,slug,link,title`);
  const totalPosts = Number(postsRes.headers.get('x-wp-total') || 0);
  const posts = postsRes.ok ? await postsRes.json() : [];
  const healthPosts = Array.isArray(posts)
    ? posts.filter((p) => String(p.slug || '').startsWith('health-note-'))
    : [];

  const newest = healthPosts[0];
  const newestDate = newest ? String(newest.date || '').slice(0, 10) : '';
  const staleDays = newestDate ? diffDays(todayKst, newestDate) : 999;
  record(
    `2-Day Publishing Freshness (<= ${MAX_STALE_DAYS} days since latest post)`,
    Boolean(newest && staleDays <= MAX_STALE_DAYS && totalPosts >= 120),
    `totalPosts=${totalPosts}, latest=${newestDate} (${staleDays}d ago), slug=${newest?.slug || 'none'}`
  );

  // 3. Inspect latest 5 live health-note HTML pages + 3 images each
  const targets = healthPosts.slice(0, INSPECT_COUNT);
  const visualAuditFiles = [];
  const bespokeDirectorQueue = [];
  for (let i = 0; i < targets.length; i++) {
    const p = targets[i];
    const pDate = String(p.date || '').slice(0, 10);
    const pageUrl = `${p.link}${p.link.includes('?') ? '&' : '?'}nocache=${Date.now()}`;
    const res = await fetchWithTimeout(pageUrl);
    const html = await res.text();

    const phpErr = /Fatal error|Parse error|Warning:|Notice:|Uncaught Error/i.test(html);
    const slotLeaks = (html.match(/슬롯\s*[①②③]/g) || []).length;
    const typoLeaks = (html.match(/정변화|주변화으로|장변화으로|단변화으로|유변화으로|뇌\s+뇌/g) || []).length;
    const legacy042 = (html.match(/042-\d{3,4}-\d{4}/g) || []).length;

    // Extract the 3 editorial figure images inside <figure ...><img src="...">
    const figureImgs = [...html.matchAll(/<figure[^>]*>[\s\S]*?<img[^>]+src=["']([^"']+)["'][^>]*>/gi)]
      .map((m) => m[1])
      .filter((u) => /^https?:\/\//i.test(u))
      .slice(0, 3);

    const imgResults = [];
    const forbiddenHits = [];
    for (const u of figureImgs) {
      imgResults.push(await checkImageAlive(u));
      if (FORBIDDEN_IMAGE_PATTERNS.some((rx) => rx.test(u))) {
        forbiddenHits.push(u);
      }
    }
    const brokenImgs = imgResults.filter((r) => !r.ok);

    // Download newest posts' 3 figure images locally for mandatory AI eye-check (extra limbs, wrong subject, distorted face)
    if (i < VISUAL_AUDIT_POST_COUNT) {
      try {
        fs.mkdirSync(VISUAL_AUDIT_DIR, { recursive: true });
        for (let si = 0; si < figureImgs.length; si++) {
          const imgUrl = figureImgs[si];
          const ext = /\.webp(\?|$)/i.test(imgUrl) ? 'webp' : (/\.png(\?|$)/i.test(imgUrl) ? 'png' : 'jpg');
          const safeSlug = String(p.slug || ('post_' + i)).replace(/[^a-z0-9\-]/gi, '').slice(0, 48);
          const localFile = path.join(VISUAL_AUDIT_DIR, `p${i + 1}_${pDate}_${safeSlug}_slot${si + 1}.${ext}`);
          const r = await fetchWithTimeout(imgUrl, { method: 'GET' }, 15000);
          if (r.ok) {
            const buf = Buffer.from(await r.arrayBuffer());
            fs.writeFileSync(localFile, buf);
            visualAuditFiles.push({ postDate: pDate, slug: p.slug, slot: si + 1, url: imgUrl, localPath: localFile });
          }
        }
        const slot3Url = figureImgs[2] || '';
        if (/raw\.githubusercontent\.com\/ajwei0508-cpu\/bareun-homepage\/main\/homepage\/webp\//i.test(slot3Url)) {
          const cleanNoteId = String(p.slug || '').replace(/^health-note-/i, '');
          const cleanTitle = String(p.title && p.title.rendered ? p.title.rendered : '').replace(/<[^>]+>/g, '').trim();
          bespokeDirectorQueue.push({ postDate: pDate, noteId: cleanNoteId, title: cleanTitle, currentSlot3: slot3Url });
        }
      } catch (e) {}
    }

    // Direct answer numeric check (informational metric for winning-logic tracking)
    const daMatch = html.match(/class=["']direct-answer-capsule["'][^>]*>([\s\S]*?)<\/p>/i);
    const directAnswerText = daMatch ? daMatch[1].replace(/<[^>]+>/g, '').trim() : '';
    const firstSentence = directAnswerText.split(/[.?!]/)[0] || '';
    const hasNumericFirstSentence = /\d/.test(firstSentence);

    const pageOk =
      res.status === 200 &&
      !phpErr &&
      slotLeaks === 0 &&
      typoLeaks === 0 &&
      legacy042 === 0 &&
      figureImgs.length >= 3 &&
      brokenImgs.length === 0 &&
      forbiddenHits.length === 0;

    record(
      `Live Note #${i + 1} (${pDate} · ${p.slug})`,
      pageOk,
      `HTTP=${res.status}, phpErr=${phpErr}, slot=${slotLeaks}, typo=${typoLeaks}, 042=${legacy042}, imgs=${imgResults.length - brokenImgs.length}/${figureImgs.length}, forbiddenImgs=${forbiddenHits.length}, numericLead=${hasNumericFirstSentence}`
    );
  }

  if (visualAuditFiles.length > 0) {
    console.log('\n=== VISUAL EYE-CHECK FILES (INSPECT EVERY FILE WITH read_file) ===');
    for (const vf of visualAuditFiles) {
      console.log(`EYE_CHECK | ${vf.postDate} | slot${vf.slot} | ${vf.slug} | ${vf.localPath}`);
    }
  }
  if (bespokeDirectorQueue.length > 0) {
    console.log('\n=== BESPOKE 0-KRW DIRECTOR PORTRAIT UPGRADE QUEUE (MASTER-MARKETING RECIPE) ===');
    for (const bq of bespokeDirectorQueue) {
      console.log(`NEEDS_BESPOKE_DIRECTOR | ${bq.postDate} | ${bq.noteId} | ${bq.title}`);
    }
  }

  const failed = checks.filter((c) => !c.pass);
  const summary = {
    checkedAtKst: todayKst,
    origin: ORIGIN,
    totalPosts,
    latestPostDate: newestDate,
    staleDays,
    totalChecks: checks.length,
    passed: checks.length - failed.length,
    failed: failed.length,
    allPassed: failed.length === 0
  };

  console.log('\n=== WEEKLY MONITOR SUMMARY ===');
  console.log(JSON.stringify(summary, null, 2));
  process.exit(summary.allPassed ? 0 : 1);
}

main().catch((err) => {
  console.error('[weekly-healthnote-check FATAL]', err);
  process.exit(1);
});
