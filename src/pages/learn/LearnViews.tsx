import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../components/icons";
import {
  Badge,
  Card,
  CardBody,
  CardHead,
  Chip,
  Empty,
  Meter,
  Note,
  Progress,
} from "../../components/ui";
import { CODING, MEMORY } from "../../data/learner";
import { sleep, tutorReply } from "../../lib/api";
import { cx } from "../../lib/format";
import { toast } from "../../lib/demo";

/* ------------------------------------------------------------------ DSA */

const ARR = [3, 9, 14, 21, 28, 34, 41, 56, 63, 72];

type Frame = { lo: number; hi: number; mid: number; found: boolean; why: string };

function binaryFrames(target: number): Frame[] {
  const out: Frame[] = [];
  let lo = 0;
  let hi = ARR.length - 1;
  let guard = 0;
  while (lo <= hi && guard++ < 20) {
    const mid = Math.floor((lo + hi) / 2);
    const v = ARR[mid];
    if (v === target) {
      out.push({ lo, hi, mid, found: true, why: `a[${mid}] = ${v}. That is the target — stop.` });
      break;
    }
    if (v < target) {
      out.push({ lo, hi, mid, found: false, why: `a[${mid}] = ${v} < ${target}, so the answer must be to the right. Move lo to ${mid + 1}.` });
      lo = mid + 1;
    } else {
      out.push({ lo, hi, mid, found: false, why: `a[${mid}] = ${v} > ${target}, so the answer must be to the left. Move hi to ${mid - 1}.` });
      hi = mid - 1;
    }
  }
  if (out.length === 0 || !out[out.length - 1].found) {
    out.push({ lo, hi, mid: -1, found: false, why: `The range is empty (lo ${lo} > hi ${hi}). ${target} is not in the array.` });
  }
  return out;
}

export function Dsa() {
  const [target, setTarget] = useState(34);
  const [i, setI] = useState(0);
  const frames = useMemo(() => binaryFrames(target), [target]);
  const f = frames[Math.min(i, frames.length - 1)];
  const max = Math.max(...ARR);

  useEffect(() => setI(0), [target]);

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>DSA practice</h1>
          <p className="sub">
            Patterns, not memorised solutions. Step through an algorithm until the invariant is
            obvious — then practise the same pattern against a timer.
          </p>
        </div>
        <div className="actions">
          <Badge tone="plain" dot>34 solved · 6 attempted</Badge>
          <Link to="/learn/coding" className="btn sm">Pro coding <Icon name="arrow-right" size={13} /></Link>
        </div>
      </div>

      <div className="grid g-2-1" style={{ alignItems: "start" }}>
        <Card>
          <CardHead
            title="Step Studio · binary search"
            sub="Watch the search space collapse one comparison at a time"
            icon="puzzle"
            actions={<Badge tone="blue">{`step ${Math.min(i + 1, frames.length)} of ${frames.length}`}</Badge>}
          />
          <CardBody className="stack">
            <div className="row wrap between" style={{ gap: 10 }}>
              <div className="row wrap" style={{ gap: 6 }}>
                {[21, 34, 63, 5].map((t) => (
                  <button
                    key={t}
                    className={cx("chip", target === t && "met")}
                    style={{ cursor: "pointer" }}
                    onClick={() => setTarget(t)}
                  >
                    target {t}
                  </button>
                ))}
              </div>
              <div className="legend">
                <span><i style={{ background: "var(--coral)" }} />mid</span>
                <span><i style={{ background: "rgba(23,20,15,.16)" }} />active range</span>
                <span><i style={{ background: "rgba(23,20,15,.5)" }} />eliminated</span>
              </div>
            </div>

            <div className="algo" role="img" aria-label={`Binary search steps for ${target}`}>
              {ARR.map((v, idx) => {
                const inRange = idx >= f.lo && idx <= f.hi;
                const isMid = idx === f.mid;
                return (
                  <div className="algo-col" key={idx}>
                    <div className="algo-bar-wrap">
                      <div
                        className={cx("algo-bar", isMid && "mid", f.found && isMid && "hit", !inRange && "out")}
                        style={{ height: `${(v / max) * 100}%` }}
                      />
                    </div>
                    <div className={cx("algo-label", !inRange && "out", isMid && "mid")}>{v}</div>
                  </div>
                );
              })}
            </div>

            <div className="algo-note">
              <Icon name={f.found ? "check" : "info"} size={14} />
              <span>{f.why}</span>
            </div>

            <div className="row between">
              <div className="row" style={{ gap: 6 }}>
                <button className="btn sm" disabled={i === 0} onClick={() => setI(i - 1)}>
                  <Icon name="chevron-right" size={13} style={{ transform: "rotate(180deg)" }} /> Back
                </button>
                <button
                  className="btn sm accent"
                  disabled={i >= frames.length - 1}
                  onClick={() => setI(i + 1)}
                >
                  Step <Icon name="arrow-right" size={13} />
                </button>
              </div>
              <button className="btn sm ghost" onClick={() => setI(0)}>
                <Icon name="refresh" size={13} /> Reset
              </button>
            </div>
          </CardBody>
          <div className="card-foot">
            O(log n): each comparison halves the active range. {ARR.length} elements ⇒ at most{" "}
            {Math.ceil(Math.log2(ARR.length + 1))} comparisons.
          </div>
        </Card>

        <div className="stack">
          <Card>
            <CardHead title="Your patterns" sub="Accuracy by topic" icon="trend" />
            <CardBody className="stack-8">
              {[
                { t: "Arrays & two pointers", v: 84 },
                { t: "Hash maps", v: 79 },
                { t: "Trees", v: 66 },
                { t: "Graphs", v: 41 },
                { t: "Dynamic programming", v: 37 },
              ].map((x) => (
                <div key={x.t}>
                  <div className="row between tiny" style={{ marginBottom: 3 }}>
                    <span className="muted">{x.t}</span>
                    <b className="mono">{x.v}%</b>
                  </div>
                  <Meter value={x.v} tone={x.v >= 70 ? "green" : x.v >= 50 ? undefined : "red"} />
                </div>
              ))}
            </CardBody>
            <div className="card-foot">Graphs and DP are the two that cost you interviews.</div>
          </Card>

          <Card>
            <CardHead title="Today's recommendation" icon="target" />
            <CardBody className="stack-8">
              <div className="strong" style={{ fontSize: 13 }}>Course schedule II</div>
              <p className="small muted">
                Topological sort with cycle detection — the same lock-ordering mistake you made
                twice, in graph form.
              </p>
              <button
                className="btn sm accent"
                onClick={() => toast("Timer started for 25 minutes — a demo timer, nothing is stored.")}
              >
                <Icon name="play" size={13} /> Start 25-minute attempt
              </button>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Coding */

export function Coding() {
  const [filter, setFilter] = useState<"all" | "todo" | "solved">("all");
  const rows = CODING.filter((c) =>
    filter === "all" ? true : filter === "solved" ? c.status === "solved" : c.status !== "solved",
  );

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Pro coding</h1>
          <p className="sub">
            Interview-shaped problems with a rubric, not a leaderboard. Attempts feed the same
            readiness score as everything else.
          </p>
        </div>
        <div className="segmented">
          {(["all", "todo", "solved"] as const).map((f) => (
            <button key={f} className={filter === f ? "on" : undefined} onClick={() => setFilter(f)}>
              {f === "all" ? "All" : f === "todo" ? "To do" : "Solved"}
            </button>
          ))}
        </div>
      </div>

      <Card>
        <CardHead title="Problem set" sub={`${rows.length} shown`} icon="note" />
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th>Acceptance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id} className="clickable" onClick={() => toast(`${p.title} — opening the attempt workspace would start a timer.`)}>
                  <td className="strong">{p.title}</td>
                  <td className="muted">{p.topic}</td>
                  <td>
                    <Badge tone={p.difficulty === "Hard" ? "red" : p.difficulty === "Medium" ? "amber" : "green"}>
                      {p.difficulty}
                    </Badge>
                  </td>
                  <td className="mono muted">{p.acceptance}%</td>
                  <td>
                    {p.status === "solved" ? (
                      <span className="row" style={{ gap: 6, color: "var(--green)", fontSize: 12 }}>
                        <Icon name="check" size={13} /> solved
                      </span>
                    ) : p.status === "attempted" ? (
                      <Badge tone="amber">attempted</Badge>
                    ) : (
                      <span className="faint small">not started</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card-foot">
          Solutions are never shown. Hints escalate from a question to a constraint to a pattern.
        </div>
      </Card>

      <div className="grid g3">
        {[
          { t: "Rubric first", d: "You see what a strong answer has to demonstrate before you start.", i: "sliders" as const },
          { t: "Hints, not answers", d: "The Copilot asks what you have tried, then narrows the gap.", i: "brain" as const },
          { t: "Evidence, not XP", d: "A solved problem counts only with a recorded attempt.", i: "shield" as const },
        ].map((x) => (
          <Card key={x.t}>
            <CardBody>
              <span className="kpi-ico" style={{ background: "var(--coral-soft)", color: "var(--coral-ink)" }}>
                <Icon name={x.i} />
              </span>
              <h3 style={{ marginTop: 10 }}>{x.t}</h3>
              <p className="small muted" style={{ marginTop: 5 }}>{x.d}</p>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Copilot */

type Msg = { who: "tutor" | "me"; text: string };

export function Copilot() {
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      who: "tutor",
      text: "I already know where you are: query planning is done, lock ordering is the open gap, and you prefer an explanation before code. What are we working on?",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, typing]);

  async function send(preset?: string) {
    const message = (preset ?? input).trim();
    if (!message || typing) return;
    setInput("");
    setMsgs((m) => [...m, { who: "me", text: message }]);
    setTyping(true);
    await sleep(700);
    setMsgs((m) => [...m, { who: "tutor", text: tutorReply(message) }]);
    setTyping(false);
  }

  return (
    <div className="fade-in grid g-2-1" style={{ alignItems: "start" }}>
      <Card>
        <CardHead
          title="Copilot"
          sub="Career mentor with your context"
          icon="brain"
          actions={<Badge tone="plain">Simulated</Badge>}
        />
        <CardBody>
          <div className="chat">
            {msgs.map((m, i) => (
              <div key={i} className={cx("msg", m.who === "me" && "me")}>
                <div
                  className={cx("avatar-sm", m.who === "tutor" && "sq")}
                  style={{ background: m.who === "tutor" ? "linear-gradient(135deg,#e06b3c,#b8482f)" : "#17140f" }}
                >
                  {m.who === "tutor" ? <Icon name="sparkles" size={13} /> : "You"}
                </div>
                <div className="bubble">
                  {m.text.split("\n\n").map((p, pi) => <p key={pi}>{p}</p>)}
                </div>
              </div>
            ))}
            {typing && (
              <div className="msg">
                <div className="avatar-sm sq" style={{ background: "linear-gradient(135deg,#e06b3c,#b8482f)" }}>
                  <Icon name="sparkles" size={13} />
                </div>
                <div className="bubble"><span className="typing"><i /><i /><i /></span></div>
              </div>
            )}
            <div ref={endRef} />
          </div>
          <hr className="divider" />
          <div className="row wrap" style={{ gap: 6, marginBottom: 10 }}>
            {["Why does lock ordering deadlock?", "Review my settlement bullet", "What should I do this week?"].map((s) => (
              <button key={s} className="chip" style={{ cursor: "pointer" }} onClick={() => send(s)}>{s}</button>
            ))}
          </div>
          <div className="row" style={{ gap: 8 }}>
            <input
              className="input"
              placeholder="Ask anything…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <button className="btn accent" onClick={() => send()} disabled={!input.trim() || typing}>
              <Icon name="arrow-right" size={15} />
            </button>
          </div>
        </CardBody>
      </Card>

      <div className="stack">
        <Card>
          <CardHead title="Context in use" sub="What the answer is built from" icon="memory" />
          <CardBody className="stack-8">
            <div className="row between small"><span className="muted">Target role</span><b>Backend</b></div>
            <div className="row between small"><span className="muted">Open gap</span><b>Lock ordering</b></div>
            <div className="row between small"><span className="muted">Recent resume scan</span><b>78/100</b></div>
            <div className="row between small"><span className="muted">Last session</span><b>2 days ago</b></div>
            <div className="row between small"><span className="muted">Transcript storage</span><b>Private</b></div>
          </CardBody>
          <div className="card-foot">You can clear any of this from Memory at any time.</div>
        </Card>
        <Note tone="gray" icon="info">
          The Copilot explains and hints. It will not write a full project or a complete solution
          for a learner — that is a product rule, not a limitation.
        </Note>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Memory */

export function Memory() {
  const [items, setItems] = useState(MEMORY);

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Memory</h1>
          <p className="sub">
            The reason you never re-explain yourself. Every entry has a source, and you can delete
            any of them.
          </p>
        </div>
        <Badge tone="green" dot>Memory on</Badge>
      </div>

      <div className="grid g-2-1" style={{ alignItems: "start" }}>
        <Card>
          <CardHead title="Remembered context" sub={`${items.length} entries`} icon="memory" />
          <CardBody className="stack">
            {items.length === 0 && (
              <Empty icon="memory" title="Nothing remembered">
                New sessions will start without context until you add something.
              </Empty>
            )}
            {items.map((m) => (
              <div
                key={m.text}
                className="row"
                style={{ gap: 12, alignItems: "flex-start", paddingBottom: 12, borderBottom: "1px solid var(--line)" }}
              >
                <span
                  className="kpi-ico"
                  style={{
                    background: m.kind === "weak spot" ? "var(--red-soft)" : "rgba(23,20,15,.05)",
                    color: m.kind === "weak spot" ? "var(--red)" : "var(--ink-2)",
                  }}
                >
                  <Icon name={m.kind === "goal" ? "target" : m.kind === "evidence" ? "layers" : m.kind === "preference" ? "sliders" : "activity"} />
                </span>
                <div style={{ flex: 1 }}>
                  <div className="small">{m.text}</div>
                  <div className="tiny faint">{m.kind} · from {m.source} · {m.when}</div>
                </div>
                <button
                  className="btn sm ghost"
                  aria-label={`Forget: ${m.text}`}
                  onClick={() => {
                    setItems((prev) => prev.filter((x) => x.text !== m.text));
                    toast("Forgotten. It will not be used in future sessions.");
                  }}
                >
                  <Icon name="x" size={13} />
                </button>
              </div>
            ))}
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead title="How memory works" icon="shield" />
            <CardBody className="stack-8">
              {[
                "Only signed-in learners get persistent memory.",
                "Weak spots come from attempts, never from guesses.",
                "Deleting an entry purges it, not just the view.",
                "Memory is private; it is not used to train models.",
              ].map((r) => (
                <div key={r} className="row small" style={{ gap: 8, alignItems: "flex-start" }}>
                  <Icon name="check" size={13} style={{ color: "var(--green)", marginTop: 2 }} />
                  <span className="muted">{r}</span>
                </div>
              ))}
            </CardBody>
          </Card>
          <Card>
            <CardHead title="This session" icon="activity" />
            <CardBody className="stack-8">
              <div className="row between small"><span className="muted">Context loaded</span><b>4 entries</b></div>
              <div className="row between small"><span className="muted">Tokens sent</span><b className="mono">1,204</b></div>
              <div className="row between small"><span className="muted">Cache</span><b>hit</b></div>
            </CardBody>
            <div className="card-foot">The same context made the reply cheaper and more specific.</div>
          </Card>
        </div>
      </div>
    </div>
  );
}
