#!/usr/bin/env node
'use strict';

/**
 * 바른한의원 대전본점 홈페이지 건강글 노출 진단 CLI (읽기 전용 · 비용 0원 · 동결 파일 무변경)
 *
 * 점검 항목:
 *  1) XML 사이트맵(wp-sitemap.xml) 및 RSS 피드(/feed/) 건강글 수록 여부
 *  2) 초기 서버 HTML 내부 연결(<a href="/health-note-...">) 존재 여부 (외딴섬 점검)
 *  3) 최신 건강글(body-notes API) 첫 문장 숫자 직답(numericLead) 비율 및 누락 글 목록
 *  4) 전체 건강글(wp-sitemap + body-notes) 주제별 발행 균형(여성·갱년기 등 빈칸 탐지)
 *
 * 사용법:
 *   node homepage/healthnote-exposure-audit.js
 *   node homepage/healthnote-exposure-audit.js --json
 */

const https = require('https');
const { URL } = require('url');

const SITE_ORIGIN = 'https://www.bareunhaniwon.com';
const CUTOFF_DATE = '2026-11-18';
const CHECK_PAGES = [
  '/',
  '/body-explorer/',
  '/chuna/',
  '/growth/',
  '/prostate/',
  '/hairloss/'
];
const JSON_MODE = process.argv.includes('--json');

const TOPIC_BUCKETS = [
  { key: 'knee', label: '키성장·무릎' },
  { key: 'cervical', label: '목·거북목·추나' },
  { key: 'lumbar', label: '허리·골반·추나' },
  { key: 'gut', label: '다이어트·대사' },
  { key: 'digest', label: '위장·역류성식도염' },
  { key: 'prostate', label: '전립선·배뇨' },
  { key: 'gongjindan', label: '공진단·피로' },
  { key: 'syncope', label: '자율신경·수면·어지럼' },
  { key: 'uterus', label: '여성·생리불순·갱년기' },
  { key: 'spec11', label: '특화질환 시리즈' }
];

function fetchText(rawUrl, redirectsLeft = 5) {
  return new Promise((resolve, reject) => {
    let parsed;
    try {
      parsed = new URL(rawUrl, SITE_ORIGIN);
    } catch (err) {
      reject(err);
      return;
    }
    const req = https.get(
      {
        hostname: parsed.hostname,
        path: parsed.pathname + parsed.search,
        port: parsed.port || 443,
        headers: {
          'User-Agent': 'BareunHealthNoteExposureAudit/1.1 (+https://www.bareunhaniwon.com)',
          'Accept': 'text/html,application/xml,application/json;q=0.9,*/*;q=0.8'
        },
        timeout: 15000
      },
      (res) => {
        const status = res.statusCode || 0;
        if ([301, 302, 303, 307, 308].includes(status) && res.headers.location && redirectsLeft > 0) {
          res.resume();
          const nextUrl = new URL(res.headers.location, parsed).toString();
          resolve(fetchText(nextUrl, redirectsLeft - 1));
          return;
        }
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          resolve({
            url: parsed.toString(),
            status,
            body: Buffer.concat(chunks).toString('utf8')
          });
        });
      }
    );
    req.on('timeout', () => req.destroy(new Error(`Timeout fetching ${rawUrl}`)));
    req.on('error', reject);
  });
}

function stripTags(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractFirstSentence(text) {
  const clean = stripTags(text);
  if (!clean) return '';
  const m = clean.match(/^(.+?[.!?。…])(?:\s|$)/);
  if (m && m[1].trim().length >= 8) return m[1].trim();
  return clean.slice(0, 140).trim();
}

function extractSlugFromUrlOrItem(val) {
  const s = String(val || '').trim();
  if (!s) return '';
  const m = s.match(/\/?(health-note-[a-z0-9-]+)\/?/i);
  if (m) return m[1].toLowerCase();
  if (/^[a-z0-9-]+$/i.test(s)) return `health-note-${s.toLowerCase()}`;
  return '';
}

function extractDateFromSlugOrMeta(item) {
  const raw = String(item.publishDate || item.date || item.lastReviewed || '');
  const dm = raw.match(/(\d{4}-\d{2}-\d{2})/);
  if (dm) return dm[1];
  const slug = extractSlugFromUrlOrItem(item.slug || item.id || item.link || item.url);
  const sm = slug.match(/(\d{4})(\d{2})(\d{2})$/);
  if (sm) return `${sm[1]}-${sm[2]}-${sm[3]}`;
  return '';
}

function inferBucketFromSlug(slug, partId) {
  const p = String(partId || '').toLowerCase().trim();
  if (TOPIC_BUCKETS.some((b) => b.key === p)) return p;
  if (p === 'pelvis') return 'prostate';
  if (p === 'heart' || p === 'brain') return 'syncope';
  const s = String(slug || '').toLowerCase().replace(/^health-note-/, '');
  for (const b of TOPIC_BUCKETS) {
    if (s.startsWith(b.key + '-') || s === b.key) return b.key;
  }
  if (s.startsWith('pelvis-')) return 'prostate';
  if (s.startsWith('heart-') || s.startsWith('brain-') || s.startsWith('insomnia-') || s.startsWith('sleep-')) return 'syncope';
  if (s.startsWith('hairloss-') || s.startsWith('alopecia-')) return 'scalp';
  if (s.startsWith('diet-')) return 'gut';
  if (s.startsWith('growth-')) return 'knee';
  return 'other';
}

function extractHealthNoteHrefs(html) {
  const found = new Set();
  const re = /href\s*=\s*["']([^"']*health-note-[a-z0-9-]+\/?[^"']*)["']/gi;
  let m;
  while ((m = re.exec(String(html || ''))) !== null) {
    const slug = extractSlugFromUrlOrItem(m[1]);
    if (slug) found.add(slug);
  }
  return Array.from(found);
}

function extractXmlLocs(xml) {
  const out = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let m;
  while ((m = re.exec(String(xml || ''))) !== null) out.push(m[1].trim());
  return out;
}

function extractRssLinks(xml) {
  const out = [];
  const re = /<item>[\s\S]*?<link>\s*([^<\s]+)\s*<\/link>[\s\S]*?<\/item>/gi;
  let m;
  while ((m = re.exec(String(xml || ''))) !== null) out.push(m[1].trim());
  return out;
}

async function fetchLatestNotes() {
  const warnings = [];
  let source = 'body-notes';
  let meta = { todayKst: '', nextUpdateKst: '', autoReady: null, lastCronLog: null };
  let rawNotes = [];

  try {
    const res = await fetchText(`${SITE_ORIGIN}/wp-json/bareun/v1/body-notes`);
    if (res.status >= 200 && res.status < 300) {
      const d = JSON.parse(res.body);
      rawNotes = Array.isArray(d.notes) ? d.notes : [];
      meta = {
        todayKst: d.todayKst || '',
        nextUpdateKst: d.nextUpdateKst || '',
        autoReady: typeof d.autoReady === 'boolean' ? d.autoReady : null,
        lastCronLog: d.lastCronLog || null
      };
    } else {
      warnings.push(`body-notes HTTP ${res.status}`);
    }
  } catch (err) {
    warnings.push(`body-notes error: ${err.message}`);
  }

  const bySlug = new Map();
  for (const item of rawNotes) {
    const slug = extractSlugFromUrlOrItem(item.slug || item.id || item.link || item.url);
    if (!slug) continue;
    const title = typeof item.title === 'object' && item.title ? stripTags(item.title.rendered) : stripTags(item.title);
    const date = extractDateFromSlugOrMeta(item);
    const bucket = inferBucketFromSlug(slug, item.partId || item.part);
    const directText = item.directAnswer || item.summary || (item.excerpt && item.excerpt.rendered) || '';
    const firstSentence = extractFirstSentence(directText);
    const hasNumericLead = /\d/.test(firstSentence);
    bySlug.set(slug, {
      slug,
      id: item.id || slug.replace(/^health-note-/, ''),
      title: title || slug,
      date,
      partId: String(item.partId || '').toLowerCase(),
      bucket,
      views: typeof item.views === 'number' ? item.views : 0,
      url: `${SITE_ORIGIN}/${slug}/`,
      firstSentence,
      hasNumericLead
    });
  }

  const notes = Array.from(bySlug.values()).sort((a, b) => {
    if (a.date && b.date && a.date !== b.date) return b.date.localeCompare(a.date);
    return b.slug.localeCompare(a.slug);
  });

  return { source, meta, notes, warnings };
}

async function fetchSitemapSlugs() {
  const warnings = [];
  const allHealthNoteSlugs = new Set();

  try {
    const rootRes = await fetchText(`${SITE_ORIGIN}/wp-sitemap.xml`);
    if (rootRes.status < 200 || rootRes.status >= 300) {
      warnings.push(`wp-sitemap.xml HTTP ${rootRes.status}`);
      return { rootStatus: rootRes.status, childSitemaps: [], slugs: [], warnings };
    }
    const locs = extractXmlLocs(rootRes.body);
    const childUrls = locs.filter((loc) => /sitemap/i.test(loc) && /post/i.test(loc));
    for (const loc of locs) {
      const m = loc.match(/\/(health-note-[a-z0-9-]+)\/?$/i);
      if (m) allHealthNoteSlugs.add(m[1].toLowerCase());
    }

    const childResults = await Promise.all(
      Array.from(new Set(childUrls)).map(async (u) => {
        try {
          const r = await fetchText(u);
          if (r.status >= 200 && r.status < 300) {
            const childLocs = extractXmlLocs(r.body);
            let matched = 0;
            for (const c of childLocs) {
              const m = c.match(/\/(health-note-[a-z0-9-]+)\/?$/i);
              if (m) {
                allHealthNoteSlugs.add(m[1].toLowerCase());
                matched++;
              }
            }
            return { url: u, status: r.status, totalLocs: childLocs.length, healthNoteLocs: matched };
          }
          warnings.push(`child sitemap ${u} HTTP ${r.status}`);
          return { url: u, status: r.status, totalLocs: 0, healthNoteLocs: 0 };
        } catch (err) {
          warnings.push(`child sitemap ${u} error: ${err.message}`);
          return { url: u, status: 0, totalLocs: 0, healthNoteLocs: 0 };
        }
      })
    );

    return { rootStatus: rootRes.status, childSitemaps: childResults, slugs: Array.from(allHealthNoteSlugs), warnings };
  } catch (err) {
    warnings.push(`wp-sitemap.xml error: ${err.message}`);
    return { rootStatus: 0, childSitemaps: [], slugs: [], warnings };
  }
}

async function fetchFeedSlugs() {
  try {
    const res = await fetchText(`${SITE_ORIGIN}/feed/`);
    if (res.status < 200 || res.status >= 300) {
      return { status: res.status, totalItems: 0, slugs: [], warning: `feed HTTP ${res.status}` };
    }
    const links = extractRssLinks(res.body);
    const slugs = Array.from(
      new Set(
        links
          .map((l) => {
            const m = l.match(/\/(health-note-[a-z0-9-]+)\/?$/i);
            return m ? m[1].toLowerCase() : '';
          })
          .filter(Boolean)
      )
    );
    return { status: res.status, totalItems: links.length, slugs, warning: null };
  } catch (err) {
    return { status: 0, totalItems: 0, slugs: [], warning: err.message };
  }
}

async function checkSsrLinks() {
  const results = [];
  for (const p of CHECK_PAGES) {
    try {
      const res = await fetchText(`${SITE_ORIGIN}${p}`);
      const hrefSlugs = res.status >= 200 && res.status < 300 ? extractHealthNoteHrefs(res.body) : [];
      const postCutoffSlugs = hrefSlugs.filter((s) => {
        const dt = extractDateFromSlugOrMeta({ slug: s });
        return dt && dt > CUTOFF_DATE;
      });
      results.push({
        path: p,
        status: res.status,
        totalHealthNoteLinks: hrefSlugs.length,
        postCutoffLinks: postCutoffSlugs.length,
        sampleLinks: hrefSlugs.slice(0, 3)
      });
    } catch (err) {
      results.push({
        path: p,
        status: 0,
        totalHealthNoteLinks: 0,
        postCutoffLinks: 0,
        error: err.message
      });
    }
  }
  return results;
}

async function main() {
  const checkedAt = new Date().toISOString();
  const [notesRes, sitemapRes, feedRes, ssrChecks] = await Promise.all([
    fetchLatestNotes(),
    fetchSitemapSlugs(),
    fetchFeedSlugs(),
    checkSsrLinks()
  ]);

  const sitemapSet = new Set(sitemapRes.slugs);
  const feedSet = new Set(feedRes.slugs);

  const inSitemap = notesRes.notes.filter((n) => sitemapSet.has(n.slug)).length;
  const missingFromSitemap = notesRes.notes
    .filter((n) => !sitemapSet.has(n.slug))
    .map((n) => ({ slug: n.slug, date: n.date, title: n.title }));

  const latest = notesRes.notes;
  const numericLeadCount = latest.filter((n) => n.hasNumericLead).length;
  const missingNumericLead = latest
    .filter((n) => !n.hasNumericLead)
    .map((n) => ({
      slug: n.slug,
      date: n.date,
      bucket: n.bucket,
      title: n.title,
      firstSentence: n.firstSentence
    }));

  // All-time topic distribution from sitemap slugs
  const bucketCounts = {};
  for (const b of TOPIC_BUCKETS) bucketCounts[b.key] = 0;
  let otherCount = 0;
  for (const slug of sitemapRes.slugs) {
    const bk = inferBucketFromSlug(slug, '');
    if (Object.prototype.hasOwnProperty.call(bucketCounts, bk)) {
      bucketCounts[bk]++;
    } else {
      otherCount++;
    }
  }

  const postCutoffSitemapCount = sitemapRes.slugs.filter((s) => {
    const dt = extractDateFromSlugOrMeta({ slug: s });
    return dt && dt > CUTOFF_DATE;
  }).length;

  const avgBucket = sitemapRes.slugs.length ? sitemapRes.slugs.length / TOPIC_BUCKETS.length : 0;
  const weakTopics = TOPIC_BUCKETS.filter((b) => bucketCounts[b.key] === 0 || bucketCounts[b.key] < Math.max(3, Math.floor(avgBucket * 0.5))).map((b) => b.key);

  const report = {
    checkedAt,
    site: SITE_ORIGIN,
    cutoffDate: CUTOFF_DATE,
    publishingStatus: notesRes.meta,
    totals: {
      sitemapHealthNotes: sitemapRes.slugs.length,
      postCutoffSitemapNotes: postCutoffSitemapCount,
      latestApiNotes: latest.length,
      latestCoveredInSitemap: inSitemap,
      feedHealthNotes: feedRes.slugs.length
    },
    sitemap: {
      rootStatus: sitemapRes.rootStatus,
      childSitemaps: sitemapRes.childSitemaps,
      missingLatestFromSitemapCount: missingFromSitemap.length,
      missingLatestFromSitemap: missingFromSitemap
    },
    feed: {
      status: feedRes.status,
      totalItems: feedRes.totalItems,
      healthNoteItems: feedRes.slugs.length,
      latestInFeedCount: latest.filter((n) => feedSet.has(n.slug)).length
    },
    internalLinkOrphanCheck: ssrChecks,
    orphanSummary: {
      checkedPages: ssrChecks.length,
      pagesWithZeroPostCutoffLinks: ssrChecks.filter((c) => c.postCutoffLinks === 0).length
    },
    numericLeadAudit: {
      checkedLatest: latest.length,
      withNumericLead: numericLeadCount,
      ratePct: latest.length ? Math.round((numericLeadCount / latest.length) * 100) : 0,
      missing: missingNumericLead
    },
    topicBalanceFromSitemap: {
      counts: bucketCounts,
      otherCount,
      weakTopics
    },
    warnings: [
      ...notesRes.warnings,
      ...sitemapRes.warnings,
      ...(feedRes.warning ? [feedRes.warning] : [])
    ]
  };

  if (JSON_MODE) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log('=== 바른한의원 홈페이지 건강글 노출 진단 (읽기 전용 · 0원) ===');
  console.log(`점검 시각: ${checkedAt}`);
  if (notesRes.meta.lastCronLog && notesRes.meta.lastCronLog.status) {
    console.log(`최근 자동 발행 상태: ${notesRes.meta.lastCronLog.status} (${notesRes.meta.lastCronLog.at || ''}) | 다음 예정일: ${notesRes.meta.nextUpdateKst || '-'}`);
  }

  console.log('\n[1] 사이트맵 & RSS 피드 수록 현황');
  console.log(`- XML 사이트맵(wp-sitemap.xml): HTTP ${report.sitemap.rootStatus}, 건강글 총 ${report.totals.sitemapHealthNotes}편 (${CUTOFF_DATE} 이후 신규: ${postCutoffSitemapCount}편)`);
  console.log(`- 최신 ${latest.length}편 사이트맵 수록 매칭: ${inSitemap}/${latest.length}편 (누락 ${missingFromSitemap.length}편)`);
  console.log(`- RSS 피드(/feed/): HTTP ${report.feed.status}, 전체 ${report.feed.totalItems}건 중 건강글 ${report.feed.healthNoteItems}건`);

  console.log(`\n[2] 초기 서버 HTML 내부 연결(외딴섬) 점검 (기준일: ${CUTOFF_DATE} 이후)`);
  for (const c of ssrChecks) {
    const flag = c.postCutoffLinks > 0 ? '연결됨' : '외딴섬(신규0개)';
    console.log(`- ${c.path} (HTTP ${c.status}): 전체 건강글 링크 ${c.totalHealthNoteLinks}개 | ${CUTOFF_DATE} 이후 신규 링크 ${c.postCutoffLinks}개 -> ${flag}`);
  }

  console.log(`\n[3] 최신 ${latest.length}편 첫 문장 숫자 직답(numericLead) 점검`);
  console.log(`- 통과: ${numericLeadCount}/${latest.length}편 (${report.numericLeadAudit.ratePct}%)`);
  if (missingNumericLead.length) {
    console.log('- 첫 문장 숫자 누락 글:');
    for (const m of missingNumericLead) {
      console.log(`  * [${m.date || '날짜미상'}] (${m.bucket}) ${m.title} :: "${m.firstSentence.slice(0, 80)}"`);
    }
  }

  console.log('\n[4] 전체 사이트맵 주제별 발행 균형');
  console.log(
    TOPIC_BUCKETS.map((b) => `${b.label}(${b.key}): ${bucketCounts[b.key]}`).join(' | ') +
      (otherCount ? ` | 기타: ${otherCount}` : '')
  );
  if (weakTopics.length) {
    console.log(`- 보강 권장 주제: ${weakTopics.join(', ')}`);
  }

  if (report.warnings.length) {
    console.log('\n[참고 경고]');
    for (const w of report.warnings) console.log(`- ${w}`);
  }
}

main().catch((err) => {
  console.error('AUDIT_FATAL:', err && err.message ? err.message : err);
  process.exit(1);
});
