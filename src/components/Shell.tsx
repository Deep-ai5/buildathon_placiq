import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BrandMark, Icon, type IconName } from "./icons";
import { ORG } from "../data/seed";
import { CONFIG } from "../lib/config";
import { cx } from "../lib/format";
import { Badge } from "./ui";

type NavEntry = { to: string; label: string; icon: IconName; count?: number; end?: boolean };

const GROUPS: { label: string; items: NavEntry[] }[] = [
  {
    label: "Enterprise",
    items: [
      { to: "/enterprise", label: "Overview", icon: "grid", end: true },
      { to: "/enterprise/batches", label: "Resume intelligence", icon: "upload", count: 3 },
      { to: "/enterprise/candidates", label: "Candidate discovery", icon: "users", count: 12 },
      { to: "/enterprise/jd-match", label: "JD matching", icon: "target" },
      { to: "/enterprise/rooms", label: "Test rooms", icon: "shield", count: 3 },
    ],
  },
  {
    label: "Platform",
    items: [
      { to: "/enterprise/gateway", label: "AI gateway", icon: "zap" },
      { to: "/enterprise/architecture", label: "Architecture", icon: "layers" },
    ],
  },
  {
    label: "Ecosystem",
    items: [
      { to: "/learn", label: "Learner platform", icon: "graduation" },
      { to: "/candidate", label: "Candidate portal", icon: "award" },
      { to: "/", label: "Public home", icon: "external", end: true },
    ],
  },
];

const TITLES: Record<string, string> = {
  "/enterprise": "Overview",
  "/enterprise/batches": "Resume intelligence",
  "/enterprise/candidates": "Candidate discovery",
  "/enterprise/jd-match": "JD matching",
  "/enterprise/rooms": "Test rooms",
  "/enterprise/gateway": "AI gateway",
  "/enterprise/architecture": "Architecture",
  "/learn": "Learner platform",
  "/candidate": "Candidate portal",
};

export default function Shell() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const path = location.pathname;
  const title =
    TITLES[path] ??
    TITLES[Object.keys(TITLES).find((k) => path.startsWith(k + "/")) ?? ""] ??
    "Workspace";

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
                  {item.count != null && <span className="nav-count">{item.count}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="side-foot">
          <div className="demo-note">
            <b>Public demo.</b> Synthetic data, simulated flows. Production logic is closed source.
          </div>
          <div className="user-row">
            <div className="avatar">{ORG.owner.split(" ").map((p) => p[0]).join("")}</div>
            <div className="user-meta">
              <b>{ORG.owner}</b>
              <span>{ORG.role} · {ORG.name}</span>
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
            <span>{path.startsWith("/enterprise") ? "Enterprise" : "Placiq"}</span>
            <Icon name="chevron-right" size={12} style={{ color: "var(--faint)" }} />
            <b>{title}</b>
          </div>
          <div className="topbar-right">
            <Badge tone="plain" className="nowrap">Synthetic data</Badge>
            <a className="btn sm" href={CONFIG.liveUrl} target="_blank" rel="noreferrer">
              Live product <Icon name="external" size={13} />
            </a>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
