# Compose Preflight

> Catch Docker Compose failures before they happen — 25 pre-flight checks for `docker-compose.yml`, before `docker compose up`.

**Status:** Validation phase (no-code checklist published, CLI in development)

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

## Roadmap

- [x] Publish 25-point checklist (this repo)
- [ ] Validate demand: 30 checklist views, 10 compose files shared, 3 audit leads
- [ ] CLI prototype: static analysis, <1s runtime, zero network calls
- [ ] GitHub Action for CI/CD integration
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
