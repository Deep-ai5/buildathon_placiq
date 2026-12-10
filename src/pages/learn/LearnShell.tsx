import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BrandMark, Icon, type IconName } from "../../components/icons";
import { LEARNER } from "../../data/learner";
import { CONFIG } from "../../lib/config";
import { cx } from "../../lib/format";

type Item = { to: string; label: string; icon: IconName; end?: boolean };

/** Navigation mirrors the production learner workspace. */
export const GROUPS: { label: string; items: Item[] }[] = [
  {
    label: "Overview",
    items: [
      { to: "/learn", label: "Home", icon: "home", end: true },
      { to: "/learn/readiness", label: "Readiness dashboard", icon: "chart" },
      { to: "/learn/profile", label: "Profile", icon: "passport" },
    ],
  },
  {
    label: "Learn",
    items: [
      { to: "/learn/dsa", label: "DSA practice", icon: "puzzle" },
      { to: "/learn/coding", label: "Pro coding", icon: "note" },
      { to: "/learn/copilot", label: "Copilot", icon: "brain" },
      { to: "/learn/memory", label: "Memory", icon: "memory" },
    ],
  },
  {
    label: "Build",
    items: [
      { to: "/learn/resume", label: "Resume", icon: "file" },
      { to: "/learn/portfolio", label: "Portfolio", icon: "globe" },
      { to: "/learn/analyzer", label: "Project analyzer", icon: "chart" },
      { to: "/learn/projects", label: "Project Builder", icon: "tools" },
    ],
  },
  {
    label: "Career",
    items: [
      { to: "/learn/career", label: "Career navigator", icon: "compass" },
      { to: "/learn/company", label: "Company intel", icon: "building" },
      { to: "/learn/passport", label: "Skill Passport", icon: "passport" },
      { to: "/learn/github", label: "GitHub evidence", icon: "github" },
      { to: "/learn/hiring", label: "Hiring", icon: "megaphone" },
    ],
  },
  {
    label: "You",
    items: [
      { to: "/learn/rewards", label: "Streaks & rewards", icon: "gift" },
      { to: "/learn/settings", label: "Settings & billing", icon: "settings" },
    ],
  },
];

const TITLES: Record<string, string> = Object.fromEntries(
  GROUPS.flatMap((g) => g.items.map((i) => [i.to, i.label])),
);

export default function LearnShell() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const title = TITLES[location.pathname] ?? "Workspace";

  return (
    <div className="shell">
      <aside className={cx("side", open && "open")}>
        <Link to="/" className="brand" title="Back to the product overview">
          <BrandMark />
          <span className="brand-name">{CONFIG.brand}</span>
          <span className="brand-tag">demo</span>
        </Link>

        <nav className="nav">
          {GROUPS.map((g) => (
            <div className="nav-group" key={g.label}>
              <div className="nav-label">{g.label}</div>
              {g.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => cx("nav-item", isActive && "active")}
                >
                  <Icon name={item.icon} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="side-foot">
          <div className="demo-note">
            <b>Public demo.</b> Synthetic learner, simulated engines. Production logic is closed source.
          </div>
          <div className="user-row">
            <div className="avatar">{LEARNER.initials}</div>
            <div className="user-meta">
              <b>{LEARNER.name}</b>
              <span>Level {LEARNER.level} · {LEARNER.xp.toLocaleString()} XP</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="menu-btn" aria-label="Toggle navigation" onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "x" : "menu"} size={17} />
          </button>
          <div className="crumb">
            <span>Learn</span>
            <Icon name="chevron-right" size={12} style={{ color: "var(--faint)" }} />
            <b>{title}</b>
          </div>
          <div className="topbar-right">
            <span className="pill-stat" title="Placement readiness — click for the Skill Passport">
              <span className="pill-dot" />
              {LEARNER.readiness}% ready
            </span>
            <span className="pill-stat" title="Daily streak">
              <Icon name="activity" size={13} /> {LEARNER.streak}d
            </span>
            <Link to="/learn/passport" className="avatar" title="Skill Passport">
              {LEARNER.initials}
            </Link>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
