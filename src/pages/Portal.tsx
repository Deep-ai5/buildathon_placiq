import { useEffect, useMemo, useState } from "react";
import { Radar, Ring } from "../components/charts";
import { Icon } from "../components/icons";
import {
  Badge,
  Card,
  CardBody,
  CardHead,
  Chip,
  Meter,
  Note,
  Progress,
} from "../components/ui";
import { ASSESSMENT, CANDIDATES, COURSES, DNA_LABELS } from "../data/seed";
import { scoreAssessment } from "../lib/api";
import { copyText, downloadFile, toast } from "../lib/demo";
import { cx } from "../lib/format";

const ME = CANDIDATES[0];

type Tab = "assessment" | "dna" | "passport" | "practice";

const TABS: { id: Tab; label: string; icon: "shield" | "target" | "award" | "book" }[] = [
  { id: "assessment", label: "Assessment", icon: "shield" },
  { id: "dna", label: "Skill radar", icon: "target" },
  { id: "passport", label: "Passport", icon: "award" },
  { id: "practice", label: "Practice", icon: "book" },
];

export default function Portal() {
  const [tab, setTab] = useState<Tab>("assessment");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(ASSESSMENT.minutes * 60);
  const [result, setResult] = useState<{ correct: number; total: number; score: number } | null>(null);
  const [started, setStarted] = useState<string[]>([]);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const answered = Object.keys(answers).length;
  const mmss = useMemo(() => {
    const m = Math.floor(secondsLeft / 60).toString().padStart(2, "0");
    const s = (secondsLeft % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }, [secondsLeft]);

  function submit() {
    const r = scoreAssessment(
      answers,
      ASSESSMENT.questions.map((q) => ({ id: q.id, answer: q.answer })),
    );
    setResult(r);
    setSubmitted(true);
  }

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <h1>Candidate portal</h1>
          <p className="sub">The candidate-facing side: a timed assessment, a skill radar, and a passport that only lists verified skills.</p>
        </div>
        <div className="actions">
          <Badge tone="plain" dot>Candidate view</Badge>
        </div>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <CardBody>
          <div className="row wrap" style={{ gap: 14 }}>
            <div className="avatar-lg" style={{ background: `linear-gradient(135deg, hsl(${ME.hue} 62% 52%), hsl(${(ME.hue + 40) % 360} 58% 44%))` }}>
              {ME.initials}
            </div>
            <div style={{ flex: "1 1 260px" }}>
              <div className="row wrap" style={{ gap: 8 }}>
                <h2 style={{ fontSize: 18 }}>{ME.name}</h2>
                <Badge tone="green" dot>Verified candidate</Badge>
              </div>
              <p className="small muted" style={{ marginTop: 3 }}>{ME.role} · {ME.location}</p>
            </div>
            <div className="row" style={{ gap: 18 }}>
              <div>
                <div className="tiny muted">Passport score</div>
                <div className="strong mono" style={{ fontSize: 18 }}>842</div>
              </div>
              <div>
                <div className="tiny muted">Verified skills</div>
                <div className="strong mono" style={{ fontSize: 18 }}>6</div>
              </div>
              <div>
                <div className="tiny muted">Assessments</div>
                <div className="strong mono" style={{ fontSize: 18 }}>4</div>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? "on" : undefined}
            onClick={() => setTab(t.id)}
          >
            <span className="row" style={{ gap: 6 }}>
              <Icon name={t.icon} size={13} /> {t.label}
            </span>
          </button>
        ))}
      </div>

      {tab === "assessment" && (
        <div className="grid g-2-1" style={{ alignItems: "start" }}>
          <Card>
            <CardHead
              title={ASSESSMENT.title}
              sub={`${ASSESSMENT.questions.length} questions · ${ASSESSMENT.minutes} minutes`}
              icon="shield"
              actions={
                <Badge tone={secondsLeft < 60 ? "red" : "plain"} className="mono">
                  <Icon name="clock" size={11} /> {mmss}
                </Badge>
              }
            />
            <CardBody className="stack">
              {ASSESSMENT.questions.map((q, qi) => (
                <div key={q.id} style={{ paddingBottom: 16, borderBottom: qi === ASSESSMENT.questions.length - 1 ? "none" : "1px solid var(--line)" }}>
                  <div className="row" style={{ gap: 8, marginBottom: 9 }}>
                    <span className="badge plain mono">{qi + 1}</span>
                    <span className="strong" style={{ fontSize: 13, lineHeight: 1.5 }}>{q.prompt}</span>
                  </div>
                  <div className="stack-8">
                    {q.options.map((opt, oi) => {
                      const chosen = answers[q.id] === oi;
                      const correct = submitted && oi === q.answer;
                      const wrongChoice = submitted && chosen && oi !== q.answer;
                      return (
                        <button
                          key={opt}
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                          className={cx("mode-card", chosen && "on")}
                          style={{
                            textAlign: "left",
                            width: "100%",
                            padding: "9px 11px",
                            borderColor: correct ? "var(--green)" : wrongChoice ? "var(--red)" : undefined,
                            background: correct ? "var(--green-soft)" : wrongChoice ? "var(--red-soft)" : undefined,
                          }}
                        >
                          <div className="row" style={{ gap: 9 }}>
                            <span className="radio" style={chosen ? { borderColor: "var(--coral)" } : undefined} />
                            <span className="small" style={{ lineHeight: 1.45 }}>{opt}</span>
                            {correct && <span style={{ marginLeft: "auto", color: "var(--green)" }}><Icon name="check" size={14} /></span>}
                            {wrongChoice && <span style={{ marginLeft: "auto", color: "var(--red)" }}><Icon name="x" size={14} /></span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              {!submitted ? (
                <div className="row between">
                  <span className="small muted">{answered} of {ASSESSMENT.questions.length} answered</span>
                  <button className="btn accent" disabled={answered === 0} onClick={submit}>
                    Submit for server scoring
                  </button>
                </div>
              ) : (
                <Note icon="check">
                  Submitted. Scoring happened on the server; this demo computed it locally in a
                  mock. You can reload the page to try again.
                </Note>
              )}
            </CardBody>
          </Card>

          <div className="stack">
            <Card>
              <CardHead title="Result" icon="award" />
              <CardBody>
                {!result ? (
                  <div className="empty" style={{ padding: "26px 10px" }}>
                    <Icon name="shield" size={26} />
                    <div className="small">Your score appears after submission.</div>
                  </div>
                ) : (
                  <div className="row" style={{ gap: 16, alignItems: "center" }}>
                    <Ring value={result.score} size={82} color={result.score >= 60 ? "#2f7d52" : "#b8482f"} label="score" />
                    <div>
                      <div className="strong" style={{ fontSize: 15 }}>{result.correct} of {result.total} correct</div>
                      <div className="tiny muted" style={{ marginTop: 3 }}>
                        {result.score >= 60 ? "Meets the screening bar." : "Below the screening bar."}
                      </div>
                      <Badge tone={result.score >= 60 ? "green" : "amber"} className="nowrap" >
                        {result.score >= 60 ? "pass" : "retry"}
                      </Badge>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
            <Card>
              <CardHead title="Rules" icon="lock" />
              <CardBody className="stack-8">
                {["Single-use invite token", "Timed, server-driven", "Answers stored, not trusted", "Score recomputed server-side"].map((r) => (
                  <div key={r} className="row small" style={{ gap: 7 }}>
                    <Icon name="check" size={13} style={{ color: "var(--green)" }} />
                    <span className="muted">{r}</span>
                  </div>
                ))}
              </CardBody>
            </Card>
          </div>
        </div>
      )}

      {tab === "dna" && (
        <div className="grid g2" style={{ alignItems: "start" }}>
          <Card>
            <CardHead title="Skill radar" sub="Five axes from your attempts and profile" icon="target" />
            <CardBody>
              <div style={{ display: "grid", placeItems: "center" }}>
                <Radar dna={ME.dna} size={300} />
              </div>
            </CardBody>
          </Card>
          <div className="stack">
            <Card>
              <CardHead title="Breakdown" icon="sliders" />
              <CardBody className="stack-8">
                {DNA_LABELS.map((d) => (
                  <div key={d.key}>
                    <div className="row between small" style={{ marginBottom: 4 }}>
                      <span className="muted">{d.label}</span>
                      <b className="mono">{ME.dna[d.key]}</b>
                    </div>
                    <Meter value={ME.dna[d.key]} tone={ME.dna[d.key] >= 80 ? "green" : undefined} />
                  </div>
                ))}
              </CardBody>
            </Card>
            <Note icon="info">
              Axes backed by an assessment are labelled verified; the rest come from your
              resume and are marked self-reported.
            </Note>
          </div>
        </div>
      )}

      {tab === "passport" && (
        <div className="grid g2" style={{ alignItems: "start" }}>
          <Card>
            <CardHead title="Verified passport" sub="Only server-scored skills appear here" icon="award" />
            <CardBody className="stack-8">
              {[
                { s: "Python", by: "Coding assessment", score: 91, at: "Nov 18" },
                { s: "PostgreSQL", by: "Fundamentals set", score: 88, at: "Nov 20" },
                { s: "System design", by: "Live review", score: 84, at: "Nov 22" },
                { s: "API design", by: "Coding assessment", score: 90, at: "Nov 25" },
                { s: "Testing", by: "Take-home review", score: 79, at: "Nov 26" },
                { s: "Event-driven", by: "Fundamentals set", score: 86, at: "Nov 28" },
              ].map((b) => (
                <div key={b.s} className="row between" style={{ padding: "9px 0", borderBottom: "1px solid var(--line)" }}>
                  <div className="row" style={{ gap: 10 }}>
                    <span className="kpi-ico" style={{ background: "var(--green-soft)", color: "var(--green)", borderColor: "var(--line)" }}>
                      <Icon name="check" />
                    </span>
                    <div>
                      <div className="strong" style={{ fontSize: 12.5 }}>{b.s}</div>
                      <div className="tiny muted">{b.by} · {b.at}</div>
                    </div>
                  </div>
                  <div className="row" style={{ gap: 10 }}>
                    <Badge tone="green">verified</Badge>
                    <span className="mono strong small">{b.score}</span>
                  </div>
                </div>
              ))}
            </CardBody>
            <div className="card-foot">Badges link to the attempt that produced them. They cannot be self-issued.</div>
          </Card>

          <div className="stack">
            <Card>
              <CardHead title="Passport card" icon="lock" />
              <CardBody>
                <div
                  style={{
                    border: "1px solid var(--line)",
                    borderRadius: 12,
                    padding: 18,
                    background: "linear-gradient(135deg, #fbf7ef, #f4ebe0)",
                  }}
                >
                  <div className="row between">
                    <div className="row" style={{ gap: 10 }}>
                      <span className="kpi-ico"><Icon name="award" /></span>
                      <div>
                        <div className="strong" style={{ fontSize: 13 }}>{ME.name}</div>
                        <div className="tiny muted">Placiq verified passport</div>
                      </div>
                    </div>
                    <Badge tone="blue">Shareable</Badge>
                  </div>
                  <div className="row between" style={{ marginTop: 20 }}>
                    <div>
                      <div className="tiny muted">Passport ID</div>
                      <div className="mono tiny">PLQ-2F7A-9C41-8B0E</div>
                    </div>
                    <div className="right">
                      <div className="tiny muted">Valid until</div>
                      <div className="mono tiny">Nov 2027</div>
                    </div>
                  </div>
                </div>
                <div className="row" style={{ marginTop: 12, gap: 8 }}>
                  <button
                    className="btn sm wide"
                    onClick={() => {
                      downloadFile(
                        "placiq-passport-priya-raghavan.html",
                        `<!doctype html><meta charset="utf-8"><title>Placiq passport — ${ME.name}</title>
<body style="font-family:system-ui;padding:48px;max-width:640px;margin:auto;color:#17140f;background:#f6f1e7">
<h1 style="font-size:32px;letter-spacing:-1px;margin:0 0 4px">${ME.name}</h1>
<p style="color:#6e6659;margin:0 0 28px">Placiq verified passport · PLQ-2F7A-9C41-8B0E · valid to Nov 2027</p>
<table style="width:100%;border-collapse:collapse">
${[["Python","Coding assessment",91],["PostgreSQL","Fundamentals set",88],["System design","Live review",84],["API design","Coding assessment",90],["Testing","Take-home review",79],["Event-driven","Fundamentals set",86]]
  .map(([s,b,n]) => `<tr><td style="padding:10px 0;border-bottom:1px solid #e6dfd2"><b>${s}</b><br><span style="color:#6e6659;font-size:13px">${b}</span></td><td style="text-align:right;border-bottom:1px solid #e6dfd2">verified · ${n}</td></tr>`).join("")}
</table>
<p style="color:#6e6659;font-size:12px;margin-top:28px">Synthetic demo passport. Only skills that were tested are listed. Print to PDF from your browser.</p>`,
                        "text/html",
                      );
                      toast("Passport downloaded as HTML — print to PDF from the browser.");
                    }}
                  >
                    <Icon name="download" size={13} /> Download passport
                  </button>
                  <button
                    className="btn sm wide"
                    onClick={() => copyText("https://placiq.in/p/PLQ-2F7A-9C41-8B0E", "Passport link copied")}
                  >
                    <Icon name="mail" size={13} /> Share link
                  </button>
                </div>
              </CardBody>
            </Card>
            <Note tone="warn" icon="alert">
              A passport proves what was tested. It is not a background check and does not
              claim skills that were never assessed.
            </Note>
          </div>
        </div>
      )}

      {tab === "practice" && (
        <div className="grid g2" style={{ alignItems: "start" }}>
          <Card>
            <CardHead title="Learning tracks" sub="Practice that feeds the same profile" icon="book" />
            <CardBody className="stack">
              {COURSES.map((c) => (
                <div key={c.id} style={{ paddingBottom: 12, borderBottom: "1px solid var(--line)" }}>
                  <div className="row between" style={{ marginBottom: 5 }}>
                    <div>
                      <div className="strong" style={{ fontSize: 12.5 }}>{c.title}</div>
                      <div className="tiny muted">{c.track} · {c.hours}h · {c.level}</div>
                    </div>
                    <span className="tiny mono">{c.done}/{c.modules}</span>
                  </div>
                  <Progress value={(c.done / c.modules) * 100} tone={c.done === c.modules ? "green" : "blue"} />
                </div>
              ))}
            </CardBody>
          </Card>
          <div className="stack">
            <Card>
              <CardHead title="Suggested next" icon="sparkles" />
              <CardBody className="stack-8">
                {["System design interview lab — module 5", "Query planning: composite indexes", "Writing for engineers — module 3"].map((s) => (
                  <div key={s} className="row between" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                    <span className="small">{s}</span>
                    <button
                      className="btn sm ghost"
                      onClick={() => {
                        setStarted((prev) => (prev.includes(s) ? prev : [...prev, s]));
                        toast(`Started “${s}”. Practice is advisory; only assessments verify a skill.`);
                      }}
                    >
                      {started.includes(s) ? "Started" : "Start"}
                    </button>
                  </div>
                ))}
              </CardBody>
            </Card>
            <Note icon="info">
              Practice progress is advisory. Only an assessment can mark a skill verified.
            </Note>
          </div>
        </div>
      )}
    </div>
  );
}
