import { useState } from "react";
import { Link } from "react-router-dom";
import { Bars } from "../components/charts";
import { Icon } from "../components/icons";
import {
  Avatar,
  Badge,
  Card,
  CardBody,
  CardHead,
  Chip,
  Empty,
  Meter,
  Note,
  Progress,
} from "../components/ui";
import { JDS } from "../data/seed";
import { matchCandidates, sleep, type MatchRow } from "../lib/api";
import { scoreTone } from "../lib/format";

function jdText(jd: (typeof JDS)[number]) {
  return `${jd.title} ${jd.team} ${jd.seniority} Requirements: ${[...jd.must, ...jd.nice].join(", ")}`;
}

export default function JDMatcher() {
  const [selected, setSelected] = useState(JDS[0].id);
  const [text, setText] = useState(jdText(JDS[0]));
  const [rows, setRows] = useState<MatchRow[] | null>(null);
  const [running, setRunning] = useState(false);
  const jd = JDS.find((j) => j.id === selected) ?? JDS[0];

  async function run() {
    setRunning(true);
    await sleep(520);
    setRows(matchCandidates(text));
    setRunning(false);
  }

  function choose(id: string) {
    const next = JDS.find((j) => j.id === id)!;
    setSelected(id);
    setText(jdText(next));
    setRows(null);
  }

  const bucket = rows
    ? [0, 1, 2, 3, 4].map((i) => rows.filter((r) => r.score >= i * 20 && r.score < (i + 1) * 20 + (i === 4 ? 1 : 0)).length)
    : [];

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <h1>JD match</h1>
          <p className="sub">
            Map a job description onto the pool. Each result explains itself: what is met, what
            is partial, and what is missing.
          </p>
        </div>
        <div className="actions">
          <Badge tone="plain" dot>Explainable heuristic</Badge>
        </div>
      </div>

      <div className="grid g-1-2" style={{ alignItems: "start" }}>
        <div className="stack">
          <Card>
            <CardHead title="Job description" icon="briefcase" />
            <CardBody className="stack">
              <div className="field">
                <span className="label">Saved role</span>
                <select className="select" value={selected} onChange={(e) => choose(e.target.value)}>
                  {JDS.map((j) => (
                    <option key={j.id} value={j.id}>{j.title} — {j.team}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <span className="label">Requirements text</span>
                <textarea
                  className="textarea"
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    setRows(null);
                  }}
                  rows={7}
                />
                <span className="hint">Edit the text and re-run to see the ranking change.</span>
              </div>
              <div>
                <div className="row between small" style={{ marginBottom: 5 }}>
                  <span className="muted">Requirement coverage</span>
                  <b>{jd.must.length} must · {jd.nice.length} nice</b>
                </div>
                <div className="row wrap" style={{ gap: 4 }}>
                  {jd.must.map((m) => <Chip key={m} tone="met">{m}</Chip>)}
                  {jd.nice.map((m) => <Chip key={m}>{m}</Chip>)}
                </div>
              </div>
              <button className="btn accent wide" onClick={run} disabled={running || !text.trim()}>
                <Icon name={running ? "refresh" : "target"} size={14} />
                {running ? "Ranking…" : "Rank the pool"}
              </button>
            </CardBody>
          </Card>

          <Card>
            <CardHead title="Role snapshot" icon="building" />
            <CardBody>
              <dl className="kv">
                <dt>Team</dt><dd>{jd.team}</dd>
                <dt>Seniority</dt><dd>{jd.seniority}</dd>
                <dt>Location</dt><dd>{jd.location}</dd>
                <dt>Open seats</dt><dd>{jd.open}</dd>
                <dt>Pool matches</dt><dd>{jd.matched}</dd>
              </dl>
            </CardBody>
          </Card>
        </div>

        <div className="stack">
          {!rows && !running && (
            <Card>
              <Empty icon="target" title="No ranking yet">
                Choose a role and run the match. Results appear here with a per-requirement
                explanation.
                <div style={{ marginTop: 12 }}>
                  <button className="btn sm" onClick={run}>Run the demo match</button>
                </div>
              </Empty>
            </Card>
          )}

          {running && (
            <Card>
              <CardBody>
                <div className="row" style={{ gap: 10 }}>
                  <div className="skeleton" style={{ width: 34, height: 34, borderRadius: 10 }} />
                  <div style={{ flex: 1 }}>
                    <div className="skeleton" style={{ width: "40%", marginBottom: 6 }} />
                    <div className="skeleton" style={{ width: "70%", height: 9 }} />
                  </div>
                </div>
                <div className="skeleton" style={{ height: 90, marginTop: 16 }} />
              </CardBody>
            </Card>
          )}

          {rows && (
            <>
              <Card>
                <CardHead
                  title="Ranked candidates"
                  sub={`${rows.length} profiles · scored against “${jd.title}”`}
                  icon="users"
                  actions={<Badge tone="blue">{rows[0]?.score} top match</Badge>}
                />
                <CardBody className="stack-8">
                  {rows.slice(0, 8).map((r, i) => (
                    <div
                      key={r.candidate.id}
                      className="row wrap"
                      style={{
                        gap: 12,
                        padding: "10px 0",
                        borderBottom: i === Math.min(7, rows.length - 1) ? "none" : "1px solid var(--line)",
                      }}
                    >
                      <span className="mono tiny faint" style={{ width: 18 }}>{i + 1}</span>
                      <Avatar name={r.candidate.name} hue={r.candidate.hue} />
                      <div style={{ flex: "1 1 160px", minWidth: 140 }}>
                        <Link to={`/enterprise/candidates/${r.candidate.id}`} className="strong" style={{ fontSize: 12.5 }}>
                          {r.candidate.name}
                        </Link>
                        <div className="tiny muted">{r.candidate.role}</div>
                      </div>
                      <div className="row wrap" style={{ gap: 4, flex: "2 1 240px" }}>
                        {r.met.slice(0, 3).map((m) => <Chip key={m} tone="met">{m}</Chip>)}
                        {r.partial.map((m) => <Chip key={m} tone="partial">{m}</Chip>)}
                        {r.gap.slice(0, 2).map((m) => <Chip key={m} tone="gap">{m}</Chip>)}
                      </div>
                      <div style={{ width: 110 }}>
                        <Meter value={r.score} tone={scoreTone(r.score)} />
                      </div>
                    </div>
                  ))}
                </CardBody>
                <div className="card-foot">
                  <span className="row" style={{ gap: 12, flexWrap: "wrap" }}>
                    <span><Chip tone="met">met</Chip> found in the text</span>
                    <span><Chip tone="partial">partial</Chip> adjacent evidence</span>
                    <span><Chip tone="gap">gap</Chip> not present</span>
                  </span>
                </div>
              </Card>

              <div className="grid g2">
                <Card>
                  <CardHead title="Score distribution" icon="trend" />
                  <CardBody>
                    <Bars values={bucket} labels={["0–20", "20–40", "40–60", "60–80", "80+"]} max={Math.max(...bucket, 1)} />
                  </CardBody>
                </Card>
                <Card>
                  <CardHead title="Coverage" icon="target" />
                  <CardBody className="stack-8">
                    {jd.must.map((m, i) => {
                      const covered = rows.filter((r) => r.met.some((x) => x.toLowerCase() === m.toLowerCase())).length;
                      const pctv = Math.round((covered / rows.length) * 100);
                      return (
                        <div key={m}>
                          <div className="row between small" style={{ marginBottom: 4 }}>
                            <span className="muted">{m}</span>
                            <b className="mono">{covered}/{rows.length}</b>
                          </div>
                          <Progress value={pctv} tone={pctv > 60 ? "green" : "blue"} />
                        </div>
                      );
                    })}
                  </CardBody>
                </Card>
              </div>

              <Note icon="shield">
                In production this ranking is explained from structured requirement evidence, not
                keyword overlap alone. This demo uses a transparent overlap heuristic.
              </Note>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
