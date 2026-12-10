# Architecture — public overview

| | |
|---|---|
| **Scope** | System shape, promises, principles, trade-offs |
| **Audience** | Engineers, judges, security reviewers |
| **Classification** | Public — mechanisms withheld |
| **Version** | 2.0 · December 2026 |
| **Companions** | [`API.md`](API.md), [`DATA_MODEL.md`](DATA_MODEL.md), [`SECURITY.md`](SECURITY.md) |

This document answers one question: **what kind of system is this?**

It deliberately does not answer *how it is built*. Implementation detail is
withheld by design, because a public document that explains a mechanism is a
blueprint — and this platform's value is in its mechanisms.

> **Withheld.** Every section below states scope, purpose and outcome. Where a
> section would describe how the outcome is achieved, it says so and stops. The
> full register is in §8.

---

## 1 · Questions this document answers

- What are the major parts of the system, and what is each responsible for?
- What does the platform promise a customer, in terms they can verify?
- What did the team choose not to optimise for, and why?
- What is intentionally absent from this document?

It does not answer: how jobs are claimed, how scores are weighted, what is stored
where, how requests are routed, or how the system is operated. Those are in §8.

---

## 2 · The shape

The platform is arranged in five parts. The arrangement is public; the internals
of each part are not.

| Part | Responsibility |
|---|---|
| **Surfaces** | Render decisions and collect input. Never decide a grade, a rank or a balance. |
| **One API** | Resolve identity and tenancy, validate payloads, hand work to the right place. |
| **Durable work** | Long operations survive a crash, a restart and a retry without losing state. |
| **Engines** | Produce analysis and scores; deterministic work first, model-assisted work where it adds judgement. |
| **State** | Hold product data, private files and an auditable record of credits. |

Three consequences follow from this shape, and they are the whole point of it:

1. A client cannot own a number that matters.
2. Work that takes longer than a request is not a request.
3. A crash costs time, not data.

> **Withheld — layer internals.** Service boundaries, component responsibilities,
> deployment units, storage selection and the queue's design are internal.

---

## 3 · What happens to a resume

The stage names are public because candidates and recruiters see them in the
product. The behaviour inside each stage is not.

| Stage | What the customer sees |
|---|---|
| Accepted | The file is stored privately and duplicate files are identified. |
| Claimed | The document is picked up for processing. |
| Analysed | Structure, skills and measurable outcomes are extracted. |
| Enriched | Optional model-assisted findings are added, within a budget. |
| Checked | Every generated claim must be supported by the document. |
| Settled | Actual cost is recorded; the remainder of any reservation is released. |

The two product rules that matter:

- **Nothing is published before it is checked.** A finding that cannot be
  supported is dropped rather than softened.
- **A failed document does not block a batch.** It is visible with its real
  state, and it is not charged.

> **Withheld — stage mechanics.** Claiming, retries, timeouts, checkpointing,
> partial-failure handling and per-stage implementation are internal.

---

## 4 · Promises

These are written as outcomes a customer can test, not as designs.

| Promise | How a customer can observe it |
|---|---|
| **A score cannot be forged** | Submit a modified result; the stored score does not change. |
| **A saved job is not lost** | Interrupt processing; the job resumes or is visibly retried. |
| **A failed file is not charged** | Check a batch with failures; credits are released. |
| **One tenant cannot reach another** | Two accounts; cross-tenant requests reveal nothing. |
| **A claim carries its source** | Open any evidence line; it resolves to the document or commit. |
| **A deletion is a deletion** | Delete a record; it stops appearing anywhere, including derived views. |
| **A degraded feature says so** | Break an optional dependency; the feature reports degraded, not wrong. |

The first four are structural. They hold because of how the system is built — and
that "how" is exactly what is withheld.

---

## 5 · What the design optimises for

1. **Trust over cleverness.** A number nobody can trace is worse than no number.
2. **Reproducibility over novelty.** The same input should produce the same
   analysis. Model-assisted steps are the exception, and they are marked.
3. **Cost per outcome, not cost per call.** Work that can be done without a model
   is not sent to one.
4. **Failure that is visible.** A degraded feature must look degraded.
5. **A small, owned surface.** Fewer dependencies, fewer surprises, one visual
   language across four products.

> **Withheld — the engineering that delivers these.** Caching strategy, routing,
> budgeting, scoring, normalisation and validation rules are internal.

---

## 6 · Trade-offs

Stated at the level of principle, without naming the implementation.

**Durable work over request-time work.** Long tasks are treated as work that
outlives the request. The cost is operational complexity; the benefit is that a
restart cannot lose a batch.

**One transactional owner of money-like state.** Credits are recorded as
movements, not as an edited balance. The cost is more writes; the benefit is that
every charge is explainable.

**Deterministic before model-assisted.** Structure is analysed without a model.
The cost is two code paths; the benefit is a cheaper, reproducible baseline.

**Server-owned decisions.** The client renders; it does not decide. The cost is
more backend surface; the benefit is that a result cannot be edited client-side.

> **Withheld — the chosen implementations of each trade-off.** The specific
> stores, patterns and libraries are internal, and are not inferable from the
> above.

---

## 7 · Out of scope

This document does not describe: code structure, module layout, schema, indexes,
policies, prompts, model choice, routing, thresholds, quotas, hostnames, regions,
release process or runbooks. Each is either withheld here or covered at
outcome-level in a companion document.

---

## 8 · Proprietary data

| Withheld item | Why | Availability |
|---|---|---|
| Scoring weights, normalisation and score bands | Core IP | NDA |
| Ranking formulas and tie-breaking | Core IP | NDA |
| Prompt text, model identifiers | Core IP | NDA |
| Routing tables, fallback order, budgeting | Commercial | NDA |
| Queue design: claiming, leases, retries, fairness | Core IP | NDA |
| Storage selection, schema, indexes, policies | Security | NDA |
| Caching, hashing and invalidation strategy | Core IP | NDA |
| Quotas, thresholds and rate values | Commercial | NDA |
| Telemetry, alerting and on-call design | Operational | NDA |
| Hostnames, regions, topology | Security | Not disclosed |

A reader of this document can describe **what the product promises**. They cannot
describe **how it keeps those promises** — and that is the intended boundary.

The internal architecture document is available to evaluators under a mutual
non-disclosure agreement: `support@placiq.in`.
