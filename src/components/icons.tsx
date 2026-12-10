import type { CSSProperties, ReactNode } from "react";

/**
 * Hand-drawn stroke icon set. Deliberately tiny and dependency-free — the
 * public demo ships with no icon package.
 */
const PATHS: Record<string, ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V4m0 0 4 4m-4-4L8 8" />
      <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5" />
      <path d="M16 5.5a3 3 0 0 1 0 5.8M18 14.6c2 .7 3.4 2.3 3.4 4.4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="2.2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 5 6.2v5.4c0 4.2 2.9 7.6 7 8.9 4.1-1.3 7-4.7 7-8.9V6.2L12 3.5Z" />
      <path d="m9.2 12 2 2 3.6-4" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="6.5" rx="1.8" />
      <rect x="3" y="13.5" width="18" height="6.5" rx="1.8" />
      <path d="M7 7.2h.01M7 16.7h.01" />
    </>
  ),
  graduation: (
    <>
      <path d="m3 9 9-4.5L21 9l-9 4.5L3 9Z" />
      <path d="M7 11v4.2c0 1.3 2.2 2.8 5 2.8s5-1.5 5-2.8V11" />
      <path d="M21 9v5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 4.5-9 4.5L3 7.5 12 3Z" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  "arrow-right": <path d="M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5" />,
  "arrow-up-right": <path d="M7 17 17 7m0 0H8m9 0v9" />,
  sparkles: (
    <>
      <path d="M12 3.5 13.6 9 19 10.6 13.6 12.2 12 17.7 10.4 12.2 5 10.6 10.4 9 12 3.5Z" />
      <path d="M18.5 15.5 19.2 18l2.5.7-2.5.7-.7 2.5-.7-2.5-2.5-.7 2.5-.7.7-2.5Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  file: (
    <>
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5L14 3.5Z" />
      <path d="M14 3.5V8.5h5M9 13h6M9 16.5h4" />
    </>
  ),
  "chevron-right": <path d="m9 5 7 7-7 7" />,
  "chevron-down": <path d="m5 9 7 7 7-7" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  zap: <path d="M13 2.5 4.5 13.5H11l-1 8L19.5 10.5H13l1-8Z" />,
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7.5" ry="3" />
      <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
      <path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2.5" />
    </>
  ),
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" />,
  refresh: (
    <>
      <path d="M20 11a8 8 0 1 0-2.3 5.7" />
      <path d="M20 5v6h-6" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v12m0 0 4.5-4.5M12 16l-4.5-4.5" />
      <path d="M4 18.5h16" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  code: <path d="m8.5 8-4.5 4 4.5 4M15.5 8l4.5 4-4.5 4M13.5 5l-3 14" />,
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.5 13.8-1.5 7 5-2.6 5 2.6-1.5-7" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2 2 0 0 1 6 3.5h5v17H6a2 2 0 0 1-2-2v-13Z" />
      <path d="M20 5.5a2 2 0 0 0-2-2h-5v17h5a2 2 0 0 0 2-2v-13Z" />
    </>
  ),
  message: <path d="M4 5.5h16v10.5H9l-5 4v-14.5Z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" />
    </>
  ),
  home: <path d="M4 11 12 4l8 7v8.2a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 19.2V11Z" />,
  chart: <path d="M4 19V5m0 14h16M8 15V9m4 6V6m4 9v-4" />,
  puzzle: (
    <path d="M9 4.5a1.6 1.6 0 0 1 1.6-1.6h.8A1.6 1.6 0 0 1 13 4.5V6h2.4a1.6 1.6 0 0 1 1.6 1.6v2.4h1.5a1.6 1.6 0 0 1 0 3.2H17v3.7a1.6 1.6 0 0 1-1.6 1.6H13v1.5a1.6 1.6 0 0 1-3.2 0V19H7.6A1.6 1.6 0 0 1 6 17.4V13.7H4.5a1.6 1.6 0 0 1 0-3.2H6V6.1A1.6 1.6 0 0 1 7.6 4.5H9V4.5Z" />
  ),
  brain: (
    <>
      <path d="M9.5 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.4A3 3 0 0 0 7 18a3 3 0 0 0 5.5 1V4.9a2.4 2.4 0 0 0-3-0.4Z" />
      <path d="M14.5 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.4A3 3 0 0 1 17 18a3 3 0 0 1-5.5 1" />
    </>
  ),
  memory: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2.2" />
      <path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3" />
    </>
  ),
  note: (
    <>
      <path d="M5 4.5h9.5L19 9v10.5H5V4.5Z" />
      <path d="M14 4.5V9h4.5M8.5 13h7M8.5 16.5h4" />
    </>
  ),
  passport: (
    <>
      <rect x="4.5" y="3.5" width="15" height="17" rx="2.2" />
      <circle cx="12" cy="10" r="2.6" />
      <path d="M8.5 17h7" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10.5v3l11 5V5.5l-11 5Z" />
      <path d="M15 9a3 3 0 0 1 0 6M6.5 14.5v3.5a1.5 1.5 0 0 0 3 0v-2" />
    </>
  ),
  tools: (
    <>
      <path d="m4 20 6.5-6.5M14 4l6 6-2 2-6-6 2-2Z" />
      <path d="m9 5 4 4-2.5 2.5L6.5 7.5 9 5Z" />
      <path d="m13 15 2-2 5 5-2 2-5-5Z" />
    </>
  ),
  gift: (
    <>
      <rect x="3.5" y="8.5" width="17" height="11.5" rx="1.8" />
      <path d="M3.5 12.5h17M12 8.5V20" />
      <path d="M12 8.5S10.5 4 8 4a2 2 0 0 0 0 4.5h4Zm0 0S13.5 4 16 4a2 2 0 0 1 0 4.5h-4Z" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.8l1.9 1.1M17.2 15.1l1.9 1.1M4.9 16.2l1.9-1.1M17.2 8.9l1.9-1.1" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15 9-2 5-4 1 2-5 4-1Z" />
    </>
  ),
  github: (
    <path d="M9 20.5c-4 1.2-4-2-5.5-2.5m11 5v-3.6a3.2 3.2 0 0 0-.9-2.5c3-.3 6-1.5 6-6.5a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.5s-1.1-.3-3.7 1.4a12.6 12.6 0 0 0-6.6 0C4.2 2.8 3.1 3.1 3.1 3.1a4.8 4.8 0 0 0-.1 3.5A5.2 5.2 0 0 0 2.5 10.3c0 5 3 6.2 6 6.5a3.2 3.2 0 0 0-.9 2.5v3.6" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.4 3.8 5.4 3.8 8.5S14.5 18.1 12 20.5c-2.5-2.4-3.8-5.4-3.8-8.5S9.5 5.9 12 3.5Z" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="10.5" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6" />
    </>
  ),
  activity: <path d="M3 12h4l2.5-7 5 14L17 12h4" />,
  sliders: (
    <>
      <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="17" r="2" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.8v.02" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3.5 21 19.5H3L12 3.5Z" />
      <path d="M12 9.5v4M12 16.5v.02" />
    </>
  ),
  filter: <path d="M4 5h16l-6.2 7.2V20l-3.6-1.8v-6L4 5Z" />,
  building: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="1.8" />
      <path d="M9 7.5h2M13 7.5h2M9 11h2M13 11h2M9 14.5h2M13 14.5h2M10.5 20.5v-3h3v3" />
    </>
  ),
  trend: (
    <>
      <path d="m3 16 5.5-6 4 4L21 6" />
      <path d="M21 11V6h-5" />
    </>
  ),
};

export type IconName = keyof typeof PATHS | string;

export function Icon({
  name,
  size = 16,
  className,
  style,
  strokeWidth = 1.7,
}: {
  name: IconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {PATHS[name] ?? PATHS.grid}
    </svg>
  );
}

/** Brand mark: a rounded ink tile with a stylised "P" and a coral dot. */
export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className="brand-mark" aria-hidden="true">
      <rect width="32" height="32" rx="8.5" fill="#17140f" />
      <path d="M10.5 23V9h6.9a4.5 4.5 0 0 1 0 9h-3.6v5h-3.3Z" fill="#fff9ef" />
      <circle cx="22" cy="22.4" r="2" fill="#e06b3c" />
    </svg>
  );
}
