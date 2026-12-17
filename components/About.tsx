import { projects, statusStyles } from "@/lib/projects";
import { techMarquee } from "@/lib/skills";
import Reveal from "./Reveal";
import { ArrowRightIcon } from "./icons";
import Link from "next/link";

/**
 * About — terminal-style redesign (video reference).
 *
 * Composition: a sticky identity column (name, kicker tagline, CTAs) beside a
 * numbered content column (02 Background → 05 Direction). Typography follows
 * the reference video: JetBrains Mono display + labels, Manrope body copy.
 * Interactions are CSS-only; scroll reveals respect prefers-reduced-motion via
 * the Reveal component.
 */

/** Display order for the About section's "Selected Projects" index. */
const aboutProjectIds = ["farmio", "silent-churn", "atlas-ai", "creatorops", "campuscare"];
const selected = aboutProjectIds
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

/** One restrained identity marker per project — a small kicker above the name. */
const kicker: Record<string, string> = {
  farmio: "Full-Stack · Product",
  "silent-churn": "ML · Risk Analysis",
  "atlas-ai": "Agentic · Multi-Agent",
  creatorops: "AI Product",
  campuscare: "RAG · Wellbeing",
};

const interests = [
  { n: "01", label: "Artificial Intelligence & Machine Learning" },
  { n: "02", label: "AI Agents" },
  { n: "03", label: "Workflow Automation" },
  { n: "04", label: "Backend Development" },
  { n: "05", label: "Software Engineering" },
];

function SubHead({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-[11px] font-medium text-ember">{n}</span>
      <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-fog">{title}</h3>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32"
      aria-label="About me"
    >
      <div
        className="absolute left-1/2 top-0 h-px w-[min(72rem,88vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-line-2 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* ── A. Identity column (sticky on desktop) ─────────────── */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="eyebrow"><span className="num-chip">[01]</span>About Me</p>
                <h2 className="about-name mt-6">
                  Dhinesh <span className="k">K.</span>
                </h2>
                <p className="mt-6 max-w-md font-mono text-[12px] font-medium uppercase leading-[2] tracking-[0.14em] text-mist">
                  Aspiring AI/ML engineer — building intelligent systems that
                  work outside the demo.
                </p>
              </Reveal>

              <Reveal delay={120}>
                <p className="mt-7 max-w-md text-[15.5px] leading-[1.85] text-fog">
                  I work between <span className="hl-u">AIML</span> theory and working
                  software. Intelligent systems only matter when they run — so I
                  design carefully, engineer honestly, and ship.
                </p>

                {/* CTA row — primary button + animated text link */}
                <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <a href="#projects" className="abtn">
                    View Full Projects
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                  <Link href="/conversation" className="alink">
                    Start a Conversation
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* ── B–E. Content column ────────────────────────────────── */}
          <div className="lg:col-span-7">
            {/* 02 — Background */}
            <Reveal>
              <SubHead n="02" title="Background" />
              <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-fog sm:text-[15.5px]">
                <p>
                  My academic core is a B.E. in Computer Science &amp; Engineering —
                  Artificial Intelligence &amp; Machine Learning. The coursework —
                  algorithms, data structures,{" "}
                  <strong className="font-semibold text-snow">
                    Machine Learning
                  </strong>
                  , deep learning — is applied directly in what I build, not left
                  in the classroom.
                </p>
                <p>
                  I think in systems: before any code, I map the data flow, the
                  failure modes and the boundaries. What I enjoy building most is{" "}
                  <span className="hl-bg">AI agents</span> that coordinate,{" "}
                  <span className="font-semibold text-snow">workflow automation</span>{" "}
                  that quietly removes busywork, and full-stack products that stay
                  useful after the demo ends.
                </p>
              </div>
            </Reveal>

            {/* 03 — Areas of Interest */}
            <Reveal delay={80} className="mt-14">
              <SubHead n="03" title="Areas of Interest" />
              <ul className="interests mt-6">
                {interests.map((item) => (
                  <li key={item.n} className="interest-row">
                    <span className="ix">{item.n}</span>
                    <span className="ilabel">{item.label}</span>
                    <span className="idot" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* 04 — Selected Projects */}
            <Reveal delay={80} className="mt-14">
              <SubHead n="04" title="Selected Projects" />
              <div className="mt-6">
                {selected.map((p, i) => (
                  <a
                    key={p.id}
                    href="#projects"
                    aria-label={`${p.title} — view the full case study`}
                    className="proj-row"
                  >
                    <span className="proj-index">{String(i + 1).padStart(2, "0")}</span>
                    <span className="proj-body">
                      <span className="proj-kicker">{kicker[p.id]}</span>
                      <span className="proj-name">{p.title}</span>
                      <span className="proj-desc">{p.tagline}</span>
                    </span>
                    <span className={`chip proj-status ${statusStyles[p.status]}`}>
                      {p.status}
                    </span>
                    <ArrowRightIcon className="proj-arrow h-4 w-4 shrink-0" />
                  </a>
                ))}
              </div>
              <p className="mt-4 text-right font-mono text-[11px] tracking-wide text-fog/80">
                full case studies live in the Projects section
              </p>
            </Reveal>

            {/* 05 — Personal Direction */}
            <Reveal delay={80} className="mt-14">
              <SubHead n="05" title="Direction" />
              <blockquote className="pull-quote mt-6">
                <p className="text-[16.5px] leading-[1.8] text-mist sm:text-[17.5px]">
                  My direction is simple — become an AI/ML engineer who builds
                  useful intelligent software: systems that reason, automate and
                  deliver real value, not just another demo.
                </p>
                <footer className="mt-4 font-mono text-[11.5px] tracking-[0.14em] text-fog">
                  — DHINESH K. · JAYADEV LABS
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* Tech marquee — retained from the existing design as the section close */}
        <Reveal delay={150} className="mt-20">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-panel/50 py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
            <div className="marquee-track" aria-hidden="true">
              {[...techMarquee, ...techMarquee].map((t, i) => (
                <span key={i} className="mx-5 flex items-center gap-2.5 font-mono text-[13px] text-mist/80">
                  <span className="h-1 w-1 rounded-full bg-amber/60" />
                  {t}
                </span>
              ))}
            </div>
          </div>
          <p className="sr-only">Core technologies: {techMarquee.join(", ")}</p>
        </Reveal>
      </div>
    </section>
  );
}
