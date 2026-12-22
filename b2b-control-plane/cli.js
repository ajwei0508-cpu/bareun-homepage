#!/usr/bin/env node
'use strict';
/**
 * (주)바른컨설팅 · 바른 메디웹 B2B 운영 CLI
 * 사용법:
 *   node b2b-control-plane/cli.js register --config=b2b-provisioning/<slug>.json
 *   node b2b-control-plane/cli.js set-status --slug=<slug> --status=ACTIVE|PAUSED|CANCELLED --reason="사유"
 *   node b2b-control-plane/cli.js list
 *   node b2b-control-plane/cli.js check-gate --slug=<slug> --feature=studio|threads_auto|3d_portal|unlimited_pages
 */
const fs = require('fs');
const path = require('path');
const { createEntitlementStore } = require('./entitlement-store');

function parseArgs(argv) {
  const cmd = argv[2] || '';
  const flags = {};
  for (const raw of argv.slice(3)) {
    const m = raw.match(/^--([a-zA-Z0-9_-]+)=(.*)$/);
    if (m) flags[m[1]] = m[2];
  }
  return { cmd, flags };
}

function main() {
  const { cmd, flags } = parseArgs(process.argv);
  const store = createEntitlementStore({
    dataDir: flags['data-dir'] ? path.resolve(flags['data-dir']) : undefined
  });

  if (cmd === 'register') {
    if (!flags.config) {
      console.error('Usage: node b2b-control-plane/cli.js register --config=<path.json>');
      process.exit(1);
    }
    const cfgPath = path.resolve(flags.config);
    const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    const res = store.registerTenant({
      slug: cfg.slug,
      clinicFull: cfg.clinicFull || cfg.clinicShort || cfg.slug,
      directorName: cfg.directorName || '',
      tier: cfg.tier || 'essential_99',
      status: flags.status || 'ACTIVE',
      billingProvider: 'steppay_pending',
      actor: 'ops_cli'
    });
    console.log(JSON.stringify({
      ok: true,
      note: 'studioKey는 최초 1회만 출력됩니다. 안전하게 원장님께 전달하세요.',
      studioKey: res.studioKey,
      tenant: res.tenant
    }, null, 2));
    return;
  }

  if (cmd === 'set-status') {
    if (!flags.slug || !flags.status) {
      console.error('Usage: node b2b-control-plane/cli.js set-status --slug=<slug> --status=ACTIVE|PAUSED|CANCELLED --reason="..."');
      process.exit(1);
    }
    const updated = store.setTenantStatus(flags.slug, flags.status, flags.reason || '', 'ops_cli');
    console.log(JSON.stringify({ ok: true, tenant: updated }, null, 2));
    return;
  }

  if (cmd === 'list') {
    console.log(JSON.stringify({ ok: true, count: store.listTenants().length, tenants: store.listTenants() }, null, 2));
    return;
  }

  if (cmd === 'check-gate') {
    if (!flags.slug || !flags.feature) {
      console.error('Usage: node b2b-control-plane/cli.js check-gate --slug=<slug> --feature=studio|threads_auto|3d_portal|unlimited_pages');
      process.exit(1);
    }
    const result = store.assertFeatureAllowed(flags.slug, flags.feature);
    console.log(JSON.stringify(result, null, 2));
    process.exit(result.allowed ? 0 : 2);
  }

  console.error('Unknown command. Available: register | set-status | list | check-gate');
  process.exit(1);
}

main();
