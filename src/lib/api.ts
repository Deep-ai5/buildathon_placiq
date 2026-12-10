/**
 * Simulated backend for the public demo.
 *
 * Nothing here talks to a network. Every function is a deterministic piece of
 * client-side logic that produces a plausible result instantly (or on a timer)
 * so the interface can be explored end to end.
 */

import { CANDIDATES, type Candidate } from "../data/seed";

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/* ------------------------------------------------------------ batch flow */

export type Stage = { key: string; label: string; detail: string };

export const BATCH_STAGES: Stage[] = [
  { key: "queue", label: "Queued", detail: "Files accepted and waiting for a worker" },
  { key: "extract", label: "Text extraction", detail: "Reading documents and normalising content" },
  { key: "score", label: "Deterministic analysis", detail: "Structured scoring with no model call" },
  { key: "enrich", label: "AI enrichment", detail: "Findings and job-description alignment" },
  { key: "verify", label: "Evidence check", detail: "Quotes verified against the source text" },
  { key: "done", label: "Finalised", detail: "Profiles indexed and ready to review" },
];

export type BatchProgress = {
  processed: number;
  failed: number;
  stageIndex: number;
  done: boolean;
};

/**
 * Walks a batch through the pipeline, reporting progress on a timer.
 * The caller owns the cancel flag.
 */
export async function simulateBatch(
  total: number,
  onTick: (p: BatchProgress) => void,
  isCancelled: () => boolean = () => false,
): Promise<void> {
  const steps = 40;
  const perStep = Math.max(1, Math.ceil(total / steps));
  let processed = 0;
  let failed = 0;

  for (let stageIndex = 1; stageIndex < BATCH_STAGES.length; stageIndex++) {
    const stageTicks = stageIndex === BATCH_STAGES.length - 1 ? 2 : 6;
    for (let t = 0; t < stageTicks; t++) {
      if (isCancelled()) return;
      await sleep(220);
      if (stageIndex >= 2) {
        processed = Math.min(total, processed + perStep);
        if (stageIndex === 4 && Math.random() < 0.25) failed += 1;
      }
      onTick({ processed, failed, stageIndex, done: false });
    }
  }
  if (isCancelled()) return;
  onTick({
    processed: total,
    failed,
    stageIndex: BATCH_STAGES.length - 1,
    done: true,
  });
}

/* ---------------------------------------------------------------- matching */

function fnv1a(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export type MatchRow = {
  candidate: Candidate;
  score: number;
  met: string[];
  partial: string[];
  gap: string[];
};

/**
 * Produces a deterministic, explainable-looking ranking from a job description.
 * The scoring in this demo is a simple keyword-overlap heuristic, deliberately
 * not the production model.
 */
export function matchCandidates(jdText: string): MatchRow[] {
  const lower = jdText.toLowerCase();
  const rows: MatchRow[] = CANDIDATES.map((c) => {
    const met = c.skills.filter((s) => lower.includes(s.toLowerCase()));
    const gap = c.skills.filter((s) => !lower.includes(s.toLowerCase())).slice(0, 2);
    const partial = c.skills
      .filter((s) => !met.includes(s) && !gap.includes(s))
      .slice(0, 1);
    const jitter = fnv1a(c.id + lower) % 14;
    const score = Math.max(
      38,
      Math.min(97, 44 + met.length * 11 + jitter),
    );
    return { candidate: c, score, met, partial, gap };
  });
  return rows.sort((a, b) => b.score - a.score);
}

/* ------------------------------------------------------------ resume scan */

export type ResumeScan = {
  ats: number;
  words: number;
  sections: { label: string; present: boolean }[];
  suggestions: { tone: "good" | "warn" | "info"; text: string }[];
};

const SECTION_HINTS: { label: string; words: string[] }[] = [
  { label: "Contact details", words: ["@", "+", "linkedin", "github"] },
  { label: "Summary", words: ["summary", "profile", "about"] },
  { label: "Experience", words: ["experience", "worked", "engineer", "developer"] },
  { label: "Skills", words: ["skills", "technologies", "stack"] },
  { label: "Education", words: ["education", "degree", "university", "b.tech"] },
  { label: "Projects", words: ["project", "built", "shipped"] },
];

/**
 * Lightweight, transparent heuristic scan. The real product uses a richer
 * analysis pipeline; this demo only needs to show the shape of the feedback.
 */
export function scanResume(text: string): ResumeScan {
  const lower = text.toLowerCase();
  const words = lower.split(/\s+/).filter(Boolean).length;
  const sections = SECTION_HINTS.map((s) => ({
    label: s.label,
    present: s.words.some((w) => lower.includes(w)),
  }));
  const present = sections.filter((s) => s.present).length;
  const hasNumbers = /\d/.test(text);
  const actionVerbs = ["led", "built", "shipped", "reduced", "improved", "designed", "owned"].filter(
    (v) => lower.includes(v),
  ).length;

  const ats = Math.max(
    32,
    Math.min(
      96,
      34 + present * 7 + (hasNumbers ? 8 : 0) + Math.min(12, actionVerbs * 3) + (words > 120 ? 6 : 0),
    ),
  );

  const suggestions: ResumeScan["suggestions"] = [];
  sections.forEach((s) => {
    if (!s.present)
      suggestions.push({ tone: "warn", text: `Add a clear “${s.label}” section so it can be parsed reliably.` });
  });
  if (!hasNumbers)
    suggestions.push({ tone: "warn", text: "Quantify at least a few outcomes — numbers make impact legible." });
  if (actionVerbs < 3)
    suggestions.push({ tone: "info", text: "Start bullets with strong verbs (led, built, reduced) rather than “responsible for”." });
  if (words < 120)
    suggestions.push({ tone: "info", text: "The document is short; add one or two concrete project outcomes." });
  if (suggestions.length === 0)
    suggestions.push({ tone: "good", text: "Structure and signal look solid. Focus next on tailoring to a specific job description." });

  return { ats, words, sections, suggestions };
}

/* -------------------------------------------------------------- assessment */

export function scoreAssessment(answers: Record<string, number>, key: { id: string; answer: number }[]) {
  const correct = key.filter((q) => answers[q.id] === q.answer).length;
  const total = key.length;
  return { correct, total, score: Math.round((correct / total) * 100) };
}

/* ------------------------------------------------------------------- tutor */

const TUTOR_REPLIES: { match: RegExp; text: string }[] = [
  {
    match: /complex|big.?o|time complexity/i,
    text: "Start from the loop structure rather than the code. Count how many times the innermost statement runs as a function of the input size, then keep only the dominant term.\n\nFor example, a single pass is linear; a loop containing a lookup in a hash map is still linear on average, while a nested pass over the same input is quadratic. If you paste your function I'll help you label each line.",
  },
  {
    match: /index|database|query|sql/i,
    text: "Indexes trade write cost and storage for read speed. The useful question is which columns appear in your filter and sort order.\n\nA composite index on (tenant_id, created_at) supports filtering by tenant and ordering by time in one structure. If the query filters on tenant and sorts elsewhere, the index helps less than you'd expect. Run the query plan and compare rows examined before and after.",
  },
  {
    match: /resume|cv|ats/i,
    text: "Recruiters skim for evidence, not adjectives. For each role, aim for one line with: what you owned, what you changed, and the measured result.\n\n“Responsible for the payments service” becomes “Rebuilt the settlement service to be idempotent, removing duplicate charges.” Same work, far more signal.",
  },
  {
    match: /system design|scale|architecture/i,
    text: "Begin with the read/write ratio and the consistency requirement; most design arguments collapse once those are stated.\n\nThen choose the simplest component that satisfies them, and name the bottleneck you expect first. Interviewers reward a clear trade-off over an exhaustive diagram.",
  },
  {
    match: /interview|prepare|study/i,
    text: "Prepare in three loops: fundamentals, applied problems, then communication. The third is the one most candidates skip.\n\nPractise saying your approach out loud before you write code. Being able to explain a trade-off is usually worth more than finishing the last test case.",
  },
];

export function tutorReply(message: string): string {
  const found = TUTOR_REPLIES.find((r) => r.match.test(message));
  if (found) return found.text;
  return "Good question. Break it into the smallest part you can state precisely, then check what you already know about that part.\n\nTell me the constraint you're stuck on — the input size, the error message, or the trade-off you're weighing — and I'll work through it with you step by step.";
}
