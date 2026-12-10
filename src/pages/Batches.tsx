import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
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
  StatusBadge,
} from "../components/ui";
import { BATCHES, CANDIDATES, type Batch } from "../data/seed";
import { BATCH_STAGES, simulateBatch, type BatchProgress } from "../lib/api";
import { pct, scoreTone } from "../lib/format";

type Staged = { name: string; size: number; kind: "pdf" | "docx" | "zip" };

const SAMPLE: Staged[] = [
  { name: "a_raghavan_resume.pdf", size: 184_320, kind: "pdf" },
  { name: "m_whitfield_cv.pdf", size: 241_664, kind: "pdf" },
  { name: "s_almeida_profile.docx", size: 96_256, kind: "docx" },
  { name: "dn_okafor_resume.pdf", size: 152_576, kind: "pdf" },
  { name: "h_kobayashi_cv.pdf", size: 210_944, kind: "pdf" },
  { name: "e_petrova_resume.docx", size: 88_064, kind: "docx" },
  { name: "arjun_mehta_resume.pdf", size: 133_120, kind: "pdf" },
  { name: "batch_2026_nov.zip", size: 1_240_000, kind: "zip" },
];

const MODE_MULT: Record<string, number> = { Fast: 1, Balanced: 2, Deep: 4 };

export default function Batches() {
  const [batches, setBatches] = useState<Batch[]>(BATCHES);
  const [staged, setStaged] = useState<Staged[]>([]);
  const [mode, setMode] = useState<"Fast" | "Balanced" | "Deep">("Balanced");
  const [jdTitle, setJdTitle] = useState("Senior Backend Engineer");
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<BatchProgress | null>(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [selected, setSelected] = useState<string>(BATCHES[0].id);
  const cancelRef = useRef(false);

  useEffect(() => {
    cancelRef.current = false;
    return () => {
      cancelRef.current = true;
    };
  }, []);

  const current = batches.find((b) => b.id === selected) ?? batches[0];
  const estimated = staged.length * MODE_MULT[mode] * 10;

  function addSample() {
    setStaged((prev) => {
      const next = [...prev];
      for (const s of SAMPLE) if (!next.find((x) => x.name === s.name)) next.push(s);
      return next;
    });
  }

  async function start() {
    if (staged.length === 0 || running) return;
    const total = staged.reduce((s, f) => (f.kind === "zip" ? s + 24 : s + 1), 0);
    const id = `b-${1044 + batches.length}`;
    const batch: Batch = {
      id,
      name: `Ad-hoc import — ${new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" })}`,
      role: jdTitle,
      mode,
      total,
      processed: 0,
      failed: 0,
      status: "running",
      createdAt: "Just now",
      credits: total * MODE_MULT[mode],
      jd: "jd-01",
      avg: 0,
      candidates: ["c-01", "c-02", "c-03", "c-04", "c-05"],
    };
    setBatches((prev) => [batch, ...prev]);
    setSelected(id);
    setCurrentId(id);
    setRunning(true);
    setProgress({ processed: 0, failed: 0, stageIndex: 0, done: false });

    await simulateBatch(
      total,
      (p) => {
        setProgress(p);
        setBatches((prev) =>
          prev.map((b) => (b.id === id ? { ...b, processed: p.processed, failed: p.failed } : b)),
        );
      },
      () => cancelRef.current,
    );

    if (cancelRef.current) return;
    setRunning(false);
    setStaged([]);
    setBatches((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, status: "completed", processed: total, avg: 81, createdAt: "Just now" }
          : b,
      ),
    );
  }

  const stage = progress ? BATCH_STAGES[Math.min(progress.stageIndex, BATCH_STAGES.length - 1)] : null;
  const done = progress?.done ?? false;

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <h1>Resume intelligence</h1>
          <p className="sub">
            Bulk intake, staged processing and evidence-backed profiles. Upload is decoupled
            from processing, so a drop of 500 files never blocks the interface.
          </p>
        </div>
        <div className="actions">
          <Badge tone="plain" dot>Simulated pipeline</Badge>
        </div>
      </div>

      <Note icon="info">
        This is a scripted demonstration. Files are not uploaded anywhere and the pipeline is
        animated client-side. Production runs a durable, checkpointed queue with real parsing.
      </Note>

      <div className="grid g-1-2" style={{ marginTop: 16, marginBottom: 16 }}>
        <Card>
          <CardHead title="New batch" sub="PDF, DOCX or a ZIP of resumes" icon="upload" />
          <CardBody className="stack">
            <div
              className="drop"
              role="button"
              tabIndex={0}
              onClick={addSample}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && addSample()}
              onDragOver={(e) => {
                e.preventDefault();
                e.currentTarget.classList.add("over");
              }}
              onDragLeave={(e) => e.currentTarget.classList.remove("over")}
              onDrop={(e) => {
                e.preventDefault();
                e.currentTarget.classList.remove("over");
                const dropped = Array.from(e.dataTransfer.files).map<Staged>((f) => ({
                  name: f.name,
                  size: f.size,
                  kind: /\.zip$/i.test(f.name) ? "zip" : /\.docx?$/i.test(f.name) ? "docx" : "pdf",
                }));
                if (dropped.length) setStaged((prev) => [...prev, ...dropped]);
                else addSample();
              }}
            >
              <Icon name="upload" size={22} />
              <b>Drop resumes or click to load a sample set</b>
              <span>Duplicates are detected before processing and never stored twice.</span>
            </div>

            {staged.length > 0 && (
              <div className="stack-8" style={{ maxHeight: 208, overflowY: "auto" }}>
                {staged.map((f) => (
                  <div className="file-row" key={f.name}>
                    <div className="file-ico">{f.kind.toUpperCase()}</div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div className="strong" style={{ fontSize: 12, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {f.name}
                      </div>
                      <div className="tiny faint">{(f.size / 1024).toFixed(0)} KB</div>
                    </div>
                    <button
                      className="btn sm ghost"
                      aria-label={`Remove ${f.name}`}
                      onClick={() => setStaged((prev) => prev.filter((x) => x.name !== f.name))}
                    >
                      <Icon name="x" size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="field">
              <span className="label">Compute mode</span>
              <div className="grid g3" style={{ gap: 8 }}>
                {(["Fast", "Balanced", "Deep"] as const).map((m) => (
                  <div
                    key={m}
                    className={`mode-card ${mode === m ? "on" : ""}`}
                    onClick={() => setMode(m)}
                    role="radio"
                    aria-checked={mode === m}
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setMode(m)}
                  >
                    <div className="m-top">
                      <span className="radio" />
                      {m}
                    </div>
                    <div className="m-desc">
                      {m === "Fast" ? "Structure only, no AI" : m === "Balanced" ? "Structure + findings + JD" : "Adds cross-check verification"}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="field">
              <span className="label">Attach a job description</span>
              <select className="select" value={jdTitle} onChange={(e) => setJdTitle(e.target.value)}>
                <option>Senior Backend Engineer</option>
                <option>Data Engineer</option>
                <option>Product Engineer</option>
              </select>
            </div>

            <div className="row between">
              <div className="small muted">
                {staged.length} file{staged.length === 1 ? "" : "s"} staged
                {staged.some((f) => f.kind === "zip") && (
                  <span className="faint"> · zips expand on import</span>
                )}
              </div>
              <div className="small">
                <span className="muted">Estimated </span>
                <b className="mono">{estimated}</b>
                <span className="muted"> credits</span>
              </div>
            </div>

            <button className="btn accent wide" disabled={staged.length === 0 || running} onClick={start}>
              <Icon name={running ? "refresh" : "play"} size={14} />
              {running ? "Processing…" : "Start processing"}
            </button>
            <p className="canvas-note">
              A failed file is released from its reservation and never charged.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardHead
            title="Pipeline"
            sub={current ? current.name : "No batch selected"}
            icon="activity"
            actions={<StatusBadge status={running ? "running" : current?.status ?? "draft"} />}
          />
          <CardBody>
            <div className="row between" style={{ marginBottom: 8 }}>
              <span className="small muted">
                <b className="mono" style={{ color: "var(--ink)" }}>
                  {running ? progress?.processed ?? 0 : current?.processed}
                </b>{" "}
                / {running ? progress ? batches.find((b) => b.id === currentId)?.total ?? 0 : 0 : current?.total} files
              </span>
              <span className="tiny mono faint">
                {running && progress && batches.find((b) => b.id === currentId)
                  ? pct(progress.processed, batches.find((b) => b.id === currentId)!.total)
                  : current
                    ? pct(current.processed, current.total)
                    : "0%"}
              </span>
            </div>
            <Progress
              value={
                running
                  ? ((progress?.processed ?? 0) /
                      (batches.find((b) => b.id === currentId)?.total || 1)) *
                    100
                  : current
                    ? (current.processed / current.total) * 100
                    : 0
              }
              tone={done ? "green" : "blue"}
            />

            <div className="timeline" style={{ marginTop: 20 }}>
              {BATCH_STAGES.map((s, i) => {
                const activeIdx = progress?.stageIndex ?? BATCH_STAGES.length - 1;
                const isDone = progress ? i < activeIdx || done : true;
                const isActive = progress ? i === activeIdx && !done : false;
                return (
                  <div className="tl-item" key={s.key}>
                    <div className={`tl-dot ${isDone ? "done" : isActive ? "active" : ""}`}>
                      <Icon name={isDone ? "check" : isActive ? "activity" : "clock"} size={11} />
                    </div>
                    <div className="tl-body">
                      <b>{s.label}</b>
                      <span>{s.detail}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {stage && running && (
              <Note tone="gray" icon="activity">
                Currently in <b>{stage.label}</b> — {stage.detail.toLowerCase()}.
              </Note>
            )}
            {done && (
              <Note icon="check">
                Batch finalised. {progress?.failed ? `${progress.failed} file(s) failed and were released.` : "No failures."} Profiles are ready to review below.
              </Note>
            )}
          </CardBody>
        </Card>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <CardHead title="Batch history" sub="All imports in this workspace" icon="layers" />
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Batch</th>
                <th>Role</th>
                <th>Mode</th>
                <th>Files</th>
                <th>Progress</th>
                <th>Credits</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((b) => (
                <tr key={b.id} className="clickable" onClick={() => setSelected(b.id)}>
                  <td>
                    <div className="name-cell">
                      <div className="file-ico">CV</div>
                      <div>
                        <b>{b.name}</b>
                        <span className="mono">{b.id} · {b.createdAt}</span>
                      </div>
                    </div>
                  </td>
                  <td className="muted">{b.role}</td>
                  <td><Badge tone="plain">{b.mode}</Badge></td>
                  <td className="mono">{b.total}</td>
                  <td style={{ minWidth: 130 }}>
                    <div className="row" style={{ gap: 8 }}>
                      <div style={{ flex: 1 }}>
                        <Progress value={(b.processed / b.total) * 100} tone={b.status === "completed" ? "green" : "blue"} />
                      </div>
                      <span className="tiny mono faint">{pct(b.processed, b.total)}</span>
                    </div>
                  </td>
                  <td className="mono muted">{b.credits}</td>
                  <td><StatusBadge status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {current && current.status === "completed" && (
        <Card className="fade-in">
          <CardHead
            title="Processed profiles"
            sub={`Top matches for ${current.role} · evidence checked`}
            icon="users"
            actions={<Link to="/enterprise/candidates" className="btn sm">Open pool</Link>}
          />
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Evidence</th>
                  <th>ATS</th>
                  <th>Verified skills</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {CANDIDATES.slice(0, 6).map((c) => {
                  const verified = c.evidence.filter((e) => e.verified).length;
                  return (
                    <tr key={c.id}>
                      <td>
                        <div className="name-cell">
                          <div
                            className="avatar-sm"
                            style={{ background: `hsl(${c.hue} 62% 50%)` }}
                          >
                            {c.initials}
                          </div>
                          <div>
                            <b>{c.name}</b>
                            <span>{c.role} · {c.years}y</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="row" style={{ gap: 5 }}>
                          <Chip tone="met">{verified} verified</Chip>
                          {c.evidence.some((e) => !e.verified && e.kind !== "strength") && (
                            <Chip tone="unverified">1 claim</Chip>
                          )}
                        </div>
                      </td>
                      <td style={{ minWidth: 120 }}>
                        <Meter value={c.ats} tone={scoreTone(c.ats)} />
                      </td>
                      <td>
                        <div className="row wrap" style={{ gap: 4 }}>
                          {c.skills.slice(0, 3).map((s) => (
                            <span className="chip" key={s}>{s}</span>
                          ))}
                        </div>
                      </td>
                      <td><StatusBadge status={c.status} /></td>
                      <td className="right">
                        <Link to={`/enterprise/candidates/${c.id}`} className="btn sm ghost">
                          Profile <Icon name="chevron-right" size={13} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="card-foot">
            Scores are server-owned in production. Unverified claims are surfaced, not silently dropped.
          </div>
        </Card>
      )}
    </div>
  );
}
