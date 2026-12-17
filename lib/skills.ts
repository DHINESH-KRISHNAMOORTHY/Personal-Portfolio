export interface SkillGroup {
  id: string;
  title: string;
  caption: string;
  skills: { name: string; note: string }[];
}

// Skills and tooling transcribed from the latest supplied resume.
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    caption: "Programming languages and web fundamentals",
    skills: [
      { name: "Python", note: "ML, data processing and AI projects" },
      { name: "C", note: "Programming language" },
      { name: "Java", note: "Spring Boot projects" },
      { name: "SQL", note: "Relational data" },
      { name: "JavaScript", note: "Web applications and integrations" },
      { name: "HTML/CSS", note: "Web fundamentals" },
    ],
  },
  {
    id: "ml-ai",
    title: "ML & AI",
    caption: "Methods used in current projects",
    skills: [
      { name: "Sentence Embeddings", note: "Semantic representation and similarity" },
      { name: "HDBSCAN", note: "Density-based clustering" },
      { name: "TF-IDF", note: "Text vectorization baseline" },
      { name: "RAG", note: "Evidence-backed retrieval and answers" },
      { name: "Gemini LLM APIs", note: "LLM integration" },
      { name: "Agentic Workflows", note: "Cooperating agents and workflow orchestration" },
    ],
  },
  {
    id: "tools-data",
    title: "Tools & Data",
    caption: "Frameworks, services and developer tools",
    skills: [
      { name: "n8n", note: "Workflow orchestration and automation" },
      { name: "Apify", note: "Python Actor development" },
      { name: "Docker", note: "Containerized development" },
      { name: "Spring Boot", note: "Java application framework" },
      { name: "MySQL", note: "Relational database" },
      { name: "PostgreSQL", note: "Relational database" },
      { name: "Google Sheets API", note: "Workflow data integration" },
      { name: "Git/GitHub", note: "Version control and repositories" },
    ],
  },
  {
    id: "spoken-languages",
    title: "Spoken Languages",
    caption: "Languages listed on the resume",
    skills: [
      { name: "English", note: "Spoken language" },
      { name: "Tamil", note: "Spoken language" },
    ],
  },
];

export const techMarquee = [
  "Python", "C", "Java", "SQL", "JavaScript", "Sentence Embeddings", "HDBSCAN", "TF-IDF",
  "RAG", "Gemini", "n8n", "Apify", "Docker", "Spring Boot", "MySQL", "PostgreSQL", "Google Sheets API", "Git/GitHub",
];
