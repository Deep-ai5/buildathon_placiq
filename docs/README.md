# Placiq — documentation

| | |
|---|---|
| **Audience** | Evaluators, judges, integration partners, engineers |
| **Classification** | Public — implementation withheld |
| **Version** | 1.0 · December 2026 |
| **Contact** | `support@placiq.in` |

This directory is the public documentation set for the Placiq platform. It is
written to be read end to end, like the internal set it summarises — with every
section that would carry proprietary implementation replaced by an explicit,
labelled placeholder.

Nothing here is an excerpt of the production source. Where the production system
has a specific value — a weight, a threshold, a model name, a column, a key — this
documentation states **that the value exists and what it is for**, and stops.

---

## The document set

| Document | Answers | Classification |
|---|---|---|
| [`PRODUCT.md`](PRODUCT.md) | What the product is, who it serves, what it refuses to do | Public |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | How the system is shaped: layers, guarantees, trade-offs | Public — implementation withheld |
| [`API.md`](API.md) | How clients talk to the platform: conventions, errors, capabilities | Public — catalogue withheld |
| [`DATA_MODEL.md`](DATA_MODEL.md) | What the system stores, who owns it, how it ages out | Public — schema withheld |
| [`SECURITY.md`](SECURITY.md) | Trust boundaries, isolation, scoring integrity, disclosure | Public — controls withheld |
| [`OPERATIONS.md`](OPERATIONS.md) | Environments, deployment, observability, recovery | Public — runbooks withheld |
| [`DEMO_GUIDE.md`](DEMO_GUIDE.md) | How to present the public demo in ten minutes | Public |

### Reading order

**If you are evaluating the product** — `PRODUCT.md` → the demo itself → `ARCHITECTURE.md` §4.

**If you are a judge** — `PRODUCT.md` §2–§4, then `ARCHITECTURE.md` §4 (guarantees) and §6 (trade-offs).

**If you are an engineer** — `ARCHITECTURE.md` → `API.md` → `DATA_MODEL.md`.

**If you are a security reviewer** — `SECURITY.md` → `ARCHITECTURE.md` §4 → `DATA_MODEL.md` §4.

**If you are presenting** — `DEMO_GUIDE.md`, and nothing else.

---

## Conventions used in this set

### 1 · Withheld sections

A section that exists internally but cannot be published opens with this block:

> **Withheld — implementation detail.**
> The internal document specifies this in full. The public version states the
> scope, the reason it exists and the guarantees it protects — and nothing else.

Each technical document closes with a **Proprietary data** table enumerating exactly
what was withheld, why, and how an evaluator can obtain it.

### 2 · Numbers

Every figure in the public demo — scores, credits, latency, batch counts — is
synthetic. This documentation avoids quoting operational numbers entirely. If a
number appears, it describes demo data, not the platform.

### 3 · Names

Module names, surface names and design principles are real and public. Model
identifiers, providers, vendors, table names and internal repositories are not
published anywhere in this set.

### 4 · Status of this set

| | |
|---|---|
| Documents | 7 |
| Section headings | 56 |
| Inline withheld markers | 29 |
| Last reviewed | December 2026 |
| Next review | On any change to a promise in `ARCHITECTURE.md` §4 |

---

## What is deliberately absent

The following are part of the private production system and appear in no
document, filename, comment or asset in this repository:

1. Scoring weights, ranking formulas and score bands.
2. Prompt text, model identifiers, provider routing tables and fallback order.
3. Database schema, migrations, indexes and row-level security policies.
4. API keys, secrets, service credentials and signing material.
5. Rate-limit and quota values.
6. Assessment item pools and question banks.
7. Deployment topology, hostnames and infrastructure configuration.
8. The technology stack: languages, frameworks, databases, brokers, storage
   products and third-party services for every layer.
9. Queue design, caching and hashing strategy, and the mechanics behind each
   promise in `ARCHITECTURE.md` §4.
10. Internal process: team structure, contracts, pricing and roadmap.

Every withheld item is named as withheld somewhere in the set — the boundary is
visible, and what sits behind it is not.

If you find any of the above in this repository, it is a defect. Report it to
`support@placiq.in` and it will be removed.

---

## Obtaining the internal set

The complete internal documentation is available to evaluators and prospective
integration partners under a mutual non-disclosure agreement. It covers the
withheld sections listed in each document, at implementation depth.

Contact: **`support@placiq.in`**.
