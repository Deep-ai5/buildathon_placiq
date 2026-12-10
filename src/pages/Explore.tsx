import { Link } from "react-router-dom";
import { BrandMark, Icon, type IconName } from "../components/icons";
import { CONFIG } from "../lib/config";

const TOUR: {
  n: string;
  title: string;
  domain: string;
  body: string;
  to: string;
  tryIt: string;
  icon: IconName;
}[] = [
  {
    n: "01",
    title: "Enterprise workspace",
    domain: "ent.placiq.in",
    body: "Bulk resume intelligence, candidate discovery, JD matching and server-scored test rooms.",
    to: "/enterprise",
    tryIt: "Open Resume Intelligence → drop a sample set → start processing.",
    icon: "building",
  },
  {
    n: "02",
    title: "Learner platform",
    domain: "learn.placiq.in",
    body: "Resume studio, guided projects and a copilot that explains instead of answering for you.",
    to: "/learn",
    tryIt: "Open Resume studio → scan → read the structural feedback.",
    icon: "graduation",
  },
  {
    n: "03",
    title: "Candidate portal",
    domain: "test link",
    body: "A timed assessment, a skill radar and a passport that only lists verified skills.",
    to: "/candidate",
    tryIt: "Answer two questions → submit → see the server-scored result.",
    icon: "award",
  },
  {
    n: "04",
    title: "AI gateway",
    domain: "internal",
    body: "Compute modes, caching, routing and an append-only credit ledger — shown abstractly.",
    to: "/enterprise/gateway",
    tryIt: "Pick Deep → simulate a request → watch the stages and the ledger.",
    icon: "zap",
  },
  {
    n: "05",
    title: "Architecture",
    domain: "public-safe",
    body: "The guarantees behind the product: server scoring, evidence honesty, idempotent billing.",
    to: "/enterprise/architecture",
    tryIt: "Read the guarantees and the trade-offs we accepted on purpose.",
    icon: "layers",
  },
];

export default function Explore() {
  return (
    <div className="land">
      <div className="land-wrap">
        <nav className="land-nav">
          <Link to="/" className="land-brand">
            <BrandMark size={30} />
            {CONFIG.brand}
          </Link>
          <div className="land-links">
            <a href="#tour">The tour</a>
            <a href="#boundary">The boundary</a>
          </div>
          <div className="land-nav-right">
            <Link to="/" className="btn sm btn-outline-light">Home</Link>
            <Link to="/enterprise" className="btn sm btn-light">
              Enter enterprise <Icon name="arrow-right" size={13} />
            </Link>
          </div>
        </nav>

        <header className="hero" style={{ paddingBottom: 34 }}>
          <span className="eyebrow">Interactive experience</span>
          <h1>
            Your career finally has a <em>memory</em>.
          </h1>
          <p className="hero-sub">
            Five surfaces, one thread. This is a guided demo of how Placiq turns scattered
            preparation into evidence a recruiter can actually check.
          </p>
          <div className="hero-cta">
            <Link to="/enterprise" className="btn lg btn-light">
              Start with enterprise <Icon name="arrow-right" size={15} />
            </Link>
            <Link to="/learn" className="btn lg btn-outline-light">Or the learner side</Link>
          </div>
        </header>

        <section className="section" id="tour">
          <div className="section-kicker">The tour</div>
          <h2>
            Five stops, <em>ten minutes</em>.
          </h2>
          <p className="lede">
            Each stop is a real interface running on synthetic data. Nothing is uploaded and no
            model is called.
          </p>

          <div className="stack" style={{ marginTop: 28 }}>
            {TOUR.map((t) => (
              <Link
                key={t.n}
                to={t.to}
                className="card"
                style={{ display: "block", padding: 20, transition: "transform .16s ease, box-shadow .16s ease" }}
              >
                <div className="row wrap" style={{ gap: 16, alignItems: "flex-start" }}>
                  <div
                    className="kpi-ico"
                    style={{ width: 40, height: 40, borderRadius: 12, background: "var(--coral-soft)", color: "var(--coral-ink)" }}
                  >
                    <Icon name={t.icon} size={18} />
                  </div>
                  <div style={{ flex: "1 1 320px", minWidth: 240 }}>
                    <div className="row wrap" style={{ gap: 8 }}>
                      <span className="mono tiny faint">{t.n}</span>
                      <b style={{ fontSize: 15, letterSpacing: "-0.3px" }}>{t.title}</b>
                      <span className="chip plain mono">{t.domain}</span>
                    </div>
                    <p className="small muted" style={{ marginTop: 6, maxWidth: "64ch" }}>{t.body}</p>
                    <p className="small" style={{ marginTop: 8, color: "var(--ink-2)" }}>
                      <span className="strong">Try it: </span>
                      {t.tryIt}
                    </p>
                  </div>
                  <div className="row" style={{ gap: 6, color: "var(--coral-ink)", fontSize: 12, fontWeight: 600 }}>
                    Open <Icon name="arrow-right" size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section" id="boundary">
          <div className="section-kicker">The boundary</div>
          <h2>
            What you are <em>not</em> seeing.
          </h2>
          <p className="lede">
            This demo is intentionally a shell around the real product. It exists to show the
            experience and the architecture — not the machinery that makes them work.
          </p>
          <div className="surface-grid" style={{ marginTop: 28 }}>
            <div className="surface">
              <div className="surface-tag" style={{ color: "var(--green)" }}>Recreated</div>
              <h3>Interface &amp; flow</h3>
              <ul>
                <li><Icon name="check" size={13} />Layout, navigation and states</li>
                <li><Icon name="check" size={13} />Upload → process → review</li>
                <li><Icon name="check" size={13} />Assessment → score → passport</li>
              </ul>
            </div>
            <div className="surface">
              <div className="surface-tag" style={{ color: "var(--amber)" }}>Simulated</div>
              <h3>Engines</h3>
              <ul>
                <li><Icon name="check" size={13} />Scoring heuristics</li>
                <li><Icon name="check" size={13} />Ranking and matching</li>
                <li><Icon name="check" size={13} />Copilot replies</li>
              </ul>
            </div>
            <div className="surface">
              <div className="surface-tag" style={{ color: "var(--red)" }}>Private</div>
              <h3>Production system</h3>
              <ul>
                <li><Icon name="x" size={13} />Models, prompts and routing</li>
                <li><Icon name="x" size={13} />Schemas, queues and ledger internals</li>
                <li><Icon name="x" size={13} />Secrets and infrastructure</li>
              </ul>
            </div>
          </div>
        </section>

        <footer className="land-foot">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BrandMark size={22} />
            <span>{CONFIG.demoNotice}</span>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link to="/">Home</Link>
            <Link to="/learn">Learner</Link>
            <Link to="/enterprise">Enterprise</Link>
            <Link to="/candidate">Candidate</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
