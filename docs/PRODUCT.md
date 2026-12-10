# Product

| | |
|---|---|
| **Scope** | Problem, personas, surfaces, capability map, non-goals |
| **Audience** | Evaluators, judges, customers |
| **Classification** | Public |
| **Version** | 1.0 · December 2026 |
| **Companions** | [`ARCHITECTURE.md`](ARCHITECTURE.md), [`DEMO_GUIDE.md`](DEMO_GUIDE.md) |

---

## 1 · The problem

Career preparation and hiring both run on assumptions that stopped being true
years ago.

| Assumption | Why it fails |
|---|---|
| A resume is a good proxy for a person | It is a claim, not evidence. Anyone can write it. |
| A score is meaningful on its own | If nobody can trace where it came from, it is decoration. |
| Uploading files and processing files are one operation | At scale, intake and analysis are different systems with different failure modes. |
| A candidate and a recruiter can see the same number and both trust it | They need different views of the same evidence, not the same screen. |

Placiq is built to break each one: every claim carries a source, every score is
recomputed on the server, every long operation is a durable job, and every
number shown to a recruiter can be traced to an assessment or a shipped project.

---

## 2 · Who it serves

### The learner

A student preparing for placement. They have a resume, a GitHub account, some
practice history and a target role — five disconnected tools that each start from
zero. Placiq connects them into one memory, so the copilot does not ask them to
re-explain themselves every session.

**What they need:** a clear next action, honest feedback, and a portable record of
what they can actually do.

### The candidate

A person in an active hiring process. They need the assessment to be fair, timed,
and scored the same way for everyone — and they need to know exactly what was
verified about them.

**What they need:** transparency, a fair test, and a result they can share.

### The placement cell / recruiter

A team processing hundreds of resumes per cycle. They need to triage quickly
without trusting claims they cannot check, and they need to see the pipeline's
real state rather than an optimistic one.

**What they need:** throughput, evidence, and an audit trail.

### The organisation

The tenant that owns the data. They need isolation, retention control and a
record of every credit spent.

**What they need:** tenancy guarantees and cost visibility.

---

## 3 · The four surfaces

| Surface | Primary user | Job to be done |
|---|---|---|
| **Learner platform** | Student | Prepare, practise, build evidence, navigate a career |
| **Candidate portal** | Candidate | Take a timed assessment, see a verified result |
| **Enterprise workspace** | Placement cell, recruiter | Intake, discovery, matching, rooms, usage |
| **AI gateway** | Platform operator | One door for every model call, with cost and traceability |

The surfaces share one identity, one evidence model and one memory. A skill
verified in the candidate portal appears on the learner's passport; a project
shipped in the learner workspace becomes evidence a recruiter can open.

---

## 4 · Capability map

Ten modules, one context. Each writes to the same evidence layer.

| # | Module | Surface | What it does |
|---|---|---|---|
| 1 | Readiness dashboard | Learner | One score across five axes, each traceable to a source |
| 2 | DSA Step Studio | Learner | Step-through visualisation of an algorithm's invariant |
| 3 | Pro coding | Learner | Interview-shaped problems with a rubric and escalating hints |
| 4 | Copilot | Learner | Answers with the learner's own context; explains and hints |
| 5 | Memory | Learner | Persistent goals, weak spots and preferences; user-deletable |
| 6 | Resume studio | Learner | Structural analysis and a ten-metric report |
| 7 | GitHub evidence | Learner | Read-only repo analysis that can back a claim |
| 8 | Project Builder | Learner | Admin-approved guided projects with per-step checks |
| 9 | Skill Passport | Learner / candidate | Portable, verifiable record of tested skills |
| 10 | Career navigator | Learner | Role-based roadmap that re-plans from evidence |

The enterprise workspace adds intake, candidate discovery, job-description
matching, test rooms, usage ledgers and architecture documentation.

---

## 5 · Lifecycle

### A resume

```
Accepted → Claimed → Analysed → Enriched → Checked → Settled
```

Each stage has one owner, one failure behaviour and one observable state. The
full table is in [`ARCHITECTURE.md`](ARCHITECTURE.md) §3.

### A skill

```
Practised → Assessed → Verified → Passported → Shared
```

Practice is advisory. Only a server-scored assessment verifies a skill. A
passport lists verified skills and the assessment that produced each one.

### A candidate

```
Invited → In progress → Submitted → Scored → Reviewed → Decision
```

The client sends choices, never a score. The result is recomputed from stored
answers.

---

## 6 · What the product refuses to do

These are product rules, not limitations.

1. **It will not show a score it cannot trace.** Every axis on the readiness
   dashboard lists its inputs.
2. **It will not verify a skill that was never assessed.** Practice progress is
   labelled advisory.
3. **It will not keep a generated claim without a quote.** An unsupported finding
   is dropped, not softened.
4. **It will not write a learner's project for them.** The copilot explains,
   hints and checks logic; the learner writes the code.
5. **It will not let a client own a grade.** Scoring is server-side.
6. **It will not silently fall back to fake data.** Misconfiguration fails closed.

---

## 7 · Non-goals

- **Not a job board.** There is no marketplace, no application funnel owned by
  Placiq, no employer bidding.
- **Not a resume builder that fabricates.** It structures and critiques; it does
  not invent experience.
- **Not a proctoring suite.** Test rooms record a session timeline; they do not
  claim to detect every form of misconduct.
- **Not a background check.** A passport proves what was tested, nothing else.
- **Not an open model marketplace.** The gateway routes to a controlled set; it is
  not a general-purpose inference proxy.

---

## 8 · Glossary

| Term | Meaning |
|---|---|
| **Evidence** | A claim backed by a source: a resume span, a commit, a shipped URL or an assessment |
| **Verified** | Produced by a server-scored assessment, not self-reported |
| **Passport** | Portable record of verified skills with a verification id |
| **Readiness** | Weighted view of evidence against a target role |
| **Memory** | Persistent context that survives sessions and is user-deletable |
| **Room** | A timed, server-scored assessment session |
| **Batch** | A set of resumes processed together through the pipeline |
| **Credits** | Prepaid units settled against actual work, never against estimates |
| **Enrichment** | Optional AI stage applied after deterministic analysis |

---

## 9 · Proprietary data

Withheld from this document.

| Item | Why withheld | Availability |
|---|---|---|
| Pricing, packaging and plan limits | Commercially sensitive | NDA |
| Roadmap and release dates | Competitive | NDA |
| Go-to-market and institutional agreements | Commercial | Not disclosed |
| Readiness weighting and score bands | Core IP | NDA — see `ARCHITECTURE.md` |
| Assessment item pools | Core IP | Never disclosed |

Requests: `support@placiq.in`.
