import HomeClient from "@/components/HomeClient";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  description: site.subheadline,
  jobTitle: "AI Engineer, AI Automation Developer, Full-Stack Developer",
  worksFor: { "@type": "Organization", name: site.brand },
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Agentic AI",
    "RAG Systems",
    "Workflow Automation",
    "Full-Stack Development",
    "Python",
    "React",
    "Node.js",
  ],
  sameAs: [site.github, site.linkedin].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
