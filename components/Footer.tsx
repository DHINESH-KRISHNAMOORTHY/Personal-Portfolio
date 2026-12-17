import { site, nav } from "@/lib/site";
import Image from "next/image";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export default function Footer({ isConversationPage = false }: { isConversationPage?: boolean }) {
  return (
    <footer className="border-t border-line bg-ink-2/60">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href={isConversationPage ? "/" : "#home"} className="flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/10">
                <Image
                  src="/images/logo.webp"
                  alt=""
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-display text-[14px] font-bold uppercase tracking-[0.1em] text-snow">{site.brand}</span>
            </a>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-fog">
              Engineering intelligence. Building what comes next — agentic AI, automation and full-stack products by {site.name}.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={isConversationPage ? `/${item.href}` : item.href} className="font-mono text-[11px] uppercase tracking-[0.12em] text-fog transition-colors hover:text-amber">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-fog transition-all hover:-translate-y-0.5 hover:border-amber/50 hover:text-amber">
              <GitHubIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-fog transition-all hover:-translate-y-0.5 hover:border-amber/50 hover:text-amber">
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Send email"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-fog transition-all hover:-translate-y-0.5 hover:border-amber/50 hover:text-amber">
              <MailIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-fog/80">
            © 2026 {site.name} · {site.brand}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-fog/80">
            Designed &amp; engineered with intent — Next.js · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
