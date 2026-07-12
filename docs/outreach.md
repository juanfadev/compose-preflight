# Outreach Messages — Compose Preflight Validation

**Goal:** Distribute the 25-point checklist to Docker/self-hosting communities. Collect emails + sanitized compose files. Validate demand before building the CLI.

**Success criteria (14 days):** 30 checklist downloads · 10 compose files shared · 3 audit leads

---

## 1. Reddit — r/selfhosted (PRIMARY TARGET)

**Why:** Highest concentration of compose failure pain. Today's top post (710 upvotes) is literally a compose update taking down DNS.

### Title options (A/B test):

**Option A (story-driven):**
> I compiled 25 Docker Compose failure patterns from 2000+ GitHub issues and Reddit posts — free checklist, no signup

**Option B (pain-driven):**
> After seeing the 3am PiHole post — here's a 25-point pre-flight checklist to run before every `docker compose up`

### Body:

```
I've been collecting Docker Compose failure modes from GitHub issues, r/selfhosted, r/docker, and HN for the past few weeks. After seeing the PiHole DNS takedown post (710 upvotes) and the "death by a thousand small failures" thread, I compiled everything into a 25-point checklist.

It covers:
- Missing env vars that silently break services
- Database ports exposed to 0.0.0.0
- Volumes with no backup strategy
- Unpinned `:latest` images that break on pull
- Dependency chains (like DNS resolvers) with no healthcheck
- `privileged: true` and `user: root` security risks
- Circular dependencies
- `docker compose down -v` in scripts (data nuke)

The checklist is free, no signup, no tool download. Just markdown you can keep.

I'm also building a CLI that automates all 25 checks in under 1 second (100% local, no telemetry). If you want early access or a free analysis of your sanitized compose file, drop a comment or DM.

Checklist: [link]

Happy to answer questions about specific failure patterns.
```

**Posting tips:**
- Post Tuesday or Wednesday, 9-11am EST (peak r/selfhosted activity)
- Respond to every comment within 2 hours
- If someone says "just use docker compose config" — acknowledge it catches syntax but not semantic risks (missing backups, exposed ports, unpinned tags)
- Do NOT mention pricing or SaaS — this is pure validation

---

## 2. Reddit — r/docker (SECONDARY)

### Title:
> 25 Docker Compose checks to run before `docker compose up` — compiled from real failure reports

### Body:

```
Same format, slightly more technical angle. Lead with the terminal output mockup showing critical/warn/ok checks. Emphasize: static analysis, no containers started, works with Compose v2 and Coolify.
```

---

## 3. Hacker News — Show HN

### Title:
> Show HN: Compose Preflight – 25-point checklist for Docker Compose deployments

### Body:

```
Hi HN,

After collecting Docker Compose failure patterns from GitHub issues, Reddit, and HN threads for a few weeks, I compiled the most common ones into a pre-flight checklist.

The 25 checks cover: env var validation, exposed database ports, missing volume backups, unpinned image tags, dependency chain issues (DNS resolvers going down), secret detection, and resource limits.

The checklist is free (markdown, no signup): [link]

I'm working on a CLI that automates all 25 checks via static analysis — no containers started, no network calls, runs in under 1 second. It exits with code 2 on critical issues so it works as a CI/CD gate.

Would love feedback on the check categories. What failure modes have you hit that aren't on the list?
```

**Posting tips:**
- Post Tuesday-Thursday, 8-10am EST
- The "what did I miss?" question drives engagement
- Have 3-4 additional failure patterns ready as comments (shows depth)

---

## 4. Twitter/X Thread

### Thread structure:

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

[link to checklist]

No signup. No tool. Just markdown.

8/ Also building a CLI that automates all 25 checks in <1 second. 100% local. No telemetry.

If you want early access or a free analysis of your sanitized compose file, DM me.

[link]
```

---

## 5. Dev.to Article

### Title:
> 25 Docker Compose failure patterns I found in 2000+ GitHub issues (with a free checklist)

### Structure:
1. The problem: Docker Compose is easy to start, painful to debug
2. Methodology: How I collected failure patterns
3. Top 5 failure patterns with code examples and fixes
4. The full 25-point checklist (embedded)
5. What's next: automating this with a CLI
6. Call to action: share your compose file for free analysis

---

## 6. Direct Outreach (Targeted)

### For self-hosting influencers (10 contacts):

```
Subject: Docker Compose failure checklist — thought you'd find this useful

Hi [name],

I noticed your post about [specific compose issue they posted about]. I've been collecting Docker Compose failure patterns and compiled them into a 25-point pre-flight checklist.

Thought it might be useful for your audience/community. Free to share, no signup, no strings: [link]

I'm also building a CLI that automates all the checks. Happy to give you early access if you're interested.

Cheers,
[signature]
```

### For Coolify contributors / Docker community leaders (5 contacts):

```
Subject: Compose pre-flight validation — would love your perspective

Hi [name],

I'm validating an idea for a Docker Compose pre-flight checker — a CLI that catches common deployment failures (missing env vars, exposed ports, missing backups) before `docker compose up`.

I've compiled 25 failure patterns from GitHub issues and Reddit into a checklist: [link]

Would you be willing to take a look and tell me if this resonates? Specifically:
1. Are there failure modes you've seen that aren't on the list?
2. Would a CLI that automates these checks be useful, or is manual enough?

No pressure — just looking for honest feedback from someone who knows the ecosystem.

[signature]
```

---

## Tracking

| Channel | Date posted | URL | Downloads | Compose files | Leads |
|---------|------------|-----|-----------|---------------|-------|
| r/selfhosted | | | | | |
| r/docker | | | | | |
| Hacker News | | | | | |
| Twitter/X | | | | | |
| Dev.to | | | | | |
| Direct outreach | | | | | |

---

## Response templates

### If someone asks "is there a tool that does this?":

> "Working on it! A CLI that automates all 25 checks in under 1 second. 100% local, no telemetry. If you want early access, drop your email: [link] or DM me."

### If someone says "just use docker compose config":

> "Good call — `docker compose config` catches syntax errors. The gap is semantic risks: it won't tell you that port 5432 is exposed to 0.0.0.0, or that your `db-data` volume has no backup strategy, or that you're using `redis:latest` in production. That's what this checklist covers."

### If someone shares a compose file:

> "Thanks for sharing! I ran through the checklist manually — here's what I found:
> [analysis]
> Would a CLI that does this automatically be useful for your workflow?"

---

*Outreach plan created: 2026-07-12*
*Validation window: 14 days (2026-07-12 → 2026-07-26)*
