import type { IconName } from "../components/icons";

/** Shared synthetic data for the learner surface. Fictional throughout. */

export type Learner = {
  name: string;
  initials: string;
  role: string;
  targetRole: string;
  college: string;
  year: string;
  hue: number;
  xp: number;
  level: number;
  streak: number;
  best: number;
  freezes: number;
  readiness: number;
  modulesDone: number;
  modulesTotal: number;
};

export const LEARNER: Learner = {
  name: "Priya Raghavan",
  initials: "PR",
  role: "Backend engineer in training",
  targetRole: "Senior Backend Engineer",
  college: "NIT Trichy",
  year: "Final year",
  hue: 18,
  xp: 1240,
  level: 7,
  streak: 9,
  best: 14,
  freezes: 1,
  readiness: 72,
  modulesDone: 23,
  modulesTotal: 36,
};

export type ReadinessAxis = { label: string; value: number; source: string };

export const READINESS: ReadinessAxis[] = [
  { label: "DSA", value: 68, source: "34 practice attempts, last 30 days" },
  { label: "Systems", value: 74, source: "2 modules + 1 design review" },
  { label: "Backend", value: 81, source: "Assessment 88/100, 3 shipped projects" },
  { label: "Communication", value: 63, source: "1 mock interview, feedback recorded" },
  { label: "Resume", value: 78, source: "Structural scan, 4 evidence lines" },
];

export type RoadmapStage = { stage: string; items: { title: string; done: boolean; kind: string }[] };

export const ROADMAP: Record<string, RoadmapStage[]> = {
  "Senior Backend Engineer": [
    {
      stage: "Foundations",
      items: [
        { title: "Complexity and patterns", done: true, kind: "DSA" },
        { title: "HTTP, REST and idempotency", done: true, kind: "Systems" },
        { title: "SQL and query planning", done: true, kind: "Databases" },
      ],
    },
    {
      stage: "Depth",
      items: [
        { title: "Transactions and isolation levels", done: true, kind: "Databases" },
        { title: "Queues, retries and dead letters", done: false, kind: "Systems" },
        { title: "Observability and tracing", done: false, kind: "Systems" },
      ],
    },
    {
      stage: "Interview",
      items: [
        { title: "Design a payments ledger", done: false, kind: "Design" },
        { title: "Debug a latency regression", done: false, kind: "Practical" },
        { title: "Behavioural stories", done: false, kind: "Comms" },
      ],
    },
  ],
  "Data Engineer": [
    {
      stage: "Foundations",
      items: [
        { title: "SQL window functions", done: true, kind: "SQL" },
        { title: "Python data tooling", done: true, kind: "Python" },
        { title: "Batch vs streaming", done: false, kind: "Systems" },
      ],
    },
  ],
};

export type Repo = {
  name: string;
  stack: string;
  commits: number;
  verified: boolean;
  note: string;
  strength: string;
};

export const REPOS: Repo[] = [
  { name: "settlement-service", stack: "Python · Postgres", commits: 214, verified: true, note: "Idempotent charge API with contract tests", strength: "Systems" },
  { name: "ledger-reconcile", stack: "Python · Airflow", commits: 96, verified: true, note: "2M events/day reconciliation with replay", strength: "Data" },
  { name: "query-lab", stack: "Postgres · SQL", commits: 41, verified: false, note: "Benchmarks for composite indexes", strength: "Databases" },
  { name: "portfolio-site", stack: "React · Vite", commits: 27, verified: false, note: "This site. No evidence claimed.", strength: "Frontend" },
];

export type MemoryEvent = { when: string; kind: string; text: string; source: string };

export const MEMORY: MemoryEvent[] = [
  { when: "2 days ago", kind: "weak spot", text: "Struggled with lock ordering in two transactions.", source: "DSA practice" },
  { when: "4 days ago", kind: "goal", text: "Targeting backend roles at product companies, Bengaluru or remote.", source: "Onboarding" },
  { when: "1 week ago", kind: "evidence", text: "Shipped settlement service; 60 internal clients on the idempotent API.", source: "GitHub" },
  { when: "2 weeks ago", kind: "preference", text: "Prefers explanations before code. Asked to avoid full solutions.", source: "Copilot" },
  { when: "3 weeks ago", kind: "weak spot", text: "Slow on graph traversal; 2 of 5 attempts timed out.", source: "DSA practice" },
  { when: "1 month ago", kind: "milestone", text: "Completed Databases track, 8 of 8 modules.", source: "Modules" },
];

export type CodingProblem = {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  status: "solved" | "attempted" | "todo";
  acceptance: number;
};

export const CODING: CodingProblem[] = [
  { id: "c1", title: "LRU cache", difficulty: "Medium", topic: "Design", status: "solved", acceptance: 52 },
  { id: "c2", title: "Course schedule II", difficulty: "Medium", topic: "Graphs", status: "solved", acceptance: 49 },
  { id: "c3", title: "Merge k sorted lists", difficulty: "Hard", topic: "Heaps", status: "attempted", acceptance: 47 },
  { id: "c4", title: "Idempotency key middleware", difficulty: "Medium", topic: "Backend", status: "todo", acceptance: 61 },
  { id: "c5", title: "Rate limiter (token bucket)", difficulty: "Medium", topic: "Backend", status: "todo", acceptance: 58 },
  { id: "c6", title: "Serialize a binary tree", difficulty: "Hard", topic: "Trees", status: "attempted", acceptance: 55 },
];

export type Company = {
  id: string;
  name: string;
  tier: string;
  difficulty: string;
  focus: string[];
  process: string;
  hiring: boolean;
};

export const COMPANIES: Company[] = [
  { id: "google", name: "Google", tier: "Tier 1 product", difficulty: "Hard", focus: ["Graphs", "Dynamic programming", "System design"], process: "OA → 2 technical → 1 design → team match", hiring: true },
  { id: "razorpay", name: "Razorpay", tier: "High-growth fintech", difficulty: "Medium", focus: ["Concurrency", "Transactions", "REST APIs"], process: "Screen → 2 technical → hiring manager", hiring: true },
  { id: "swiggy", name: "Swiggy", tier: "Consumer tech", difficulty: "Medium", focus: ["Caching", "Redis", "Throughput"], process: "Screen → machine coding → design", hiring: true },
  { id: "postman", name: "Postman", tier: "Developer platform", difficulty: "Medium", focus: ["Node internals", "API protocols", "Testing"], process: "Screen → take-home → 2 technical", hiring: false },
];

export type PortfolioItem = { title: string; summary: string; stack: string; link: string; evidence: string };

export const PORTFOLIO: PortfolioItem[] = [
  { title: "Settlement service", summary: "Idempotent charge API that removed duplicate-charge incidents for 60 internal clients.", stack: "Python, Postgres, Redis", link: "settlement.demo", evidence: "3 verified lines" },
  { title: "Ledger reconciliation", summary: "Replays two million events a day and reconciles every mismatch without a human in the loop.", stack: "Python, Airflow", link: "reconcile.demo", evidence: "2 verified lines" },
  { title: "Query lab", summary: "Benchmarks composite indexes across 40 query shapes; documents the wins.", stack: "Postgres", link: "query-lab.demo", evidence: "Self-reported" },
];

export type ProjectTemplate = {
  id: string;
  title: string;
  level: string;
  stack: string;
  steps: { title: string; done: boolean; check: string }[];
};

export const PROJECT_TEMPLATES: ProjectTemplate[] = [
  {
    id: "t1",
    title: "Ship a paginated search API",
    level: "Guided",
    stack: "Python · SQL",
    steps: [
      { title: "Define the resource", done: true, check: "Fields, types and nullability written down" },
      { title: "Add cursor pagination", done: true, check: "No offsets; stable across inserts" },
      { title: "Reject unknown filters", done: true, check: "Explicit error, not a silent ignore" },
      { title: "Make the ordering stable", done: true, check: "Ties broken explicitly" },
      { title: "Load-test 10k rows", done: true, check: "p95 inside the budget on real data" },
      { title: "Publish the contract", done: false, check: "Documented for a client you do not control" },
      { title: "Add per-consumer limits", done: false, check: "One noisy client cannot starve another" },
      { title: "Write the design note", done: false, check: "Trade-offs stated, not hidden" },
    ],
  },
  {
    id: "t2",
    title: "Model a booking system",
    level: "Guided",
    stack: "SQL · Python",
    steps: [
      { title: "Entities and relationships", done: true, check: "One owner per record, no copies" },
      { title: "Constraints that hold", done: true, check: "Double-booking impossible, not unlikely" },
      { title: "Indexes for the real queries", done: true, check: "Both explained by the query plan" },
      { title: "A migration you can undo", done: false, check: "Rollback rehearsed, not assumed" },
      { title: "Seed data and fixtures", done: false, check: "Same result on every machine" },
    ],
  },
  {
    id: "t3",
    title: "Instrument a service with traces",
    level: "Applied",
    stack: "OpenTelemetry",
    steps: [
      { title: "Add spans to handlers", done: true, check: "Trace id on every log line" },
      { title: "Propagate context", done: true, check: "Client and worker share a trace" },
      { title: "Find the slow span", done: true, check: "p99 explained by one dependency" },
      { title: "Add a latency budget", done: true, check: "Alert fires at 250 ms" },
      { title: "Document the dashboard", done: true, check: "Runbook linked from the graph" },
      { title: "Add error budgets", done: true, check: "SLO recorded, not aspirational" },
    ],
  },
];

export type Reward = { title: string; detail: string; earned: boolean; icon: IconName };

export const REWARDS: Reward[] = [
  { title: "9-day streak", detail: "Practise today to keep it alive", earned: true, icon: "activity" },
  { title: "First verified project", detail: "Settlement service, 3 evidence lines", earned: true, icon: "layers" },
  { title: "Assessment pass", detail: "Backend fundamentals, 88/100", earned: true, icon: "award" },
  { title: "Interview ready", detail: "Finish 2 mock interviews", earned: false, icon: "mic" },
  { title: "Portfolio live", detail: "Publish and verify your domain", earned: false, icon: "globe" },
];

export const LEADERBOARD = [
  { rank: 1, name: "Aarav Patel", college: "IIT Bombay", xp: 1460, streak: 14 },
  { rank: 2, name: "Meera Nair", college: "BITS Pilani", xp: 1210, streak: 11 },
  { rank: 3, name: "Kabir Sen", college: "NIT Trichy", xp: 930, streak: 7 },
  { rank: 4, name: "You", college: "NIT Trichy", xp: 1240, streak: 9 },
  { rank: 5, name: "Zoya Khan", college: "DTU", xp: 610, streak: 5 },
  { rank: 6, name: "Ishaan Verma", college: "PES University", xp: 340, streak: 3 },
];
