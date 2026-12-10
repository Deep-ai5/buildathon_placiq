# Placiq — Public Demo

**The career OS that remembers you.**

This repository is a self-contained, public demonstration of the Placiq product
surfaces. Every screen is a real interface. Every number is synthetic. Every
engine is a client-side simulation.

It exists so judges, reviewers, students and prospective customers can *see and
click* the product without touching the production system or its source code.

- **Live product:** <https://placiq.in>
- **Learner platform:** <https://learn.placiq.in>
- **Enterprise workspace:** <https://ent.placiq.in>
- **Interactive tour:** <https://explore.placiq.in>

---

## What this is — and what it is not

| This repository                                         | The production product                      |
| ------------------------------------------------------- | ------------------------------------------- |
| A public interface study with synthetic data            | The closed-source platform                  |
| Client-side simulated engines (`src/lib/api.ts`)        | Server-owned scoring, matching and routing  |
| Fictional candidates, batches, scores and credits       | Real accounts, real resumes, real billing   |
| What the platform promises, in outcome terms            | How those promises are kept                 |
| Proprietary, demo-only — see `LICENSE`                   | Private. Not distributed in any form.       |

**Deliberately not disclosed here:** scoring weights and ranking formulas,
prompts, model identifiers and routing tables, database schema and migrations,
API keys and secrets, question banks, deployment configuration, and the
technology choices behind every layer described below.

A public document that explains a mechanism is a blueprint. This one stops at
outcome, on purpose. The landing page and `/enterprise/architecture` repeat that
boundary in the UI, so nobody can mistake the demo for the product.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
npm run preview  # serve the production build
```

No backend, no database, no API keys, no environment variables. Everything runs
in the browser.

### Publish it

The app uses `HashRouter` and `base: "./"`, so the `dist/` folder works on any
static host without rewrite rules:

- **Vercel** — framework preset *Vite*, build `npm run build`, output `dist`.
- **Netlify** — publish directory `dist`.
- **GitHub Pages** — push `dist/` to `gh-pages`.

`vercel.json` is included with static caching headers for the built assets.

---

## The five-minute tour

| # | Surface | Route | What to do |
|---|---------|-------|------------|
| 1 | Landing | `/` | Read the problem, the product and the honesty section. |
| 2 | Enterprise overview | `/enterprise` | Live batch, funnel, ledger, rooms. |
| 3 | Resume intelligence | `/enterprise/batches` | *Load a sample set* → *Start processing* → watch the staged pipeline → read the verified-skill results. |
| 4 | Candidate discovery | `/enterprise/candidates` | Filter the pool, open a profile, inspect evidence vs. unverified claims. |
| 5 | JD matching | `/enterprise/jd-match` | Pick a job description → rank candidates → read the gaps. |
| 6 | Test rooms | `/enterprise/rooms` | Server-scored sessions and attempt status. |
| 7 | AI gateway | `/enterprise/gateway` | Pick a compute mode → *simulate request* → watch normalise → cache → route → validate → persist, then check the ledger. |
| 8 | Architecture | `/enterprise/architecture` | Guarantees, design principles, trade-offs, non-disclosure list. |
| 9 | Candidate portal | `/candidate` | Answer the assessment → submit → server-scored result, radar and passport. |
| 10 | Learner workspace | `/learn` | Readiness, DSA Step Studio, copilot with memory, resume scan, projects, passport, career navigator. |

Fastest path for a judge: **`/` → `/explore` → `/enterprise/batches` →
`/enterprise/gateway` → `/candidate`**.

---

## The four surfaces

**Enterprise (recruiter / placement cell)** — bulk resume intake with a staged,
observable pipeline; evidence-checked candidate profiles; JD matching; test rooms;
usage and credit ledgers.

**AI gateway (infrastructure story)** — one door for every model call. Compute
modes, reuse of identical input, per-feature routing, quote validation, durable
records and an append-only credit ledger. Shown as an interface, not as code.

**Candidate portal** — a timed assessment that is scored on the server, a skill
radar, a passport that lists only verified skills, and a practice surface.

**Learner platform** — a workspace with five groups: overview (readiness,
profile), learn (DSA Step Studio, coding practice, copilot with persistent
memory), build (resume scan, portfolio, project analyser, guided projects),
career (navigator, company intel, skill passport, GitHub evidence, hiring) and
rewards/settings.

---

## Architecture at a glance

The shape is public. What each part is built from is not.

```
Surfaces     Recruiter workspace · Candidate portal · Learner tools
   ↓
One API      Identity and tenancy resolved server-side · capability routing
   ↓
Durable work Work outlives the request · visible state · safe retries
   ↓
Engines      Staged analysis · deterministic baseline · selective upgrade
   ↓
State        Product records · private artefacts · an explainable billing record
```

Six promises the demo is built around:

1. **Server-authoritative scoring.** The client never decides a grade.
2. **Evidence honesty.** A generated claim must quote a source that checks out.
3. **Replay-safe by construction.** Repeating work returns the original outcome.
4. **Tenant isolation.** Organisation ownership is resolved server-side.
5. **Nothing billed twice.** A failure releases; a retry does not charge again.
6. **Real deletion.** Removing a record removes it from derived views too.

Full write-up in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — deliberately at
outcome level, with every mechanism listed as withheld. A presenter script is in
[`docs/DEMO_GUIDE.md`](docs/DEMO_GUIDE.md).

---

## Documentation

The public documentation set is written like the internal one, with every
proprietary section explicitly marked as withheld rather than removed.

| Document | Answers |
|---|---|
| [`docs/README.md`](docs/README.md) | Index, reading order, disclosure conventions |
| [`docs/PRODUCT.md`](docs/PRODUCT.md) | Problem, personas, surfaces, capability map, non-goals |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Layers, lifecycle, guarantees, trade-offs, failure modes |
| [`docs/API.md`](docs/API.md) | Conventions, error contract, capability groups |
| [`docs/DATA_MODEL.md`](docs/DATA_MODEL.md) | Entities, ownership, invariants, retention |
| [`docs/SECURITY.md`](docs/SECURITY.md) | Trust boundaries, isolation, scoring integrity |
| [`docs/OPERATIONS.md`](docs/OPERATIONS.md) | Environments, deployment, observability, recovery |
| [`docs/DEMO_GUIDE.md`](docs/DEMO_GUIDE.md) | Ten-minute presenter script |

Every document closes with a **Proprietary data** table naming exactly what was
withheld, why, and how an evaluator can obtain it under NDA.

---

## Repository map

```
src/
  pages/         Landing, Explore, enterprise pages, Portal (candidate)
  pages/learn/   Learner workspace — overview, learn, build, career, settings
  components/    Shell, ui primitives, icons, hand-drawn charts
  data/          seed.ts (enterprise), learner.ts (learner workspace)
  lib/api.ts     Simulated engines (batch pipeline, matching, scoring, tutor)
  lib/demo.ts    Toasts, downloads, CSV and clipboard helpers
  lib/config.ts  Brand, external links and contact email
  styles.css     Design system — warm paper, ink, coral, serif display
docs/            Public documentation set, with proprietary sections marked
```

Change the live links and contact address in **one place**:
`src/lib/config.ts`.

---

## Data and privacy

All names, companies, scores, resumes, assessments and ledger entries are
fictional and generated for this demo. No file is uploaded, no request leaves the
browser, no analytics or third-party script is loaded. The only external requests
are the Google Fonts stylesheet and the outbound links you click.

---

## License

Proprietary. All rights reserved. This repository is published for evaluation and
demonstration only — see [`LICENSE`](LICENSE). The production source is not
included and is not licensed by this repository.
