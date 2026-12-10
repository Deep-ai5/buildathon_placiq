import type { CSSProperties } from "react";

export function pct(n: number, total: number): string {
  if (!total) return "0%";
  return `${Math.round((n / total) * 100)}%`;
}

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

/** Stable, pleasant colour for an avatar from a hue value. */
export function avatarStyle(hue: number): CSSProperties {
  return {
    background: `linear-gradient(135deg, hsl(${hue} 62% 52%), hsl(${
      (hue + 38) % 360
    } 58% 44%))`,
  };
}

export function scoreTone(score: number): "green" | "amber" | "red" {
  if (score >= 80) return "green";
  if (score >= 65) return "amber";
  return "red";
}

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

export function nowLabel(): string {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
