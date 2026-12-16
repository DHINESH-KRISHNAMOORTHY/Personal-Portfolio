export interface SkillGroup {
  id: string;
  title: string;
  caption: string;
  skills: { name: string; note: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    caption: "Core intelligence layer",
    skills: [
      { name: "Python", note: "primary language — ML, agents, backends" },
      { name: "Machine Learning", note: "scikit-learn, feature engineering, evaluation" },
      { name: "Deep Learning", note: "neural network fundamentals, PyTorch" },
      { name: "LLM Integration", note: "prompting, structured output, guardrails" },
      { name: "AI Agents", note: "tool use, orchestration, multi-agent design" },
      { name: "RAG Systems", note: "embeddings, vector stores, grounded retrieval" },
    ],
  },
  {
    id: "automation-backend",
    title: "Automation & Backend",
    caption: "Systems that run themselves",
    skills: [
      { name: "n8n", note: "production-style workflow automation" },
      { name: "Workflow Automation", note: "event-driven pipelines, integrations" },
      { name: "REST APIs", note: "design, versioning, consumption" },
      { name: "Node.js", note: "services, scripts, tooling" },
      { name: "Flask", note: "lightweight Python services" },
      { name: "Docker", note: "containerisation & reproducible environments" },
    ],
  },
  {
    id: "data-infra",
    title: "Databases & Infrastructure",
    caption: "Where state lives",
    skills: [
      { name: "PostgreSQL", note: "relational modelling, queries" },
      { name: "Supabase", note: "managed Postgres, auth, realtime" },
      { name: "MySQL", note: "classic relational data layer" },
      { name: "MongoDB", note: "document storage for flexible schemas" },
      { name: "Git", note: "branching, collaboration, code review" },
      { name: "Linux", note: "servers, shell, deployment environments" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    caption: "Interfaces people trust",
    skills: [
      { name: "HTML", note: "semantic, accessible structure" },
      { name: "CSS", note: "responsive layout, design systems" },
      { name: "JavaScript", note: "interactivity & browser APIs" },
      { name: "React", note: "component architecture, hooks, Next.js" },
    ],
  },
];

export const techMarquee = [
  "Python", "LangChain", "n8n", "React", "Node.js", "Flask", "FastAPI", "PostgreSQL",
  "Supabase", "MongoDB", "Docker", "scikit-learn", "RAG", "LLMs", "REST APIs", "Linux", "Git",
];
