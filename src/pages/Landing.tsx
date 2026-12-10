import { Link } from "react-router-dom";
import { BrandMark, Icon, type IconName } from "../components/icons";
import { CONFIG } from "../lib/config";

const MODULES: { n: string; name: string; body: string }[] = [
  { n: "01", name: "AI Placement Copilot", body: "Guidance tuned to your progress, strengths and weak spots — not a generic chatbot." },
  { n: "02", name: "Career memory", body: "Persistent context across sessions. You explain yourself once." },
  { n: "03", name: "AI Project Builder", body: "Turns a skill gap into a scoped project, then guides every module." },
  { n: "04", name: "Resume Intelligence", body: "Reviews like an ATS and a recruiter, then folds in your newest evidence." },
  { n: "05", name: "DSA visualization", body: "Animate core patterns step by step instead of memorising solutions." },
  { n: "06", name: "Career Navigator", body: "Know which role fits, which skills it needs, and what to learn next." },
  { n: "07", name: "Skill Passport", body: "One living readiness score across skills, projects, resume and practice." },
  { n: "08", name: "GitHub evidence", body: "Repositories and commits become proof of what you can actually build." },
  { n: "09", name: "Unified workspace", body: "Resume, projects, practice and prep connected instead of scattered." },
  { n: "10", name: "Hiring intelligence", body: "Institutions and recruiters find genuinely job-ready candidates." },
];

const STEPS = [
  { n: "01", title: "Audit the baseline", body: "Upload a resume, link GitHub and name the target role. The profile starts from evidence, not a form." },
  { n: "02", title: "Build real evidence", body: "Guided projects turn gaps into shipped work, with checks at every module." },
  { n: "03", title: "Prove readiness", body: "Server-scored assessments and a passport that only lists what was actually tested." },
  { n: "04", title: "Get in front of hiring", body: "Verified signals reach recruiters and placement cells, ranked against real requirements." },
];

const DOORS: { domain: string; title: string; body: string; to: string; icon: IconName }[] = [
  { domain: "learn.placiq.in", title: "Learner platform", body: "Dashboard, resume studio, project builder and copilot.", to: "/learn", icon: "graduation" },
  { domain: "ent.placiq.in", title: "Enterprise", body: "Candidate discovery, JD matching, test rooms and hiring.", to: "/enterprise", icon: "building" },
  { domain: "explore.placiq.in", title: "Explore", body: "A guided tour of the surfaces in this demo.", to: "/explore", icon: "sparkles" },
  { domain: "architecture", title: "How it works", body: "Boundaries, guarantees and trade-offs. Public-safe.", to: "/enterprise/architecture", icon: "layers" },
];

const AMNESIA_LEFT = [
  { tool: "Resume", state: "“who are you?”" },
  { tool: "DSA sheet", state: "“we've met?”" },
  { tool: "Projects", state: "“no memory”" },
  { tool: "Career goals", state: "“start over?”" },
  { tool: "AI chat", state: "“new chat…”" },
];

export default function Landing() {
  return (
    <div className="land">
      <div className="land-wrap">
        <nav className="land-nav">
          <Link to="/" className="land-brand">
            <BrandMark size={30} />
            {CONFIG.brand}
          </Link>
          <div className="land-links">
            <a href="#story">The story</a>
            <a href="#how">How it works</a>
            <a href="#product">Product</a>
            <a href="#ecosystem">Ecosystem</a>
            <a href="#honesty">What's real</a>
          </div>
          <div className="land-nav-right">
            <a
              href={CONFIG.learnUrl}
              className="btn sm btn-outline-light"
              target="_blank"
              rel="noopener noreferrer"
            >
              Sign in <Icon name="external" size={12} />
            </a>
            <Link to="/explore" className="btn sm btn-light">
              Explore the demo <Icon name="arrow-right" size={13} />
            </Link>
          </div>
        </nav>

        <header className="hero">
          <span className="eyebrow">Your path, our intelligence</span>
          <h1>
            The career OS that <em>remembers you</em>.
          </h1>
          <p className="hero-sub">
            Placiq connects your resume, projects, GitHub, DSA practice and career goals into one
            intelligence layer — and gets smarter about you every session.
          </p>
          <div className="hero-cta">
            <Link to="/explore" className="btn lg btn-light">
              Explore the demo <Icon name="arrow-right" size={15} />
            </Link>
            <Link to="/learn" className="btn lg btn-outline-light">
              Open learner platform
            </Link>
            <Link to="/enterprise" className="btn lg btn-outline-light">
              Open enterprise
            </Link>
          </div>
          <div className="hero-links">
            <span>Open the full interfaces:</span>
            <Link to="/learn">Learner platform</Link>
            <span>·</span>
            <Link to="/enterprise">Enterprise workspace</Link>
            <span>·</span>
            <Link to="/candidate">Candidate portal</Link>
            <span>·</span>
            <Link to="/enterprise/architecture">Architecture</Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <b>10</b>
              <span>connected modules</span>
            </div>
            <div className="hero-stat">
              <b>1</b>
              <span>living readiness score</span>
            </div>
            <div className="hero-stat">
              <b>0</b>
              <span>times you re-explain yourself</span>
            </div>
          </div>
        </header>

        <section className="section" id="story">
          <div className="section-kicker">The real problem</div>
          <h2>
            Your career tools have <em>amnesia</em>.
          </h2>
          <p className="lede">
            Your resume has never met your DSA. Your projects don't know what you practised. Tap
            connect and tie them into one thread — the same thread a recruiter can audit.
          </p>

          <div className="amnesia">
            <div className="amnesia-col">
              <div className="col-title">Disconnected tools</div>
              {AMNESIA_LEFT.map((x) => (
                <div className="amnesia-row" key={x.tool}>
                  <span>{x.tool}</span>
                  <span className="no">{x.state}</span>
                </div>
              ))}
              <div className="tiny faint" style={{ marginTop: 4 }}>5 tools · 0 shared memory</div>
            </div>
            <div className="amnesia-mid">
              <Icon name="arrow-right" size={18} style={{ color: "var(--coral)" }} />
            </div>
            <div className="amnesia-col right">
              <div className="col-title">One intelligence layer</div>
              {["Resume ↔ projects", "Practice ↔ weak spots", "Goals ↔ next best action", "Recruiters ↔ verified proof", "Every session ↔ remembered"].map((x) => (
                <div className="amnesia-row" key={x}>
                  <span>{x}</span>
                  <Icon name="check" size={13} style={{ color: "var(--coral)" }} />
                </div>
              ))}
              <div className="tiny" style={{ marginTop: 4, color: "rgba(255,249,239,.6)" }}>
                10 modules · one context
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="section-kicker">How it works</div>
          <h2>
            From preparation to <em>offer</em>.
          </h2>
          <p className="lede">
            A placement journey, not a pile of tools. Each step feeds the same profile, and each
            claim has a source you can inspect.
          </p>
          <div className="steps">
            {STEPS.map((s) => (
              <div className="step" key={s.n}>
                <div className="step-n">{s.n}</div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="product">
          <div className="section-kicker">The product</div>
          <h2>
            Ten systems. <em>One brain.</em>
          </h2>
          <p className="lede">
            Each module feeds the same context, so advice in one place is informed by everything
            you have done elsewhere. In this demo, the modules are present as surfaces — the
            intelligence behind them is simulated.
          </p>
          <div className="modules">
            {MODULES.map((m) => (
              <div className="module" key={m.n}>
                <div className="module-n">{m.n}</div>
                <div>
                  <b>{m.name}</b>
                  <span>{m.body}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="ecosystem">
          <div className="section-kicker">The ecosystem</div>
          <h2>
            Pick your <em>door</em> in.
          </h2>
          <p className="lede">
            The real product ships as separate surfaces on separate domains. This repository
            recreates all of them in one self-contained demo, with synthetic data.
          </p>
          <div className="doors">
            {DOORS.map((d) => (
              <Link className="door" key={d.title} to={d.to}>
                <span className="kpi-ico"><Icon name={d.icon} /></span>
                <span className="mono-domain">{d.domain}</span>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
                <span className="arrow"><Icon name="arrow-right" size={15} /></span>
              </Link>
            ))}
          </div>
          <p className="doors-live">
            <span>Working product, live now</span>
            <a href={CONFIG.liveUrl} target="_blank" rel="noopener noreferrer">placiq.in</a>
            <a href={CONFIG.learnUrl} target="_blank" rel="noopener noreferrer">learn.placiq.in</a>
            <a href={CONFIG.enterpriseUrl} target="_blank" rel="noopener noreferrer">ent.placiq.in</a>
          </p>
        </section>

        <section className="section" id="honesty">
          <div className="section-kicker">What's real</div>
          <h2>
            A demonstration, <em>not</em> the product.
          </h2>
          <p className="lede">
            The production platform is closed source. This repository is a curated interface study
            with synthetic people, batches and scores. It is deliberately honest about that line.
          </p>
          <div className="surface-grid" style={{ marginTop: 30 }}>
            <div className="surface">
              <div className="surface-tag" style={{ color: "var(--green)" }}>In this demo</div>
              <h3>The full experience</h3>
              <ul>
                <li><Icon name="check" size={13} />Every screen and interaction</li>
                <li><Icon name="check" size={13} />Synthetic candidates and batches</li>
                <li><Icon name="check" size={13} />Client-side simulated engines</li>
                <li><Icon name="check" size={13} />The architecture, described plainly</li>
              </ul>
            </div>
            <div className="surface">
              <div className="surface-tag" style={{ color: "var(--amber)" }}>Not in this demo</div>
              <h3>The proprietary core</h3>
              <ul>
                <li><Icon name="x" size={13} />Scoring models and weighting</li>
                <li><Icon name="x" size={13} />Prompts, routing and providers</li>
                <li><Icon name="x" size={13} />Database schema and migrations</li>
                <li><Icon name="x" size={13} />Keys, secrets and deployment config</li>
              </ul>
            </div>
            <div className="surface">
              <div className="surface-tag" style={{ color: "var(--coral-ink)" }}>The live product</div>
              <h3>Try the real thing</h3>
              <ul>
                <li><Icon name="external" size={13} />Deployed at {CONFIG.liveUrl.replace("https://", "")}</li>
                <li><Icon name="external" size={13} />Learner, enterprise and explore surfaces</li>
                <li><Icon name="external" size={13} />Source stays private</li>
              </ul>
              <a
                className="btn sm"
                href={CONFIG.liveUrl}
                target="_blank"
                rel="noreferrer"
                style={{ marginTop: 16, alignSelf: "flex-start" }}
              >
                Open live product <Icon name="arrow-up-right" size={13} />
              </a>
            </div>
          </div>
        </section>

        <footer className="land-foot">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BrandMark size={22} />
            <span>{CONFIG.brand} — the career OS that remembers you</span>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <span>{CONFIG.demoNotice}</span>
            <Link to="/learn">Learner</Link>
            <Link to="/enterprise">Enterprise</Link>
            <Link to="/explore">Explore</Link>
            <a href={`mailto:${CONFIG.contactEmail}`}>{CONFIG.contactEmail}</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
