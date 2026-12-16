export type ProjectStatus = "Prototype" | "Hackathon Project" | "Academic Project" | "In Development";

/** Shared status-chip styles — used by the Projects grid/modal and the About index. */
export const statusStyles: Record<ProjectStatus, string> = {
  "In Development": "border-amber/40 bg-amber/10 text-amber",
  Prototype: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  "Hackathon Project": "border-violet-400/30 bg-violet-400/10 text-violet-300",
  "Academic Project": "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
};

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  category: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  tech: string[];
  features: string[];
  github?: string; // TODO: add repository URLs when public
  demo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "atlas-ai",
    index: "01",
    title: "ATLAS AI",
    tagline: "Agentic Teamwork Intelligence & Operations Platform",
    status: "In Development",
    category: "Agentic AI · Multi-Agent Systems",
    overview:
      "A multi-agent platform where specialised AI agents collaborate as a team — planning, delegating, executing and reviewing tasks — coordinated through an orchestration layer with shared memory and tool access.",
    problem:
      "Single-LLM assistants hit a ceiling on complex, multi-step operations: they lose context, can't parallelise work, and give no visibility into how a task was actually carried out. Teams need agents that can divide work and coordinate like real collaborators.",
    solution:
      "ATLAS AI decomposes goals into a task graph and assigns them to role-based agents (planner, researcher, builder, critic). An orchestrator routes work, agents share state through a memory layer, and every action is traced so operators can audit decisions end-to-end.",
    architecture: [
      "Orchestrator agent — goal decomposition, task routing, conflict resolution",
      "Role-based worker agents (planner / researcher / builder / critic) with isolated prompts and tools",
      "Shared conversation & vector memory for cross-agent context",
      "Tool layer — web search, code execution, APIs — exposed per-agent via permissioned adapters",
      "Event log for full traceability of every agent decision",
    ],
    tech: ["Python", "LangChain", "LLM Integration", "AI Agents", "FastAPI", "PostgreSQL", "Docker"],
    features: [
      "Goal-to-task-graph decomposition with dependency tracking",
      "Parallel agent execution with result aggregation",
      "Human-in-the-loop checkpoints on critical decisions",
      "Full agent-action audit trail for every run",
    ],
    github: undefined,
    featured: true,
  },
  {
    id: "silent-churn",
    index: "02",
    title: "Silent Churn Detection Agent",
    tagline: "AI-powered customer churn detection & risk analysis for B2B SaaS",
    status: "Prototype",
    category: "Machine Learning · AI Automation",
    overview:
      "An intelligent agent that watches product-usage signals, scores each account for churn risk, and generates a plain-language explanation of why the account is at risk — plus a recommended retention play.",
    problem:
      "B2B SaaS churn is often silent: usage decays weeks before renewal, but dashboards only show lagging revenue numbers. CS teams need to know which accounts are slipping away and why, before it's too late to act.",
    solution:
      "The agent ingests usage events, support tickets and engagement history, engineers behavioural features (adoption slope, feature stickiness, sentiment drift), and scores risk with a supervised model. An LLM layer turns the model's output into an account narrative with next-best actions.",
    architecture: [
      "Feature pipeline — usage events, tickets & engagement → engineered behavioural signals",
      "Gradient-boosted churn classifier with calibrated probability output",
      "LLM explanation layer converting risk scores into account narratives",
      "Automated n8n workflow delivering digest reports to Slack/email",
    ],
    tech: ["Python", "scikit-learn", "Pandas", "LLM Integration", "n8n", "PostgreSQL"],
    features: [
      "Per-account risk scoring with calibrated confidence",
      "Human-readable 'why' explanations for every at-risk account",
      "Automated weekly risk digest via workflow automation",
      "Feature-importance breakdown for model transparency",
    ],
    github: undefined,
    featured: true,
  },
  {
    id: "creatorops",
    index: "03",
    title: "CreatorOps AI",
    tagline: "AI-powered creator operations & campaign management platform",
    status: "Prototype",
    category: "AI Product · Full-Stack",
    overview:
      "An operations platform for content creators that unifies brand-deal pipelines — from inquiry to delivery — with AI handling brief analysis, content drafting, deliverable tracking and reporting.",
    problem:
      "Independent creators juggle brand deals across email, spreadsheets and DMs. Briefs get lost, deadlines slip, and every negotiation, draft and report is rebuilt from scratch — operational overhead eats creative time.",
    solution:
      "CreatorOps AI centralises the deal pipeline and injects AI where it saves real time: parsing inbound briefs into structured campaign objects, drafting content against the brief, tracking deliverables, and auto-generating post-campaign performance reports.",
    architecture: [
      "Deal pipeline — inquiry → negotiation → contract → delivery → report",
      "LLM brief-parser converting free-form briefs into structured campaign data",
      "Content drafting workspace with brand-voice conditioning",
      "Role-based dashboards for creator and manager views",
    ],
    tech: ["React", "Node.js", "Flask", "LLM Integration", "Supabase", "REST APIs"],
    features: [
      "Structured brief ingestion from raw email/DM text",
      "Campaign board with deliverable and deadline tracking",
      "AI content drafting anchored to each brief's requirements",
      "Automated campaign wrap-up reports",
    ],
    github: undefined,
    featured: true,
  },
  {
    id: "local-lead-finder",
    index: "04",
    title: "Local Lead Finder",
    tagline: "Automated lead discovery & qualification workflow",
    status: "Prototype",
    category: "Workflow Automation",
    overview:
      "An end-to-end automation that discovers local businesses, enriches them with public data, qualifies them against an ICP rubric, and routes only sales-ready leads into a CRM — with zero manual steps.",
    problem:
      "Manual prospecting is slow and inconsistent: collect names, check websites, guess fit, copy into a spreadsheet. Most of the effort is spent on businesses that were never a fit in the first place.",
    solution:
      "The workflow scrapes and enriches business data, scores each lead against a configurable ideal-customer-profile rubric, and auto-rejects poor fits. Qualified leads land in the CRM with a full enrichment summary, ready for outreach.",
    architecture: [
      "Discovery stage — business data collection from public sources",
      "Enrichment stage — website & profile data appended to each record",
      "Qualification stage — rule + rubric scoring against the ICP",
      "Routing stage — accepted leads pushed to CRM / sheet with audit log",
    ],
    tech: ["n8n", "Workflow Automation", "Node.js", "REST APIs", "PostgreSQL"],
    features: [
      "Fully unattended end-to-end pipeline",
      "Configurable ICP qualification rubric",
      "Automatic enrichment summaries per lead",
      "Rejection audit log so no lead is silently lost",
    ],
    github: undefined,
  },
  {
    id: "campuscare",
    index: "05",
    title: "CampusCare AI",
    tagline: "AI-powered student wellbeing & counselling support system",
    status: "Academic Project",
    category: "AI for Good · RAG Systems",
    overview:
      "A supportive AI companion for student wellbeing: a RAG-grounded assistant that answers wellbeing questions with verified institutional resources, flags concerning patterns for counselling staff, and never replaces human care.",
    problem:
      "Campus counselling services are understaffed while students hesitate to seek help early. There is no always-available, private first layer of support that guides students to the right resource at the right time.",
    solution:
      "CampusCare AI provides a 24/7 first-touch support layer. Questions are answered only from a curated knowledge base of institutional policies and wellbeing resources (RAG), and risk-signal detection routes urgent cases to human counsellors with appropriate consent design.",
    architecture: [
      "Curated wellbeing & institutional-policy knowledge base",
      "Vector store retrieval (embeddings) for grounded answers with citations",
      "Guardrail layer — risk-signal detection & escalation rules",
      "Counsellor dashboard showing aggregate, anonymised trends",
    ],
    tech: ["Python", "RAG Systems", "LLM Integration", "Flask", "Supabase", "REST APIs"],
    features: [
      "Grounded answers with source citations — no free-form medical advice",
      "Escalation pathway to human counsellors for at-risk signals",
      "Anonymised aggregate dashboard for counselling staff",
      "Privacy-first design with no personal data in model training",
    ],
    github: undefined,
  },
  {
    id: "farmio",
    index: "06",
    title: "FarmIO",
    tagline: "Hyperlocal milk delivery platform",
    status: "Hackathon Project",
    category: "Full-Stack · Product Engineering",
    overview:
      "A hyperlocal dairy platform connecting local milk producers directly with households — subscription management, route-planned deliveries, and real-time inventory for daily perishable supply.",
    problem:
      "Hyperlocal milk distribution runs on phone calls, notebooks and guesswork. Producers can't predict demand, customers can't modify orders easily, and daily perishable inventory is managed entirely from memory.",
    solution:
      "FarmIO digitises the full loop: customers manage subscriptions and vacation pauses from an app, producers see tomorrow's aggregated demand, and delivery routes are grouped by locality so every litre is committed before it leaves the farm.",
    architecture: [
      "Subscription engine — plans, pauses, quantity changes with proration",
      "Demand aggregation dashboard for producers (next-day view)",
      "Locality-grouped delivery route planner",
      "Daily inventory ledger with delivery confirmation",
    ],
    tech: ["React", "Node.js", "JavaScript", "MongoDB", "REST APIs", "HTML", "CSS"],
    features: [
      "Customer subscription management with vacation pause",
      "Next-day demand forecast board for producers",
      "Route grouping by locality",
      "Delivery confirmation & daily ledger",
    ],
    github: undefined,
  },
];
