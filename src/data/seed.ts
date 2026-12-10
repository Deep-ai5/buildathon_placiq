/**
 * Synthetic seed data for the public demo.
 *
 * Every person, company, score and quote in this file is fictional. It exists
 * only so the interface has something coherent to render. Nothing here is
 * derived from a real customer, a real resume, or the production system.
 */

export type DNAScores = {
  problem: number;
  code: number;
  systems: number;
  communication: number;
  ownership: number;
};

export type EvidenceItem = {
  id: string;
  kind: "strength" | "gap" | "claim";
  title: string;
  detail: string;
  quote?: string;
  verified: boolean;
  source: "resume" | "assessment" | "project" | "self-reported";
};

export type Candidate = {
  id: string;
  name: string;
  initials: string;
  hue: number;
  role: string;
  years: number;
  location: string;
  email: string;
  ats: number;
  dna: DNAScores;
  skills: string[];
  status: "Shortlisted" | "In review" | "New" | "Rejected" | "Offered";
  appliedTo: string;
  updated: string;
  education: string;
  evidence: EvidenceItem[];
  headline: string;
};

export type BatchItem = {
  id: string;
  name: string;
  kind: "pdf" | "docx" | "zip";
  score: number;
  status: "succeeded" | "failed" | "duplicate";
};

export type Batch = {
  id: string;
  name: string;
  role: string;
  mode: "Fast" | "Balanced" | "Deep";
  total: number;
  processed: number;
  failed: number;
  status: "running" | "completed" | "queued" | "draft";
  createdAt: string;
  credits: number;
  jd: string;
  avg: number;
  candidates: string[];
};

export type JD = {
  id: string;
  title: string;
  team: string;
  seniority: string;
  location: string;
  must: string[];
  nice: string[];
  open: number;
  matched: number;
};

export type Room = {
  id: string;
  name: string;
  role: string;
  invited: number;
  attempted: number;
  avg: number;
  duration: number;
  status: "live" | "scheduled" | "closed";
  starts: string;
};

export type LedgerEntry = {
  id: string;
  ts: string;
  kind: "reserve" | "settle" | "release" | "topup";
  label: string;
  credits: number;
  balance: number;
};

export type Course = {
  id: string;
  title: string;
  track: string;
  modules: number;
  done: number;
  hours: number;
  level: "Core" | "Applied" | "Advanced";
};

export const ORG = {
  name: "Northwind Institute",
  plan: "Enterprise",
  seats: 24,
  credits: 18420,
  owner: "Ava Sharma",
  role: "Placement cell",
  email: "ava@northwind.demo",
};

export const CANDIDATES: Candidate[] = [
  {
    id: "c-01",
    name: "Priya Raghavan",
    initials: "PR",
    hue: 212,
    role: "Senior Backend Engineer",
    years: 7,
    location: "Bengaluru, IN",
    email: "priya.r@example.dev",
    ats: 92,
    dna: { problem: 88, code: 91, systems: 84, communication: 79, ownership: 86 },
    skills: ["Python", "PostgreSQL", "FastAPI", "Kubernetes", "Event-driven"],
    status: "Shortlisted",
    appliedTo: "Senior Backend Engineer",
    updated: "2h ago",
    education: "B.Tech, Computer Science",
    headline: "Payments infrastructure at scale, tested end to end",
    evidence: [
      {
        id: "e-101",
        kind: "strength",
        title: "Owned a high-throughput payments path",
        detail:
          "Designed an idempotent settlement pipeline and reduced duplicate charges to zero across a migration.",
        quote:
          "Led the redesign of the settlement service, cutting duplicate charge incidents from 40/month to zero.",
        verified: true,
        source: "resume",
      },
      {
        id: "e-102",
        kind: "strength",
        title: "Strong database reasoning",
        detail:
          "Assessment places them in the top decile for query planning and transaction isolation.",
        verified: true,
        source: "assessment",
      },
      {
        id: "e-103",
        kind: "gap",
        title: "Limited frontend depth",
        detail:
          "Resume shows backend-only ownership; no evidence of product surface work.",
        verified: false,
        source: "resume",
      },
    ],
  },
  {
    id: "c-02",
    name: "Marcus Whitfield",
    initials: "MW",
    hue: 158,
    role: "Staff Platform Engineer",
    years: 10,
    location: "Austin, US",
    email: "m.whitfield@example.dev",
    ats: 89,
    dna: { problem: 91, code: 82, systems: 94, communication: 84, ownership: 90 },
    skills: ["Go", "Terraform", "AWS", "Observability", "gRPC"],
    status: "In review",
    appliedTo: "Platform Engineer",
    updated: "5h ago",
    education: "B.S., Software Engineering",
    headline: "Builds the rails other teams run on",
    evidence: [
      {
        id: "e-201",
        kind: "strength",
        title: "Cut infrastructure cost with a measured migration",
        detail: "Moved 60 services to a managed runtime with a staged rollout.",
        quote:
          "Migrated 60 services to managed containers, reducing monthly compute spend by 38% with no customer-visible downtime.",
        verified: true,
        source: "resume",
      },
      {
        id: "e-202",
        kind: "claim",
        title: "Mentoring claim needs corroboration",
        detail:
          "Claims to have mentored 12 engineers; no reference or artefact attached yet.",
        verified: false,
        source: "self-reported",
      },
    ],
  },
  {
    id: "c-03",
    name: "Sofia Almeida",
    initials: "SA",
    hue: 268,
    role: "Data Engineer",
    years: 6,
    location: "Lisbon, PT",
    email: "sofia.a@example.dev",
    ats: 87,
    dna: { problem: 84, code: 87, systems: 81, communication: 88, ownership: 79 },
    skills: ["dbt", "Snowflake", "Python", "Airflow", "Data modelling"],
    status: "Shortlisted",
    appliedTo: "Data Engineer",
    updated: "1d ago",
    education: "M.Sc., Data Science",
    headline: "Turns ambiguous reporting into dependable models",
    evidence: [
      {
        id: "e-301",
        kind: "strength",
        title: "Rebuilt a reporting layer with clear ownership",
        detail: "Replaced ad-hoc SQL with versioned, tested data models.",
        quote:
          "Introduced dbt models and tests for 140+ datasets, reducing broken dashboards by 70%.",
        verified: true,
        source: "resume",
      },
      {
        id: "e-302",
        kind: "strength",
        title: "Clear written communication",
        detail: "Assessment essay scored high on structure and precision.",
        verified: true,
        source: "assessment",
      },
    ],
  },
  {
    id: "c-04",
    name: "Daniel Okafor",
    initials: "DO",
    hue: 32,
    role: "Full-stack Engineer",
    years: 5,
    location: "Lagos, NG",
    email: "d.okafor@example.dev",
    ats: 84,
    dna: { problem: 80, code: 85, systems: 74, communication: 76, ownership: 83 },
    skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "Testing"],
    status: "New",
    appliedTo: "Product Engineer",
    updated: "1d ago",
    education: "B.Sc., Information Systems",
    headline: "Ships product surface end to end",
    evidence: [
      {
        id: "e-401",
        kind: "strength",
        title: "End-to-end feature ownership",
        detail: "Designed, built and instrumented a customer onboarding flow.",
        quote:
          "Built the onboarding flow across API and UI, lifting activation by 22% in two quarters.",
        verified: true,
        source: "resume",
      },
    ],
  },
  {
    id: "c-05",
    name: "Hana Kobayashi",
    initials: "HK",
    hue: 340,
    role: "Machine Learning Engineer",
    years: 6,
    location: "Tokyo, JP",
    email: "h.kobayashi@example.dev",
    ats: 90,
    dna: { problem: 92, code: 86, systems: 80, communication: 75, ownership: 84 },
    skills: ["PyTorch", "MLOps", "Python", "Vector search", "Evaluation"],
    status: "Shortlisted",
    appliedTo: "ML Engineer",
    updated: "2d ago",
    education: "M.Eng., Applied Mathematics",
    headline: "Treats evaluation as a product, not an afterthought",
    evidence: [
      {
        id: "e-501",
        kind: "strength",
        title: "Built an evaluation harness before the model",
        detail: "Defined offline metrics and shipped with a regression suite.",
        quote:
          "Introduced a labelled evaluation suite covering 9 task families before shipping the first model.",
        verified: true,
        source: "resume",
      },
      {
        id: "e-502",
        kind: "gap",
        title: "No production on-call evidence",
        detail: "Experience is research-heavy; no paging or incident ownership listed.",
        verified: false,
        source: "resume",
      },
    ],
  },
  {
    id: "c-06",
    name: "Elena Petrova",
    initials: "EP",
    hue: 190,
    role: "Frontend Engineer",
    years: 4,
    location: "Berlin, DE",
    email: "e.petrova@example.dev",
    ats: 83,
    dna: { problem: 76, code: 84, systems: 68, communication: 82, ownership: 78 },
    skills: ["React", "TypeScript", "Accessibility", "Design systems", "CSS"],
    status: "In review",
    appliedTo: "Frontend Engineer",
    updated: "2d ago",
    education: "B.A., Interaction Design",
    headline: "Accessibility and design systems in equal measure",
    evidence: [
      {
        id: "e-601",
        kind: "strength",
        title: "Design system adoption",
        detail: "Led a component library rollout across four product teams.",
        quote:
          "Consolidated 3 overlapping component libraries into one system adopted by 4 teams.",
        verified: true,
        source: "resume",
      },
    ],
  },
  {
    id: "c-07",
    name: "Arjun Mehta",
    initials: "AM",
    hue: 96,
    role: "Backend Engineer",
    years: 3,
    location: "Pune, IN",
    email: "arjun.m@example.dev",
    ats: 78,
    dna: { problem: 82, code: 79, systems: 66, communication: 71, ownership: 74 },
    skills: ["Java", "Spring Boot", "MySQL", "Kafka", "REST"],
    status: "New",
    appliedTo: "Backend Engineer",
    updated: "3d ago",
    education: "B.Tech, IT",
    headline: "Steady backend contributor with room to grow",
    evidence: [
      {
        id: "e-701",
        kind: "strength",
        title: "Comfortable with async messaging",
        detail: "Built consumer services on Kafka with retry handling.",
        quote:
          "Implemented idempotent Kafka consumers handling ~2M events per day.",
        verified: true,
        source: "resume",
      },
      {
        id: "e-702",
        kind: "gap",
        title: "Limited system design exposure",
        detail: "Mostly feature-level work; no architecture decisions listed.",
        verified: false,
        source: "resume",
      },
    ],
  },
  {
    id: "c-08",
    name: "Grace Nkemelu",
    initials: "GN",
    hue: 8,
    role: "QA Automation Engineer",
    years: 5,
    location: "Nairobi, KE",
    email: "grace.n@example.dev",
    ats: 81,
    dna: { problem: 77, code: 80, systems: 72, communication: 85, ownership: 81 },
    skills: ["Playwright", "Python", "CI/CD", "Contract testing", "Test design"],
    status: "In review",
    appliedTo: "QA Engineer",
    updated: "3d ago",
    education: "B.Sc., Computer Science",
    headline: "Makes regressions expensive to introduce",
    evidence: [
      {
        id: "e-801",
        kind: "strength",
        title: "Contract tests across service boundaries",
        detail: "Introduced consumer-driven contracts to catch drift early.",
        quote:
          "Added consumer-driven contract tests across 11 services, eliminating weekly integration breakages.",
        verified: true,
        source: "resume",
      },
    ],
  },
  {
    id: "c-09",
    name: "Tomás Rivera",
    initials: "TR",
    hue: 46,
    role: "DevOps Engineer",
    years: 8,
    location: "Mexico City, MX",
    email: "t.rivera@example.dev",
    ats: 86,
    dna: { problem: 83, code: 78, systems: 89, communication: 74, ownership: 88 },
    skills: ["Kubernetes", "Terraform", "Helm", "Linux", "Incident response"],
    status: "Offered",
    appliedTo: "Platform Engineer",
    updated: "4d ago",
    education: "B.Eng., Computer Engineering",
    headline: "Calm in the incident channel",
    evidence: [
      {
        id: "e-901",
        kind: "strength",
        title: "Reduced alert noise with real ownership",
        detail: "Rewrote alerting around symptoms instead of causes.",
        quote:
          "Reworked alert routing across 4 clusters, cutting pager volume by 61% without missing a Sev-1.",
        verified: true,
        source: "resume",
      },
    ],
  },
  {
    id: "c-10",
    name: "Aisha Bakr",
    initials: "AB",
    hue: 300,
    role: "Product Engineer",
    years: 4,
    location: "Dubai, AE",
    email: "aisha.b@example.dev",
    ats: 88,
    dna: { problem: 86, code: 82, systems: 75, communication: 90, ownership: 85 },
    skills: ["React", "Node.js", "Product analytics", "A/B testing", "SQL"],
    status: "Shortlisted",
    appliedTo: "Product Engineer",
    updated: "4d ago",
    education: "B.Sc., Business & Computing",
    headline: "Ships and then measures",
    evidence: [
      {
        id: "e-1101",
        kind: "strength",
        title: "Feature work tied to a metric",
        detail: "Every shipped feature carried an experiment and a readout.",
        quote:
          "Ran 14 A/B tests over a year; 9 shipped, contributing to a 15% lift in weekly retention.",
        verified: true,
        source: "resume",
      },
    ],
  },
  {
    id: "c-11",
    name: "Liam O'Connor",
    initials: "LO",
    hue: 122,
    role: "Security Engineer",
    years: 9,
    location: "Dublin, IE",
    email: "liam.oc@example.dev",
    ats: 85,
    dna: { problem: 88, code: 76, systems: 91, communication: 80, ownership: 87 },
    skills: ["AppSec", "Threat modelling", "AuthN/AuthZ", "Python", "Cloud"],
    status: "In review",
    appliedTo: "Security Engineer",
    updated: "5d ago",
    education: "M.Sc., Cybersecurity",
    headline: "Threat models that engineers actually use",
    evidence: [
      {
        id: "e-1201",
        kind: "strength",
        title: "Tenant isolation review",
        detail: "Led a cross-tenant access review and closed systematic gaps.",
        quote:
          "Ran a tenancy review across 30 services and closed 23 authorization gaps before external audit.",
        verified: true,
        source: "resume",
      },
    ],
  },
  {
    id: "c-12",
    name: "Nadia Farouk",
    initials: "NF",
    hue: 172,
    role: "Engineering Manager",
    years: 11,
    location: "Amsterdam, NL",
    email: "n.farouk@example.dev",
    ats: 82,
    dna: { problem: 79, code: 65, systems: 82, communication: 93, ownership: 91 },
    skills: ["Team scaling", "Delivery", "Coaching", "Roadmapping", "Hiring"],
    status: "New",
    appliedTo: "Engineering Manager",
    updated: "6d ago",
    education: "B.Sc., Computer Science",
    headline: "Grows teams faster than she grows headcount",
    evidence: [
      {
        id: "e-1301",
        kind: "strength",
        title: "Promotion pipeline evidence",
        detail: "Documented outcomes rather than activity for team growth.",
        quote:
          "Six engineers promoted across two cycles with a documented rubric and mentoring plan.",
        verified: true,
        source: "resume",
      },
      {
        id: "e-1302",
        kind: "gap",
        title: "Hands-on depth is stale",
        detail: "No recent production code ownership in the last three years.",
        verified: false,
        source: "resume",
      },
    ],
  },
];

export const BATCHES: Batch[] = [
  {
    id: "b-1042",
    name: "Backend Engineer — November intake",
    role: "Senior Backend Engineer",
    mode: "Balanced",
    total: 240,
    processed: 240,
    failed: 3,
    status: "completed",
    createdAt: "Nov 24",
    credits: 240,
    jd: "jd-01",
    avg: 79,
    candidates: ["c-01", "c-07", "c-09", "c-02", "c-11"],
  },
  {
    id: "b-1041",
    name: "Data team — campus drive",
    role: "Data Engineer",
    mode: "Fast",
    total: 512,
    processed: 512,
    failed: 11,
    status: "completed",
    createdAt: "Nov 21",
    credits: 512,
    jd: "jd-02",
    avg: 71,
    candidates: ["c-03", "c-05", "c-08"],
  },
  {
    id: "b-1043",
    name: "Product engineers — referrals",
    role: "Product Engineer",
    mode: "Deep",
    total: 96,
    processed: 61,
    failed: 0,
    status: "running",
    createdAt: "Today",
    credits: 96,
    jd: "jd-03",
    avg: 82,
    candidates: ["c-04", "c-10", "c-06"],
  },
];

export const JDS: JD[] = [
  {
    id: "jd-01",
    title: "Senior Backend Engineer",
    team: "Payments",
    seniority: "Senior",
    location: "Bengaluru / Remote",
    must: ["Python", "PostgreSQL", "Distributed systems", "API design"],
    nice: ["Kubernetes", "Event-driven architecture", "Payments domain"],
    open: 3,
    matched: 47,
  },
  {
    id: "jd-02",
    title: "Data Engineer",
    team: "Analytics",
    seniority: "Mid–Senior",
    location: "Lisbon / Hybrid",
    must: ["SQL", "Python", "Data modelling", "Orchestration"],
    nice: ["dbt", "Snowflake", "Streaming"],
    open: 2,
    matched: 31,
  },
  {
    id: "jd-03",
    title: "Product Engineer",
    team: "Growth",
    seniority: "Mid",
    location: "Remote (EU)",
    must: ["TypeScript", "React", "Node.js", "Product sense"],
    nice: ["Experimentation", "Design systems", "SQL"],
    open: 2,
    matched: 64,
  },
];

export const ROOMS: Room[] = [
  {
    id: "r-01",
    name: "Backend screen — round 1",
    role: "Senior Backend Engineer",
    invited: 24,
    attempted: 19,
    avg: 74,
    duration: 45,
    status: "live",
    starts: "Open now",
  },
  {
    id: "r-02",
    name: "Data take-home review",
    role: "Data Engineer",
    invited: 18,
    attempted: 18,
    avg: 68,
    duration: 60,
    status: "closed",
    starts: "Closed Nov 26",
  },
  {
    id: "r-03",
    name: "Product engineer live pair",
    role: "Product Engineer",
    invited: 12,
    attempted: 0,
    avg: 0,
    duration: 50,
    status: "scheduled",
    starts: "Dec 2, 10:00",
  },
];

export const LEDGER: LedgerEntry[] = [
  { id: "l-901", ts: "Today, 11:42", kind: "settle", label: "Batch b-1043 · 61 resumes settled", credits: -61, balance: 18420 },
  { id: "l-900", ts: "Today, 11:41", kind: "release", label: "Batch b-1043 · unused reservation released", credits: 35, balance: 18481 },
  { id: "l-899", ts: "Today, 11:40", kind: "reserve", label: "Batch b-1043 · 96 resumes reserved", credits: -96, balance: 18446 },
  { id: "l-898", ts: "Yesterday, 16:08", kind: "settle", label: "Batch b-1042 · 237 resumes settled", credits: -237, balance: 18542 },
  { id: "l-897", ts: "Yesterday, 16:07", kind: "release", label: "Batch b-1042 · 3 failures released", credits: 3, balance: 18779 },
  { id: "l-896", ts: "Nov 26, 09:12", kind: "topup", label: "Monthly plan allowance", credits: 20000, balance: 18776 },
];

export const COURSES: Course[] = [
  { id: "k-1", title: "Distributed systems foundations", track: "Backend", modules: 12, done: 9, hours: 14, level: "Core" },
  { id: "k-2", title: "Query planning & indexes", track: "Databases", modules: 8, done: 8, hours: 7, level: "Applied" },
  { id: "k-3", title: "System design interview lab", track: "Interview", modules: 10, done: 4, hours: 11, level: "Advanced" },
  { id: "k-4", title: "Writing for engineers", track: "Communication", modules: 6, done: 2, hours: 4, level: "Core" },
];

export const ASSESSMENT = {
  title: "Backend fundamentals — screening set",
  minutes: 12,
  questions: [
    {
      id: "q1",
      prompt:
        "A service must charge a card exactly once even when the client retries after a timeout. Which approach is most reliable?",
      options: [
        "Retry the charge and rely on the customer to dispute duplicates",
        "Use a client-generated idempotency key persisted with the charge",
        "Add a sleep before retrying to reduce the chance of a duplicate",
        "Store the amount in a cache and skip subsequent requests",
      ],
      answer: 1,
    },
    {
      id: "q2",
      prompt:
        "Two transactions update the same row and one blocks forever. What is the most likely cause?",
      options: [
        "A missing index on an unrelated table",
        "A read committed isolation level",
        "Lock acquisition in inconsistent order between the two transactions",
        "The table has too many columns",
      ],
      answer: 2,
    },
    {
      id: "q3",
      prompt:
        "A background job is retried automatically. Which property prevents double side effects?",
      options: [
        "Idempotency",
        "Low latency",
        "Compression",
        "Verbose logging",
      ],
      answer: 0,
    },
    {
      id: "q4",
      prompt:
        "Your API's p99 latency doubles after a deploy, but the p50 is unchanged. What should you inspect first?",
      options: [
        "The CSS bundle size",
        "Lock contention and queue depth on the hot path",
        "The colour contrast of the status page",
        "The number of open pull requests",
      ],
      answer: 1,
    },
    {
      id: "q5",
      prompt:
        "Which statement about tenant isolation is strongest?",
      options: [
        "Filter by tenant id in the frontend",
        "Trust a tenant header supplied by the client",
        "Enforce tenant ownership in the database queries and policies",
        "Log the tenant id for later debugging",
      ],
      answer: 2,
    },
  ],
};

export const DNA_LABELS: { key: keyof DNAScores; label: string; short: string }[] = [
  { key: "problem", label: "Problem solving", short: "Problem" },
  { key: "code", label: "Code quality", short: "Code" },
  { key: "systems", label: "System design", short: "Systems" },
  { key: "communication", label: "Communication", short: "Comms" },
  { key: "ownership", label: "Ownership", short: "Ownership" },
];

export function candidateById(id: string): Candidate | undefined {
  return CANDIDATES.find((c) => c.id === id);
}

export function jdById(id: string): JD | undefined {
  return JDS.find((j) => j.id === id);
}
