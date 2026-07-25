# Roadmap — Compose Preflight

**Status:** DECISION OVERDUE — the validation experiment was never executed.
**Audit date:** 2026-07-25 (decision day: 2026-07-26)

---

## The finding

**The launch never happened.**

GitHub Traffic API, `juanfadev/compose-preflight`, Jul 11 → Jul 24:

```
{"count":0,"uniques":0}   — every single day, zero views, zero uniques
```

Zero stars. Zero forks. The only issue is the validation tracker opened on Jul 12 by the repo owner. Three commits, all Jul 12, then nothing.

`LAUNCH.md` contains finished, ready-to-post outreach copy for r/selfhosted, r/docker, and Hacker News — with A/B title options and peak-posting-time guidance. **It was written and never posted.**

---

## Therefore: neither BUILD nor ABORT

Both decisions require data that does not exist.

- **Aborting** would log "no demand" in the decision record. That would be false. What actually happened is "no launch" — and recording the wrong lesson is worse than recording none, because it poisons the next decision that cites it.
- **Building** on zero signal defeats the entire purpose of a validation gate.

**Recommendation: post the `LAUNCH.md` copy this week and restart a clean 14-day window.** The marginal cost is roughly 20 minutes — the copy is finished. Then honor whatever the data says.

If you won't post it within the week, kill the project for lack of follow-through and log *that* as the reason. Both outcomes are respectable. Logging "insufficient demand" is not, because it wasn't tested.

**Log this entry in `docs/decision-log.md` as: "experiment not executed."**

---

## Second finding: the evidence file is not evidence

`docs/evidence.md` (generated 2026-07-11) is qualitative assertion with **zero URLs and zero citations**:

- *"GitHub Issues miles de repositorios"*
- *"docker/compose: 2000+ issues sobre variables de entorno"*
- *"r/docker: ~30 posts/mes sobre 'compose not working'"*
- *"Threads semanales sobre 'Docker security mistakes'"*

Not one of these is a link. This is the same fabricated-shape pattern found across the graveyarded projects in this portfolio — evidence-shaped text standing in for evidence.

**Before relaunching, replace it with 15–20 actual URLs.** Real GitHub issue links, real Reddit threads, real HN comments. This serves two purposes: it verifies the problem is real (which it may well be — the *hypothesis* is plausible), and it gives the launch post its credibility. The r/selfhosted post in `LAUNCH.md` opens by claiming you *"compiled 25 failure patterns from 2000+ GitHub issues"* — if someone asks for three examples, you currently cannot produce them.

**Effort: 4h of genuine research. Do this before posting, not after.**

---

## What is genuinely good here

Worth stating, because it is rare in this portfolio:

- This is the **only public repo** and the **only project with a real validation methodology** — pre-registered hypothesis, quantified success criteria, a stated abort condition, and a decision date fixed in advance.
- The 25-point checklist is substantive and correct in shape. The `docs/` structure (experiment, decision-log, outreach, security, interviews) is genuinely good practice.
- The security policy — no code, no secrets accepted, local analysis only — was decided **before** building, which is the right order.
- It correctly refused to build the CLI before validating. That instinct is the most valuable thing in the repo.

The methodology was sound. The execution stopped at the step that mattered.

---

## Phase 1 — This week: run the experiment for real

1. Replace `docs/evidence.md` with cited sources (4h).
2. Post the `LAUNCH.md` copy to r/selfhosted, r/docker, and HN. Use title option B (the pain-driven one) as `LAUNCH.md` itself recommends.
3. Enable and actually watch GitHub traffic stats.
4. Log the honest decision-log entry: *experiment not executed; window restarted [date]*.

**Go/no-go — the original criteria, unchanged (2 of 3 required):**
- 30+ checklist views
- 10+ sanitized compose files shared
- 3+ audit/early-access leads

## Phase 2 — Month 1: build only if the gate clears

CLI prototype: static analysis over `docker-compose.yml`, **<1s runtime, zero network calls** (per the existing security policy). Implement the Critical tier (checks 1–12) first — env var validation, dependency chains, network exposure. Those are where the demonstrated pain concentrates.

**Go/no-go:** the CLI finds a real problem in ≥5 of the first 10 compose files shared by real users. If the checklist's own top-tier checks don't fire on real-world files, the 25 items are theoretical and need to be rebuilt from the evidence gathered in Phase 1.

## Phase 3 — Quarter 1: distribution

GitHub Action, pre-commit hook, `npx`/`brew` distribution.

**Go/no-go:** 500+ CLI installs and ≥3 external contributors. This is free OSS tooling in a crowded space — if it doesn't spread organically, there is no paid layer that will save it. Note honestly that the monetization story has never been defined; the existing docs specify a *demand* gate but no *revenue* gate. Define one before Phase 3, or accept it as a reputation asset.

---

## The lesson worth keeping

This project did the hard part — pre-registering a falsifiable experiment with an abort condition — and then skipped the easy part. The gap between a written launch post and a posted one is where the entire portfolio's learning was supposed to come from.

Everything else in this repo was correct.
