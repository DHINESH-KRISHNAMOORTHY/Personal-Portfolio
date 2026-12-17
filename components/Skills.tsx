import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skillGroups } from "@/lib/skills";

export default function Skills() {
  return (
    <section id="expertise" className="relative py-24 sm:py-32" aria-label="Technical expertise">
      <div
        className="absolute left-1/2 top-0 h-px w-[min(72rem,88vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-line-2 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          number="02"
          eyebrow="Technical Expertise"
          title="A full stack of capabilities, tuned for AI-first systems."
          description="Organised the way I actually work — intelligence layer, automation layer, data layer, interface layer. Every technology listed here is one I've used to build the projects below."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.id} delay={gi * 90} className="h-full">
              <article className="panel panel-hover group flex h-full flex-col p-6">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber/80">
                    Layer {String(gi + 1).padStart(2, "0")}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-ember/70 transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_12px_2px_rgba(255,101,0,0.6)]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-[14.5px] font-bold uppercase tracking-[0.07em] text-snow">{group.title}</h3>
                <p className="mt-1.5 text-xs text-fog/90">{group.caption}</p>

                <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group/item flex items-start gap-3 rounded-lg border border-transparent px-2.5 py-2 transition-colors duration-300 hover:border-line hover:bg-white/[0.03]"
                    >
                      <svg
                        viewBox="0 0 12 12"
                        className="mt-[7px] h-2.5 w-2.5 shrink-0 text-amber"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4L6 0Z" />
                      </svg>
                      <div>
                        <p className="text-sm font-medium text-mist transition-colors group-hover/item:text-snow">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 text-[11.5px] leading-snug text-fog/90">{skill.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
