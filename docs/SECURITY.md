# Security

| | |
|---|---|
| **Scope** | Trust boundaries, isolation, result integrity, disclosure |
| **Audience** | Security reviewers, enterprise buyers |
| **Classification** | Public — controls withheld |
| **Version** | 2.0 · December 2026 |
| **Companions** | [`ARCHITECTURE.md`](ARCHITECTURE.md), [`DATA_MODEL.md`](DATA_MODEL.md) |

This document states the security properties the platform commits to. It does
not describe the controls that implement them — because a published control is a
published bypass.

> **Withheld.** Key management, policy text, detection rules, dependency posture
> and incident procedures are internal. See §7.

---

## 1 · Trust boundaries

Four statements define the boundary:

1. **The browser is untrusted.** It may be modified, scripted or replayed.
2. **Uploaded files are untrusted.** Type is verified, not assumed.
3. **Request payloads are untrusted until validated** against a contract.
4. **A tenant identifier from a client is never trusted.** Tenancy comes from
   the authenticated principal.

Anything crossing into the platform is checked. Anything inside is not assumed
to be safe because it is inside.

---

## 2 · Isolation

| Commitment | Meaning |
|---|---|
| One owner per record | No record belongs to two organisations |
| No lateral access | A principal reaches only its own organisations |
| No confirmation leak | A request cannot be used to discover another tenant's data |
| Explicit, revocable sharing | The only cross-tenant path is a grant, and it can be withdrawn |

Isolation is a data-layer property, not a filter applied by application code.
That distinction is why the guarantee survives a bug in a single endpoint.

> **Withheld — enforcement mechanism and policy definitions.**

---

## 3 · Integrity of results

The central claim: **a number shown to a recruiter was not chosen by the
candidate.**

| Threat | Commitment |
|---|---|
| Client edits a score or rank | Result is derived from stored submissions, server-side |
| Client edits a balance | Balance is derived from recorded movements |
| Request is replayed | A replay returns the original outcome, not a second one |
| Duplicate charge | A failure releases; a retry does not bill twice |
| Forged passport | A passport is issued by the platform and verifies against it |

> **Withheld — derivation and verification mechanisms.**

---

## 4 · Data handling

| Commitment | Meaning |
|---|---|
| Private by default | Uploaded files and generated artefacts are not public |
| Scoped access | Access is granted per request, to a known principal |
| No content in logs | Documents, prompts and transcripts never appear in telemetry |
| Real erasure | Deletion removes the content, not just the reference |
| Secrets stay server-side | Clients receive only publishable configuration |

> **Withheld — encryption, key custody, access-token lifetimes and storage
> configuration.**

---

## 5 · Abuse resistance

The platform is designed so that expensive work cannot be triggered freely, and
so that probing reveals nothing.

| Property | Commitment |
|---|---|
| Quota | Expensive operations are metered per principal and per organisation |
| Probing | Cross-tenant lookups do not confirm existence |
| Enumeration | Authentication failures do not disclose whether an account exists |
| Input | Oversized or malformed input is rejected before it is processed |

> **Withheld — limits, lockouts, detection heuristics and thresholds.**

---

## 6 · Disclosure

| Item | Policy |
|---|---|
| Contact | `support@placiq.in` |
| Acknowledgement | Within two business days |
| Fix target | Agreed with the reporter, by severity |
| Public disclosure | Coordinated, after a fix is available |
| Safe harbour | Good-faith research is welcome |
| Scope | Public demo only for interface testing — never production data |

> **Withheld — response timelines, bounty terms and escalation paths.**

---

## 7 · Proprietary data

| Withheld item | Why | Availability |
|---|---|---|
| Key management and rotation | Security | Not disclosed |
| Access policy definitions | Security | NDA |
| Dependency and vulnerability posture | Security | NDA |
| Penetration-test results | Commercial | NDA |
| Detection rules and thresholds | Security | Not disclosed |
| Incident and escalation procedures | Operational | NDA |
| Backup and encryption configuration | Security | NDA |

The internal security package is available to enterprise reviewers under NDA:
`support@placiq.in`.
