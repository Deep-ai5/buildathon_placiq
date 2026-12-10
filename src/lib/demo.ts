/**
 * Small helpers that make the demo's buttons do something real.
 *
 * Everything here is client-side: a toast, a text/CSV/JSON download and a
 * clipboard copy. No network calls, no storage.
 */

type Listener = (message: string) => void;

let listeners: Listener[] = [];

export function toast(message: string): void {
  for (const l of listeners) l(message);
}

export function subscribeToast(listener: Listener): () => void {
  listeners = [...listeners, listener];
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

/** Trigger a browser download of generated text. */
export function downloadFile(filename: string, contents: string, type = "text/plain"): void {
  const blob = new Blob([contents], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Copy text, falling back to a legacy selection copy, then a visible toast. */
export async function copyText(text: string, label = "Link copied"): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    toast(label);
    return;
  } catch {
    /* fall through to the legacy path */
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    toast(ok ? label : `Copy is blocked here — ${text}`);
  } catch {
    toast(`Copy is blocked here — ${text}`);
  }
}

export function csv(rows: (string | number)[][]): string {
  return rows
    .map((r) =>
      r
        .map((cell) => {
          const s = String(cell);
          return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        })
        .join(","),
    )
    .join("\n");
}
