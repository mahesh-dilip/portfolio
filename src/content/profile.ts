// Single source of truth for site content + AI chat knowledge base.
// Metrics are quoted from Mahesh's CV — do not inflate.

export const profile = {
  name: "Mahesh Dilip",
  role: "Founding AI Engineer",
  tagline: "I build production multi-agent LLM systems.",
  location: "London, UK",
  email: "mahesh.dilip.96@gmail.com",
  links: {
    github: "https://github.com/mahesh-dilip",
    linkedin: "https://linkedin.com/in/maheshdilip",
    email: "mailto:mahesh.dilip.96@gmail.com",
  },
  intro:
    "Founding AI Engineer with 4+ years building production cloud/ML systems and multi-agent LLM platforms. I took RevGeni from proof-of-concept to a production multi-tenant SaaS in six months as the sole builder — designing the agents, the streaming RAG pipeline, and the contract-first API underneath. Before that, 3.5 years at Deloitte engineering data & ML platforms, and an MBA (Distinction, top 5%) from ESCP Paris.",
};

export const revgeni = {
  name: "RevGeni",
  position: "Founding AI Engineer",
  period: "Nov 2025 – Present",
  oneLiner:
    "An AI-enabled CRM that finds your leads, runs your social campaigns, and sits in on your calls — built end to end as engineer #1.",
  what: [
    "Finds and qualifies leads for you",
    "Creates and manages social-media campaigns",
    "Joins your calls, tracks meetings, and summarizes them",
  ],
  headline:
    "Took RevGeni from POC to production multi-tenant SaaS in 6 months as the lead — and sole — engineer.",
  stats: [
    { value: "~525K", label: "lines of code" },
    { value: "~70%", label: "of all commits" },
    { value: "240+", label: "API routes" },
    { value: "5", label: "specialized AI agents" },
    { value: "1,200+", label: "test suites" },
    { value: "5", label: "person company (engineer #1)" },
  ],
  highlights: [
    {
      title: "5-agent system",
      body: "Designed a 5-agent system (content, sales, ABM, strategy, CRM) on Mastra + AG-UI + CopilotKit, with shared persistent memory and Zod-typed two-way state sync between the agents and the React UI.",
    },
    {
      title: "Streaming RAG pipeline",
      body: "Built a production RAG pipeline — Exa web search + Cohere rerank v4.0-fast + Claude Sonnet 4.5 synthesis with streaming citations — powering strategic market analysis (SWOT, TAM/SAM, competitor intel) and a long-form article generator with native PDF.",
    },
    {
      title: "Contract-first API",
      body: "Designed a contract-first architecture (oRPC + OpenAPI) as a single source of truth across 240+ routes — generating TypeScript clients, runtime validators, and OpenAPI 3 specs from one Zod schema set, with deterministic-output checks in CI.",
    },
    {
      title: "Custom streaming protocol",
      body: "Engineered a custom NDJSON streaming protocol with contract-aware stream routes and Zod partial/final-object inference — enabling per-post incremental regeneration and live progress for long-running agent runs.",
    },
    {
      title: "Architecture-fitness gates",
      body: "Wrote ~50 architecture-fitness scripts enforced as CI quality gates: module-boundary checks, dependency-cruiser baselines with ratchet, CodeScene complexity gates, and breaking-change diffs against the published OpenAPI.",
    },
    {
      title: "Agent-grade observability",
      body: "Shipped observability with Langfuse (OpenTelemetry) across every AI SDK call; instrumented Sentry, PostHog session recording, and Flagsmith feature flags for safe rollout.",
    },
    {
      title: "iCRM from scratch",
      body: "Built the iCRM module from scratch — ~68 backend services spanning deals, a pipeline-automation engine, email sync, sequences, custom fields, and a fuzzy-matching CSV import wizard with deduplication.",
    },
    {
      title: "Multi-tenant + integrations",
      body: "Multi-tenant org isolation on Clerk enforced at every route; Nango OAuth across Salesforce, HubSpot, Gmail, LinkedIn, Facebook, and Instagram; Autumn credit-based billing; and Deepgram voice input across the platform.",
    },
  ],
  stack: [
    "Mastra", "AG-UI", "CopilotKit", "Vercel AI SDK", "Claude Sonnet/Haiku 4.5",
    "Gemini 3.0", "Exa", "Cohere rerank", "oRPC", "OpenAPI", "Zod",
    "Next.js 15", "React 19", "Clerk", "Langfuse", "Nango", "Supabase",
  ],
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  body: string;
  tags: string[];
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "ideaforge",
    name: "IdeaForge",
    tagline: "Multi-agent startup-idea analysis engine",
    body: "Seven specialized Gemini agents behind a parallel orchestrator with a quality-scoring + retry loop — turning a raw idea into a structured analysis (first principles, market, product, tech, financials, GTM) with type-safe JSON orchestration.",
    tags: ["Multi-agent", "Gemini", "Orchestration"],
    repo: "https://github.com/mahesh-dilip/ideaforgev1",
  },
  {
    slug: "outfit-ai",
    name: "OutfitAI",
    tagline: "AI stylist over your own wardrobe",
    body: "A multimodal RAG pipeline: photographed clothes are embedded with Vertex AI into a FAISS vector index, and Gemini composes weather- and occasion-aware outfits using only items you own — natural-language querying via a FastAPI backend.",
    tags: ["Multimodal RAG", "Vertex AI", "FAISS"],
    repo: "https://github.com/mahesh-dilip/outfit-ai",
  },
  {
    slug: "guide-tracker",
    name: "Guide Tracker",
    tagline: "Voice & text → structured, followable guides",
    body: "Turns text or audio into checkable step-by-step guides — ElevenLabs transcription + Gemini structuring, with an in-context chatbot, progress tracking, and PDF/Markdown export.",
    tags: ["Speech", "Gemini", "RAG"],
    repo: "https://github.com/mahesh-dilip/guide-tracker-app",
  },
  {
    slug: "omni",
    name: "Omni",
    tagline: "AI inventory & valuation tracker",
    body: "Photograph an item — Gemini vision identifies it and a search-grounded appraisal estimates its value, tracked over time with charts via a Firestore listener-based background re-valuation loop.",
    tags: ["Vision", "Gemini", "Valuation"],
    repo: "https://github.com/mahesh-dilip/omni",
  },
  {
    slug: "carbuyinghelper",
    name: "CarMind",
    tagline: "AI UK car-buying advisor",
    body: "A Claude tool-calling agent that grounds affordability advice in hand-written UK tax/NI budget and insurance models, Exa research, and live listing data — not generic prompting.",
    tags: ["Tool-calling", "Claude", "Domain models"],
    repo: "https://github.com/mahesh-dilip/CarBuyingHelper",
  },
  {
    slug: "revgeni-crm",
    name: "RevGeni CRM (study build)",
    tagline: "AI lead-discovery CRM",
    body: "A multi-tenant CRM with AI lead discovery via Exa neural search and Claude-generated email sequences, with a Kanban pipeline, row-level tenant isolation, and a live demo.",
    tags: ["Full-stack", "Exa", "Claude"],
    repo: "https://github.com/mahesh-dilip/RevGeniCRMProject",
    demo: "https://revgenieproject.vercel.app",
  },
];

export const experience = [
  {
    company: "Deloitte",
    role: "Consultant / Business Technology Analyst",
    period: "Jul 2019 – Dec 2022",
    location: "Bengaluru, India",
    summary: "Data & ML platform engineering for global clients.",
    points: [
      "Scaled Dataiku DSS from POC to production MLOps serving 500+ users; drove 400% business expansion.",
      "Modernized legacy HDFS to cloud-native AWS EMR; cut monthly compute 25% and improved pipeline reliability 35% across 10TB+/day workloads.",
      "Built dbt-modeled data marts on Databricks/Redshift powering 200+ dashboards and cutting reconciliation timelines by 80%.",
      "Maintained 99.8% availability across 50+ big-data environments for clinical-trial, claims, and energy clients (1,000+ users).",
    ],
  },
];

export const business = {
  degree: "MBA, International Management",
  school: "ESCP Business School, Paris",
  year: "2024",
  honors: "Distinction (Top 5%) · Merit & Diversity Grant",
  projects: [
    {
      name: "Btomorrow Ventures",
      kind: "Consulting / venture study",
      body: "A study on the emerging beverage sector for Btomorrow Ventures (BAT's venture arm) — a 61-brand statistical analysis and 3 AI-enabled features. The brand-intelligence web app I built for it is live and open-source.",
      link: "https://github.com/mahesh-dilip/btomorrow",
      linkLabel: "See the build",
    },
    {
      name: "Eurogroup Consulting, Paris",
      kind: "Market research",
      body: "A market-research engagement on car subscription — analyzing the shift from ownership to access-based models and the implications for incumbents and new entrants.",
    },
  ],
};

export const earlierEducation = {
  degree: "BTech, Civil Engineering",
  school: "NIT Kozhikode",
  year: "2019",
  note: "First Class",
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "AI / Agents",
    items: [
      "Multi-agent systems (Mastra, AG-UI, CopilotKit)",
      "Vercel AI SDK",
      "Anthropic Claude (Sonnet / Haiku 4.5)",
      "Google Gemini 3.0",
      "RAG — Exa + Cohere rerank, FAISS, Vertex AI",
      "Structured outputs with Zod",
      "Computer vision (Gemini 2.0)",
      "ElevenLabs / Deepgram speech",
    ],
  },
  {
    group: "Platform & Streaming",
    items: [
      "TypeScript (strict)",
      "oRPC + OpenAPI 3, contract testing",
      "NDJSON / SSE / WebSocket streaming",
      "dependency-cruiser, CodeScene gates",
    ],
  },
  {
    group: "Backend & Infra",
    items: [
      "Node.js, Next.js 15, Python, FastAPI",
      "Prisma, PostgreSQL, Redis, Supabase",
      "Clerk multi-tenant, Nango OAuth",
      "Docker, Terraform, Vercel",
    ],
  },
  {
    group: "Observability & Frontend",
    items: [
      "Langfuse, OpenTelemetry, Sentry, PostHog",
      "React 19, TanStack Query/Form, Zustand",
      "Tailwind, shadcn/ui",
    ],
  },
  {
    group: "Data (prior — Deloitte)",
    items: [
      "Databricks, Spark / PySpark, dbt",
      "AWS (EMR, S3, EC2), Azure, GCP",
      "Snowflake, Hadoop, Kafka, Airflow",
    ],
  },
];

export const certifications = [
  "Databricks Certified Data Engineer Associate · 2025",
];
