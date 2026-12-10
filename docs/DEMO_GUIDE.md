# Demo guide

| | |
|---|---|
| **Scope** | Presenter script for the public demo |
| **Audience** | Whoever is presenting |
| **Classification** | Public |
| **Version** | 1.0 · December 2026 |
| **Companions** | [`PRODUCT.md`](PRODUCT.md), [`ARCHITECTURE.md`](ARCHITECTURE.md) |

A presenter script for the public demo. Ten minutes if you follow it exactly;
four if you only do the starred stops.

Everything runs offline in the browser. No login, no upload, no model call.

---

## Before you start

```bash
npm install
npm run dev
```

Open <http://localhost:5173>. Use a laptop-width window; the layouts are designed
for it. The demo is fully responsive, but the story reads best on desktop.

---

## 0 · The opener (30 s)

On `/`:

> "Placiq is the career OS that remembers you. Today a student's resume, projects,
> DSA practice and career goals are five disconnected tools that each start from
> zero. Placiq connects them into one intelligence layer — and gets smarter about
> that student every session."

Point at the honesty section: **"This repo is the demo, not the product."** Say it
first, before anyone asks.

---

## 1 · Resume intelligence ★ (2 min)

Go to **Enterprise → Resume intelligence** (`/enterprise/batches`).

1. "A placement cell drops 500 resumes at 9am." Click **Load a sample set**.
2. Choose **Balanced**. Point at **Attach a job description**.
3. Note the honesty banner: files are never uploaded; the pipeline is animated
   client-side.
4. Click **Start processing**.
5. Narrate the stages as they tick: **Queued → Text extraction → Deterministic
   analysis → AI enrichment → Evidence check → Finalised.**

> "Two things matter here. Upload is decoupled from processing, so a large drop
> never blocks the interface. And every extracted finding has to be anchored to a
> quote in the source document — otherwise it is dropped, not softened."

6. Scroll to **Processed profiles**. Point at `2 verified / 1 claim`:
   > "Verified means the quote checked out. Claim means the candidate said it and
   > we could not prove it. We show both. We never launder a claim into evidence."

---

## 2 · Candidate discovery (1 min)

**Candidate discovery** (`/enterprise/candidates`).

- Filter to `Shortlisted` or by skill.
- Open one profile.
- Show the radar, the evidence table, and the unverified chips.

> "The recruiter is not looking at a black-box score. They are looking at claims
> with receipts, and a gap list they can act on in the interview."

---

## 3 · JD matching (1 min)

**JD matching** (`/enterprise/jd-match`).

- Pick a job description.
- Run the match.
- Read the ranked list and the `met / partial / gap` chips.

> "Ranking is against real requirements, per requirement. A candidate who is a
> strong overall fit but wrong for this role is visibly wrong for this role."

---

## 4 · The AI gateway ★ (2 min)

**Platform → AI gateway** (`/enterprise/gateway`).

1. "Every model call in the product goes through one door."
2. Pick **Deep**, then **Simulate request**.
3. Watch the stages: **Normalise → Reuse → Route → Validate → Store →
   Return.**
4. Point at latency and credits on the right; then at the ledger below.

> "Identical input is recognised and reused, so the same resume is never paid for
> twice. Credits are reserved before the call and settled after — a failure
> releases the reservation, so a wallet can never go negative."

The stage labels are deliberately neutral: the demo names the *stage*, never the
technique behind it. If someone asks how reuse is detected, that is the same
answer as the stack question — not published.

5. Trigger a **Fast** request to show the no-model path.

> "Deterministic work costs nothing. We spend a model call only when judgement is
> actually required."

Do not quote model names or prices. The card says they are hidden; leave it.

---

## 5 · Architecture (1 min)

**Platform → Architecture** (`/enterprise/architecture`).

Walk the guarantees:

1. Server-authoritative scoring.
2. Evidence honesty.
3. Replay-safe by construction.
4. Tenant isolation.

Then the trade-offs block:

> "These are deliberate. We chose durability over request-time convenience and
> accepted the operational cost that comes with it. We wrote the switch point down
> instead of pretending there isn't one."

If someone asks what it is built with, the honest answer is that the stack is not
published — naming it would turn this page into a build plan. That is the one
question to decline in this demo.

---

## 6 · Candidate portal ★ (2 min)

**Ecosystem → Candidate portal** (`/candidate`).

1. Answer two or three questions. Deliberately get one wrong.
2. Submit.
3. Show the server-scored result, the radar, the passport.

> "The candidate sees the same honesty. The passport lists only skills that were
> actually tested. Untested skills are not on it."

Point at **Rules**: single-use invite token, server-driven timer, answers stored
not trusted, score recomputed server-side.

---

## 7 · Learner workspace (1 min)

**Ecosystem → Learner platform** (`/learn`).

- Home: readiness, streak, next best action derived from memory.
- **DSA practice → Step**: step through binary search; the note explains why the
  range collapses.
- **Resume → Scan**: structural feedback, not flattery.
- **Copilot**: ask a question; note that it explains and hints instead of
  producing the answer.
- **Skill Passport**: only tested skills, with the assessment that produced them.

> "This is the same intelligence layer, pointed at the student. The copilot knows
  what they have already shipped, so it stops re-explaining."

---

## 8 · Close (30 s)

> "Four surfaces, one thread. The public demo shows the experience and the
> architecture. The production system — scoring models, prompts, routing, schema —
> stays private. If you want to see it running for real, the live product is at
> placiq.in."

---

## Presenter notes

- **Never** imply the demo is connected to production.
- If asked "is this real data?" — no, all synthetic.
- If asked "how does the scoring work?" — "server-owned, evidence-anchored; the
  weights are proprietary, and I can describe the shape but not the numbers."
- If asked "can I have the source?" — point at `LICENSE`: proprietary, demo only.
- If a flow seems to stall, it is a deliberate animation; the state machine is in
  `src/lib/api.ts`.

## Timings

| Stop | Time |
| --- | --- |
| Opener | 0:30 |
| Resume intelligence | 2:00 |
| Discovery + matching | 2:00 |
| AI gateway | 2:00 |
| Architecture | 1:00 |
| Candidate portal | 2:00 |
| Learner tools | 1:00 |
| Close | 0:30 |
| **Total** | **~11 min** |
