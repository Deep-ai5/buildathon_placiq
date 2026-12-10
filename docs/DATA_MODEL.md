# Data model

| | |
|---|---|
| **Scope** | Data classes, ownership, retention promises |
| **Audience** | Engineers, security reviewers, buyers |
| **Classification** | Public — schema withheld |
| **Version** | 2.0 · December 2026 |
| **Companions** | [`ARCHITECTURE.md`](ARCHITECTURE.md), [`SECURITY.md`](SECURITY.md) |

This document describes **what kinds of data the platform holds and what it
promises about them**. It contains no schema — no table, column, relation,
index or policy appears anywhere in this repository.

> **Withheld.** Entity definitions, relationships, identifiers, constraints and
> access rules are internal. A reader of this page cannot reconstruct the store.

---

## 1 · Data classes

Everything the platform holds falls into five classes. The classes are public;
their shape is not.

| Class | What it is for | Who controls it |
|---|---|---|
| **Identity** | Who a principal is, and which organisation they belong to | Platform |
| **Preparation** | A learner's goals, practice, projects and memory | The learner |
| **Assessment** | An instrument, a submission and its result | The organisation running it |
| **Evidence** | Verified skills and the source that supports each one | Shared, by explicit grant |
| **Billing** | Credits reserved, spent and released | The organisation |

Two rules cut across all five:

- **The person the data is about can see and delete it**, where the product
  presents that data back to them (memory, profile, practice).
- **A result belongs to the organisation that ran it**, not to the client that
  displayed it.

> **Withheld — the model itself.** Entities, keys, relations, stored procedures,
> indexes and policies are internal.

---

## 2 · Ownership

Ownership is not a field a client can set. It is resolved on every request from
the authenticated principal.

| Question | Answer |
|---|---|
| Who owns a candidate record? | Exactly one organisation |
| Can a record be shared across organisations? | Only through an explicit, revocable grant |
| What happens on a cross-tenant request? | It fails without confirming the record exists |
| Who can change a membership? | The organisation, not the individual |

No copied identifier creates a second owner. Sharing exists for exactly one
case — a passport verification link — and it exposes verified skills only.

> **Withheld — how ownership is enforced.** Keys, policies and resolution order
> are internal.

---

## 3 · What the platform promises about data

| Promise | Meaning |
|---|---|
| **One owner** | A record never belongs to two organisations. |
| **Real deletion** | Removing data removes it from storage and from derived views. |
| **No silent retention** | Data is not kept for a purpose the product does not show. |
| **Reversible billing** | A failed operation does not consume credits. |
| **Immutable results** | A recorded score is replaced by a new record, never edited in place. |
| **Auditable change** | State changes are recorded so a dispute can be resolved. |

These are product promises. How each is achieved — including the erasure
procedure and the reconciliation process — is withheld.

> **Withheld — retention durations, purge mechanics and audit design.**

---

## 4 · Where data lives, in principle

Three storage roles, described by what they are for:

| Role | Holds | Property |
|---|---|---|
| **Indexed state** | Product records that must be searched, joined and counted | Transactional |
| **Private files** | Documents and generated artefacts | Access-controlled, never public by default |
| **Movement record** | Credit reservations, settlements and releases | Append-only, explainable |

Public assessment content is treated as content, not state — it is versioned
separately so it can be served without touching a customer's data.

> **Withheld — products, regions, topology and configuration.** Not disclosed.

---

## 5 · Retention, in principle

| Data | Stays while |
|---|---|
| Uploaded documents | The batch exists and the organisation keeps it |
| Learner memory | The learner wants it |
| Assessment results | The organisation's audit window |
| Passports | The passport is valid |
| Billing movements | The account exists |
| Audit records | They are needed to explain a past decision |

Deletion is user-initiated or organisation-initiated, and it is a purge, not a
hide. Exact windows are contractual and are not published here.

> **Withheld — durations per class and the erasure procedure.**

---

## 6 · Proprietary data

| Withheld item | Why | Availability |
|---|---|---|
| Entities, keys and relationships | Security | NDA |
| Columns, types and constraints | Security | NDA |
| Indexes and query plans | IP | NDA |
| Access policies and enforcement | Security | NDA |
| Migration history | Security | NDA |
| Retention durations and purge jobs | Operational | NDA |
| Storage products and regions | Security | Not disclosed |
| Encryption and key handling | Security | Not disclosed |

The internal data-model document, including full definitions, is available under
NDA: `support@placiq.in`.
