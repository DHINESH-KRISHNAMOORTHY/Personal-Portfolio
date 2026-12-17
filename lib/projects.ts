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
    id: "developer-problem-intelligence",
    index: "01",
    title: "Emerging Developer Problem Intelligence Agent",
    tagline: "Finding shared technical problems and tracking their momentum",
    status: "In Development",
    category: "Machine Learning · Developer Intelligence",
    overview:
      "An in-development ML system that identifies the same underlying technical problem across GitHub Issues, Stack Overflow and Hacker News, then flags problems whose prevalence is growing over time.",
    problem:
      "Developer problems appear across separate public platforms, making it difficult to see when the same issue is emerging in multiple communities or gaining momentum.",
    solution:
      "The design separates collection and orchestration in n8n from embedding, clustering, evaluation and backtesting in a Python service. The current evaluation compares all-MiniLM-L6-v2 sentence embeddings plus HDBSCAN against TF-IDF and GitHub-label baselines, with pre-registered human-review criteria and a Vite regression backtest.",
    architecture: [
      "n8n orchestration and collection from the GitHub REST API",
      "Immutable raw JSON as the collected data boundary",
      "Separate Python service for embeddings, clustering, evaluation and backtesting",
      "Earlier n8n version generates LLM-written problem reports",
      "Evaluation against TF-IDF and GitHub-label baselines",
    ],
    tech: ["Python", "HDBSCAN", "Sentence Embeddings", "TF-IDF", "n8n", "Gemini"],
    features: [
      "Cross-platform developer-problem matching",
      "Growing-prevalence signals over time",
      "Baseline comparisons and human-reviewed cluster quality",
      "Backtesting against a real Vite HMR regression",
    ],
    github: undefined,
    featured: true,
  },
  {
    id: "multilingual-rag-helpdesk",
    index: "02",
    title: "Multilingual RAG Helpdesk",
    tagline: "Evidence-backed website answers in English, Tamil and Hindi",
    status: "In Development",
    category: "Retrieval-Augmented Generation · Multilingual AI",
    overview:
      "An in-development website Q&A assistant that answers in English, Tamil or Hindi with citations from source pages and abstains when evidence is insufficient.",
    problem:
      "Small businesses need a multilingual way to answer visitor questions from their own website content without returning unsupported answers.",
    solution:
      "Version one is scoped as a single-run Python Apify Actor. Vector storage and reranking are deferred to keep infrastructure costs near zero; planned channels are website chat and WhatsApp.",
    architecture: [
      "Python actor runs as a single Apify task",
      "Website pages provide source evidence for retrieval",
      "Answers cite supporting source pages and abstain when evidence is insufficient",
      "English, Tamil and Hindi answer support",
    ],
    tech: ["Python", "RAG", "LLM APIs", "Apify"],
    features: [
      "Multilingual website Q&A",
      "Citations to source pages",
      "Abstention when retrieved evidence is insufficient",
      "Website chat and WhatsApp identified as target channels",
    ],
    github: undefined,
    featured: true,
  },
  {
    id: "creatorops",
    index: "03",
    title: "CreatorOps AI",
    tagline: "MVP for creator agencies to track deals and deliverables",
    status: "In Development",
    category: "AI Product · Full-Stack",
    overview:
      "An MVP for creator agencies to track deals, campaigns and deliverables.",
    problem:
      "Creator agencies need a shared view of active deals, campaigns and their deliverables.",
    solution:
      "CreatorOps AI provides a Next.js application backed by Fastify and PostgreSQL, packaged with Docker, to manage deal and campaign delivery workflows.",
    architecture: [
      "Next.js application interface",
      "Fastify backend",
      "PostgreSQL data store",
      "Docker development and deployment packaging",
    ],
    tech: ["Next.js", "Fastify", "PostgreSQL", "Docker"],
    features: [
      "Deal tracking for creator agencies",
      "Campaign tracking",
      "Deliverable tracking",
      "MVP currently in development",
    ],
    github: undefined,
    featured: true,
  },
  {
    id: "local-lead-finder",
    index: "04",
    title: "Local Lead Finder",
    tagline: "Automated lead discovery & qualification workflow",
    status: "In Development",
    category: "Workflow Automation",
    overview:
      "An in-development update to a 2024 n8n Google Maps and email-scraping template, adding outcome tracking and storefront-photo input in small, tested changes.",
    problem:
      "The existing lead workflow needs a measured upgrade that adds useful outcomes and visual storefront input without regressing its current behavior.",
    solution:
      "The workflow builds on an n8n Google Maps and email-scraping template, using Docker and Google Sheets. Changes are introduced one at a time against a passing test baseline.",
    architecture: [
      "n8n workflow based on a Google Maps lead and email template",
      "Docker-based execution",
      "Google Sheets integration",
      "Outcome tracking and storefront-photo input in progress",
    ],
    tech: ["n8n", "Docker", "Google Sheets"],
    features: [
      "Existing Google Maps lead and email collection flow",
      "Outcome tracking being added incrementally",
      "Storefront-photo input being evaluated",
      "Changes checked against the existing passing baseline",
    ],
    github: undefined,
  },
  {
    id: "campuscare",
    index: "05",
    title: "CampusCare AI",
    tagline: "AI-powered student wellbeing & counselling support system",
    status: "In Development",
    category: "AI & Data · Student Wellbeing",
    overview:
      "An in-development agentic student-wellbeing and counselling-coordination platform for KGiSL institutions, built by a four-member team under faculty mentorship.",
    problem:
      "Student wellbeing support needs coordination that respects privacy and leaves safety decisions with counsellors.",
    solution:
      "The team is specifying nine cooperating agents with English, Tamil and Tanglish support. Its privacy-first, human-in-the-loop design keeps counsellors responsible for every safety decision.",
    architecture: [
      "Nine cooperating agents under design",
      "English, Tamil and Tanglish language support",
      "Privacy-first coordination",
      "Human-in-the-loop safety decisions owned by counsellors",
    ],
    tech: ["Agentic AI", "LLM APIs", "English", "Tamil", "Tanglish"],
    features: [
      "Four-member student team led by the project owner",
      "Nine cooperating agents specified",
      "Counsellors retain ownership of safety decisions",
      "Faculty-mentored innovation project",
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
