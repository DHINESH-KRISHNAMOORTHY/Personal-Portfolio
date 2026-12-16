"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { projects, statusStyles, type Project } from "@/lib/projects";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { ArrowRightIcon, CloseIcon, ExternalIcon, GitHubIcon, StatusIcon } from "./icons";

function ProjectCard({ project, onOpen, delay }: { project: Project; onOpen: (p: Project) => void; delay: number }) {
  const wide = project.featured;
  return (
    <Reveal delay={delay} className={wide ? "md:col-span-3 lg:col-span-2" : "md:col-span-3"} >
      <article className="panel panel-hover group relative flex h-full cursor-pointer flex-col overflow-hidden p-7 sm:p-8" onClick={() => onOpen(project)}>
        {/* hover glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-ember/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4">
          <span className="font-display text-4xl font-bold text-white/[0.07] transition-colors duration-500 group-hover:text-amber/20" aria-hidden="true">
            {project.index}
          </span>
          <span className={`rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] ${statusStyles[project.status]}`}>
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 font-display text-[19px] font-bold uppercase leading-snug tracking-[0.03em] text-snow transition-colors duration-300 group-hover:text-amber sm:text-[20px]">
          {project.title}
        </h3>
        <p className="mt-1.5 text-[13.5px] font-medium text-mist/90">{project.tagline}</p>
        <p className={`mt-4 text-sm leading-relaxed text-fog ${wide ? "line-clamp-4" : "line-clamp-3"}`}>
          {project.overview}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.slice(0, wide ? 6 : 4).map((t) => (
            <li key={t} className="chip !text-[11px]">{t}</li>
          ))}
          {project.tech.length > (wide ? 6 : 4) && (
            <li className="chip !text-[11px]">+{project.tech.length - (wide ? 6 : 4)}</li>
          )}
        </ul>

        <div className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-amber">
          View case study
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </div>
      </article>
    </Reveal>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="panel max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-b-none p-7 shadow-2xl outline-none sm:rounded-[18px] sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className={`rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] ${statusStyles[project.status]}`}>
                {project.status}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog">{project.category}</span>
            </div>
            <h3 className="mt-3 font-display text-xl font-bold uppercase leading-snug tracking-[0.02em] text-snow sm:text-2xl">{project.title}</h3>
            <p className="mt-1 text-sm text-mist/90">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-fog transition-colors hover:border-line-2 hover:text-snow"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-7 space-y-7">
          <section>
            <h4 className="eyebrow">Overview</h4>
            <p className="mt-2.5 text-sm leading-relaxed text-mist/90 sm:text-[15px]">{project.overview}</p>
          </section>

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="rounded-xl border border-line bg-white/[0.015] p-5">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-ember">The Problem</h4>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-fog">{project.problem}</p>
            </section>
            <section className="rounded-xl border border-line bg-white/[0.015] p-5">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-amber">The Solution</h4>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-fog">{project.solution}</p>
            </section>
          </div>

          <section>
            <h4 className="eyebrow">Architecture</h4>
            <ul className="mt-3 space-y-2.5">
              {project.architecture.map((step, i) => (
                <li key={i} className="flex items-start gap-3.5 rounded-lg border border-transparent bg-white/[0.02] px-4 py-3 transition-colors hover:border-line">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-amber/20 to-ember/20 font-mono text-[11px] font-bold text-amber">
                    {String(i + 1)}
                  </span>
                  <span className="text-[13.5px] leading-relaxed text-mist/90">{step}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="eyebrow">Key Features</h4>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-fog">
                  <StatusIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  {f}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="eyebrow">Technology Stack</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
            {project.github ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5 !text-[13px]">
                <GitHubIcon className="h-4 w-4" /> GitHub Repository
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-line px-4 py-2.5 font-mono text-xs text-fog">
                Repository link coming soon
              </span>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2.5 !text-[13px]">
                <ExternalIcon className="h-4 w-4" /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const openProject = useCallback((p: Project) => setSelected(p), []);

  return (
    <section id="projects" className="relative py-24 sm:py-32" aria-label="Featured projects">
      <div
        className="absolute left-1/2 top-0 h-px w-[min(72rem,88vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-line-2 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            number="03"
            eyebrow="Featured Projects"
            title="Systems I designed, built and shipped."
            description="Each project is presented as a case study — the problem, the architecture and the engineering decisions. Statuses are honest: prototypes, academic work and hackathon builds are labelled as exactly that."
          />
          <Reveal delay={150}>
            <p className="max-w-xs border-l-2 border-amber/40 pl-4 text-[13px] leading-relaxed text-fog">
              Click any card for the full case study — problem, solution, architecture and stack.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} onOpen={openProject} delay={i * 80} />
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
