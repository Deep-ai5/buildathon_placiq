import { useState } from "react";
import { Bars, Ring } from "../components/charts";
import { Icon } from "../components/icons";
import {
  Avatar,
  Badge,
  Card,
  CardBody,
  CardHead,
  Note,
  Progress,
  StatusBadge,
} from "../components/ui";
import { CANDIDATES, ROOMS, type Room } from "../data/seed";
import { cx } from "../lib/format";
import { csv, downloadFile, toast } from "../lib/demo";

export default function TestRooms() {
  const [rooms, setRooms] = useState<Room[]>(ROOMS);
  const [selected, setSelected] = useState(ROOMS[0].id);
  const [showNew, setShowNew] = useState(false);
  const [name, setName] = useState("Backend screen — round 2");
  const [duration, setDuration] = useState(45);
  const [role, setRole] = useState("Senior Backend Engineer");
  const [replay, setReplay] = useState<{ candidate: (typeof CANDIDATES)[number]; submitted: string; score: number; minutes: number } | null>(null);

  const room = rooms.find((r) => r.id === selected) ?? rooms[0];
  const attempts = CANDIDATES.slice(0, Math.max(4, Math.min(8, room.attempted % 9 || 6))).map((c, i) => ({
    candidate: c,
    submitted: i < 3 ? "Submitted" : i === 3 ? "In progress" : "Invited",
    score: i < 3 ? 60 + ((c.ats + i * 7) % 36) : 0,
    minutes: i < 3 ? 28 + i * 4 : 0,
  }));

  function create() {
    const r: Room = {
      id: `r-${rooms.length + 1}0`,
      name,
      role,
      invited: 0,
      attempted: 0,
      avg: 0,
      duration,
      status: "scheduled",
      starts: "Draft",
    };
    setRooms((prev) => [r, ...prev]);
    setSelected(r.id);
    setShowNew(false);
  }

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <h1>Test rooms</h1>
          <p className="sub">
            Timed assessments with tokenised invites. Answers and code are scored on the server,
            so a result cannot be edited by the client.
          </p>
        </div>
        <div className="actions">
          <Badge tone="plain" dot>Server-scored</Badge>
          <button className="btn sm primary" onClick={() => setShowNew((v) => !v)}>
            <Icon name="plus" size={14} /> New room
          </button>
        </div>
      </div>

      <Note icon="shield">
        In production, invites are single-use hashed tokens and scoring never leaves the
        backend. This demo shows the review surface only.
      </Note>

      {showNew && (
        <Card className="fade-in" style={{ marginTop: 16 }}>
          <CardHead title="Create a test room" icon="plus" actions={
            <button className="btn sm ghost" onClick={() => setShowNew(false)}><Icon name="x" size={13} /></button>
          } />
          <CardBody>
            <div className="grid g3" style={{ gap: 12 }}>
              <div className="field">
                <span className="label">Room name</span>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="field">
                <span className="label">Role</span>
                <select className="select" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option>Senior Backend Engineer</option>
                  <option>Data Engineer</option>
                  <option>Product Engineer</option>
                </select>
              </div>
              <div className="field">
                <span className="label">Duration (minutes)</span>
                <input
                  className="input"
                  type="number"
                  min={10}
                  max={180}
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                />
              </div>
            </div>
            <div className="row" style={{ marginTop: 14, gap: 8 }}>
              <button className="btn accent" onClick={create}><Icon name="check" size={14} /> Create room</button>
              <span className="hint">A shareable invite link would be generated on the server.</span>
            </div>
          </CardBody>
        </Card>
      )}

      <div className="grid g-1-2" style={{ marginTop: 16, alignItems: "start" }}>
        <Card>
          <CardHead title="Rooms" sub={`${rooms.length} total`} icon="layers" />
          <CardBody className="stack-8">
            {rooms.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelected(r.id)}
                className={cx("mode-card", selected === r.id && "on")}
                style={{ textAlign: "left", width: "100%" }}
              >
                <div className="row between">
                  <span className="strong" style={{ fontSize: 12.5 }}>{r.name}</span>
                  <StatusBadge status={r.status} />
                </div>
                <div className="tiny muted" style={{ marginTop: 4 }}>
                  {r.role} · {r.duration} min
                </div>
                <div className="row between tiny faint" style={{ marginTop: 8 }}>
                  <span>{r.attempted}/{r.invited} attempts</span>
                  <span>{r.starts}</span>
                </div>
              </button>
            ))}
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead
              title={room.name}
              sub={`${room.role} · ${room.duration} minutes`}
              icon="shield"
              actions={<StatusBadge status={room.status} />}
            />
            <CardBody>
              <div className="grid g3" style={{ gap: 12 }}>
                <div className="row" style={{ gap: 12 }}>
                  <Ring value={room.invited ? Math.round((room.attempted / room.invited) * 100) : 0} size={58} stroke={6} label="submitted" />
                  <div>
                    <div className="tiny muted">Attempts</div>
                    <div className="strong">{room.attempted}/{room.invited}</div>
                  </div>
                </div>
                <div className="row" style={{ gap: 12 }}>
                  <Ring value={room.avg} size={58} stroke={6} color="#2f7d52" label="avg" />
                  <div>
                    <div className="tiny muted">Average score</div>
                    <div className="strong">{room.avg || "—"}</div>
                  </div>
                </div>
                <div>
                  <div className="tiny muted">Integrity</div>
                  <div className="strong" style={{ marginBottom: 6 }}>Server-side</div>
                  <Progress value={100} tone="green" />
                </div>
              </div>
            </CardBody>
            <div className="card-foot">
              Every attempt is stored with its own timeline. Scores are recomputed on the server from stored answers.
            </div>
          </Card>

          <div className="grid g2">
            <Card>
              <CardHead title="Score spread" icon="trend" />
              <CardBody>
                <Bars
                  values={[1, 2, 3, 4, 2, 1]}
                  labels={["30", "45", "60", "75", "90", "100"]}
                  highlight={4}
                />
              </CardBody>
            </Card>
            <Card>
              <CardHead title="Invites" icon="mail" />
              <CardBody className="stack-8">
                <div className="row between small"><span className="muted">Sent</span><b>{room.invited}</b></div>
                <div className="row between small"><span className="muted">Opened</span><b>{Math.round(room.invited * 0.82)}</b></div>
                <div className="row between small"><span className="muted">Started</span><b>{room.attempted + 2}</b></div>
                <div className="row between small"><span className="muted">Expired</span><b>{Math.round(room.invited * 0.08)}</b></div>
                <hr className="divider" style={{ margin: "6px 0" }} />
                <div className="row between small"><span className="muted">Token lifetime</span><b>Single use</b></div>
              </CardBody>
            </Card>
          </div>

          <Card>
            <CardHead title="Attempts" sub="Most recent first" icon="users" actions={
              <button
                className="btn sm"
                onClick={() => {
                  downloadFile(
                    `${room.id}-attempts.csv`,
                    csv([
                      ["candidate", "role", "status", "minutes", "score", "verified"],
                      ...attempts.map((a) => [
                        a.candidate.name,
                        a.candidate.role,
                        a.submitted,
                        a.minutes || "",
                        a.score || "",
                        a.candidate.evidence.filter((e) => e.verified).length,
                      ]),
                    ]),
                    "text/csv",
                  );
                  toast("Attempts exported as CSV.");
                }}
              >
                <Icon name="download" size={13} /> Export
              </button>
            } />
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Status</th>
                    <th>Time</th>
                    <th>Score</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {attempts.map((a) => (
                    <tr key={a.candidate.id}>
                      <td>
                        <div className="name-cell">
                          <Avatar name={a.candidate.name} hue={a.candidate.hue} />
                          <div>
                            <b>{a.candidate.name}</b>
                            <span>{a.candidate.role}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <Badge tone={a.submitted === "Submitted" ? "green" : a.submitted === "In progress" ? "amber" : "plain"}>
                          {a.submitted}
                        </Badge>
                      </td>
                      <td className="mono muted">{a.minutes ? `${a.minutes}m` : "—"}</td>
                      <td className="mono strong">{a.score || "—"}</td>
                      <td className="right">
                        {a.score > 0 ? (
                          <button className="btn sm ghost" onClick={() => setReplay(a)}>
                            Replay <Icon name="chevron-right" size={13} />
                          </button>
                        ) : (
                          <span className="tiny faint">Pending</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {replay && (
            <Card className="fade-in">
              <CardHead
                title={`Replay — ${replay.candidate.name}`}
                sub={`${replay.score} score · ${replay.minutes} minutes · server-scored`}
                icon="activity"
                actions={
                  <button className="btn sm ghost" aria-label="Close replay" onClick={() => setReplay(null)}>
                    <Icon name="x" size={13} />
                  </button>
                }
              />
              <CardBody>
                <div className="timeline">
                  {[
                    { t: "Invite opened", d: "Single-use token consumed", icon: "mail" as const },
                    { t: "Timer started", d: "Server-side deadline set", icon: "clock" as const },
                    { t: "Answers stored", d: "Client sends choices only, never a score", icon: "note" as const },
                    { t: "Submitted", d: "Every answer stored before the timer ends", icon: "check" as const },
                    { t: "Scored", d: `Recomputed on the server · ${replay.score}/100`, icon: "shield" as const },
                  ].map((s, i, arr) => (
                    <div className="tl-item" key={s.t}>
                      <div className={cx("tl-dot", i === arr.length - 1 ? "active" : "done")}>
                        <Icon name={s.icon} />
                      </div>
                      <div className="tl-body">
                        <b>{s.t}</b>
                        <span>{s.d}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
              <div className="card-foot">
                Replay shows the stored timeline. The production recorder also stores code and
                keystroke events for review.
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
