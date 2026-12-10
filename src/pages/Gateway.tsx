import { useRef, useState } from "react";
import { Sparkline } from "../components/charts";
import { Icon } from "../components/icons";
import {
  Badge,
  Card,
  CardBody,
  CardHead,
  KPI,
  Note,
  Progress,
} from "../components/ui";
import { LEDGER, ORG } from "../data/seed";
import { sleep } from "../lib/api";
import { cx } from "../lib/format";

type Mode = "Fast" | "Balanced" | "Deep";

const MODES: { id: Mode; desc: string; stages: string[]; mult: number; models: string }[] = [
  {
    id: "Fast",
    desc: "Deterministic only. Zero model calls.",
    stages: ["Normalise the input", "Check for reuse", "Deterministic analysis", "Return result"],
    mult: 1,
    models: "None",
  },
  {
    id: "Balanced",
    desc: "Structure, findings and JD alignment.",
    stages: [
      "Normalise the input",
      "Check for reuse",
      "Call small model",
      "Validate every quote",
      "Store the output durably",
      "Return result",
    ],
    mult: 2,
    models: "Small → Small fallback",
  },
  {
    id: "Deep",
    desc: "Adds an independent cross-check pass.",
    stages: [
      "Normalise the input",
      "Check for reuse",
      "Call medium model",
      "Independent cross-check",
      "Validate every quote",
      "Store the output durably",
      "Return result",
    ],
    mult: 4,
    models: "Medium → Medium fallback",
  },
];

type Step = { label: string; state: "pending" | "active" | "done" | "skipped" };

export default function Gateway() {
  const [mode, setMode] = useState<Mode>("Balanced");
  const [steps, setSteps] = useState<Step[]>([]);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ hit: boolean; ms: number; tokens: number; credits: number } | null>(null);
  const [requests, setRequests] = useState([
    { id: "req_8f21", mode: "Balanced", feature: "resume.findings", hit: true, ms: 14, credits: 2 },
    { id: "req_8f20", mode: "Deep", feature: "resume.verify", hit: false, ms: 1840, credits: 4 },
    { id: "req_8f1f", mode: "Fast", feature: "resume.structure", hit: true, ms: 9, credits: 1 },
    { id: "req_8f1e", mode: "Balanced", feature: "jd.alignment", hit: false, ms: 1210, credits: 2 },
  ]);
  const cancel = useRef(false);

  const cfg = MODES.find((m) => m.id === mode)!;

  async function simulate() {
    if (running) return;
    cancel.current = false;
    setRunning(true);
    setResult(null);
    const list: Step[] = cfg.stages.map((label) => ({ label, state: "pending" }));
    setSteps(list);

    const willHit = Math.random() > 0.4;

    for (let i = 0; i < list.length; i++) {
      if (cancel.current) return;
      setSteps((prev) => prev.map((s, idx) => (idx === i ? { ...s, state: "active" } : s)));
      await sleep(340 + (i % 3) * 120);

      // A cache hit short-circuits everything after the lookup.
      if (willHit && list[i].label === "Check for reuse") {
        setSteps((prev) =>
          prev.map((s, idx) =>
            idx === i ? { ...s, state: "done" } : idx > i && idx < prev.length - 1 ? { ...s, state: "skipped" } : s,
          ),
        );
        break;
      }
      setSteps((prev) => prev.map((s, idx) => (idx === i ? { ...s, state: "done" } : s)));
    }

    if (cancel.current) return;
    setSteps((prev) => prev.map((s) => (s.state === "pending" ? { ...s, state: "done" } : s)));
    const ms = willHit ? 12 + Math.round(Math.random() * 14) : 780 + Math.round(Math.random() * 900);
    const tokens = willHit ? 0 : 420 + Math.round(Math.random() * 900) * cfg.mult;
    const credits = willHit ? 0 : cfg.mult;
    setResult({ hit: willHit, ms, tokens, credits });
    setRequests((prev) => [
      {
        id: `req_${Math.random().toString(16).slice(2, 6)}`,
        mode,
        feature: mode === "Fast" ? "resume.structure" : "resume.findings",
        hit: willHit,
        ms,
        credits,
      },
      ...prev.slice(0, 5),
    ]);
    setRunning(false);
  }

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <h1>AI gateway</h1>
          <p className="sub">
            One door for every model call: quota, cache, routing, fallback and a per-request
            record. Deterministic work never pays for a token.
          </p>
        </div>
        <div className="actions"><Badge tone="plain" dot>Simulated requests</Badge></div>
      </div>

      <div className="grid g4" style={{ marginBottom: 16 }}>
        <KPI icon="zap" label="Requests today" value="1,284" foot="across 3 features" />
        <KPI icon="database" label="Cache hit rate" value="62" unit="%" foot="served without a model" footTone="up" />
        <KPI icon="clock" label="p95 latency" value="1.4" unit="s" foot="on cache misses" />
        <KPI icon="activity" label="Tokens today" value="2.1" unit="M" foot={`≈ ${ORG.credits.toLocaleString()} credits available`} />
      </div>

      <div className="grid g-2-1" style={{ marginBottom: 16, alignItems: "start" }}>
        <Card>
          <CardHead title="Run a request" sub="Watch the gateway decide" icon="play" />
          <CardBody className="stack">
            <div className="grid g3" style={{ gap: 8 }}>
              {MODES.map((m) => (
                <div
                  key={m.id}
                  className={cx("mode-card", mode === m.id && "on")}
                  onClick={() => {
                    setMode(m.id);
                    setSteps([]);
                    setResult(null);
                  }}
                  role="radio"
                  aria-checked={mode === m.id}
                  tabIndex={0}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setMode(m.id)}
                >
                  <div className="m-top"><span className="radio" />{m.id}</div>
                  <div className="m-desc">{m.desc}</div>
                </div>
              ))}
            </div>

            <div className="row between small" style={{ padding: "2px 0" }}>
              <span className="muted">Routing</span>
              <b className="mono" style={{ fontSize: 11 }}>{cfg.models}</b>
            </div>
            <div className="row between small">
              <span className="muted">Reserved credits per request</span>
              <b className="mono">{cfg.mult}</b>
            </div>

            <button className="btn accent wide" onClick={simulate} disabled={running}>
              <Icon name={running ? "refresh" : "play"} size={14} />
              {running ? "Running…" : `Simulate ${mode.toLowerCase()} request`}
            </button>

            <div className="timeline" style={{ marginTop: 4 }}>
              {(steps.length ? steps : cfg.stages.map((label) => ({ label, state: "pending" as const }))).map((s) => (
                <div className="tl-item" key={s.label}>
                  <div
                    className={cx(
                      "tl-dot",
                      s.state === "done" && "done",
                      s.state === "active" && "active",
                    )}
                    style={s.state === "skipped" ? { opacity: 0.45 } : undefined}
                  >
                    <Icon
                      name={s.state === "done" ? "check" : s.state === "active" ? "activity" : s.state === "skipped" ? "x" : "clock"}
                      size={11}
                    />
                  </div>
                  <div className="tl-body" style={s.state === "skipped" ? { opacity: 0.5 } : undefined}>
                    <b>{s.label}</b>
                    <span>
                      {s.state === "done"
                        ? "Completed"
                        : s.state === "active"
                          ? "In progress"
                          : s.state === "skipped"
                            ? "Skipped — served from cache"
                            : "Waiting"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {result && (
              <Note icon={result.hit ? "check" : "zap"}>
                <div className="row wrap" style={{ gap: 14 }}>
                  <span><b>{result.hit ? "Cache hit" : "Cache miss"}</b> · {result.ms} ms</span>
                  <span>{result.tokens} tokens</span>
                  <span>{result.credits} credits settled</span>
                </div>
              </Note>
            )}
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead title="Routing policy" sub="Per feature, per mode" icon="sliders" />
            <CardBody className="stack-8">
              {[
                { f: "resume.findings", a: "Small", b: "Small (fallback)", c: "Medium" },
                { f: "resume.alignment", a: "—", b: "Small", c: "Medium" },
                { f: "resume.verify", a: "—", b: "—", c: "Medium + cross-check" },
              ].map((r) => (
                <div key={r.f} style={{ paddingBottom: 9, borderBottom: "1px solid var(--line)" }}>
                  <div className="mono small strong" style={{ marginBottom: 5 }}>{r.f}</div>
                  <div className="row wrap" style={{ gap: 4 }}>
                    <span className="chip">Fast: {r.a}</span>
                    <span className="chip">Balanced: {r.b}</span>
                    <span className="chip">Deep: {r.c}</span>
                  </div>
                </div>
              ))}
              <Note tone="gray" icon="info">
                Model names are hidden in this demo. Production routes to specific providers with
                fallback chains and a global rate limiter.
              </Note>
            </CardBody>
          </Card>

          <Card>
            <CardHead title="Spend" sub="Last 30 days" icon="trend" />
            <CardBody>
              <Sparkline data={[12, 18, 15, 24, 21, 30, 28, 34, 31, 42, 38, 46]} width={260} height={64} />
              <div className="row between small" style={{ marginTop: 8 }}>
                <span className="muted">Provider cost recorded separately</span>
                <b className="mono">$0.00</b>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <div className="grid g2">
        <Card>
          <CardHead title="Recent requests" sub="Every call leaves a row" icon="activity" />
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Request</th>
                  <th>Feature</th>
                  <th>Mode</th>
                  <th>Cache</th>
                  <th>Latency</th>
                  <th>Credits</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r.id}>
                    <td className="mono tiny">{r.id}</td>
                    <td className="mono tiny muted">{r.feature}</td>
                    <td><Badge tone="plain">{r.mode}</Badge></td>
                    <td>{r.hit ? <Badge tone="green">hit</Badge> : <Badge tone="amber">miss</Badge>}</td>
                    <td className="mono tiny">{r.ms} ms</td>
                    <td className="mono tiny">{r.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card-foot">
            Identical input is recognised and reused, so the same work is never paid for twice.
          </div>
        </Card>

        <Card>
          <CardHead title="Credit ledger" sub="Every movement recorded" icon="database" />
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Entry</th>
                  <th>When</th>
                  <th>Credits</th>
                  <th>Balance</th>
                </tr>
              </thead>
              <tbody>
                {LEDGER.map((l) => (
                  <tr key={l.id}>
                    <td>
                      <div className="strong" style={{ fontSize: 12 }}>{l.label}</div>
                      <div className="tiny faint">{l.kind}</div>
                    </td>
                    <td className="tiny muted nowrap">{l.ts}</td>
                    <td
                      className="mono strong"
                      style={{ color: l.credits < 0 ? "var(--ink)" : "var(--green)" }}
                    >
                      {l.credits > 0 ? "+" : ""}{l.credits}
                    </td>
                    <td className="mono tiny muted">{l.balance.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card-foot">
            Reserve → settle → release. A failure releases the reservation; a wallet can never go negative.
          </div>
        </Card>
      </div>

      <div className="grid g3" style={{ marginTop: 16 }}>
        {[
          { t: "Fail closed", d: "If it cannot be configured safely, it refuses to start rather than pretend.", i: "lock" as const },
          { t: "Global limits", d: "Limits apply to the platform as a whole, not to one machine.", i: "server" as const },
          { t: "Replay-safe", d: "Repeating a request returns the original outcome instead of charging twice.", i: "refresh" as const },
        ].map((x) => (
          <Card key={x.t}>
            <CardBody>
              <div className="row" style={{ gap: 10, marginBottom: 8 }}>
                <span className="kpi-ico"><Icon name={x.i} /></span>
                <b style={{ fontSize: 13 }}>{x.t}</b>
              </div>
              <p className="small muted">{x.d}</p>
              <Progress value={100} tone="green" />
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
