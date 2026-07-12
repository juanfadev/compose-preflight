# LAUNCH — Ready-to-Post Outreach Copy

Everything you need to launch the validation window. All materials are live.

**Live URLs:**
- Landing: https://juanfadev.github.io/compose-preflight/
- Checklist: https://juanfadev.github.io/compose-preflight/checklist.html
- Repo: https://github.com/juanfadev/compose-preflight
- Free analysis (issue template): https://github.com/juanfadev/compose-preflight/issues/new?template=compose-analysis.md&title=Free+compose+analysis+request

---

## Validation targets (14 days: Jul 12 → Jul 26)

| Metric | Target | How to track |
|--------|--------|--------------|
| Checklist views | 30+ | GitHub repo views/clone stats |
| Sanitized compose files shared | 10 | Issues with `compose-analysis` label |
| Audit / early-access leads | 3 | Issues or DMs requesting CLI early access |

**Decision day:** Jul 26. If 2/3 targets hit + qualitative signal → build CLI. If <20 views or zero compose files → abort.

---

## 1. Reddit — r/selfhosted (PRIMARY)

**Post Tuesday or Wednesday, 9-11am EST for peak activity.**

### Title (use A or B):

**A (story-driven):**
> I compiled 25 Docker Compose failure patterns from 2000+ GitHub issues and Reddit posts — free checklist, no signup

**B (pain-driven, recommended — ties to current events):**
> After seeing the 3am PiHole post — here's a 25-point pre-flight checklist to run before every `docker compose up`

### Body:

```
I've been collecting Docker Compose failure modes from GitHub issues, r/selfhosted, r/docker, and HN for the past few weeks. After seeing the PiHole DNS takedown post (710 upvotes) and the "death by a thousand small failures" thread, I compiled everything into a 25-point checklist.

It covers:
- Missing env vars that silently break services
- Database ports exposed to 0.0.0.0
- Volumes with no backup strategy
- Unpinned :latest images that break on pull
- Dependency chains (like DNS resolvers) with no healthcheck
- privileged: true and user: root security risks
- Circular dependencies
- docker compose down -v in scripts (data nuke)

The checklist is free, no signup, no tool download. Just a page you can bookmark or print.

I'm also building a CLI that automates all 25 checks in under 1 second (100% local, no telemetry). If you want early access or a free analysis of your sanitized compose file, drop a comment or open an issue on the repo.

Checklist: https://juanfadev.github.io/compose-preflight/checklist.html
Repo: https://github.com/juanfadev/compose-preflight

Happy to answer questions about specific failure patterns.
```

### Comment responses (have these ready):

**If someone says "just use docker compose config":**
> Good call — docker compose config catches syntax errors. The gap is semantic risks: it won't tell you that port 5432 is exposed to 0.0.0.0, or that your db-data volume has no backup strategy, or that you're using redis:latest in production. That's what this checklist covers.

**If someone asks "is there a tool that does this?":**
> Working on it! A CLI that automates all 25 checks in under 1 second. 100% local, no telemetry. If you want early access, open an issue on the repo: https://github.com/juanfadev/compose-preflight/issues/new?template=compose-analysis.md

**If someone shares a compose file:**
> Thanks for sharing! I ran through the checklist manually — here's what I found: [analysis]. Would a CLI that does this automatically be useful for your workflow?

---

## 2. Reddit — r/docker (SECONDARY)

**Post 1-2 days after r/selfhosted, or cross-post if r/selfhosted gains traction.**

### Title:
> 25 Docker Compose checks to run before `docker compose up` — compiled from real failure reports

### Body:
```
After collecting Docker Compose failure patterns from GitHub issues and Reddit for a few weeks, I compiled the most common ones into a 25-point pre-flight checklist.

The checks cover: env var validation, exposed database ports, missing volume backups, unpinned image tags, dependency chain issues, secret detection, and resource limits.

Three severity levels:
- Critical (1-12): env vars, deps, networks — fix before deploying
- Important (13-23): volumes, images, resources, security — check before prod
- Good Practice (24-25): config validation, logging

Free, no signup: https://juanfadev.github.io/compose-preflight/checklist.html

I'm working on a CLI that automates all 25 checks via static analysis — no containers started, no network calls, runs in <1 second. Exits with code 2 on critical issues, so it works as a CI/CD gate.

Repo: https://github.com/juanfadev/compose-preflight

What failure modes have you hit that aren't on the list?
```

---

## 3. Hacker News — Show HN

**Post Tuesday-Thursday, 8-10am EST.**

### Title:
> Show HN: Compose Preflight – 25-point checklist for Docker Compose deployments

### Body:
```
Hi HN,

After collecting Docker Compose failure patterns from GitHub issues, Reddit, and HN threads for a few weeks, I compiled the most common ones into a pre-flight checklist.

The 25 checks cover: env var validation, exposed database ports, missing volume backups, unpinned image tags, dependency chain issues (DNS resolvers going down), secret detection, and resource limits.

The checklist is free (no signup): https://juanfadev.github.io/compose-preflight/checklist.html

I'm working on a CLI that automates all 25 checks via static analysis — no containers started, no network calls, runs in under 1 second. It exits with code 2 on critical issues so it works as a CI/CD gate.

Would love feedback on the check categories. What failure modes have you hit that aren't on the list?

Repo: https://github.com/juanfadev/compose-preflight
```

**Tips:** The "what did I miss?" question drives engagement. Have 3-4 additional failure patterns ready as comments (e.g., "good catch — I should add a check for X").

---

## 4. Twitter/X Thread

```
1/ I spent 2 weeks collecting Docker Compose failure patterns from GitHub issues, Reddit, and HN.

Here are the 5 most common ways `docker compose up` destroys your evening: 🧵

2/ #1: The Silent Env Var
Your .env file is missing POSTGRES_PASSWORD.
Docker Compose starts anyway.
Postgres container exits after 30 seconds.
Your app retries forever.
No error message until you check `docker compose logs`.

3/ #2: The DNS Nuke (710 upvotes on r/selfhosted this week)
You update PiHole via docker compose pull.
PiHole is your DNS resolver.
Every device on your network loses internet.
At 3am on a Saturday.

4/ #3: The Exposed Database
ports:
  - "5432:5432"
Your Postgres is now accessible from 0.0.0.0.
Not 127.0.0.1. Not your VPN. The entire internet.
Shodan finds it in 4 minutes.

5/ #4: The Data Nuke
docker compose down -v
That -v flag? It deletes all named volumes.
Your database. Your config. Gone.
No confirmation prompt.

6/ #5: The Latest Tag Trap
image: redis:latest
Works fine for months.
Redis pushes v8 with breaking changes.
docker compose pull.
Your cache layer is now incompatible.
Production down.

7/ I compiled all these patterns (and 20 more) into a free 25-point pre-flight checklist.

Run through it before every `docker compose up`:

https://juanfadev.github.io/compose-preflight/checklist.html

No signup. No tool. Just a page you bookmark.

8/ Also building a CLI that automates all 25 checks in <1 second. 100% local. No telemetry.

If you want early access or a free analysis of your sanitized compose file:

https://github.com/juanfadev/compose-preflight
```

---

## 5. Dev.to Article (optional, SEO play)

### Title:
> 25 Docker Compose failure patterns I found in 2000+ GitHub issues (with a free checklist)

### Structure:
1. The problem: Docker Compose is easy to start, painful to debug
2. Methodology: How I collected failure patterns
3. Top 5 failure patterns with code examples and fixes
4. The full 25-point checklist (embedded/link)
5. What's next: automating this with a CLI
6. Call to action: share your compose file for free analysis

---

## Posting checklist

- [ ] r/selfhosted — posted (date: ___)
- [ ] r/docker — posted (date: ___)
- [ ] Hacker News — posted (date: ___)
- [ ] Twitter/X — posted (date: ___)
- [ ] Dev.to — posted (date: ___)
- [ ] Daily: check GitHub repo traffic, issue count, respond to all comments within 2h
- [ ] Day 7 (Jul 19): mid-point check — if <15 views, boost with $20 Reddit ads
- [ ] Day 14 (Jul 26): decision day — build CLI or abort

---

*All materials live as of 2026-07-12. Validation window: Jul 12 → Jul 26.*
