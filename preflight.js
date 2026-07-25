#!/usr/bin/env node
'use strict';

/**
 * Compose Preflight — operational checks for docker-compose.yml
 *
 * SCOPE (see PRIOR-ART.md): this deliberately does NOT implement the security
 * tier. anwen-labs/sentinel already covers privileged containers, secrets in
 * environment, ports on 0.0.0.0, resource limits and unpinned images — in Rust,
 * with CWE/CIS/NIST mappings and a GitHub Action. Reimplementing that would
 * produce a worse version of a tool that already exists.
 *
 * What is left unserved, and what this checks:
 *   - .env required-variable validation (vars referenced but never defined)
 *   - volume backup strategy
 *   - healthchecks on services that others depend on
 *   - depends_on ordering that ignores healthcheck readiness
 *   - log rotation
 *
 * Runs locally. Zero network calls. Your compose file is never transmitted.
 */

const fs = require('fs');
const path = require('path');

let yaml;
try {
  yaml = require('js-yaml');
} catch {
  console.error('Missing dependency: js-yaml\n  npm install\n');
  process.exit(2);
}

const C = {
  reset: '\x1b[0m', bold: '\x1b[1m', dim: '\x1b[2m',
  red: '\x1b[31m', green: '\x1b[32m', yellow: '\x1b[33m',
  cyan: '\x1b[36m', gray: '\x1b[90m',
};

const SEV = { critical: 0, important: 1, advisory: 2 };

// ─── Checks ────────────────────────────────────────────────────────────────

/**
 * ENV-001 — variables referenced in compose but absent from .env
 *
 * `docker compose config` does not fail on these: it substitutes an empty
 * string, the container starts, and the failure surfaces later as a confusing
 * runtime error.
 */
function checkEnvVars(doc, ctx) {
  const findings = [];
  const referenced = new Map(); // name -> { hasDefault, locations[] }

  const walk = (node, trail) => {
    if (typeof node === 'string') {
      // ${VAR}, ${VAR:-default}, ${VAR:?err}, $VAR
      const re = /\$\{([A-Za-z_][A-Za-z0-9_]*)(:?[-?+][^}]*)?\}|\$([A-Za-z_][A-Za-z0-9_]*)/g;
      let m;
      while ((m = re.exec(node)) !== null) {
        const name = m[1] || m[3];
        const hasDefault = Boolean(m[2] && /^:?[-+]/.test(m[2]));
        const prev = referenced.get(name) || { hasDefault: false, locations: [] };
        prev.hasDefault = prev.hasDefault || hasDefault;
        prev.locations.push(trail);
        referenced.set(name, prev);
      }
    } else if (Array.isArray(node)) {
      node.forEach((v, i) => walk(v, `${trail}[${i}]`));
    } else if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) walk(v, trail ? `${trail}.${k}` : k);
    }
  };
  walk(doc, '');

  const defined = ctx.envVars;
  const missing = [...referenced.entries()]
    .filter(([name, info]) => !info.hasDefault && !defined.has(name) && !(name in process.env));

  for (const [name, info] of missing) {
    findings.push({
      id: 'ENV-001', severity: 'critical',
      title: `\${${name}} is referenced but not defined`,
      detail: ctx.envFileFound
        ? `Not present in ${path.basename(ctx.envPath)} and no default given.`
        : `No .env file found next to the compose file, and no default given.`,
      where: info.locations[0],
      fix: `Add ${name}= to .env, or give it a default: \${${name}:-somevalue}`,
    });
  }

  // Declared env_file paths that do not exist.
  for (const [name, svc] of Object.entries(ctx.services)) {
    const ef = svc.env_file;
    if (!ef) continue;
    for (const f of (Array.isArray(ef) ? ef : [ef])) {
      const p = typeof f === 'string' ? f : f && f.path;
      if (!p) continue;
      if (!fs.existsSync(path.resolve(ctx.dir, p))) {
        findings.push({
          id: 'ENV-002', severity: 'critical',
          title: `env_file "${p}" does not exist`,
          detail: `Service "${name}" declares it; compose will fail to start.`,
          where: `services.${name}.env_file`,
          fix: `Create ${p} or remove the env_file entry.`,
        });
      }
    }
  }
  return findings;
}

/**
 * VOL-001 — named volumes with no backup strategy
 *
 * `docker compose down -v` deletes these without confirmation.
 */
function checkVolumeBackups(doc, ctx) {
  const findings = [];
  const declared = Object.keys(doc.volumes || {});
  if (declared.length === 0) return findings;

  const documented = ctx.backupEvidence;
  const stateful = /postgres|mysql|mariadb|mongo|redis|elastic|clickhouse|influx|cassandra|neo4j|minio|rabbitmq|etcd/i;

  for (const [name, svc] of Object.entries(ctx.services)) {
    const image = String(svc.image || '');
    if (!stateful.test(image) && !stateful.test(name)) continue;

    const mounts = (svc.volumes || []).map(v => (typeof v === 'string' ? v.split(':')[0] : v && v.source)).filter(Boolean);
    const named = mounts.filter(m => declared.includes(m));

    if (named.length === 0 && mounts.length === 0) {
      findings.push({
        id: 'VOL-002', severity: 'critical',
        title: `Stateful service "${name}" has no volume at all`,
        detail: `Image "${image}" stores data, but nothing is mounted. All data is lost when the container is recreated.`,
        where: `services.${name}`,
        fix: `Mount a named volume for its data directory.`,
      });
      continue;
    }
    if (named.length && !documented) {
      findings.push({
        id: 'VOL-001', severity: 'important',
        title: `No backup strategy documented for "${named.join(', ')}"`,
        detail: `Service "${name}" persists data here. "docker compose down -v" removes it with no confirmation.`,
        where: `volumes.${named[0]}`,
        fix: `Document a backup in a BACKUP.md, a backup service, or a cron entry in the repo.`,
      });
    }
  }
  return findings;
}

/**
 * HC-001/HC-002 — depends_on without healthcheck readiness
 *
 * Plain `depends_on` waits for the container to *start*, not to be *ready*.
 * This is the classic "app boots before Postgres accepts connections" failure.
 */
function checkHealthchecks(doc, ctx) {
  const findings = [];

  for (const [name, svc] of Object.entries(ctx.services)) {
    const dep = svc.depends_on;
    if (!dep) continue;

    // Long form: { db: { condition: service_healthy } }
    const isLongForm = !Array.isArray(dep);
    const deps = isLongForm ? Object.keys(dep) : dep;

    for (const d of deps) {
      const target = ctx.services[d];
      if (!target) {
        findings.push({
          id: 'DEP-001', severity: 'critical',
          title: `Service "${name}" depends on "${d}", which is not defined`,
          detail: 'Compose will refuse to start.',
          where: `services.${name}.depends_on`,
          fix: `Define service "${d}" or remove the dependency.`,
        });
        continue;
      }

      const condition = isLongForm && dep[d] && dep[d].condition;
      const targetHasHC = Boolean(target.healthcheck);

      if (!targetHasHC) {
        findings.push({
          id: 'HC-001', severity: 'important',
          title: `"${name}" depends on "${d}", but "${d}" has no healthcheck`,
          detail: 'depends_on waits for the container to start, not to become ready. The dependent service can boot against a process that is not yet accepting connections.',
          where: `services.${d}`,
          fix: `Add a healthcheck to "${d}", then use: depends_on: { ${d}: { condition: service_healthy } }`,
        });
      } else if (condition !== 'service_healthy' && condition !== 'service_completed_successfully') {
        findings.push({
          id: 'HC-002', severity: 'important',
          title: `"${name}" does not wait for "${d}" to become healthy`,
          detail: `"${d}" defines a healthcheck, but the dependency does not require it${condition ? ` (condition: ${condition})` : ''}.`,
          where: `services.${name}.depends_on.${d}`,
          fix: `Use: depends_on: { ${d}: { condition: service_healthy } }`,
        });
      }
    }
  }
  return findings;
}

/** LOG-001 — no log rotation; container logs grow until the disk fills. */
function checkLogRotation(doc, ctx) {
  const findings = [];
  const names = Object.keys(ctx.services);
  const unbounded = names.filter(n => {
    const l = ctx.services[n].logging;
    if (!l) return true;
    const opts = l.options || {};
    if (l.driver && l.driver !== 'json-file' && l.driver !== 'local') return false;
    return !(opts['max-size'] || opts.max_size);
  });

  if (unbounded.length === names.length && names.length > 0) {
    findings.push({
      id: 'LOG-001', severity: 'advisory',
      title: `No log rotation configured on any service`,
      detail: `Default json-file logging grows without bound and is a common cause of full disks on long-running hosts.`,
      where: 'services.*.logging',
      fix: `Add to each service:\n      logging:\n        driver: json-file\n        options: { max-size: "10m", max-file: "3" }`,
    });
  } else if (unbounded.length) {
    findings.push({
      id: 'LOG-001', severity: 'advisory',
      title: `No log rotation on: ${unbounded.join(', ')}`,
      detail: `Default json-file logging grows without bound.`,
      where: 'services.*.logging',
      fix: `Add a logging.options.max-size to these services.`,
    });
  }
  return findings;
}

/** PORT-001 — two services publishing the same host port. */
function checkPortConflicts(doc, ctx) {
  const findings = [];
  const used = new Map();
  for (const [name, svc] of Object.entries(ctx.services)) {
    for (const p of svc.ports || []) {
      const spec = typeof p === 'string' ? p : `${p.published || ''}:${p.target || ''}`;
      const parts = spec.split(':');
      const host = parts.length >= 2 ? parts[parts.length - 2] : null;
      if (!host || !/^\d+$/.test(host)) continue;
      if (used.has(host)) {
        findings.push({
          id: 'PORT-001', severity: 'critical',
          title: `Host port ${host} is published by both "${used.get(host)}" and "${name}"`,
          detail: 'The second service will fail to bind.',
          where: `services.${name}.ports`,
          fix: `Change one of them to a different host port.`,
        });
      } else {
        used.set(host, name);
      }
    }
  }
  return findings;
}

const CHECKS = [checkEnvVars, checkVolumeBackups, checkHealthchecks, checkLogRotation, checkPortConflicts];

// ─── Context ───────────────────────────────────────────────────────────────

function parseEnvFile(p) {
  const vars = new Set();
  if (!fs.existsSync(p)) return { vars, found: false };
  for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq > 0) vars.add(t.slice(0, eq).replace(/^export\s+/, '').trim());
  }
  return { vars, found: true };
}

function buildContext(composePath, doc) {
  const dir = path.dirname(path.resolve(composePath));
  const envPath = path.join(dir, '.env');
  const { vars, found } = parseEnvFile(envPath);

  // Evidence that backups were considered at all.
  const backupEvidence =
    ['BACKUP.md', 'backup.sh', 'backups', 'docs/backup.md'].some(f => fs.existsSync(path.join(dir, f))) ||
    Object.keys(doc.services || {}).some(s => /backup|dump|pgdump|restic|borg/i.test(s));

  return {
    dir, envPath, envVars: vars, envFileFound: found,
    services: doc.services || {}, backupEvidence,
  };
}

// ─── Main ──────────────────────────────────────────────────────────────────

function findComposeFile(explicit) {
  if (explicit) return explicit;
  for (const n of ['docker-compose.yml', 'docker-compose.yaml', 'compose.yml', 'compose.yaml']) {
    if (fs.existsSync(n)) return n;
  }
  return null;
}

function main() {
  const argv = process.argv.slice(2);
  if (argv.includes('--help') || argv.includes('-h')) {
    console.log(`
${C.bold}Compose Preflight${C.reset} — operational checks for docker-compose.yml

${C.bold}USAGE${C.reset}
  preflight [file] [--json] [--strict]

${C.bold}OPTIONS${C.reset}
  --json      Machine-readable output
  --strict    Exit non-zero on important findings too (default: critical only)

${C.bold}SCOPE${C.reset}
  Checks the operational tier: env vars, volume backups, healthcheck
  readiness, log rotation, port conflicts.

  Does NOT check container security (privileged, secrets, 0.0.0.0 ports,
  resource limits, unpinned images) — anwen-labs/sentinel already does that
  well. See PRIOR-ART.md.

  Runs locally. No network calls. Your compose file is never transmitted.
`);
    process.exit(0);
  }

  const json = argv.includes('--json');
  const strict = argv.includes('--strict');
  const file = findComposeFile(argv.find(a => !a.startsWith('--')));

  if (!file || !fs.existsSync(file)) {
    console.error(`${C.red}No compose file found.${C.reset} Pass a path or run from a directory containing docker-compose.yml\n`);
    process.exit(2);
  }

  let doc;
  try {
    doc = yaml.load(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    console.error(`${C.red}Could not parse ${file}:${C.reset} ${e.message}\n`);
    process.exit(2);
  }
  if (!doc || typeof doc !== 'object') {
    console.error(`${C.red}${file} is empty or not a mapping.${C.reset}\n`);
    process.exit(2);
  }

  const ctx = buildContext(file, doc);
  const findings = CHECKS.flatMap(c => {
    try { return c(doc, ctx) || []; }
    catch (e) { return [{ id: 'INTERNAL', severity: 'advisory', title: `Check failed: ${c.name}`, detail: e.message, where: '', fix: '' }]; }
  }).sort((a, b) => SEV[a.severity] - SEV[b.severity]);

  if (json) {
    console.log(JSON.stringify({ file, serviceCount: Object.keys(ctx.services).length, findings }, null, 2));
  } else {
    render(file, ctx, findings);
  }

  const blocking = findings.filter(f =>
    f.severity === 'critical' || (strict && f.severity === 'important')).length;
  process.exit(blocking > 0 ? 1 : 0);
}

function render(file, ctx, findings) {
  const n = Object.keys(ctx.services).length;
  console.log(`\n${C.bold}Compose Preflight${C.reset} ${C.gray}·${C.reset} ${file} ${C.gray}(${n} service${n === 1 ? '' : 's'})${C.reset}\n`);

  if (findings.length === 0) {
    console.log(`  ${C.green}✓ No operational issues found.${C.reset}`);
    console.log(`  ${C.dim}Security checks are out of scope — see PRIOR-ART.md.${C.reset}\n`);
    return;
  }

  const colour = { critical: C.red, important: C.yellow, advisory: C.gray };
  let last = null;
  for (const f of findings) {
    if (f.severity !== last) {
      console.log(`${colour[f.severity]}${C.bold}  ${f.severity.toUpperCase()}${C.reset}`);
      last = f.severity;
    }
    console.log(`    ${colour[f.severity]}●${C.reset} ${C.bold}${f.title}${C.reset} ${C.gray}[${f.id}]${C.reset}`);
    if (f.detail) console.log(`      ${C.dim}${f.detail}${C.reset}`);
    if (f.where) console.log(`      ${C.gray}at ${f.where}${C.reset}`);
    if (f.fix) console.log(`      ${C.cyan}→ ${f.fix}${C.reset}`);
    console.log('');
  }

  const crit = findings.filter(f => f.severity === 'critical').length;
  const imp = findings.filter(f => f.severity === 'important').length;
  const adv = findings.filter(f => f.severity === 'advisory').length;
  console.log(`  ${C.gray}${crit} critical · ${imp} important · ${adv} advisory${C.reset}\n`);
}

if (require.main === module) main();

module.exports = { CHECKS, checkEnvVars, checkVolumeBackups, checkHealthchecks, checkLogRotation, checkPortConflicts, buildContext, parseEnvFile };
