import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import { avatarStyle, cx } from "../lib/format";

type Tone = "blue" | "green" | "amber" | "red" | "violet" | "plain";

export function Card({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cx("card", className)} style={style}>
      {children}
    </div>
  );
}

export function CardHead({
  title,
  sub,
  icon,
  actions,
}: {
  title: ReactNode;
  sub?: ReactNode;
  icon?: IconName;
  actions?: ReactNode;
}) {
  return (
    <div className="card-head">
      <div>
        <h2>
          {icon && <Icon name={icon} size={15} style={{ color: "var(--muted)" }} />}
          {title}
        </h2>
        {sub && <p className="small muted" style={{ marginTop: 3 }}>{sub}</p>}
      </div>
      {actions && <div className="actions">{actions}</div>}
    </div>
  );
}

export function CardBody({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cx("card-body", className)} style={style}>
      {children}
    </div>
  );
}

export function Badge({
  children,
  tone = "plain",
  dot,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span className={cx("badge", tone !== "plain" && tone, className)}>
      {dot && <i className="dot" />}
      {children}
    </span>
  );
}

export function Chip({
  children,
  tone,
  title,
}: {
  children: ReactNode;
  tone?: "met" | "partial" | "gap" | "unverified";
  title?: string;
}) {
  return (
    <span className={cx("chip", tone)} title={title}>
      {children}
    </span>
  );
}

export function Avatar({
  name,
  hue = 20,
  size = "sm",
  square,
}: {
  name: string;
  hue?: number;
  size?: "sm" | "lg";
  square?: boolean;
}) {
  const label = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
  return (
    <div
      className={cx(size === "lg" ? "avatar-lg" : "avatar-sm", square && "sq")}
      style={avatarStyle(hue)}
      aria-hidden="true"
    >
      {label}
    </div>
  );
}

export function Progress({
  value,
  tone = "blue",
  label,
}: {
  value: number;
  tone?: "blue" | "green" | "ink";
  label?: string;
}) {
  return (
    <div
      className={cx("progress", tone === "green" && "green", tone === "ink" && "ink")}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? "progress"}
    >
      <i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Meter({ value, tone }: { value: number; tone?: string }) {
  const color =
    tone === "green" ? "var(--green)" : tone === "amber" ? "var(--amber)" : tone === "red" ? "var(--red)" : "var(--coral)";
  return (
    <div className="meter">
      <div className="meter-track">
        <i style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: color }} />
      </div>
      <span className="meter-val">{value}</span>
    </div>
  );
}

export function KPI({
  icon,
  label,
  value,
  unit,
  foot,
  footTone,
}: {
  icon: IconName;
  label: string;
  value: ReactNode;
  unit?: string;
  foot?: ReactNode;
  footTone?: "up" | "down";
}) {
  return (
    <div className="card kpi">
      <div className="kpi-top">
        <span className="kpi-ico">
          <Icon name={icon} />
        </span>
        {label}
      </div>
      <div className="kpi-value">
        {value} {unit && <small>{unit}</small>}
      </div>
      {foot && (
        <div className="kpi-foot">
          {footTone && (
            <span className={footTone === "up" ? "trend-up" : "trend-down"}>
              {footTone === "up" ? "▲" : "▼"}
            </span>
          )}
          {foot}
        </div>
      )}
    </div>
  );
}

export function Empty({
  icon = "search",
  title,
  children,
}: {
  icon?: IconName;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="empty">
      <Icon name={icon} size={30} />
      <div className="strong" style={{ color: "var(--ink-2)", marginBottom: 4 }}>
        {title}
      </div>
      {children}
    </div>
  );
}

export function Note({
  tone = "blue",
  icon = "info",
  children,
}: {
  tone?: "blue" | "warn" | "gray";
  icon?: IconName;
  children: ReactNode;
}) {
  return (
    <div className={cx("note", tone === "warn" && "warn", tone === "gray" && "gray")}>
      <Icon name={icon} />
      <div>{children}</div>
    </div>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="segmented" role="tablist">
      {options.map((o) => (
        <button
          key={o.value}
          role="tab"
          aria-selected={o.value === value}
          className={o.value === value ? "on" : undefined}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Skeleton({ w = "100%", h = 12 }: { w?: number | string; h?: number }) {
  return <div className="skeleton" style={{ width: w, height: h }} />;
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, Tone> = {
    Shortlisted: "green",
    Offered: "green",
    "In review": "blue",
    New: "plain",
    Rejected: "red",
    completed: "green",
    running: "blue",
    queued: "amber",
    draft: "plain",
    live: "green",
    scheduled: "amber",
    closed: "plain",
  };
  return <Badge tone={map[status] ?? "plain"}>{status}</Badge>;
}

/** Small labelled statistic used inside cards. */
export function MiniStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: ReactNode;
  tone?: string;
}) {
  return (
    <div>
      <div className="tiny muted" style={{ marginBottom: 2 }}>
        {label}
      </div>
      <div className="strong" style={{ fontSize: 16, letterSpacing: "-0.3px", color: tone }}>
        {value}
      </div>
    </div>
  );
}
