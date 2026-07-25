# Prior Art — Compose Preflight

**Searched:** 2026-07-25. Material to the Jul 26 go/no-go decision.

## Two existing tools cover much of the 25-point checklist

### 1. `anwen-labs/sentinel` — the close one

> "Deterministic security scanner for IaC configs — Docker Compose, Dockerfile,
> Kubernetes, GitHub Actions, Terraform & secrets. 70 rules, reproducible, runs locally."

- Rust. Created 2026-06-13, last pushed 2026-07-05 — **a week before this repo's launch prep**.
- Positioning is nearly identical: deterministic, local-only, CI-friendly,
  *"your config never leaves your machine."* Compare to our security policy.
- **Already ships what our roadmap lists as future work:** GitHub Action
  (`uses: anwen-labs/sentinel@v0.1.2`), Claude Code plugin, SARIF output, live demo.
- Rules carry CWE / CIS / NIST 800-171 / MITRE ATT&CK mappings. Ours carry none.
- (Originally `madrainbo/sentinel`, now archived and redirected.)

Its Docker Compose pack directly overlaps our Critical/Important tiers:

| Sentinel rule | Our check |
|---|---|
| `PRIVILEGED-CONTAINER` | `privileged: true` risk |
| `SECRET-IN-ENVIRONMENT` | secrets in plaintext |
| `SENSITIVE-PORT-PUBLISHED-ALL-IFACES` / `PORT-PUBLISHED-ALL-IFACES` | DB exposed to `0.0.0.0` |
| `NO-RESOURCE-LIMITS` | memory/CPU limits |
| `WRITABLE-ROOT-FILESYSTEM` | — |
| `IMAGE-UNPINNED` | `image: latest` |

### 2. `zavoloklom/docker-compose-linter` (DCLint) — 290★

Mostly a **style/lint** tool (key ordering, quoting, alphabetization), so overlap is
smaller — but it does cover `service-image-require-explicit-tag` and
`no-unbound-port-interfaces`, two of our checks. Has a VSCode extension,
a MegaLinter plugin, and a GitHub Action.

## What is still genuinely ours

Neither tool covers the **operational** half of the checklist:

- `.env` missing/malformed required-variable validation *(our #1 differentiator)*
- Volume backup strategy
- Healthchecks and dependency-chain ordering
- Log rotation
- Coolify/PaaS-target compatibility

Combined, DCLint + Sentinel cover roughly **60%** of the 25 checks — the security tier.
The env-var and operational tier is unserved.

## Verdict

**Not a 1:1 clone — this repo was not moved.** Sentinel is a broad multi-IaC scanner
where Compose is 1 of 6 packs; we are Compose-specific with an operational angle it lacks.

**But this materially changes the Jul 26 decision.** The original plan was to build a
CLI covering all 25 checks. Roughly 60% of that is now free, in Rust, with standards
mappings and a shipped GitHub Action.

**Revised recommendation:** if the validation window is rerun and clears, **narrow the
CLI to the env-var / backup / healthcheck tier** and explicitly position it as
complementary to Sentinel — not as another Compose security scanner. Rebuilding the
security tier would be reimplementing a more rigorous tool, worse.

Sentinel has 0 stars, so this is not evidence the market is served — only that the
build is already done. That distinction matters: it lowers the value of building,
not the value of the problem.
