import { DNA_LABELS, type DNAScores } from "../data/seed";

const ROUND = (n: number) => Math.round(n * 10) / 10;

/** Five-axis candidate DNA radar. Pure SVG, no chart library. */
export function Radar({
  dna,
  size = 260,
  showLabels = true,
}: {
  dna: DNAScores;
  size?: number;
  showLabels?: boolean;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - (showLabels ? 36 : 12);
  const n = DNA_LABELS.length;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i: number, radius: number) => [
    ROUND(cx + Math.cos(angle(i)) * radius),
    ROUND(cy + Math.sin(angle(i)) * radius),
  ];

  const rings = [0.25, 0.5, 0.75, 1];
  const poly = (radius: number) =>
    DNA_LABELS.map((_, i) => point(i, radius).join(",")).join(" ");

  const dataPoly = DNA_LABELS.map((d, i) => {
    const v = Math.max(0, Math.min(100, dna[d.key])) / 100;
    return point(i, r * v).join(",");
  }).join(" ");

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Candidate skill radar">
      <defs>
        <linearGradient id="radar-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e06b3c" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#17140f" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {rings.map((t) => (
        <polygon
          key={t}
          points={poly(r * t)}
          fill="none"
          stroke="#e6dfd2"
          strokeWidth={1}
        />
      ))}
      {DNA_LABELS.map((d, i) => {
        const [x, y] = point(i, r);
        return <line key={d.key} x1={cx} y1={cy} x2={x} y2={y} stroke="#eee8dc" strokeWidth={1} />;
      })}
      <polygon points={dataPoly} fill="url(#radar-fill)" stroke="#17140f" strokeWidth={2} strokeLinejoin="round" />
      {DNA_LABELS.map((d, i) => {
        const v = Math.max(0, Math.min(100, dna[d.key])) / 100;
        const [x, y] = point(i, r * v);
        return <circle key={d.key} cx={x} cy={y} r={3.2} fill="#fffdf8" stroke="#e06b3c" strokeWidth={2} />;
      })}
      {showLabels &&
        DNA_LABELS.map((d, i) => {
          const [x, y] = point(i, r + 20);
          const anchor = Math.abs(x - cx) < 6 ? "middle" : x > cx ? "start" : "end";
          return (
            <text
              key={d.key}
              x={x}
              y={y + 3.5}
              textAnchor={anchor}
              fontSize={9.5}
              fill="#6e6659"
              fontWeight={600}
              fontFamily="Inter, system-ui, sans-serif"
            >
              {d.short}
            </text>
          );
        })}
    </svg>
  );
}

/** Compact trend line with a soft area fill. */
export function Sparkline({
  data,
  width = 200,
  height = 44,
  color = "#17140f",
  fill = true,
}: {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fill?: boolean;
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = max - min || 1;
  const step = width / Math.max(1, data.length - 1);
  const pts = data.map((v, i) => [ROUND(i * step), ROUND(height - 3 - ((v - min) / span) * (height - 8))]);
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;
  const id = `sp-${color.replace("#", "")}-${width}-${height}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <path d={area} fill={`url(#${id})`} />}
      <path d={line} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Circular score gauge. */
export function Ring({
  value,
  size = 74,
  stroke = 7,
  color = "#17140f",
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div style={{ position: "relative", width: size, height: size, flex: "0 0 auto" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(23,20,15,.08)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${(pct / 100) * c} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          placeContent: "center",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: size * 0.24, fontWeight: 700, letterSpacing: "-0.5px", lineHeight: 1 }}>
          {pct}
        </div>
        {label && <div className="tiny" style={{ color: "var(--faint)", marginTop: 1 }}>{label}</div>}
      </div>
    </div>
  );
}

/** Vertical bar chart built from plain divs. */
export function Bars({
  values,
  labels,
  max,
  color = "#17140f",
  highlight,
}: {
  values: number[];
  labels?: string[];
  max?: number;
  color?: string;
  highlight?: number;
}) {
  const top = max ?? Math.max(...values, 1);
  return (
    <div>
      <div className="bars" style={{ height: 116 }}>
        {values.map((v, i) => (
          <div
            key={i}
            title={`${labels?.[i] ?? i}: ${v}`}
            style={{
              height: `${Math.max(4, (v / top) * 100)}%`,
              background:
                highlight === i
                  ? "linear-gradient(180deg,#e06b3c,#bd4f26)"
                  : `linear-gradient(180deg, ${color}cc, ${color})`,
              opacity: highlight != null && highlight !== i ? 0.55 : 1,
            }}
          />
        ))}
      </div>
      {labels && (
        <div className="row" style={{ marginTop: 6, gap: 6 }}>
          {labels.map((l, i) => (
            <span key={i} className="tiny faint" style={{ flex: 1, textAlign: "center" }}>
              {l}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Horizontal stacked bar used for status distributions. */
export function StackedBar({
  segments,
}: {
  segments: { label: string; value: number; color: string }[];
}) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  return (
    <div>
      <div style={{ display: "flex", height: 8, borderRadius: 100, overflow: "hidden", background: "rgba(23,20,15,.08)" }}>
        {segments.map((s) => (
          <div key={s.label} style={{ width: `${(s.value / total) * 100}%`, background: s.color }} title={`${s.label}: ${s.value}`} />
        ))}
      </div>
      <div className="legend" style={{ marginTop: 9 }}>
        {segments.map((s) => (
          <span key={s.label}>
            <i style={{ background: s.color }} />
            {s.label} <b style={{ color: "var(--ink-2)" }}>{s.value}</b>
          </span>
        ))}
      </div>
    </div>
  );
}
