# Compose Preflight

> Catch Docker Compose failures before they happen — 25 pre-flight checks for `docker-compose.yml`, before `docker compose up`.

**Status:** CLI shipped for the operational tier. Validation experiment was never executed — see `docs/decision-log.md`.

**Live:** https://juanfadev.github.io/compose-preflight/

---

## The problem

Every week, developers and self-hosters lose hours — or data — to Docker Compose failures that were predictable *before* the first `docker compose up`:

- `.env` missing required variables (containers start, then crash silently)
- Database ports exposed to `0.0.0.0` (Shodan finds them in minutes)
- Volumes with no backup strategy (data gone on `down -v`)
- `image: latest` that breaks on `pull`
- Dependency chains (DNS resolvers, databases) with no healthcheck
- `privileged: true` and `user: root` security risks

`docker compose config` catches syntax errors. It does **not** catch semantic risks: exposed ports, missing backups, unpinned tags, or circular dependencies. That's the gap Compose Preflight fills.

---

## What's here

This repo contains the **validation materials** — a free, no-code checklist and landing page — used to test demand before building the CLI.

| File | Purpose |
|------|---------|
| [`index.html`](index.html) | Landing page (GitHub Pages) |
| [`checklist.html`](checklist.html) | The rendered 25-point checklist |
| [`CHECKLIST.md`](CHECKLIST.md) | Same checklist in Markdown (for forking/printing) |
| [`docs/`](docs/) | Experiment design, evidence, outreach plan, security policy |
| [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/) | Templates for requesting free analysis and giving feedback |

## The 25 checks

Grouped into three severity levels:

- **Critical (1–12):** Env var validation, dependency chains, network exposure
- **Important (13–23):** Volumes & backups, image pinning, resource limits, security
- **Good Practice (24–25):** Config validation, log management

See the [full checklist](https://juanfadev.github.io/compose-preflight/checklist.html) for details.

## The CLI

```bash
npx compose-preflight            # checks ./docker-compose.yml
npx compose-preflight --json     # machine-readable
npx compose-preflight --strict   # fail on important findings too
```

Exits non-zero on critical findings, so it works in CI.

### Scope — deliberately narrowed

This checks the **operational tier only**:

| Check | What it catches |
|---|---|
| `ENV-001/002` | Variables referenced but never defined; missing `env_file` |
| `VOL-001/002` | Stateful services with no volume, or no documented backup |
| `HC-001/002` | `depends_on` that waits for *start* rather than *readiness* |
| `DEP-001` | Dependency on an undefined service |
| `PORT-001` | Two services publishing the same host port |
| `LOG-001` | Unbounded json-file logging |

It does **not** check container security — privileged containers, secrets in
environment, ports on `0.0.0.0`, resource limits, unpinned images.
[anwen-labs/sentinel](https://github.com/anwen-labs/sentinel) already covers
that in Rust with CWE/CIS/NIST mappings and a GitHub Action. Reimplementing it
would produce a worse version of a tool that already exists. See
[`PRIOR-ART.md`](PRIOR-ART.md).

## Roadmap

- [x] Publish 25-point checklist
- [x] CLI for the operational tier: static analysis, <1s, zero network calls
- [ ] **Run the validation experiment** (the copy in `LAUNCH.md` was written but never posted)
- [ ] Rewrite `docs/evidence.md` with real citations
- [ ] GitHub Action
- [ ] Pre-commit hook

## Validation criteria

**Build the CLI** if within 14 days:
- 30+ checklist views/downloads
- 10+ sanitized compose files shared for analysis
- 3+ leads requesting audit or early access

**Abort** if:
- Comments indicate "nice to have" only + low metrics
- Users refuse to share compose files (too security-averse)
- Zero questions about an automated tool (checklist satisfies the need)

## Security

Compose Preflight (both checklist and eventual CLI) follows a strict local-only policy:
- No network calls during analysis
- No real secrets accepted (only `.env.example` with dummy values)
- No telemetry

See [`docs/security.md`](docs/security.md) for the full policy.

## License

MIT — the checklist is free to share, fork, and print. Just don't blame us if you skip check #15.

---

Built by developers who've lost data to `docker compose down -v`.
