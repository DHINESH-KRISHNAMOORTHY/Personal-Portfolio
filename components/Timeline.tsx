import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const timeline = [
  {
    period: "2026",
    title: "PY-EXPO 2026 — Special Appreciation Award",
    org: "National-level project expo",
    kind: "Achievement",
    body: "Received special appreciation for an exhibited project — recognised for engineering quality and practical problem-solving among competing teams.",
  },
  {
    period: "2026",
    title: "FarmIO — Hackathon Build",
    org: "Hyperlocal milk delivery platform",
    kind: "Hackathon",
    body: "Designed and built a full dairy subscription platform under hackathon constraints: subscription engine, demand aggregation for producers, and locality-grouped delivery routes. A complete product loop shipped end-to-end.",
  },
  {
    period: "2025 — Present",
    title: "Agentic AI & Automation Engineering",
    org: "Jayadev Labs — independent projects",
    kind: "Engineering",
    body: "Building ATLAS AI (multi-agent teamwork platform), Silent Churn Detection Agent (ML + LLM risk analysis), CreatorOps AI and Local Lead Finder — spanning agent orchestration, RAG, machine learning and n8n workflow automation.",
  },
  {
    period: "2022 — 2026",
    title: "B.E. Computer Science Engineering — AI & ML",
    org: "Undergraduate degree",
    kind: "Education",
    body: "Formal foundation across data structures, algorithms, databases, machine learning and deep learning — applied directly across every project in this portfolio, including CampusCare AI.",
  },
];

export default function Timeline() {
  return (
    <section id="journey" className="relative py-24 sm:py-32" aria-label="Experience and achievements">
      <div
        className="absolute left-1/2 top-0 h-px w-[min(72rem,88vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-line-2 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          number="05"
          eyebrow="Journey"
          title="A timeline of verified milestones."
          description="No invented job titles — this is the journey as it actually happened: recognised achievements, hackathon builds, independent engineering work, and the degree behind it."
        />

        <ol className="mt-14 space-y-3">
          {timeline.map((item, i) => (
            <li key={item.title}>
              <Reveal delay={i * 90}>
                <article className="step-row">
                  <span className="step-num" aria-hidden="true">
                    LOG {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="step-title">{item.title}</h3>
                    <p className="step-meta mt-1.5">
                      {item.org} · {item.period}
                    </p>
                    <p className="step-body">{item.body}</p>
                  </div>
                  <span className="step-badge">{item.kind}</span>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
