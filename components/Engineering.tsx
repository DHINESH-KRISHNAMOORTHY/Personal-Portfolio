"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { siLeetcode, siCodechef, siHackerrank } from "simple-icons";
import { site } from "@/lib/site";

const codingIcons = { leetcode: siLeetcode, codechef: siCodechef, hackerrank: siHackerrank };

/* ---------- SVG primitives ---------- */

function Node({
  x, y, w, h, title, sub, highlight = false, dim = false,
}: {
  x: number; y: number; w: number; h: number; title: string; sub?: string;
  highlight?: boolean; dim?: boolean;
}) {
  const stroke = highlight ? "rgba(255,125,51,0.65)" : dim ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.22)";
  const fill = highlight ? "rgba(255,101,0,0.08)" : "rgba(255,255,255,0.025)";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={stroke} />
      {highlight && (
        <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke="rgba(255,101,0,0.15)" strokeWidth={6} opacity={0.35} />
      )}
      <text
        x={x + w / 2} y={sub ? y + h / 2 - 4 : y + h / 2 + 4}
        textAnchor="middle" dominantBaseline="middle"
        fill={dim ? "#8d8d9d" : "#ececf2"}
        fontSize={sub ? 12.5 : 13} fontWeight={sub ? 700 : 500}
        letterSpacing={0.8}
        style={{ textTransform: "uppercase" }}
        fontFamily="var(--font-jbmono), monospace"
      >
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" dominantBaseline="middle"
          fill="#8d8d9d" fontSize={10.5} fontFamily="var(--font-jbmono), monospace">
          {sub}
        </text>
      )}
    </g>
  );
}

function Flow({ d, animated = true }: { d: string; animated?: boolean }) {
  return (
    <path d={d} fill="none" stroke={animated ? "rgba(255,125,51,0.55)" : "rgba(255,255,255,0.18)"} strokeWidth={1.4}
      className={animated ? "flow-line" : undefined} markerEnd="url(#arrow)" />
  );
}

function ArrowDefs() {
  return (
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="rgba(255,125,51,0.7)" />
      </marker>
    </defs>
  );
}

/* ---------- Diagram 1: multi-agent ---------- */

function MultiAgentDiagram() {
  return (
    <svg viewBox="0 0 900 440" className="h-auto w-full" role="img" aria-label="Multi-agent orchestration architecture diagram">
      <ArrowDefs />
      {/* connectors */}
      <Flow d="M 165 220 H 225" />
      <Flow d="M 395 205 C 420 205 425 76 455 76" />
      <Flow d="M 395 220 C 425 220 425 172 455 172" />
      <Flow d="M 395 235 C 425 235 425 268 455 268" />
      <Flow d="M 395 250 C 420 250 425 364 455 364" />
      {/* agents to right column */}
      <Flow d="M 610 76 C 660 76 655 100 695 100" />
      <Flow d="M 610 172 C 660 172 655 172 695 172" />
      <Flow d="M 610 268 C 660 268 655 268 695 268" />
      <Flow d="M 610 364 C 660 364 655 330 695 330" animated={false} />
      {/* goal */}
      <Node x={30} y={190} w={135} h={62} title="Goal" sub="user intent" />
      {/* orchestrator */}
      <Node x={225} y={175} w={170} h={92} title="Orchestrator" sub="plan · route · resolve" highlight />
      {/* agents */}
      <Node x={455} y={44} w={155} h={64} title="Planner" sub="task graphs" />
      <Node x={455} y={140} w={155} h={64} title="Researcher" sub="retrieval" />
      <Node x={455} y={236} w={155} h={64} title="Builder" sub="execution" />
      <Node x={455} y={332} w={155} h={64} title="Critic" sub="verify · review" />
      {/* right column */}
      <Node x={695} y={64} w={175} h={72} title="Shared Memory" sub="context + vectors" />
      <Node x={695} y={180} w={175} h={72} title="Tool Layer" sub="search · code · APIs" />
      <Node x={695} y={296} w={175} h={72} title="Event Log" sub="full audit trail" />
    </svg>
  );
}

/* ---------- Diagram 2: RAG pipeline ---------- */

function RagDiagram() {
  return (
    <svg viewBox="0 0 900 380" className="h-auto w-full" role="img" aria-label="RAG retrieval augmented generation pipeline diagram">
      <ArrowDefs />
      {/* ingestion path */}
      <text x={30} y={40} fill="#8d8d9d" fontSize={11} fontFamily="var(--font-jbmono), monospace" letterSpacing={2}>INGESTION</text>
      <Flow d="M 175 68 H 235" animated={false} />
      <Flow d="M 385 68 H 445" animated={false} />
      <Flow d="M 595 68 H 655" animated={false} />
      <Node x={30} y={38} w={145} h={60} title="Documents" sub="policies · resources" dim />
      <Node x={235} y={38} w={150} h={60} title="Chunking" sub="semantic splits" dim />
      <Node x={445} y={38} w={150} h={60} title="Embedding" sub="vector encoding" dim />
      <Node x={655} y={38} w={150} h={60} title="Vector Store" sub="top-k retrieval" highlight />

      {/* query path */}
      <text x={30} y={185} fill="#8d8d9d" fontSize={11} fontFamily="var(--font-jbmono), monospace" letterSpacing={2}>QUERY TIME</text>
      <Flow d="M 165 213 H 235" />
      <Flow d="M 385 213 H 445" />
      <Flow d="M 595 213 H 655" />
      <Flow d="M 730 98 V 178" />
      <Flow d="M 655 245 C 600 300 200 320 130 300 C 90 288 78 260 76 246" animated={false} />
      <Node x={30} y={183} w={135} h={60} title="User Query" />
      <Node x={235} y={183} w={150} h={60} title="Query Embed" sub="same encoder" />
      <Node x={445} y={183} w={150} h={60} title="Retrieve Context" sub="grounded chunks" />
      <Node x={655} y={183} w={150} h={60} title="LLM + Context" sub="cited answer" highlight />
      {/* grounded answer */}
      <text x={655} y={275} fill="#8d8d9d" fontSize={10.5} fontFamily="var(--font-jbmono), monospace" textAnchor="middle">answer only from retrieved context</text>
      <text x={76} y={330} fill="#8d8d9d" fontSize={10.5} fontFamily="var(--font-jbmono), monospace">hallucination guardrail — no source, no claim</text>
    </svg>
  );
}

/* ---------- Diagram 3: automation workflow ---------- */

function AutomationDiagram() {
  return (
    <svg viewBox="0 0 900 300" className="h-auto w-full" role="img" aria-label="n8n style automation workflow diagram">
      <ArrowDefs />
      <Flow d="M 150 96 H 205" />
      <Flow d="M 355 96 H 410" />
      <Flow d="M 560 96 H 615" />
      {/* decision branches */}
      <Flow d="M 765 128 C 765 190 560 208 455 208" />
      <Flow d="M 765 128 C 765 175 770 175 830 175" animated={false} />
      <Node x={30} y={65} w={120} h={62} title="Trigger" sub="cron / webhook" />
      <Node x={205} y={65} w={150} h={62} title="Discover" sub="source harvest" />
      <Node x={410} y={65} w={150} h={62} title="Enrich" sub="append web data" />
      <Node x={615} y={65} w={150} h={62} title="Qualify" sub="ICP rubric score" highlight />
      <Node x={305} y={178} w={150} h={60} title="CRM Entry" sub="sales-ready lead" />
      <Node x={720} y={145} w={150} h={60} title="Audit Log" sub="rejected + why" />
      <text x={600} y={185} fill="#8d8d9d" fontSize={10.5} fontFamily="var(--font-jbmono), monospace" textAnchor="end">accept</text>
      <text x={790} y={138} fill="#8d8d9d" fontSize={10.5} fontFamily="var(--font-jbmono), monospace" textAnchor="end">reject</text>
      <text x={390} y={135} fill="#8d8d9d" fontSize={10.5} fontFamily="var(--font-jbmono), monospace">idempotent · retries · alerting</text>
    </svg>
  );
}

/* ---------- section ---------- */

const tabs = [
  {
    id: "agents",
    label: "Multi-Agent Architecture",
    title: "ATLAS AI — orchestrated agent teamwork",
    points: [
      "A central orchestrator decomposes goals into a dependency-aware task graph before any agent runs.",
      "Role-based agents (planner, researcher, builder, critic) get isolated prompts, scoped tools and clear exit criteria.",
      "Shared memory keeps every agent grounded in the same state; the event log records every decision for audit.",
    ],
    diagram: <MultiAgentDiagram />,
  },
  {
    id: "rag",
    label: "RAG Pipeline",
    title: "CampusCare AI — grounded, cited answers",
    points: [
      "Answers are generated only from retrieved context — no source, no claim. Hallucination is treated as a design failure.",
      "Ingestion and query paths share the same embedding space so retrieval quality is measurable and tunable.",
      "Every response carries citations back to the source chunk, so humans can verify before they trust.",
    ],
    diagram: <RagDiagram />,
  },
  {
    id: "automation",
    label: "Automation Workflow",
    title: "Local Lead Finder — zero-touch pipeline",
    points: [
      "Event-driven stages: discover, enrich, qualify, route — each stage idempotent and independently retryable.",
      "Qualification is a configurable rubric, so business rules live in configuration rather than buried in code.",
      "Rejected leads are logged with reasons — no lead disappears silently, and the rubric can be tuned from the audit trail.",
    ],
    diagram: <AutomationDiagram />,
  },
];

const principles = [
  {
    title: "API-First Design",
    body: "Every system is decomposed into services with clean REST contracts — frontends, agents and automations all consume the same APIs.",
  },
  {
    title: "Data Modelling",
    body: "PostgreSQL for transactional integrity, MongoDB for flexible documents, vector stores for semantic retrieval — chosen per problem, not by habit.",
  },
  {
    title: "Guardrails & Observability",
    body: "LLM outputs are validated against schemas; agent actions are logged; automation stages emit metrics. AI you can't monitor is AI you can't ship.",
  },
  {
    title: "Containerised Deployment",
    body: "Dockerised services with reproducible environments, configured for Linux servers — the same image from laptop to production.",
  },
];

export default function Engineering() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <section id="engineering" className="relative py-24 sm:py-32" aria-label="Engineering and architecture">
      <div
        className="absolute left-1/2 top-0 h-px w-[min(72rem,88vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-line-2 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          number="04"
          eyebrow="Engineering & Architecture"
          title="How I think about systems before I write a line of code."
          description="Architecture isn't a diagram you draw after the fact — it's the set of decisions that decides whether a system survives contact with reality. Three patterns I work with daily, drawn from the projects above."
        />

        <Reveal delay={120}>
          <div className="mt-12 flex flex-wrap gap-2.5" role="tablist" aria-label="Architecture patterns">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={active === t.id}
                onClick={() => setActive(t.id)}
                className={`rounded-xl border px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                  active === t.id
                    ? "border-amber/50 bg-amber/10 text-amber shadow-[0_0_24px_-8px_rgba(255,101,0,0.4)]"
                    : "border-line text-fog hover:border-line-2 hover:text-snow"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="panel mt-6 overflow-hidden p-6 sm:p-8">
            <h3 className="font-display text-[15px] font-bold uppercase tracking-[0.05em] text-snow">{current.title}</h3>
            <div className="mt-6 rounded-xl border border-line bg-ink/60 p-4 sm:p-6">{current.diagram}</div>
            <ul className="mt-6 grid gap-3.5 sm:grid-cols-3">
              {current.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-fog">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((pr, i) => (
            <Reveal key={pr.title} delay={i * 80}>
              <article className="panel panel-hover h-full p-6">
                <h4 className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-snow">{pr.title}</h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-fog">{pr.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="mt-16">
            <h3 className="font-display text-xl font-bold text-snow">Code. Practice. Improve.</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fog">Problem-solving profiles and practice history.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {site.codingProfiles.map((profile) => {
                const icon = codingIcons[profile.icon];
                return (
                  <a key={profile.name} href={profile.url} target="_blank" rel="noopener noreferrer"
                    aria-label={`${profile.name} profile (opens in a new tab)`}
                    className="panel panel-hover group flex items-center gap-4 p-5 transition-transform duration-300 hover:-translate-y-1">
                    <svg className="h-7 w-7 shrink-0 text-amber" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="currentColor" d={icon.path} />
                    </svg>
                    <span className="font-display text-sm font-bold text-snow">{profile.name}</span>
                    <span className="ml-auto text-fog transition-colors group-hover:text-amber" aria-hidden="true">↗</span>
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <article className="panel mt-12 overflow-hidden p-6 sm:p-8">
            <div className="grid items-center gap-7 md:grid-cols-[1fr_0.8fr]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">Recognition · 2026</p>
                <h3 className="mt-2 font-display text-xl font-bold text-snow">FarmIO · PY-EXPO 2026</h3>
                <p className="mt-3 text-sm leading-relaxed text-fog">
                  Special Appreciation · Team Pixel Perfectors · Award PY057 · ₹1,000 prize
                </p>
                <a href={site.achievementImages.pyExpo}
                  target="_blank" rel="noopener noreferrer"
                  className="mt-5 inline-flex font-mono text-[11px] uppercase tracking-[0.14em] text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber">
                  Open original photograph
                </a>
              </div>
              <a href={site.achievementImages.pyExpo}
                target="_blank" rel="noopener noreferrer"
                aria-label="Open the original PY-EXPO 2026 Special Appreciation award photograph in a new tab"
                className="mx-auto block w-full max-w-[320px] overflow-hidden rounded-xl border border-line bg-ink/70 p-2 transition-colors hover:border-amber/50">
                <Image src={site.achievementImages.pyExpo}
                  alt="PY-EXPO 2026 Special Appreciation award ticket for Team Pixel Perfectors, code PY057, with a ₹1,000 prize"
                  width={900} height={1600} sizes="(max-width: 768px) 90vw, 320px"
                  className="h-auto max-h-[440px] w-full rounded-lg object-contain" />
              </a>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
