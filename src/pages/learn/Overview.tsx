import { useState } from "react";
import { Link } from "react-router-dom";
import { Ring, Sparkline } from "../../components/charts";
import { Icon } from "../../components/icons";
import {
  Badge,
  Card,
  CardBody,
  CardHead,
  Chip,
  KPI,
  Meter,
  Note,
  Progress,
} from "../../components/ui";
import { COURSES } from "../../data/seed";
import { LEARNER, MEMORY, ROADMAP, READINESS } from "../../data/learner";
import { toast } from "../../lib/demo";

const MODULES = [
  { name: "Resume Intelligence", to: "/learn/resume", icon: "file" as const, status: "78/100", note: "4 evidence lines" },
  { name: "GitHub evidence", to: "/learn/github", icon: "github" as const, status: "2 verified", note: "of 4 repos" },
  { name: "DSA Step Studio", to: "/learn/dsa", icon: "puzzle" as const, status: "34 solved", note: "graphs are weakest" },
  { name: "AI Project Builder", to: "/learn/projects", icon: "tools" as const, status: "1 of 3", note: "projects shipped" },
  { name: "Copilot", to: "/learn/copilot", icon: "brain" as const, status: "12 chats", note: "context retained" },
  { name: "Skill Passport", to: "/learn/passport", icon: "passport" as const, status: "6 verified", note: "skills tested" },
];

const TREND = [41, 44, 43, 49, 52, 55, 54, 59, 61, 63, 67, 72];

export function Home() {
  const stage = ROADMAP["Senior Backend Engineer"];
  const next = stage.flatMap((s) => s.items).find((i) => !i.done);

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1 style={{ fontSize: 30, letterSpacing: "-1.4px" }}>
            Good evening, {LEARNER.name.split(" ")[0]}.
          </h1>
          <p className="sub">
            One thing matters today: {next ? next.title.toLowerCase() : "keep your streak alive"}.
            Everything below is derived from what you have actually done.
          </p>
        </div>
        <div className="actions">
          <Badge tone="plain" dot>Learner view</Badge>
          <Link to="/learn/passport" className="btn sm primary">
            <Icon name="passport" size={13} /> Skill Passport
          </Link>
        </div>
      </div>

      <div className="grid g4">
        <KPI icon="compass" label="Placement readiness" value={LEARNER.readiness} unit="%" foot="+5 this month" footTone="up" />
        <KPI icon="book" label="Modules done" value={LEARNER.modulesDone} foot={`of ${LEARNER.modulesTotal} in your track`} />
        <KPI icon="activity" label="Current streak" value={LEARNER.streak} unit="days" foot={`best ${LEARNER.best} days`} />
        <KPI icon="layers" label="Evidence" value={5} foot="3 projects · 2 assessments" />
      </div>

      <div className="grid g-2-1">
        <Card>
          <CardHead
            title="Next best action"
            icon="target"
            actions={<Badge tone="blue">Recommended</Badge>}
          />
          <CardBody className="stack">
            <div>
              <h3 style={{ fontSize: 17, letterSpacing: "-0.4px" }}>
                Lock ordering in concurrent transactions
              </h3>
              <p className="small muted" style={{ marginTop: 5, maxWidth: "58ch" }}>
                You missed this twice in practice. Two attempts on the same pattern, both timed
                out, both with the same wrong assumption about acquisition order.
              </p>
            </div>
            <div className="row wrap" style={{ gap: 6 }}>
              <Chip tone="gap">Weak spot</Chip>
              <Chip>Databases</Chip>
              <Chip>12 min</Chip>
              <Chip tone="met">Feeds readiness</Chip>
            </div>
            <div className="row wrap" style={{ gap: 8 }}>
              <Link to="/learn/dsa" className="btn accent">
                Practise this pattern <Icon name="arrow-right" size={14} />
              </Link>
              <Link to="/learn/copilot" className="btn">
                <Icon name="brain" size={14} /> Ask the Copilot why
              </Link>
            </div>
          </CardBody>
          <div className="card-foot">
            Chosen from your memory, practice history and target role — not a generic checklist.
          </div>
        </Card>

        <Card>
          <CardHead title="Readiness trend" sub="Last 12 weeks" icon="trend" />
          <CardBody>
            <div className="row" style={{ gap: 16, alignItems: "center" }}>
              <Ring value={LEARNER.readiness} size={92} label="ready" />
              <div style={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
                <Sparkline data={TREND} width={150} height={52} />
                <div className="tiny faint" style={{ marginTop: 6 }}>
                  41% → 72% since you started logging evidence.
                </div>
              </div>
            </div>
          </CardBody>
          <div className="card-foot">
            <Link to="/learn/readiness" className="strong">Open the breakdown →</Link>
          </div>
        </Card>
      </div>

      <Card>
        <CardHead
          title="Ten systems, one context"
          sub="Each module writes to the same memory"
          icon="grid"
          actions={<span className="tiny faint">Open any module</span>}
        />
        <CardBody>
          <div className="grid g3" style={{ gap: 12 }}>
            {MODULES.map((m) => (
              <Link key={m.name} to={m.to} className="module-card">
                <span className="kpi-ico" style={{ background: "var(--coral-soft)", color: "var(--coral-ink)" }}>
                  <Icon name={m.icon} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div className="strong" style={{ fontSize: 12.5 }}>{m.name}</div>
                  <div className="tiny muted">{m.note}</div>
                </div>
                <span className="mono tiny" style={{ marginLeft: "auto" }}>{m.status}</span>
              </Link>
            ))}
          </div>
        </CardBody>
      </Card>

      <div className="grid g2">
        <Card>
          <CardHead title="What Placiq remembers" sub="Persistent across sessions" icon="memory" actions={<Link to="/learn/memory" className="small">Open</Link>} />
          <CardBody className="stack-8">
            {MEMORY.slice(0, 4).map((m) => (
              <div key={m.text} className="row" style={{ gap: 10, alignItems: "flex-start" }}>
                <span className="dot" style={{ marginTop: 6, background: m.kind === "weak spot" ? "var(--red)" : "var(--green)" }} />
                <div>
                  <div className="small">{m.text}</div>
                  <div className="tiny faint">{m.kind} · {m.source} · {m.when}</div>
                </div>
              </div>
            ))}
          </CardBody>
          <div className="card-foot">You can delete any of this in Memory. It is yours.</div>
        </Card>

        <Card>
          <CardHead title="Continue learning" sub="Pick up where you stopped" icon="play" />
          <CardBody className="stack">
            {COURSES.slice(0, 3).map((c) => (
              <div key={c.id}>
                <div className="row between" style={{ marginBottom: 5 }}>
                  <div>
                    <div className="strong" style={{ fontSize: 12.5 }}>{c.title}</div>
                    <div className="tiny muted">{c.track} · module {Math.min(c.done + 1, c.modules)} of {c.modules}</div>
                  </div>
                  <span className="tiny mono">{Math.round((c.done / c.modules) * 100)}%</span>
                </div>
                <Progress value={(c.done / c.modules) * 100} />
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export function Readiness() {
  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Readiness dashboard</h1>
          <p className="sub">
            One score, five axes, every one of them traceable to an attempt, a project or a scan.
            Nothing here is self-reported.
          </p>
        </div>
        <Badge tone="plain" dot>Updated today</Badge>
      </div>

      <Card>
        <CardBody>
          <div className="row wrap" style={{ gap: 26, alignItems: "center" }}>
            <Ring value={LEARNER.readiness} size={124} label="ready" />
            <div style={{ flex: "1 1 320px", minWidth: 260 }}>
              <h3 style={{ fontSize: 16 }}>On track for {LEARNER.targetRole}</h3>
              <p className="small muted" style={{ marginTop: 5, maxWidth: "60ch" }}>
                The score is a weighted view of evidence, not a prediction of an outcome. It moves
                when you pass an assessment, ship a project or fix a repeated mistake.
              </p>
              <div className="row wrap" style={{ gap: 6, marginTop: 12 }}>
                <Chip tone="met">3 assessments passed</Chip>
                <Chip tone="met">3 projects shipped</Chip>
                <Chip tone="partial">2 gaps open</Chip>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHead title="Where the score comes from" icon="sliders" />
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Axis</th>
                <th>Score</th>
                <th style={{ width: "34%" }}>Progress</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              {READINESS.map((r) => (
                <tr key={r.label}>
                  <td className="strong">{r.label}</td>
                  <td className="mono">{r.value}</td>
                  <td><Meter value={r.value} tone={r.value >= 75 ? "green" : r.value >= 65 ? undefined : "amber"} /></td>
                  <td className="small muted">{r.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card-foot">
          Weights are proprietary. The inputs are not: this table lists every source the score
          reads.
        </div>
      </Card>

      <div className="grid g2">
        <Card>
          <CardHead title="What would move it most" icon="trend" />
          <CardBody className="stack-8">
            {[
              { t: "Fix lock ordering", d: "DSA + Databases lite · +4 points", to: "/learn/dsa" },
              { t: "One mock interview", d: "Communication · +3 points", to: "/learn/coding" },
              { t: "Publish the portfolio", d: "Evidence · +2 points", to: "/learn/portfolio" },
            ].map((x) => (
              <Link key={x.t} to={x.to} className="row between" style={{ padding: "9px 0", borderBottom: "1px solid var(--line)" }}>
                <div>
                  <div className="strong" style={{ fontSize: 12.5 }}>{x.t}</div>
                  <div className="tiny muted">{x.d}</div>
                </div>
                <Icon name="chevron-right" size={14} style={{ color: "var(--faint)" }} />
              </Link>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHead title="Score honesty" icon="shield" />
          <CardBody className="stack-8">
            {[
              "A skill is verified only after a server-scored assessment.",
              "Project evidence must link to a commit or a shipped URL.",
              "A generated claim without a source quote is dropped.",
              "You can open any number here and see its inputs.",
            ].map((r) => (
              <div key={r} className="row small" style={{ gap: 8, alignItems: "flex-start" }}>
                <Icon name="check" size={13} style={{ color: "var(--green)", marginTop: 2 }} />
                <span className="muted">{r}</span>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export function Profile() {
  const [memoryOn, setMemoryOn] = useState(true);
  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Profile</h1>
          <p className="sub">Identity, target role and the preferences that change what Placiq remembers.</p>
        </div>
        <Badge tone="plain" dot>Goal-based</Badge>
      </div>

      <div className="grid g-1-2" style={{ alignItems: "start" }}>
        <Card>
          <CardBody>
            <div className="row" style={{ gap: 14 }}>
              <div className="avatar-lg" style={{ background: `linear-gradient(135deg, hsl(${LEARNER.hue} 62% 52%), hsl(${(LEARNER.hue + 40) % 360} 58% 44%))` }}>
                {LEARNER.initials}
              </div>
              <div>
                <h2 style={{ fontSize: 19 }}>{LEARNER.name}</h2>
                <p className="small muted">{LEARNER.role}</p>
                <div className="row wrap" style={{ gap: 6, marginTop: 8 }}>
                  <Chip>{LEARNER.college}</Chip>
                  <Chip>{LEARNER.year}</Chip>
                  <Chip tone="met">Level {LEARNER.level}</Chip>
                </div>
              </div>
            </div>
            <hr className="divider" />
            <dl className="kv">
              <dt>Target role</dt><dd>{LEARNER.targetRole}</dd>
              <dt>Placement timeline</dt><dd>6 months</dd>
              <dt>Location preference</dt><dd>Bengaluru · remote</dd>
              <dt>XP</dt><dd>{LEARNER.xp.toLocaleString()}</dd>
              <dt>Streak</dt><dd>{LEARNER.streak} days</dd>
            </dl>
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead title="Memory &amp; privacy" sub="Persistent context, under your control" icon="memory" />
            <CardBody className="stack">
              <div className="row between">
                <div style={{ maxWidth: "52ch" }}>
                  <div className="strong" style={{ fontSize: 13 }}>Let Placiq remember me</div>
                  <p className="tiny muted" style={{ marginTop: 4 }}>
                    When on, goals, weak spots and preferences carry between sessions. Turning it
                    off stops new memories and keeps the existing ones until you delete them.
                  </p>
                </div>
                <button
                  className={cxToggle(memoryOn)}
                  role="switch"
                  aria-checked={memoryOn}
                  aria-label="Let Placiq remember me"
                  onClick={() => {
                    setMemoryOn(!memoryOn);
                    toast(memoryOn ? "Memory off — new sessions start cold." : "Memory on — context will persist.");
                  }}
                >
                  <span />
                </button>
              </div>
              <hr className="divider" />
              <div className="row wrap" style={{ gap: 8 }}>
                <Link to="/learn/memory" className="btn sm">Review memories</Link>
                <button
                  className="btn sm ghost"
                  onClick={() => toast("Export requested — a private archive would be generated on the server.")}
                >
                  <Icon name="download" size={13} /> Export my data
                </button>
              </div>
            </CardBody>
          </Card>

          <Note icon="info">
            In production, identity comes from a verified token. This page shows the shape of the
            profile, not a real account.
          </Note>
        </div>
      </div>
    </div>
  );
}

function cxToggle(on: boolean) {
  return `toggle${on ? " on" : ""}`;
}
