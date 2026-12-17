"use client";

import Image from "next/image";
import { site } from "@/lib/site";
import PortraitStream from "./PortraitStream";
import Reveal from "./Reveal";
import { SplitChars } from "./SectionHeading";
import { GitHubIcon, LinkedInIcon, DownloadIcon, ArrowRightIcon, MailIcon } from "./icons";

const stats = [
  { value: "6", label: "AI & product projects" },
  { value: "4", label: "Domains — agentic AI, ML, automation, full-stack" },
  { value: "1", label: "National-level expo recognition" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[106px]" aria-label="Introduction">
      {/* readability scrim over the global 3D wave — keeps left copy crisp */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_28%_38%,rgba(6,6,10,0.72),rgba(6,6,10,0.28)_55%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-32 lg:pt-24">
        {/* Left — copy */}
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pl-2.5 pr-4 backdrop-blur-sm">
              <span className="pulse-dot h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
              <span className="font-mono text-xs tracking-wide text-mist">
                Available for AI engineering & automation work
              </span>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <p className="mt-9 font-mono text-[12px] font-semibold uppercase tracking-[0.3em] text-amber">
              Hi, I am {site.name} <span className="text-fog">·</span> {site.brand}
            </p>
            {/* the statement itself, set in the video's display style —
                all-caps monospace, generous tracking, wrapped like a terminal headline */}
            <h1 className="mega mt-6 max-w-xl text-[1.4rem] leading-[1.32] text-snow sm:text-[1.8rem] sm:leading-[1.28] lg:text-[1.95rem]">
              <SplitChars text="I build" />{" "}
              <SplitChars text="intelligent AI systems," accent />
              <br className="hidden sm:block" />{" "}
              <SplitChars text="autonomous workflows, and software" />
              <br className="hidden sm:block" />{" "}
              <SplitChars text="solutions that transform complex" />
              <br className="hidden sm:block" />{" "}
              <SplitChars text="problems into" />{" "}
              <SplitChars text="practical products." accent />
            </h1>
          </Reveal>

          {/* roles — mono kicker strip between hairline rules (video reference) */}
          <Reveal delay={180}>
            <div className="mt-8 max-w-xl border-y border-line-2 py-3.5">
              <p className="font-mono text-[11px] font-semibold uppercase leading-[2] tracking-[0.14em] text-amber">
                AI Engineer · AI Automation Developer · Full-Stack Developer
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                — building under {site.brand}
              </p>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <a href="#projects" className="btn btn-primary">
                View Projects <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a href={site.resume} download className="btn btn-ghost">
                <DownloadIcon className="h-4 w-4" /> Download Resume
              </a>
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                View Resume
              </a>
              <a href="#contact" className="btn btn-ghost">
                <MailIcon className="h-4 w-4" /> Contact Me
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-8 bg-line-2" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-fog transition-all duration-300 hover:-translate-y-0.5 hover:border-amber/50 hover:text-amber"
                >
                  <GitHubIcon className="h-[18px] w-[18px]" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-fog transition-all duration-300 hover:-translate-y-0.5 hover:border-amber/50 hover:text-amber"
                >
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={420}>
            <dl className="mt-12 grid max-w-xl grid-cols-1 gap-3.5 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className="stat-bento chamfer">
                  <dt className="stat-label">{s.label}</dt>
                  <dd className="stat-value mt-1.5">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Right — 3D wave-stream aura shaped to the portrait, behind it */}
        <Reveal delay={200} className="mx-auto w-full max-w-[330px] sm:max-w-[400px] lg:max-w-none">
          <div className="relative">
            {/* Layer 3 — vertical 3D wave stream, sized to the portrait's tall shape */}
            <div
              className="absolute left-1/2 top-1/2 z-0 aspect-[720/1112] w-[142%] max-w-none -translate-x-1/2 -translate-y-1/2 sm:w-[136%] lg:w-[132%]"
              aria-hidden="true"
            >
              <PortraitStream className="h-full w-full" />
            </div>

            {/* soft ambient light glow that seats the portrait above the 3D layer */}
            <div
              className="absolute -inset-8 z-[5] rounded-[36px] bg-[radial-gradient(closest-side,rgba(249,115,22,0.1),transparent_75%)] blur-2xl"
              aria-hidden="true"
            />

            {/* Layer 4 — portrait above the 3D elements */}
            <div className="portrait-frame relative z-10 overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]">
              <Image
                src="/images/portrait.webp"
                alt="Portrait of Dhinesh, AI Engineer and founder of Jayadev Labs"
                width={720}
                height={1112}
                priority
                sizes="(max-width: 640px) 84vw, (max-width: 1024px) 88vw, 420px"
                className="h-auto w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" aria-hidden="true" />
            </div>

            {/* floating badges above everything */}
            <div className="absolute -left-4 bottom-16 z-20 hidden rounded-2xl border border-line bg-ink/90 px-4 py-3 shadow-xl backdrop-blur-md sm:block lg:-left-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">Focus</p>
              <p className="mt-1 font-display text-[13px] font-bold uppercase tracking-[0.06em] text-snow">Agentic AI Systems</p>
            </div>
            <div className="absolute -right-3 top-14 z-20 hidden rounded-2xl border border-line bg-ink/90 px-4 py-3 shadow-xl backdrop-blur-md sm:block lg:-right-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog">Also building</p>
              <p className="mt-1 font-display text-[13px] font-bold uppercase tracking-[0.06em] text-snow">AI Workflow Automation</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
