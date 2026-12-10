import { Icon, type IconName } from "../components/icons";
import { Badge, Card, CardBody, CardHead, Note } from "../components/ui";

const LAYERS: { title: string; tone: string; nodes: { name: string; note: string; icon: IconName }[] }[] = [
  {
    title: "Surfaces",
    tone: "Where the product is used",
    nodes: [
      { name: "Recruiter workspace", note: "Intake, discovery, matching, rooms", icon: "grid" },
      { name: "Candidate portal", note: "Timed assessment · verified result", icon: "award" },
      { name: "Learner tools", note: "Preparation, projects, memory, passport", icon: "graduation" },
    ],
  },
  {
    title: "One API",
    tone: "Single entry point",
    nodes: [
      { name: "Identity", note: "Resolved server-side on every call", icon: "lock" },
      { name: "Capability routing", note: "Candidates · batches · hiring · gateway", icon: "layers" },
      { name: "Contract validation", note: "Payloads checked before work begins", icon: "shield" },
    ],
  },
  {
    title: "Durable work",
    tone: "Outlives the request",
    nodes: [
      { name: "Tracked processing", note: "Every stage has a visible state", icon: "database" },
      { name: "Safe retries", note: "Interrupted work resumes, never strands", icon: "refresh" },
      { name: "Fair scheduling", note: "One tenant cannot starve another", icon: "sliders" },
    ],
  },
  {
    title: "Engines",
    tone: "Judgement, bounded",
    nodes: [
      { name: "Pipeline", note: "Staged document understanding", icon: "activity" },
      { name: "Analysis", note: "Deterministic baseline, selective upgrade", icon: "zap" },
      { name: "Maintenance", note: "Retention, reconciliation, sweeps", icon: "refresh" },
    ],
  },
  {
    title: "State",
    tone: "System of record",
    nodes: [
      { name: "Product records", note: "Searchable, countable, current", icon: "database" },
      { name: "Private artefacts", note: "Documents and reports, never public", icon: "file" },
      { name: "Billing record", note: "Every credit movement explainable", icon: "shield" },
    ],
  },
];

const PRINCIPLES: {
  icon: IconName;
  title: string;
  body: string;
}[] = [
  {
    icon: "lock",
    title: "Server-authoritative scoring",
    body: "The client never decides a grade. A submission can be inspected, replayed or modified; the result shown to a recruiter is derived on the platform, not accepted from the browser.",
  },
  {
    icon: "shield",
    title: "Evidence honesty",
    body: "A generated strength must be supported by the source document. If it cannot be, it is dropped and counted as an omission — not softened into something vague.",
  },
  {
    icon: "database",
    title: "Replay-safe by construction",
    body: "Work and its billing move together. Repeating a request returns the original outcome rather than performing the operation a second time, so nothing is duplicated or double-charged.",
  },
  {
    icon: "users",
    title: "Tenant isolation",
    body: "An organisation is a property of the authenticated principal, never a value supplied by a request. Isolation holds even if a single endpoint is implemented incorrectly.",
  },
  {
    icon: "zap",
    title: "Deterministic first",
    body: "Structure is understood without a model. Model-assisted work is applied only where it adds judgement, only inside a per-request budget, and always subject to the same evidence check.",
  },
  {
    icon: "alert",
    title: "Fail closed",
    body: "If the platform cannot be configured safely it refuses to start, rather than quietly falling back to mock data, local storage or a weaker mode.",
  },
];

const TRADE_OFFS = [
  {
    title: "Durable work over request-time work",
    chosen: "Anything longer than a request is treated as work, not as a request.",
    why: "A restart, a deploy or a closed tab costs time, not a batch. The customer sees real state instead of a spinner that lies.",
    cost: "Operational complexity: work has to be tracked, retried and reconciled. A simpler synchronous design would have far fewer moving parts.",
  },
  {
    title: "Outcomes over in-band messages",
    chosen: "Failures are typed and machine-readable from the first response.",
    why: "A client or partner integration can branch on meaning instead of parsing prose, and support can trace a request from an identifier alone.",
    cost: "More ceremony at the boundary, and a contract that has to be versioned rather than freely changed.",
  },
  {
    title: "A small, owned surface",
    chosen: "Fewer third-party moving parts, and one visual language across four products.",
    why: "A smaller supply chain, a smaller bundle, and an interface that looks the same wherever a customer meets it.",
    cost: "More first-party code to maintain. This demo, for example, ships its own charts and design system rather than importing them.",
  },
];

export default function Architecture() {
  return (
    <div className="fade-in">
      <div className="page-head">
        <div>
          <h1>Architecture</h1>
          <p className="sub">
            What the platform is shaped like and what it promises, described at the level a
            reviewer needs — boundaries, guarantees and trade-offs, without naming a mechanism.
          </p>
        </div>
        <div className="actions"><Badge tone="plain">Public-safe overview</Badge></div>
      </div>

      <Note icon="info">
        This is a conceptual model, not a deployment diagram. It deliberately contains no
        service names, schema, prompts, model identifiers, thresholds or infrastructure
        configuration. A public document that explains a mechanism is a blueprint; this one
        stops at outcome.
      </Note>

      <div className="stack" style={{ marginTop: 16 }}>
        {LAYERS.map((layer, li) => (
          <div key={layer.title}>
            <div className="row" style={{ gap: 10, marginBottom: 8 }}>
              <span className="badge blue">{layer.title}</span>
              <span className="tiny muted">{layer.tone}</span>
            </div>
            <div className="grid g3" style={{ gap: 12 }}>
              {layer.nodes.map((n) => (
                <Card key={n.name}>
                  <CardBody style={{ padding: 14 }}>
                    <div className="row" style={{ gap: 9 }}>
                      <span className="kpi-ico"><Icon name={n.icon} /></span>
                      <div>
                        <div className="strong" style={{ fontSize: 12.5 }}>{n.name}</div>
                        <div className="tiny muted" style={{ marginTop: 1 }}>{n.note}</div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
            {li < LAYERS.length - 1 && (
              <div style={{ display: "grid", placeItems: "center", padding: "10px 0" }}>
                <Icon name="chevron-down" size={16} style={{ color: "var(--line-2)" }} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid g2" style={{ marginTop: 22 }}>
        <Card>
          <CardHead title="Life of a resume" sub="What a customer sees happen" icon="activity" />
          <CardBody>
            <div className="timeline">
              {[
                { t: "Accepted", d: "The file is stored privately, and a duplicate is recognised before processing starts." },
                { t: "Claimed", d: "The document is taken up for processing. Interrupted work is picked up again rather than stranded." },
                { t: "Analysed", d: "Structure, skills and measurable outcomes are extracted without a model call, so the result is reproducible." },
                { t: "Enriched", d: "Optional model-assisted findings are added inside a per-request budget for that tenant." },
                { t: "Checked", d: "Every generated claim must be supported by the document. Anything unsupported is dropped." },
                { t: "Settled", d: "The actual cost is recorded and any unused reservation is released. A failed file is not charged." },
              ].map((s, i) => (
                <div className="tl-item" key={s.t}>
                  <div className={`tl-dot ${i === 5 ? "active" : "done"}`}>
                    <Icon name={i === 5 ? "activity" : "check"} size={11} />
                  </div>
                  <div className="tl-body">
                    <b>{s.t}</b>
                    <span>{s.d}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <div className="stack">
          <Card>
            <CardHead title="Guarantees" icon="shield" />
            <CardBody className="stack-8">
              {[
                "A job is never lost: interrupted work is always taken up again.",
                "A job is never charged twice: a retry returns the original outcome.",
                "A score is never client-owned: it is derived on the platform, not in the browser.",
                "A tenant is never trusted from a request: membership comes from identity.",
                "A generated claim is never kept without a supporting quote.",
                "A deleted record is not reachable anywhere, including derived views.",
                "A degraded feature says so instead of answering plausibly.",
              ].map((g) => (
                <div key={g} className="row small" style={{ gap: 8, alignItems: "flex-start" }}>
                  <Icon name="check" size={13} style={{ color: "var(--green)", marginTop: 2 }} />
                  <span className="muted" style={{ lineHeight: 1.5 }}>{g}</span>
                </div>
              ))}
            </CardBody>
          </Card>
          <Card>
            <CardHead title="Deliberately not disclosed" icon="lock" />
            <CardBody className="stack-8">
              {[
                "Scoring weights, normalisation and score bands",
                "Ranking formulas and tie-breaking",
                "Prompt text and model selection",
                "Routing tables, fallback order and budgeting",
                "Schema, migrations, indexes and policies",
                "Caching, hashing and invalidation strategy",
                "Queue design, thresholds and quota values",
                "Hostnames, regions and deployment topology",
                "Technology choices for every layer above",
              ].map((g) => (
                <div key={g} className="row small" style={{ gap: 8 }}>
                  <Icon name="x" size={13} style={{ color: "var(--faint)" }} />
                  <span className="muted">{g}</span>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>

      <h2 style={{ margin: "26px 0 12px", fontSize: 15 }}>Design principles</h2>
      <div className="grid g3">
        {PRINCIPLES.map((p) => (
          <Card key={p.title}>
            <CardBody>
              <div className="row" style={{ gap: 9, marginBottom: 8 }}>
                <span className="kpi-ico"><Icon name={p.icon} /></span>
                <b style={{ fontSize: 12.5 }}>{p.title}</b>
              </div>
              <p className="small muted" style={{ lineHeight: 1.55 }}>{p.body}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      <h2 style={{ margin: "26px 0 12px", fontSize: 15 }}>Trade-offs we made on purpose</h2>
      <div className="stack">
        {TRADE_OFFS.map((t) => (
          <Card key={t.title}>
            <CardBody>
              <div className="row wrap" style={{ gap: 10, marginBottom: 8 }}>
                <b style={{ fontSize: 13 }}>{t.title}</b>
                <Badge tone="blue">chosen</Badge>
              </div>
              <p className="small" style={{ color: "var(--ink-2)" }}>{t.chosen}</p>
              <div className="grid g2" style={{ marginTop: 10, gap: 14 }}>
                <div>
                  <div className="tiny muted" style={{ marginBottom: 3 }}>Why</div>
                  <p className="small muted" style={{ lineHeight: 1.55 }}>{t.why}</p>
                </div>
                <div>
                  <div className="tiny muted" style={{ marginBottom: 3 }}>Cost</div>
                  <p className="small muted" style={{ lineHeight: 1.55 }}>{t.cost}</p>
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Note tone="gray" icon="info">
        <b>On the stack</b> — not published here. Naming the languages, services and stores
        would turn this page into a build plan, and the value of the platform is in how these
        promises are kept, not in the list of parts. The full internal architecture is
        available to evaluators and partners under a mutual non-disclosure agreement.
      </Note>
    </div>
  );
}
