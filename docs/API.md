# API — public conventions

| | |
|---|---|
| **Scope** | Integration expectations: identity, errors, quotas, capabilities |
| **Audience** | Integration partners |
| **Classification** | Public — catalogue and schemas withheld |
| **Version** | 2.0 · December 2026 |
| **Companions** | [`ARCHITECTURE.md`](ARCHITECTURE.md), [`SECURITY.md`](SECURITY.md) |

This document tells an integrator **what to expect from the API**. It does not
publish the API.

No endpoint path, payload schema or internal identifier appears here. What is
published is the set of behaviours a client can rely on, so an integration can be
planned before a technical conversation begins.

> **Withheld.** Paths, schemas, field names, status-code mappings and the router
> table are internal. The register is in §7.

---

## 1 · What an integrator can rely on

1. **One base.** One versioned API serves every surface; feature routing is
   server-side.
2. **One identity.** A principal authenticates once and reaches only the
   organisations it belongs to.
3. **Stable contracts.** Breaking changes ship as a new version with an announced
   sunset; existing versions keep their behaviour.
4. **Typed failures.** Every failure is machine-readable, with a human-safe
   message and a request id for support.
5. **Safe retries.** Operations that create work or move credits accept an
   idempotency key.
6. **Server-authoritative results.** A client can submit answers, never a grade,
   a rank or a balance.

> **Withheld — how each is implemented.** Token format, routing, validation and
> the idempotency window are internal.

---

## 2 · Identity

| Aspect | Expectation |
|---|---|
| Authentication | Bearer token from the platform's identity service |
| Authorisation | Capability scopes, checked on every request |
| Tenancy | Derived from the authenticated principal, never from a request field |
| Session | Short-lived access with a refresh path |

If a request names an organisation the principal does not belong to, the request
fails — and it fails without confirming whether that organisation exists.

> **Withheld — token internals.** Signing, claims, rotation and key material are
> internal.

---

## 3 · Requests and responses

| Concern | Expectation |
|---|---|
| Body format | JSON |
| Encoding | UTF-8 |
| Timestamps | ISO-8601, explicit timezone |
| Units | Named in the field, never implied |
| Paging | Cursor-based; the cursor is opaque to the client |
| Filtering | Declared per capability; unsupported filters are rejected |
| Ordering | Stable per capability; never dependent on storage order |

### Idempotency

Any request that starts work, reserves credits or writes a result accepts an
idempotency key. Replaying the same key returns the original outcome instead of
performing the operation twice.

> **Withheld — key format, replay window and conflict behaviour.**

---

## 4 · Failure categories

The API groups failures into eight categories. A client can branch on the
category without parsing prose.

| Category | Means | Typical client response |
|---|---|---|
| Validation | The payload did not match the contract | Fix and retry |
| Authentication | Credentials absent or expired | Refresh, then retry |
| Authorisation | The principal lacks scope | Do not retry |
| Not found | Absent, or not visible to this principal | Do not retry |
| Conflict | The resource is not in a state that allows this | Re-read, then decide |
| Quota | A limit was reached | Back off, then retry |
| Upstream degraded | An optional dependency is unavailable | Retry after a short wait |
| Internal | Unexpected fault | Retry once, then report the request id |

Every response carries a request id. Support can trace a request from that id
alone, without the client sending any document content.

> **Withheld — exact codes, status mappings, payload shape and retry hints.**

---

## 5 · Quotas and credits

| Aspect | Expectation |
|---|---|
| Enforcement | Server-side, per principal and per organisation |
| Visibility | Remaining allowance is reported in response metadata |
| Exhaustion | An explicit quota failure, never a silent drop |
| Credits | Reserved before work, reconciled after; a failure is not charged |

> **Withheld — limit values, windows and overage policy.**

---

## 6 · Capability groups

The API is organised by capability. This is the complete public map of *what
exists*; it is not a list of routes.

| Group | Covers |
|---|---|
| Identity | Sign-up, sign-in, refresh, recovery, revocation |
| Profile | Learner profile, target role, preferences, memory controls |
| Documents | Upload, duplicate detection, private retrieval |
| Batches | Create, run, pause, cancel, status, results |
| Candidates | Search, filter, profile, evidence, shortlist state |
| Matching | Job description, ranking, explanation, gaps |
| Rooms | Create, invite, submit, score, replay |
| Gateway | Request simulation, usage, cache state, ledger |
| Passport | Issue, verify, revoke, share |
| Usage | Credits, consumption, ledger, exports |

> **Withheld — every path, schema and event name in these groups.**

---

## 7 · Proprietary data

| Withheld item | Why | Availability |
|---|---|---|
| Endpoint catalogue and paths | Security, IP | NDA |
| Request and response schemas | Security | NDA |
| Error codes and status mapping | Security | NDA |
| Event names and payloads | Security | NDA |
| Rate-limit and quota values | Commercial | NDA |
| Token signing and claims | Security | Not disclosed |
| SDKs and generated clients | Commercial | On release |

The internal API reference is available to partners under a mutual non-disclosure
agreement: `support@placiq.in`.
