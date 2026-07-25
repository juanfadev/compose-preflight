#!/usr/bin/env node
'use strict';

/**
 * Compose Preflight test suite.
 *
 * Asserted in both directions, like the checks themselves:
 *   broken/ — every seeded defect must be reported
 *   clean/  — a correct compose file must report nothing
 *
 * A linter that stays silent on a broken file is worse than no linter, so the
 * broken-fixture assertions are the ones that matter.
 */

const path = require('path');
const { execFileSync } = require('child_process');

const CLI = path.join(__dirname, '..', 'preflight.js');
let passed = 0, failed = 0;
const failures = [];

function check(name, cond, detail) {
  if (cond) { passed++; return; }
  failed++;
  failures.push(detail ? `${name}\n      ${detail}` : name);
}

function scan(fixture) {
  const file = path.join(__dirname, 'fixtures', fixture, 'docker-compose.yml');
  try {
    const out = execFileSync('node', [CLI, file, '--json'], { encoding: 'utf8' });
    return JSON.parse(out);
  } catch (e) {
    // Non-zero exit is expected when criticals are present; stdout still holds JSON.
    return JSON.parse(e.stdout);
  }
}

// ── broken fixture ─────────────────────────────────────────────────────────
{
  const r = scan('broken');
  const ids = r.findings.map(f => f.id);
  const has = id => ids.includes(id);

  check('broken: parsed 4 services', r.serviceCount === 4, `got ${r.serviceCount}`);

  check('ENV-001 undefined variable caught', has('ENV-001'),
    'MISSING_API_KEY is referenced with no default and no .env entry');
  check('ENV-001 does NOT flag vars that have defaults',
    !r.findings.some(f => f.id === 'ENV-001' && f.title.includes('LOG_LEVEL')),
    'LOG_LEVEL has a :-info default and must not be reported');
  check('ENV-001 does NOT flag vars present in .env',
    !r.findings.some(f => f.id === 'ENV-001' && f.title.includes('DATABASE_URL')),
    'DATABASE_URL is defined in .env');
  check('ENV-002 missing env_file caught', has('ENV-002'));
  check('VOL-001 undocumented backup caught', has('VOL-001'));
  check('VOL-002 stateful service with no volume caught', has('VOL-002'));
  check('HC-001 dependency without healthcheck caught', has('HC-001'));
  check('HC-002 dependency not waiting for health caught', has('HC-002'));
  check('PORT-001 duplicate host port caught', has('PORT-001'));
  check('LOG-001 missing log rotation caught', has('LOG-001'));

  const crit = r.findings.filter(f => f.severity === 'critical');
  check('criticals are genuinely blocking', crit.length >= 3, `got ${crit.length}`);
  check('every finding carries a fix', r.findings.every(f => f.fix && f.fix.length > 5),
    JSON.stringify(r.findings.filter(f => !f.fix).map(f => f.id)));
  check('every finding carries a location', r.findings.every(f => typeof f.where === 'string'));
}

// ── clean fixture ──────────────────────────────────────────────────────────
{
  const r = scan('clean');
  check('clean: parsed 2 services', r.serviceCount === 2, `got ${r.serviceCount}`);
  check('clean: zero findings', r.findings.length === 0,
    'false positives: ' + JSON.stringify(r.findings.map(f => `${f.id}: ${f.title}`), null, 2));
}

// ── scope guarantee ────────────────────────────────────────────────────────
// These belong to anwen-labs/sentinel. If they ever appear here, the scope
// narrowing in PRIOR-ART.md has been violated.
{
  const r = scan('broken');
  const securityish = r.findings.filter(f =>
    /privileged|secret in|0\.0\.0\.0|resource limit|unpinned|latest tag/i.test(f.title));
  check('scope: no security-tier findings emitted', securityish.length === 0,
    JSON.stringify(securityish.map(f => f.title)));
}

console.log('');
if (failed === 0) {
  console.log(`  \x1b[32m✓ ${passed} assertions passed\x1b[0m\n`);
  process.exit(0);
} else {
  console.log(`  \x1b[31m✗ ${failed} failed\x1b[0m, \x1b[32m${passed} passed\x1b[0m\n`);
  for (const f of failures) console.log(`   \x1b[31m✗\x1b[0m ${f}`);
  console.log('');
  process.exit(1);
}
