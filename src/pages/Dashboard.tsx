import { Link } from "react-router-dom";
import { Icon } from "../components/icons";
import { Bars, StackedBar } from "../components/charts";
import { Badge, Card, CardBody, CardHead, KPI, Progress, StatusBadge } from "../components/ui";
import { BATCHES, CANDIDATES, LEDGER, ORG, ROOMS } from "../data/seed";
import { pct } from "../lib/format";

const WEEKLY = [42, 66, 54, 88, 71, 96, 83, 120, 104, 138, 126, 152];
const WEEK_LABELS = ["W1", "", "", "W4", "", "", "W7", "", "", "W10", "", "W12"];

export default function Dashboard() {
  const active = BATCHES.find((b) => b.status === "running") ?? BATCHES[0];
  const completed = BATCHES.filter((b) => b.status === "completed");
  const totalProcessed = completed.reduce((s, b) => s + b.processed, 0) + active.processed;
  const avg = Math.round(
    CANDIDATES.reduce((s, c) => s + c.ats, 0) / CANDIDATES.length,
  );

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <h1>Overview</h1>
          <p className="sub">
            {ORG.name} · everything moving through the workspace right now.
          </p>
        </div>
        <div className="actions">
          <Link to="/enterprise/candidates" className="btn sm">
            <Icon name="users" size={14} /> View pool
          </Link>
          <Link to="/enterprise/batches" className="btn sm primary">
            <Icon name="upload" size={14} /> New batch
          </Link>
        </div>
      </div>

      <div className="grid g4" style={{ marginBottom: 16 }}>
        <KPI icon="users" label="Candidates in pool" value={CANDIDATES.length} foot={<>+4 this week</>} footTone="up" />
        <KPI icon="file" label="Resumes processed" value={totalProcessed.toLocaleString()} foot={<>across {BATCHES.length} batches</>} />
        <KPI icon="target" label="Average ATS score" value={avg} unit="/ 100" foot={<>+3 pts vs. last cycle</>} footTone="up" />
        <KPI icon="database" label="Available credits" value={ORG.credits.toLocaleString()} foot={<>settled from a ledger</>} />
      </div>

      <div className="grid g-2-1" style={{ marginBottom: 16 }}>
        <Card>
          <CardHead
            title="Live batch"
            sub={active.name}
            icon="activity"
            actions={<StatusBadge status={active.status} />}
          />
          <CardBody>
            <div className="row between" style={{ marginBottom: 8 }}>
              <div className="small muted">
                <b className="mono" style={{ color: "var(--ink)" }}>{active.processed}</b> of {active.total} files
                {active.failed > 0 && <span className="faint"> · {active.failed} failed</span>}
              </div>
              <Badge tone="blue">{pct(active.processed, active.total)}</Badge>
            </div>
            <Progress value={(active.processed / active.total) * 100} label="Batch progress" />

            <div className="grid g3" style={{ marginTop: 18, gap: 12 }}>
              <div>
                <div className="tiny muted">Mode</div>
                <div className="strong">{active.mode}</div>
              </div>
              <div>
                <div className="tiny muted">Attached JD</div>
                <div className="strong">{active.role}</div>
              </div>
              <div>
                <div className="tiny muted">Credits reserved</div>
                <div className="strong mono">{active.credits}</div>
              </div>
            </div>

            <hr className="divider" />

            <div className="timeline">
              {["Files accepted", "Deterministic analysis", "AI enrichment", "Evidence verification"].map(
                (label, i) => {
                  const done = i < 3;
                  const current = i === 3;
                  return (
                    <div className="tl-item" key={label}>
                      <div className={`tl-dot ${done ? "done" : current ? "active" : ""}`}>
                        <Icon name={done ? "check" : current ? "activity" : "clock"} size={11} />
                      </div>
                      <div className="tl-body">
                        <b>{label}</b>
                        <span>
                          {done
                            ? "Completed"
                            : current
                              ? "In progress · resumes are being checked against their source quotes"
                              : "Waiting"}
                        </span>
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </CardBody>
          <div className="card-foot">
            <Link to="/enterprise/batches" className="row" style={{ gap: 5, color: "var(--coral-ink)", fontWeight: 600 }}>
              Open batch view <Icon name="arrow-right" size={13} />
            </Link>
          </div>
        </Card>

        <Card>
          <CardHead title="Funnel" sub="Last 30 days" icon="sliders" />
          <CardBody>
            <StackedBar
              segments={[
                { label: "New", value: 64, color: "#e3dbcd" },
                { label: "In review", value: 38, color: "#e6b39a" },
                { label: "Shortlisted", value: 21, color: "#e06b3c" },
                { label: "Offered", value: 6, color: "#2f7d52" },
              ]}
            />
            <hr className="divider" />
            <div className="stack-8">
              {[
                { label: "Screen → interview", value: 42 },
                { label: "Interview → offer", value: 28 },
                { label: "Offer → accept", value: 81 },
              ].map((r) => (
                <div key={r.label}>
                  <div className="row between small" style={{ marginBottom: 5 }}>
                    <span className="muted">{r.label}</span>
                    <b>{r.value}%</b>
                  </div>
                  <Progress value={r.value} tone="ink" />
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      <div className="grid g2" style={{ marginBottom: 16 }}>
        <Card>
          <CardHead
            title="Intake volume"
            sub="Resumes processed per week"
            icon="trend"
            actions={<Badge tone="green" dot>+18%</Badge>}
          />
          <CardBody>
            <Bars values={WEEKLY} labels={WEEK_LABELS} highlight={WEEKLY.length - 1} />
          </CardBody>
        </Card>

        <Card>
          <CardHead title="Upcoming test rooms" sub="Server-scored sessions" icon="shield" />
          <CardBody className="stack-8">
            {ROOMS.map((r) => (
              <div key={r.id} className="row between" style={{ paddingBottom: 10, borderBottom: "1px solid var(--line)" }}>
                <div style={{ minWidth: 0 }}>
                  <div className="strong" style={{ fontSize: 12.5 }}>{r.name}</div>
                  <div className="tiny muted">
                    {r.role} · {r.duration} min · {r.attempted}/{r.invited} attempts
                  </div>
                </div>
                <div className="row" style={{ gap: 8 }}>
                  <StatusBadge status={r.status} />
                </div>
              </div>
            ))}
            <Link to="/enterprise/rooms" className="small" style={{ color: "var(--coral-ink)", fontWeight: 600 }}>
              Manage rooms →
            </Link>
          </CardBody>
        </Card>
      </div>

      <div className="grid g-1-2">
        <Card>
          <CardHead title="Credit ledger" sub="Append-only" icon="database" />
          <CardBody className="stack-8">
            {LEDGER.slice(0, 4).map((l) => (
              <div key={l.id} className="row between" style={{ gap: 8 }}>
                <div style={{ minWidth: 0 }}>
                  <div className="small strong" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {l.label}
                  </div>
                  <div className="tiny faint">{l.ts}</div>
                </div>
                <span
                  className="mono small strong nowrap"
                  style={{ color: l.credits < 0 ? "var(--ink)" : "var(--green)" }}
                >
                  {l.credits > 0 ? "+" : ""}
                  {l.credits}
                </span>
              </div>
            ))}
          </CardBody>
          <div className="card-foot">
            Every reservation is settled or released. A failed file is never charged.
          </div>
        </Card>

        <Card>
          <CardHead title="Recent batches" sub="Most recent imports" icon="upload" actions={
            <Link to="/enterprise/batches" className="btn sm ghost">View all</Link>
          } />
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Batch</th>
                  <th>Mode</th>
                  <th>Progress</th>
                  <th>Avg</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {BATCHES.map((b) => (
                  <tr key={b.id} className="clickable">
                    <td>
                      <div className="name-cell">
                        <div className="file-ico">CV</div>
                        <div>
                          <b>{b.name}</b>
                          <span>{b.total} files · {b.createdAt}</span>
                        </div>
                      </div>
                    </td>
                    <td><Badge tone="plain">{b.mode}</Badge></td>
                    <td style={{ minWidth: 120 }}>
                      <div className="row" style={{ gap: 7 }}>
                        <div style={{ flex: 1 }}>
                          <Progress value={(b.processed / b.total) * 100} tone={b.status === "completed" ? "green" : "blue"} />
                        </div>
                        <span className="tiny mono faint">{pct(b.processed, b.total)}</span>
                      </div>
                    </td>
                    <td className="mono">{b.avg}</td>
                    <td><StatusBadge status={b.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
