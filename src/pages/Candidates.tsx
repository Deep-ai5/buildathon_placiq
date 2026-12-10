import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Radar, Ring } from "../components/charts";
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
  StatusBadge,
} from "../components/ui";
import { CANDIDATES, DNA_LABELS, candidateById } from "../data/seed";
import { cx, scoreTone } from "../lib/format";
import { downloadFile, toast } from "../lib/demo";

const STATUSES = ["All", "New", "In review", "Shortlisted", "Offered", "Rejected"] as const;

export function Candidates() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("All");
  const [sort, setSort] = useState<"ats" | "name" | "recent">("ats");

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = CANDIDATES.filter((c) => {
      const matchQ =
        !needle ||
        c.name.toLowerCase().includes(needle) ||
        c.role.toLowerCase().includes(needle) ||
        c.skills.some((s) => s.toLowerCase().includes(needle));
      const matchS = status === "All" || c.status === status;
      return matchQ && matchS;
    });
    if (sort === "ats") list = [...list].sort((a, b) => b.ats - a.ats);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [q, status, sort]);

  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <h1>Candidates</h1>
          <p className="sub">
            One pool, one profile shape. Every score is traceable to an artefact or a
            server-scored attempt.
          </p>
        </div>
        <div className="actions">
          <Badge tone="plain">{CANDIDATES.length} profiles</Badge>
          <Link to="/enterprise/batches" className="btn sm primary">
            <Icon name="upload" size={14} /> Import
          </Link>
        </div>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <CardBody>
          <div className="row wrap" style={{ gap: 10 }}>
            <div style={{ position: "relative", flex: "1 1 260px", minWidth: 200 }}>
              <Icon
                name="search"
                size={15}
                style={{ position: "absolute", left: 11, top: 10, color: "var(--faint)" }}
              />
              <input
                className="input"
                style={{ paddingLeft: 33 }}
                placeholder="Search name, role or skill…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
            <select className="select" style={{ width: 150 }} value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select className="select" style={{ width: 170 }} value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
              <option value="ats">Sort: ATS score</option>
              <option value="name">Sort: Name</option>
              <option value="recent">Sort: Recently updated</option>
            </select>
            <div className="spacer" />
            <span className="small muted">{rows.length} shown</span>
          </div>
        </CardBody>
      </Card>

      <Card>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Applied for</th>
                <th>Skills</th>
                <th>Evidence</th>
                <th>ATS</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} className="clickable">
                  <td>
                    <div className="name-cell">
                      <Avatar name={c.name} hue={c.hue} />
                      <div>
                        <b>{c.name}</b>
                        <span>{c.location} · {c.years}y exp</span>
                      </div>
                    </div>
                  </td>
                  <td className="muted">{c.appliedTo}</td>
                  <td>
                    <div className="row wrap" style={{ gap: 4 }}>
                      {c.skills.slice(0, 3).map((s) => (
                        <span className="chip" key={s}>{s}</span>
                      ))}
                      {c.skills.length > 3 && (
                        <span className="chip plain">+{c.skills.length - 3}</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="row" style={{ gap: 5 }}>
                      <Chip tone="met">{c.evidence.filter((e) => e.verified).length} verified</Chip>
                      {c.evidence.some((e) => !e.verified) && (
                        <Chip tone="unverified">open</Chip>
                      )}
                    </div>
                  </td>
                  <td style={{ minWidth: 110 }}>
                    <Meter value={c.ats} tone={scoreTone(c.ats)} />
                  </td>
                  <td><StatusBadge status={c.status} /></td>
                  <td className="right">
                    <Link to={`/enterprise/candidates/${c.id}`} className="btn sm">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <Empty title="No candidates match" icon="search">
            Try a different name, skill or status filter.
          </Empty>
        )}
      </Card>
    </div>
  );
}

export function CandidateProfile() {
  const { id } = useParams();
  const c = id ? candidateById(id) : undefined;
  const [shortlisted, setShortlisted] = useState(false);

  if (!c) {
    return (
      <Card>
        <Empty title="Candidate not found" icon="users">
          <Link to="/enterprise/candidates" className="btn sm" style={{ marginTop: 12 }}>
            Back to pool
          </Link>
        </Empty>
      </Card>
    );
  }

  const verified = c.evidence.filter((e) => e.verified).length;
  const evidenceRows = c.evidence.map((e) => ({
    item: e.title,
    kind: e.kind,
    verified: e.verified,
    source: e.source,
    quote: e.quote ?? null,
  }));

  return (
    <div className="fade-in">
      <div className="row" style={{ gap: 6, marginBottom: 14 }}>
        <Link to="/enterprise/candidates" className="small muted">Candidates</Link>
        <Icon name="chevron-right" size={12} style={{ color: "var(--faint)" }} />
        <span className="small">{c.name}</span>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <CardBody>
          <div className="row wrap" style={{ gap: 16, alignItems: "flex-start" }}>
            <div className="avatar-lg" style={{ background: `linear-gradient(135deg, hsl(${c.hue} 62% 52%), hsl(${(c.hue + 40) % 360} 58% 44%))` }}>
              {c.initials}
            </div>
            <div style={{ flex: "1 1 280px", minWidth: 240 }}>
              <div className="row wrap" style={{ gap: 8 }}>
                <h1 style={{ fontSize: 21 }}>{c.name}</h1>
                <StatusBadge status={c.status} />
              </div>
              <p className="small muted" style={{ marginTop: 4 }}>
                {c.role} · {c.years} years · {c.location}
              </p>
              <p className="small" style={{ marginTop: 8, color: "var(--ink-2)" }}>{c.headline}</p>
              <div className="row wrap" style={{ gap: 5, marginTop: 10 }}>
                {c.skills.map((s) => (
                  <span className="chip" key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="row" style={{ gap: 14 }}>
              <Ring value={c.ats} label="ATS" color={c.ats >= 80 ? "#2f7d52" : "#17140f"} />
              <div className="stack-8">
                <Badge tone="green" dot>{verified} verified signals</Badge>
                <Badge tone="plain"><Icon name="mail" size={11} /> {c.email}</Badge>
                <Badge tone="plain">Updated {c.updated}</Badge>
              </div>
            </div>
          </div>
          <hr className="divider" />
          <div className="row wrap" style={{ gap: 8 }}>
            <button
              className="btn sm primary"
              disabled={shortlisted}
              onClick={() => {
                setShortlisted(true);
                toast(`${c.name} shortlisted — the status is local to this demo.`);
              }}
            >
              <Icon name={shortlisted ? "check" : "check"} size={13} />{" "}
              {shortlisted ? "Shortlisted" : "Shortlist"}
            </button>
            <Link to="/enterprise/rooms" className="btn sm"><Icon name="shield" size={13} /> Invite to room</Link>
            <Link to="/enterprise/jd-match" className="btn sm"><Icon name="target" size={13} /> Match to JD</Link>
            <div className="spacer" />
            <button
              className="btn sm ghost"
              onClick={() => {
                downloadFile(
                  `${c.id}-profile.json`,
                  JSON.stringify(
                    {
                      id: c.id,
                      name: c.name,
                      role: c.role,
                      years: c.years,
                      location: c.location,
                      ats: c.ats,
                      status: shortlisted ? "Shortlisted" : c.status,
                      dna: c.dna,
                      skills: c.skills,
                      evidence: evidenceRows,
                      note: "Synthetic demo profile. Not a real person.",
                    },
                    null,
                    2,
                  ),
                  "application/json",
                );
                toast("Profile exported as JSON.");
              }}
            >
              <Icon name="download" size={13} /> Export profile
            </button>
          </div>
        </CardBody>
      </Card>

      <div className="grid g-1-2">
        <div className="stack">
          <Card>
            <CardHead title="Candidate DNA" sub="Five axes, each with a source" icon="target" />
            <CardBody>
              <div style={{ display: "grid", placeItems: "center" }}>
                <Radar dna={c.dna} size={250} />
              </div>
              <hr className="divider" />
              <div className="stack-8">
                {DNA_LABELS.map((d) => (
                  <div key={d.key} className="row" style={{ gap: 10 }}>
                    <span className="small muted" style={{ width: 96 }}>{d.label}</span>
                    <div style={{ flex: 1 }}>
                      <Meter value={c.dna[d.key]} tone={scoreTone(c.dna[d.key])} />
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
            <div className="card-foot">
              Verified axes require a server-scored attempt. Resume-only axes are labelled.
            </div>
          </Card>

          <Card>
            <CardHead title="Details" icon="file" />
            <CardBody>
              <dl className="kv">
                <dt>Applied for</dt><dd>{c.appliedTo}</dd>
                <dt>Education</dt><dd>{c.education}</dd>
                <dt>Experience</dt><dd>{c.years} years</dd>
                <dt>Location</dt><dd>{c.location}</dd>
                <dt>Email</dt><dd>{c.email}</dd>
              </dl>
            </CardBody>
          </Card>
        </div>

        <div className="stack">
          <Card>
            <CardHead
              title="Evidence"
              sub="Strengths must carry a verifiable quote"
              icon="shield"
              actions={<Badge tone="plain">{c.evidence.length} items</Badge>}
            />
            <CardBody className="stack">
              {c.evidence.map((e) => (
                <div key={e.id} style={{ paddingBottom: 14, borderBottom: "1px solid var(--line)" }}>
                  <div className="row wrap" style={{ gap: 7, marginBottom: 5 }}>
                    <span className="strong" style={{ fontSize: 13 }}>{e.title}</span>
                    <Chip tone={e.verified ? "met" : e.kind === "gap" ? "gap" : "unverified"}>
                      {e.verified ? "verified" : e.kind === "gap" ? "gap" : "unverified"}
                    </Chip>
                    <span className="chip plain">{e.source}</span>
                  </div>
                  <p className="small muted">{e.detail}</p>
                  {e.quote && (
                    <div className="quote" style={{ marginTop: 8 }}>
                      “{e.quote}”
                    </div>
                  )}
                </div>
              ))}
              {c.evidence.some((e) => !e.verified) && (
                <Note tone="warn" icon="alert">
                  Unverified items are shown for completeness. They do not count toward a
                  verified skill badge until an assessment corroborates them.
                </Note>
              )}
            </CardBody>
          </Card>

          <Card>
            <CardHead title="Activity" sub="How this profile was built" icon="activity" />
            <CardBody>
              <div className="timeline">
                {[
                  { t: "Resume imported", d: `${c.updated} · via batch intake`, done: true },
                  { t: "Deterministic analysis", d: "Structure, skills and outcomes extracted", done: true },
                  { t: "AI enrichment", d: "Findings generated and quote-checked", done: true },
                  { t: "Assessment", d: c.dna.problem > 80 ? "Completed · scored on the server" : "Not started", done: c.dna.problem > 80 },
                ].map((x) => (
                  <div className="tl-item" key={x.t}>
                    <div className={cx("tl-dot", x.done ? "done" : "")}>
                      <Icon name={x.done ? "check" : "clock"} size={11} />
                    </div>
                    <div className="tl-body">
                      <b>{x.t}</b>
                      <span>{x.d}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
