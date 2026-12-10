import { useState } from "react";
import { Link } from "react-router-dom";
import { Radar, Ring } from "../../components/charts";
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
import {
  COMPANIES,
  LEADERBOARD,
  LEARNER,
  READINESS,
  REPOS,
  REWARDS,
  ROADMAP,
} from "../../data/learner";
import { cx } from "../../lib/format";
import { copyText, toast } from "../../lib/demo";

/* ------------------------------------------------------- Career navigator */

export function Career() {
  const roles = Object.keys(ROADMAP);
  const [role, setRole] = useState(roles[0]);
  const stages = ROADMAP[role];
  const all = stages.flatMap((s) => s.items);
  const done = all.filter((i) => i.done).length;
  const pct = Math.round((done / all.length) * 100);

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Career navigator</h1>
          <p className="sub">
            A roadmap is only useful if it knows the gap. This one is built from your evidence,
            not from a job title.
          </p>
        </div>
        <Badge tone="plain" dot>{pct}% of the path</Badge>
      </div>

      <Card>
        <CardHead
          title="Target role"
          sub="Change it and the roadmap re-plans"
          icon="compass"
        />
        <CardBody>
          <div className="row wrap" style={{ gap: 6 }}>
            {roles.map((r) => (
              <button
                key={r}
                className={cx("chip", role === r && "met")}
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setRole(r);
                  toast(`Roadmap re-planned for ${r}.`);
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </CardBody>
        <div className="card-foot">
          The production planner also reads live job descriptions and hiring volume per city.
        </div>
      </Card>

      <div className="grid g-2-1" style={{ alignItems: "start" }}>
        <div className="stack">
          {stages.map((s, si) => (
            <Card key={s.stage}>
              <CardHead
                title={s.stage}
                sub={`${s.items.filter((i) => i.done).length} of ${s.items.length} complete`}
                icon="layers"
                actions={<Badge tone={si === 0 ? "green" : "plain"}>Stage {si + 1}</Badge>}
              />
              <CardBody className="stack-8">
                {s.items.map((i) => (
                  <div key={i.title} className="row" style={{ gap: 9, alignItems: "flex-start" }}>
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        marginTop: 2,
                        borderRadius: 5,
                        flex: "0 0 auto",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: i.done ? "var(--green)" : "var(--paper-2)",
                        border: `1px solid ${i.done ? "var(--green)" : "var(--line-2)"}`,
                        color: "#fff",
                      }}
                    >
                      {i.done && <Icon name="check" size={10} />}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div className={cx("small", i.done && "muted")}>{i.title}</div>
                      <div className="tiny faint">{i.kind}</div>
                    </div>
                  </div>
                ))}
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="stack">
          <Card>
            <CardHead title="Readiness" sub="Five axes" icon="chart" />
            <CardBody>
              <Radar
                dna={{
                  problem: 68,
                  code: 81,
                  systems: 74,
                  communication: 63,
                  ownership: 78,
                }}
                size={220}
              />
            </CardBody>
          </Card>
          <Card>
            <CardHead title="Next move" icon="target" />
            <CardBody className="stack-8">
              <div className="strong" style={{ fontSize: 13 }}>Queues, retries and dead letters</div>
              <p className="small muted">
                Your weakest systems topic. Two projects in the portfolio already touch it, so the
                gap is interview-shaped, not knowledge-shaped.
              </p>
              <Link to="/learn/projects" className="btn sm accent">
                Open the guided project <Icon name="arrow-right" size={13} />
              </Link>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- Company intel */

export function Company() {
  const [open, setOpen] = useState(COMPANIES[0].id);

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Company intel</h1>
          <p className="sub">
            What each company actually tests, in what order, and how far your evidence is from it.
          </p>
        </div>
        <Badge tone="plain" dot>Synthetic profiles</Badge>
      </div>

      <div className="stack">
        {COMPANIES.map((c) => {
          const expanded = open === c.id;
          return (
            <Card key={c.id}>
              <CardBody className="stack">
                <div className="row wrap between" style={{ gap: 10 }}>
                  <div className="row" style={{ gap: 10 }}>
                    <div className="kpi-ico" style={{ background: "var(--coral-soft)", color: "var(--coral-ink)" }}>
                      <Icon name="building" />
                    </div>
                    <div>
                      <div className="strong" style={{ fontSize: 14 }}>{c.name}</div>
                      <div className="tiny muted">{c.tier} · {c.difficulty}</div>
                    </div>
                  </div>
                  <div className="row" style={{ gap: 6 }}>
                    {c.hiring ? <Badge tone="green">hiring</Badge> : <Badge tone="plain">paused</Badge>}
                    <button
                      className="btn sm ghost"
                      onClick={() => setOpen(expanded ? "" : c.id)}
                    >
                      {expanded ? "Hide" : "Details"}
                      <Icon name="chevron-right" size={13} style={{ transform: expanded ? "rotate(90deg)" : "none" }} />
                    </button>
                  </div>
                </div>

                <div className="row wrap" style={{ gap: 5 }}>
                  {c.focus.map((f) => <Chip key={f}>{f}</Chip>)}
                </div>

                {expanded && (
                  <div className="fade-in" style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
                    <div className="tiny faint" style={{ marginBottom: 6 }}>Process</div>
                    <div className="small" style={{ marginBottom: 12 }}>{c.process}</div>
                    <div className="tiny faint" style={{ marginBottom: 6 }}>Your coverage</div>
                    {c.focus.map((f, i) => {
                      const v = [41, 66, 74, 58][i % 4];
                      return (
                        <div key={f} style={{ marginBottom: 8 }}>
                          <div className="row between tiny" style={{ marginBottom: 3 }}>
                            <span className="muted">{f}</span>
                            <b className="mono">{v}%</b>
                          </div>
                          <Meter value={v} tone={v >= 70 ? "green" : v >= 50 ? undefined : "red"} />
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardBody>
            </Card>
          );
        })}
      </div>

      <Note icon="info">
        Company names are real so the demo reads naturally, but every process, focus area and
        coverage number here is synthetic. Nothing is scraped from a live source.
      </Note>
    </div>
  );
}

/* ---------------------------------------------------------- Skill Passport */

const PASSPORT = [
  { skill: "Python", basis: "Coding assessment", score: 91 },
  { skill: "PostgreSQL", basis: "Fundamentals set", score: 88 },
  { skill: "System design", basis: "Live review", score: 84 },
  { skill: "API design", basis: "Coding assessment", score: 90 },
  { skill: "Testing", basis: "Take-home review", score: 79 },
  { skill: "Event-driven", basis: "Fundamentals set", score: 86 },
];

export function Passport() {
  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Skill Passport</h1>
          <p className="sub">
            A portable record of what was tested, when, and how. A recruiter can verify it without
            trusting your resume.
          </p>
        </div>
        <div className="actions">
          <button
            className="btn sm"
            onClick={() => copyText("https://placiq.in/p/PLQ-2F7A-9C41-8B0E", "Passport link copied")}
          >
            <Icon name="mail" size={13} /> Share
          </button>
        </div>
      </div>

      <Card>
        <CardBody>
          <div className="row wrap" style={{ gap: 18, alignItems: "center" }}>
            <div
              className="avatar-lg"
              style={{ background: `linear-gradient(135deg, hsl(${LEARNER.hue} 62% 52%), hsl(${(LEARNER.hue + 40) % 360} 58% 44%))` }}
            >
              {LEARNER.initials}
            </div>
            <div style={{ flex: "1 1 260px" }}>
              <h2 style={{ fontSize: 20 }}>{LEARNER.name}</h2>
              <p className="small muted">
                {LEARNER.targetRole} · {LEARNER.college}
              </p>
              <div className="row wrap" style={{ gap: 6, marginTop: 8 }}>
                <Chip tone="met"><Icon name="shield" size={11} /> Verified</Chip>
                <Chip>PLQ-2F7A-9C41-8B0E</Chip>
                <Chip>Valid to Nov 2027</Chip>
              </div>
            </div>
            <div className="row" style={{ gap: 12 }}>
              <Ring value={86} size={78} label="avg" />
              <div>
                <div className="tiny faint">Skills verified</div>
                <div className="strong" style={{ fontSize: 18 }}>{PASSPORT.length}</div>
                <div className="tiny faint" style={{ marginTop: 6 }}>Assessments</div>
                <div className="strong" style={{ fontSize: 18 }}>3</div>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="grid g2" style={{ alignItems: "start" }}>
        <Card>
          <CardHead title="Verified skills" sub="Only what was tested" icon="award" />
          <CardBody className="stack-8">
            {PASSPORT.map((p) => (
              <div key={p.skill} style={{ paddingBottom: 9, borderBottom: "1px solid var(--line)" }}>
                <div className="row between" style={{ marginBottom: 4 }}>
                  <div>
                    <div className="strong" style={{ fontSize: 12.5 }}>{p.skill}</div>
                    <div className="tiny faint">{p.basis}</div>
                  </div>
                  <span className="mono small">{p.score}</span>
                </div>
                <Meter value={p.score} tone={p.score >= 85 ? "green" : undefined} />
              </div>
            ))}
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead title="What a passport is not" icon="shield" />
            <CardBody className="stack-8">
              {[
                "It is not a background check or a reference.",
                "It does not list a skill that was never assessed.",
                "It does not expire silently — the date is printed.",
                "It cannot be edited by the learner after issue.",
              ].map((r) => (
                <div key={r} className="row small" style={{ gap: 8, alignItems: "flex-start" }}>
                  <Icon name="check" size={13} style={{ color: "var(--green)", marginTop: 2 }} />
                  <span className="muted">{r}</span>
                </div>
              ))}
            </CardBody>
          </Card>
          <Note tone="gray" icon="info">
            In this demo the passport is a fixed sample. In production it is signed server-side and
            resolves to a public verification page.
          </Note>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------- GitHub evidence */

export function Github() {
  const [linked, setLinked] = useState(true);

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>GitHub evidence</h1>
          <p className="sub">
            Commits are not proof by themselves. A repo becomes evidence when it has a clear
            purpose, tests and a README a reviewer can follow.
          </p>
        </div>
        <button
          className={cx("toggle", linked && "on")}
          role="switch"
          aria-checked={linked}
          aria-label="Link GitHub account"
          onClick={() => {
            setLinked(!linked);
            toast(linked ? "Account unlinked — repos hidden." : "Account linked — read-only access.");
          }}
        >
          <span />
        </button>
      </div>

      <div className="grid g4">
        <KPI icon="github" label="Repos scanned" value={linked ? 4 : 0} foot="read-only access" />
        <KPI icon="shield" label="Verified" value={linked ? 2 : 0} foot="of 4" />
        <KPI icon="code" label="Commits" value={linked ? 378 : 0} foot="last 12 months" />
        <KPI icon="layers" label="Evidence lines" value={linked ? 5 : 0} foot="attached to passport" />
      </div>

      <Card>
        <CardHead
          title="Repositories"
          sub={linked ? "Connected to @priyar" : "No account linked"}
          icon="github"
        />
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Repo</th>
                <th>Stack</th>
                <th>Commits</th>
                <th>Strength</th>
                <th>Evidence</th>
              </tr>
            </thead>
            <tbody>
              {REPOS.map((r) => (
                <tr key={r.name}>
                  <td>
                    <div className="strong mono" style={{ fontSize: 12 }}>{r.name}</div>
                    <div className="tiny faint">{r.note}</div>
                  </td>
                  <td className="small muted">{r.stack}</td>
                  <td className="mono muted">{linked ? r.commits : "—"}</td>
                  <td><Chip>{r.strength}</Chip></td>
                  <td>
                    {!linked ? (
                      <span className="faint small">hidden</span>
                    ) : r.verified ? (
                      <Badge tone="green">verified</Badge>
                    ) : (
                      <span className="tiny faint">not claimed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card-foot">
          Read-only. Text is read, never executed. A repo is never auto-added to your resume.
        </div>
      </Card>

      <div className="grid g3">
        {[
          { t: "Read, not run", d: "Source and history are parsed. Nothing is built or executed.", i: "lock" as const },
          { t: "Claim, then verify", d: "A repo supports a resume line only after the reviewer check.", i: "shield" as const },
          { t: "Revocable", d: "Unlink the account and every derived claim disappears.", i: "refresh" as const },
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

/* ---------------------------------------------------------------- Hiring */

export function Hiring() {
  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Hiring</h1>
          <p className="sub">
            The other side of the passport. Recruiters see verified skills and evidence, never your
            raw practice history.
          </p>
        </div>
        <Badge tone="plain" dot>Opt-in per role</Badge>
      </div>

      <div className="grid g-2-1" style={{ alignItems: "start" }}>
        <Card>
          <CardHead title="Roles matched to your passport" icon="briefcase" />
          <CardBody className="stack">
            {COMPANIES.filter((c) => c.hiring).slice(0, 3).map((c) => (
              <div key={c.id} style={{ paddingBottom: 12, borderBottom: "1px solid var(--line)" }}>
                <div className="row between" style={{ gap: 10 }}>
                  <div>
                    <div className="strong" style={{ fontSize: 13 }}>{c.name}</div>
                    <div className="tiny muted">{c.tier} · {c.difficulty} bar</div>
                  </div>
                  <button
                    className="btn sm"
                    onClick={() => toast(`Interest sent to ${c.name} — a demo action, nothing is transmitted.`)}
                  >
                    <Icon name="megaphone" size={13} /> Express interest
                  </button>
                </div>
                <div className="row wrap" style={{ gap: 5, marginTop: 7 }}>
                  {c.focus.slice(0, 3).map((f) => <Chip key={f}>{f}</Chip>)}
                </div>
              </div>
            ))}
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead title="What a recruiter sees" icon="lock" />
            <CardBody className="stack-8">
              {["Verified skills and scores", "Project evidence with links", "Passport verification id", "Target role and availability"]
                .map((r) => (
                  <div key={r} className="row small" style={{ gap: 8 }}>
                    <Icon name="check" size={13} style={{ color: "var(--green)", marginTop: 2 }} />
                    <span className="muted">{r}</span>
                  </div>
                ))}
              <hr className="divider" />
              {["Practice attempts and mistakes", "Copilot chat transcripts", "Memory entries", "Resume drafts"]
                .map((r) => (
                  <div key={r} className="row small" style={{ gap: 8 }}>
                    <Icon name="x" size={13} style={{ color: "var(--red)", marginTop: 2 }} />
                    <span className="muted">{r}</span>
                  </div>
                ))}
            </CardBody>
            <div className="card-foot">You choose which passport to share, per role.</div>
          </Card>
          <Note icon="info">
            The enterprise side of this demo has the recruiter view. Open{" "}
            <Link to="/enterprise" className="strong">the enterprise portal</Link> to see it.
          </Note>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Rewards */

export function Rewards() {
  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Streaks &amp; rewards</h1>
          <p className="sub">
            Momentum, not a slot machine. Streaks reward showing up; they never gate learning.
          </p>
        </div>
        <Badge tone="green" dot>{LEARNER.streak}-day streak</Badge>
      </div>

      <div className="grid g4">
        <KPI icon="activity" label="Current streak" value={LEARNER.streak} unit="days" foot={`best ${LEARNER.best}`} footTone="up" />
        <KPI icon="zap" label="XP" value={LEARNER.xp.toLocaleString()} foot={`level ${LEARNER.level}`} />
        <KPI icon="clock" label="Freezes left" value={LEARNER.freezes} foot="this month" />
        <KPI icon="gift" label="Badges" value={REWARDS.filter((r) => r.earned).length} foot={`of ${REWARDS.length}`} />
      </div>

      <div className="grid g-1-2" style={{ alignItems: "start" }}>
        <Card>
          <CardHead title="Weekly board" sub="Your college" icon="users" />
          <CardBody className="stack-8">
            {LEADERBOARD.map((p) => (
              <div
                key={p.rank}
                className="row between"
                style={{
                  padding: "7px 0",
                  borderBottom: "1px solid var(--line)",
                  fontWeight: p.name === "You" ? 650 : 400,
                }}
              >
                <span className="row" style={{ gap: 9 }}>
                  <span className="mono tiny faint" style={{ width: 14 }}>{p.rank}</span>
                  <span className="small">{p.name}</span>
                  {p.name === "You" && <Badge tone="blue">you</Badge>}
                </span>
                <span className="mono tiny">{p.xp} xp · {p.streak}d</span>
              </div>
            ))}
          </CardBody>
          <div className="card-foot">Board resets weekly. XP is cosmetic and never affects readiness.</div>
        </Card>

        <Card>
          <CardHead title="Badges" icon="award" />
          <CardBody>
            <div className="grid g2" style={{ gap: 12 }}>
              {REWARDS.map((r) => (
                <div
                  key={r.title}
                  className="row"
                  style={{
                    gap: 10,
                    alignItems: "flex-start",
                    padding: 12,
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--line)",
                    background: r.earned ? "var(--card)" : "var(--paper-2)",
                    opacity: r.earned ? 1 : 0.72,
                  }}
                >
                  <span
                    className="kpi-ico"
                    style={{
                      background: r.earned ? "var(--green-soft)" : "rgba(23,20,15,.05)",
                      color: r.earned ? "var(--green)" : "var(--faint)",
                    }}
                  >
                    <Icon name={r.icon} />
                  </span>
                  <div>
                    <div className="strong" style={{ fontSize: 12.5 }}>{r.title}</div>
                    <div className="tiny muted">{r.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Settings */

export function Settings() {
  const [opts, setOpts] = useState({ email: true, weekly: false, hiring: true, analytics: false });

  const rows: { key: keyof typeof opts; t: string; d: string }[] = [
    { key: "email", t: "Product email", d: "Assessments, deadlines and password events only." },
    { key: "weekly", t: "Weekly digest", d: "One summary email: readiness, streak and next action." },
    { key: "hiring", t: "Hiring visibility", d: "Let recruiters find your passport. Off means invisible." },
    { key: "analytics", t: "Usage analytics", d: "Anonymous product telemetry, never content." },
  ];

  return (
    <div className="fade-in stack">
      <div className="page-head">
        <div>
          <h1>Settings &amp; billing</h1>
          <p className="sub">
            Account, notifications, privacy and plan. Every switch here has a visible effect.
          </p>
        </div>
        <Badge tone="plain" dot>Free plan</Badge>
      </div>

      <div className="grid g-2-1" style={{ alignItems: "start" }}>
        <div className="stack">
          <Card>
            <CardHead title="Notifications & privacy" icon="sliders" />
            <CardBody className="stack">
              {rows.map((r) => (
                <div key={r.key} className="row between" style={{ gap: 16 }}>
                  <div style={{ maxWidth: "56ch" }}>
                    <div className="strong" style={{ fontSize: 12.5 }}>{r.t}</div>
                    <p className="tiny muted" style={{ marginTop: 3 }}>{r.d}</p>
                  </div>
                  <button
                    className={cx("toggle", opts[r.key] && "on")}
                    role="switch"
                    aria-checked={opts[r.key]}
                    aria-label={r.t}
                    onClick={() => {
                      setOpts((p) => ({ ...p, [r.key]: !p[r.key] }));
                      toast(`${r.t} ${opts[r.key] ? "off" : "on"}.`);
                    }}
                  >
                    <span />
                  </button>
                </div>
              ))}
            </CardBody>
          </Card>

          <Card>
            <CardHead title="Danger zone" icon="alert" />
            <CardBody className="row wrap" style={{ gap: 8 }}>
              <button
                className="btn sm ghost"
                onClick={() => copyText(JSON.stringify({ note: "demo export" }), "Export stub copied")}
              >
                <Icon name="download" size={13} /> Export my data
              </button>
              <button
                className="btn sm ghost"
                onClick={() => toast("Account deletion is disabled in the demo.")}
              >
                <Icon name="x" size={13} /> Delete account
              </button>
            </CardBody>
            <div className="card-foot">
              Real deletion purges rows, blobs and caches. This demo has nothing to delete.
            </div>
          </Card>
        </div>

        <Card>
          <CardHead title="Plan" icon="award" />
          <CardBody className="stack">
            <div className="row between">
              <div>
                <div className="strong" style={{ fontSize: 15 }}>Free</div>
                <div className="tiny muted">Every learner module</div>
              </div>
              <Badge tone="green">active</Badge>
            </div>
            <hr className="divider" />
            {["All practice and projects", "Resume and GitHub scans", "Skill Passport", "Recruiter visibility"]
              .map((f) => (
                <div key={f} className="row small" style={{ gap: 8 }}>
                  <Icon name="check" size={13} style={{ color: "var(--green)", marginTop: 2 }} />
                  <span className="muted">{f}</span>
                </div>
              ))}
            <hr className="divider" />
            <div>
              <div className="row between tiny" style={{ marginBottom: 4 }}>
                <span className="muted">Assessments this month</span>
                <span className="mono">3 / 5</span>
              </div>
              <Progress value={60} />
            </div>
          </CardBody>
          <div className="card-foot">Billing is intentionally absent from this demo.</div>
        </Card>
      </div>
    </div>
  );
}
