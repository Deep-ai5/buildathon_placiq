# Operations

| | |
|---|---|
| **Scope** | Environments, release principles, service expectations |
| **Audience** | Engineers, platform reviewers |
| **Classification** | Public — runbooks and topology withheld |
| **Version** | 2.0 · December 2026 |
| **Companions** | [`ARCHITECTURE.md`](ARCHITECTURE.md), [`SECURITY.md`](SECURITY.md) |

This document describes how the platform is run, at the level a reviewer needs to
judge maturity. It does not describe the operator's environment.

> **Withheld.** Hostnames, regions, instance classes, SLO values, alert thresholds
> and runbook steps are internal. See §6.

---

## 1 · Environments

| Environment | Purpose | Data |
|---|---|---|
| Local | Development | Synthetic |
| Preview | Verification of a change | Synthetic |
| Production | Customer traffic | Real, isolated |

Environments do not share credentials or storage. Production material never
appears in a lower environment, and lower-environment data never moves upward.

---

## 2 · Operating model

| Principle | Meaning |
|---|---|
| One origin | Customers use one address; routing is internal |
| Independent releases | A backend change does not require a client release |
| Contract first | The API contract is versioned and tested before clients ship |
| Additive migrations | Destructive data changes trail a release, never lead it |
| Visible failure | A degraded capability reports itself as degraded |

> **Withheld — deployment topology, service boundaries, hosting, regions and
> capacity model.**

---

## 3 · Release discipline

1. **Build once.** One immutable artefact per service.
2. **Verify.** Types, tests and a preview deployment before production.
3. **Migrate safely.** Additive first; destructive changes only after the code
   that depends on them is gone.
4. **Roll out progressively.** A regression is rolled back, not debugged live.
5. **Observe before declaring done.** A release is complete when the signals
   agree, not when the deploy command exits.

> **Withheld — pipeline configuration, gates, approvals and rollback mechanics.**

---

## 4 · What is observable

The platform is built so three questions can be answered without a debugger:

- **What happened to this job?** A recorded trail, stage by stage.
- **What did this call cost?** A record of feature, mode, cache outcome and
  credits.
- **Why is this number what it is?** A breakdown of the inputs behind it.

Logs are structured, correlated by request id, and free of document content,
prompts and credentials.

> **Withheld — telemetry stack, sampling, retention, dashboards and thresholds.**

---

## 5 · Failure and recovery

| Expectation | Meaning |
|---|---|
| Work survives a restart | A restart costs time, not committed data |
| Failure is retried, then surfaced | Work is not silently dropped |
| A degraded dependency is visible | The affected feature says so; other features continue |
| Credentials fail closed | A misconfigured service refuses to start rather than impersonate success |
| Recovery is rehearsed | A backup is not considered valid until it has been restored |

**The platform prefers a visible outage to a silent lie.** A feature that cannot
answer correctly must not answer plausibly.

> **Withheld — objectives, cadence, procedures and drill results.**

---

## 6 · Proprietary data

| Withheld item | Why | Availability |
|---|---|---|
| Hostnames, regions, instance classes | Security | Not disclosed |
| Deployment topology and service split | Security | Not disclosed |
| SLO values and error budgets | Commercial | NDA |
| Alert thresholds and on-call policy | Operational | NDA |
| Runbooks and escalation | Operational | NDA |
| Backup cadence and restore procedure | Security | NDA |
| Capacity and cost model | Commercial | NDA |

The internal operations manual is available to enterprise reviewers under NDA:
`support@placiq.in`.

---

## 7 · This repository

The public demo is a static build: no servers, no jobs, no database and no
credentials. Most of this document does not apply to it.

- Deploy `dist/` to any static host (Vercel preset *Vite*).
- No environment variables are required.
- The only external requests are the web-font stylesheet and links a visitor
  clicks.
