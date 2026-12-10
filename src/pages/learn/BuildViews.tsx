import { useMemo, useState } from "react";
import { Ring } from "../../components/charts";
import { Icon } from "../../components/icons";
import {
  Badge,
  Card,
  CardBody,
  CardHead,
  Chip,
  Meter,
  Note,
  Progress,
} from "../../components/ui";
import { PORTFOLIO, PROJECT_TEMPLATES, REPOS } from "../../data/learner";
import { scanResume, sleep, tutorReply, type ResumeScan } from "../../lib/api";
import { cx } from "../../lib/format";
import { copyText, toast } from "../../lib/demo";

const SAMPLE_RESUME = `Priya Raghavan — Backend Engineer
priya.r@example.dev | linkedin.com/in/priyar | Bengaluru, IN

Summary
Backend engineer with 7 years building payment and settlement systems.

Experience
Senior Backend Engineer, Meridian Pay (2021–present)
- Led the redesign of the settlement service, cutting duplicate charge incidents from 40/month to zero.
- Built an idempotent charge API used by 60 internal clients.
- Reduced p99 checkout latency by 38% after removing a synchronous dependency.

Backend Engineer, Kestrel Systems (2018–2021)
- Shipped a ledger reconciliation job processing 2M events per day.
- Introduced contract tests across 11 services.

Skills
Python, PostgreSQL, FastAPI, Kubernetes, event-driven systems, testing.

Education
B.Tech, Computer Science, NIT Trichy`;

/* --------------------------------------------------------------- Resume */

export function Resume() {
  const [text, setText] = useState(SAMPLE_RESUME);
  const [scan, setScan] = useState<ResumeScan | null>(null);
  const [busy, setBusy] = useState(false);

  async function analyze() {
    setBusy(true);
    await sleep(500);
    setScan(scanResume(text));
    setBusy(false);
    toast("Scan complete — structural feedback only.");
  }

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Resume</h1>
          <p className="sub">
            Reads like an ATS and a recruiter at once, then folds in the evidence you already have.
          </p>
        </div>
        <div className="actions">
          <Badge tone="plain" dot>Analyzer + 10-metric report</Badge>
        </div>
      </div>

      <div className="grid g-2-1" style={{ alignItems: "start" }}>
        <Card>
          <CardHead title="Resume studio" sub="Paste your resume for structural feedback" icon="file" />
          <CardBody className="stack">
            <textarea
              className="textarea"
              style={{ minHeight: 330, fontFamily: "var(--mono)", fontSize: 11.5 }}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setScan(null);
              }}
            />
            <div className="row between">
              <span className="tiny faint">{text.split(/\s+/).filter(Boolean).length} words</span>
              <button className="btn accent" onClick={analyze} disabled={busy || !text.trim()}>
                <Icon name={busy ? "refresh" : "sparkles"} size={14} />
                {busy ? "Scanning…" : "Scan resume"}
              </button>
            </div>
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead title="ATS readiness" icon="target" />
            <CardBody>
              {!scan ? (
                <div className="empty" style={{ padding: "24px 8px" }}>
                  <Icon name="file" size={26} />
                  <div className="small">Run a scan to see structural feedback.</div>
                </div>
              ) : (
                <div className="row" style={{ gap: 16 }}>
                  <Ring value={scan.ats} size={84} color={scan.ats >= 75 ? "#2f7d52" : "#a9741a"} label="ATS" />
                  <div>
                    <div className="strong" style={{ fontSize: 14 }}>{scan.ats >= 75 ? "Strong structure" : "Needs work"}</div>
                    <div className="tiny muted" style={{ marginTop: 3 }}>{scan.words} words · parsed locally</div>
                  </div>
                </div>
              )}
            </CardBody>
          </Card>

          {scan && (
            <>
              <Card className="fade-in">
                <CardHead title="Sections detected" icon="layers" />
                <CardBody className="stack-8">
                  {scan.sections.map((s) => (
                    <div key={s.label} className="row between small">
                      <span className="row" style={{ gap: 7 }}>
                        <Icon
                          name={s.present ? "check" : "x"}
                          size={13}
                          style={{ color: s.present ? "var(--green)" : "var(--red)" }}
                        />
                        {s.label}
                      </span>
                      <span className="tiny faint">{s.present ? "found" : "missing"}</span>
                    </div>
                  ))}
                </CardBody>
              </Card>

              <Card className="fade-in">
                <CardHead title="Suggestions" icon="sparkles" />
                <CardBody className="stack-8">
                  {scan.suggestions.map((s, i) => (
                    <div key={i} className="row" style={{ gap: 8, alignItems: "flex-start" }}>
                      <Badge tone={s.tone === "good" ? "green" : s.tone === "warn" ? "amber" : "blue"}>
                        {s.tone === "good" ? "ok" : s.tone === "warn" ? "fix" : "tip"}
                      </Badge>
                      <span className="small muted" style={{ lineHeight: 1.5 }}>{s.text}</span>
                    </div>
                  ))}
                </CardBody>
              </Card>
            </>
          )}

          <Note tone="gray" icon="info">
            This scan is a transparent demo heuristic. The production analyser runs on the server
            and is substantially richer.
          </Note>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Portfolio */

export function Portfolio() {
  const [live, setLive] = useState<string[]>([]);
  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Portfolio</h1>
          <p className="sub">
            Your projects, written for a reviewer. Every claim links to the commit or the URL that
            proves it.
          </p>
        </div>
        <button
          className="btn sm primary"
          onClick={() => {
            setLive(PORTFOLIO.map((p) => p.title));
            toast("Published to priya.demo.placiq.in — a demo URL, nothing is deployed.");
          }}
        >
          <Icon name="globe" size={13} /> Publish site
        </button>
      </div>

      <div className="grid g3">
        {PORTFOLIO.map((p) => {
          const published = live.includes(p.title);
          return (
            <Card key={p.title}>
              <CardBody className="stack">
                <div className="row between">
                  <Badge tone={p.evidence.includes("Self") ? "plain" : "green"}>{p.evidence}</Badge>
                  {published ? <Badge tone="blue">live</Badge> : <span className="tiny faint">draft</span>}
                </div>
                <h3 style={{ fontSize: 15 }}>{p.title}</h3>
                <p className="small muted">{p.summary}</p>
                <div className="row wrap" style={{ gap: 5 }}>
                  {p.stack.split(", ").map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
                <div className="row between" style={{ marginTop: "auto", paddingTop: 8 }}>
                  <span className="mono tiny faint">{p.link}</span>
                  <button
                    className="btn sm ghost"
                    onClick={() => copyText(`https://${p.link}`, "Project link copied")}
                  >
                    Share
                  </button>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHead title="What makes a portfolio entry count" icon="shield" />
        <CardBody>
          <div className="grid g4" style={{ gap: 14 }}>
            {[
              { n: "01", t: "A shipped result", d: "A URL, a release or a merged commit — not a plan." },
              { n: "02", t: "The decision", d: "What you chose and what you rejected, in one paragraph." },
              { n: "03", t: "The measurable", d: "Latency, incidents, throughput, test coverage." },
              { n: "04", t: "The proof", d: "A link a reviewer can open without asking you for access." },
            ].map((s) => (
              <div key={s.n}>
                <div className="mono tiny faint">{s.n}</div>
                <div className="strong" style={{ fontSize: 12.5, margin: "5px 0 3px" }}>{s.t}</div>
                <div className="tiny muted" style={{ lineHeight: 1.5 }}>{s.d}</div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

/* ------------------------------------------------------------- Analyzer */

export function Analyzer() {
  const [repo, setRepo] = useState(REPOS[0]);
  const scores = useMemo(
    () => [
      { l: "Readability", v: repo.verified ? 84 : 71, d: "Naming, structure, dead code" },
      { l: "Tests", v: repo.verified ? 78 : 44, d: "Deterministic tests on the core path" },
      { l: "Docs", v: repo.verified ? 72 : 58, d: "README, design note, runbook" },
      { l: "Activity", v: Math.min(96, 40 + repo.commits / 4), d: "Commit spread over time" },
      { l: "Dependencies", v: repo.verified ? 81 : 66, d: "Surface area and pinning" },
    ],
    [repo],
  );
  const overall = Math.round(scores.reduce((s, x) => s + x.v, 0) / scores.length);

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Project analyzer</h1>
          <p className="sub">
            A repo is not evidence until a reviewer can see what it does and how it is tested.
            This is the checklist we apply.
          </p>
        </div>
        <Badge tone="plain" dot>Static analysis only</Badge>
      </div>

      <div className="grid g-1-2" style={{ alignItems: "start" }}>
        <Card>
          <CardHead title="Repositories" sub="Connected account" icon="github" />
          <CardBody className="stack-8">
            {REPOS.map((r) => (
              <button
                key={r.name}
                onClick={() => setRepo(r)}
                className={cx("mode-card", repo.name === r.name && "on")}
                style={{ textAlign: "left", width: "100%" }}
              >
                <div className="row between">
                  <span className="strong mono" style={{ fontSize: 12 }}>{r.name}</span>
                  {r.verified ? <Badge tone="green">verified</Badge> : <span className="tiny faint">unverified</span>}
                </div>
                <div className="m-desc">{r.stack} · {r.commits} commits</div>
              </button>
            ))}
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead
              title={repo.name}
              sub={repo.note}
              icon="chart"
              actions={<Badge tone={overall >= 75 ? "green" : "amber"}>{overall}/100</Badge>}
            />
            <CardBody className="stack">
              <div className="row" style={{ gap: 18, alignItems: "center" }}>
                <Ring value={overall} size={96} label="score" />
                <div style={{ flex: 1 }}>
                  <div className="strong" style={{ fontSize: 13 }}>
                    {overall >= 80 ? "Strong evidence" : overall >= 65 ? "Usable, with gaps" : "Not yet evidence"}
                  </div>
                  <p className="small muted" style={{ marginTop: 4 }}>
                    {repo.verified
                      ? "This repo backs a verified claim on your passport."
                      : "Connect a test suite and a README before claiming this on your resume."}
                  </p>
                </div>
              </div>
              <hr className="divider" style={{ margin: "4px 0" }} />
              {scores.map((s) => (
                <div key={s.l}>
                  <div className="row between tiny" style={{ marginBottom: 3 }}>
                    <span className="muted">{s.l}</span>
                    <b className="mono">{Math.round(s.v)}</b>
                  </div>
                  <Meter value={s.v} tone={s.v >= 75 ? "green" : s.v >= 55 ? undefined : "amber"} />
                  <div className="tiny faint" style={{ marginTop: 3 }}>{s.d}</div>
                </div>
              ))}
            </CardBody>
            <div className="card-foot">
              Text is read, never executed. A passing demo is not a passing test suite.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------ Project Builder */

export function Projects() {
  const [activeId, setActiveId] = useState(PROJECT_TEMPLATES[0].id);
  const template = PROJECT_TEMPLATES.find((t) => t.id === activeId)!;
  const [done, setDone] = useState<Record<string, boolean>>(
    Object.fromEntries(
      PROJECT_TEMPLATES.flatMap((t) => t.steps.map((s) => [`${t.id}:${s.title}`, s.done])),
    ),
  );
  const [hint, setHint] = useState<string | null>(null);

  const stepDone = (title: string) => done[`${template.id}:${title}`] ?? false;
  const completed = template.steps.filter((s) => stepDone(s.title)).length;

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Project Builder</h1>
          <p className="sub">
            Guided, admin-approved projects. You write the code; the Copilot asks the next
            question.
          </p>
        </div>
        <Badge tone="plain" dot>Curated templates only</Badge>
      </div>

      <div className="grid g-1-2" style={{ alignItems: "start" }}>
        <Card>
          <CardHead title="Templates" icon="tools" />
          <CardBody className="stack-8">
            {PROJECT_TEMPLATES.map((t) => {
              const c = t.steps.filter((s) => done[`${t.id}:${s.title}`]).length;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveId(t.id);
                    setHint(null);
                  }}
                  className={cx("mode-card", activeId === t.id && "on")}
                  style={{ textAlign: "left", width: "100%" }}
                >
                  <div className="row between">
                    <span className="strong" style={{ fontSize: 12.5 }}>{t.title}</span>
                    <Badge tone={c === t.steps.length ? "green" : "plain"}>{c}/{t.steps.length}</Badge>
                  </div>
                  <div className="m-desc">{t.level} · {t.stack}</div>
                  <div style={{ marginTop: 8 }}>
                    <Progress value={(c / t.steps.length) * 100} tone={c === t.steps.length ? "green" : "blue"} />
                  </div>
                </button>
              );
            })}
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead
              title={template.title}
              sub={`${template.level} · ${template.stack}`}
              icon="layers"
              actions={<Badge tone={completed === template.steps.length ? "green" : "blue"}>{completed}/{template.steps.length} steps</Badge>}
            />
            <CardBody className="stack-8">
              {template.steps.map((s, i) => {
                const isDone = stepDone(s.title);
                return (
                  <div
                    key={s.title}
                    className="row"
                    style={{ gap: 10, alignItems: "flex-start", paddingBottom: 10, borderBottom: i === template.steps.length - 1 ? "none" : "1px solid var(--line)" }}
                  >
                    <button
                      aria-label={isDone ? "Mark incomplete" : "Mark complete"}
                      onClick={() => {
                        setDone((prev) => ({ ...prev, [`${template.id}:${s.title}`]: !isDone }));
                        if (!isDone) toast("Step completed. Evidence is attached to your profile.");
                      }}
                      className={cx("check-dot", isDone && "on")}
                    >
                      {isDone && <Icon name="check" size={11} />}
                    </button>
                    <div>
                      <div className={cx("strong", isDone && "muted")} style={{ fontSize: 12.5, textDecoration: isDone ? "line-through" : "none" }}>
                        {s.title}
                      </div>
                      <div className="tiny faint">Check: {s.check}</div>
                    </div>
                  </div>
                );
              })}
            </CardBody>
          </Card>

          <Card>
            <CardHead title="Stuck? Ask, don't copy" icon="brain" />
            <CardBody className="stack-8">
              {hint ? (
                <div className="quote">{hint}</div>
              ) : (
                <p className="small muted">
                  The Copilot is scoped to this project. It will ask what you tried before it
                  suggests a direction.
                </p>
              )}
              <button
                className="btn sm"
                onClick={() => setHint(tutorReply("I'm stuck on the pagination step"))}
              >
                <Icon name="sparkles" size={13} /> Ask for a hint
              </button>
            </CardBody>
            <div className="card-foot">
              Learners never generate a whole project. Templates are approved by an admin, which
              keeps quality high and cost predictable.
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
