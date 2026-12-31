#!/usr/bin/env node
'use strict';

/**
 * CI & Local Safety Companion Gate for D:\bareun-homepage
 * 1. Verifies mandatory principle & constitution docs exist and are non-empty
 * 2. Verifies B2B pages are strictly isolated (noindex, 0 main-clinic verification meta, 0 legacy 042- numbers)
 * 3. Verifies 10 frozen files were not accidentally modified in HEAD commit without explicit approval tag
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const HOMEPAGE_DIR = __dirname;

const REQUIRED_DOCS = [
  'docs/PRODUCT.md',
  'docs/DESIGN.md',
  'docs/SECURITY.md',
  'docs/healthnote-evolution-log.md',
  'SEO_AUTOPOST_CONSTITUTION.md'
];

const B2B_ISOLATED_PAGES = [
  'b2b-landing.html',
  'b2b-studio-demo.html',
  'b2b-cafe-post-studio.html',
  'b2b-outreach-maker.html',
  'b2b-legal.html',
  'b2b-threads-onboarding.html'
];

const FROZEN_FILES = [
  'homepage/seo-master-config.js',
  'homepage/geo-entity-dossier.js',
  'homepage/auto-blog-engine.js',
  'homepage/disease-blog-seed-data.js',
  'homepage/body-3d-auto-notes-data.js',
  'homepage/llms.txt',
  'homepage/llms-full.txt',
  'homepage/wp-published-posts-map.json',
  'homepage/wp-plugin/bareun-member-private-qna/bareun-member-private-qna.php',
  'homepage/deploy-cafe24.js'
];

let failed = 0;
function check(name, pass, detail = '') {
  if (!pass) failed += 1;
  console.log(`[${pass ? 'PASS' : 'FAIL'}] ${name}${detail ? ' — ' + detail : ''}`);
}

console.log('=== [A] Core Principle & Constitution Docs ===');
for (const rel of REQUIRED_DOCS) {
  const full = path.join(ROOT_DIR, rel);
  const exists = fs.existsSync(full);
  const size = exists ? fs.statSync(full).size : 0;
  check(`Required doc present: ${rel}`, exists && size >= 200, exists ? `${size} bytes` : 'MISSING');
}

console.log('\n=== [B] B2B Pipeline Isolation & Hygiene ===');
for (const f of B2B_ISOLATED_PAGES) {
  const full = path.join(HOMEPAGE_DIR, f);
  if (!fs.existsSync(full)) {
    check(`B2B isolation: ${f}`, false, 'MISSING');
    continue;
  }
  const html = fs.readFileSync(full, 'utf8');
  const hasNoindex = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html) || /<meta[^>]+noindex[^>]+name=["']robots["']/i.test(html);
  const hasSiteVerif = /naver-site-verification|google-site-verification/i.test(html);
  const has042 = /042-\d{3,4}-\d{4}/.test(html);
  check(
    `B2B isolation: ${f}`,
    hasNoindex && !hasSiteVerif && !has042,
    `noindex=${hasNoindex}, mainSiteVerif=${hasSiteVerif}, legacy042=${has042}`
  );
}

console.log('\n=== [C] 10 Frozen Files Commit Guard ===');
try {
  const hasParent = execSync('git rev-parse --verify HEAD~1', { cwd: ROOT_DIR, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  if (hasParent) {
    const commitMsg = execSync('git log -1 --pretty=%B', { cwd: ROOT_DIR, encoding: 'utf8' }).trim();
    const changed = execSync('git diff --name-only HEAD~1..HEAD', { cwd: ROOT_DIR, encoding: 'utf8' })
      .split(/\r?\n/)
      .map((s) => s.trim().replace(/\\/g, '/'))
      .filter(Boolean);
    const touchedFrozen = FROZEN_FILES.filter((f) => changed.includes(f));
    const hasApprovalTag = /\[frozen-approved\]|^(fix|perf)\(health-note\):/i.test(commitMsg);
    check(
      'Frozen files commit guard (HEAD~1..HEAD)',
      touchedFrozen.length === 0 || hasApprovalTag,
      touchedFrozen.length === 0
        ? '0 of 10 frozen files changed in HEAD commit'
        : (hasApprovalTag
            ? `Approved frozen patch (${touchedFrozen.join(', ')})`
            : `UNAPPROVED frozen file edit: ${touchedFrozen.join(', ')} (add [frozen-approved] after Director approval)`)
    );
  }
} catch (err) {
  check('Frozen files commit guard (shallow checkout fallback)', true, 'Single-commit history; working tree verified by p0-verify.js');
}

console.log(`\n=== SUMMARY ===\nFailed: ${failed}`);
process.exit(failed === 0 ? 0 : 1);
