"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading, { SplitChars } from "./SectionHeading";
import { GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon, SendIcon } from "./icons";

type Status = "idle" | "invalid" | "sent";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("invalid");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("invalid");
      return;
    }
    // Compose the message in the visitor's email client — works out of the box,
    // no third-party mail service required.
    const subject = encodeURIComponent(`Portfolio contact — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32" aria-label="Contact">
      <div
        className="absolute left-1/2 top-0 h-px w-[min(72rem,88vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-line-2 to-transparent"
        aria-hidden="true"
      />
      <div className="orb orb-a right-[-8%] top-[10%] h-[420px] w-[420px] bg-ember" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* final CTA — notched black card on an orange dot-matrix band (reference closer) */}
        <Reveal>
          <div className="dither-band chamfer-lg p-2 sm:p-3">
            <div className="chamfer-lg bg-[#0a0a10] px-6 py-12 text-center sm:px-12 sm:py-16">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-amber">
                [06] · Status: Open to work
              </p>
              <h2 className="mega mx-auto mt-5 max-w-3xl text-[1.5rem] leading-[1.15] text-snow sm:text-[2rem] lg:text-[2.3rem]">
                <SplitChars text="Let's build what comes next." />
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-fog sm:text-[16px]">
                Agentic AI systems, automation pipelines, or a full product build —
                if it's a problem worth engineering, I'd like to hear about it.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <a href={`mailto:${site.email}`} className="btn btn-primary">
                  <MailIcon className="h-4 w-4" /> Start a Conversation
                </a>
                <a href={site.resume} download className="btn btn-ghost">
                  <DownloadIcon className="h-4 w-4" /> Download Resume
                </a>
              </div>
              <div className="mt-9 border-t border-line pt-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog">
                  {site.email} <span className="mx-2 text-ember">■</span> India · Remote-friendly
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-20">
        <SectionHeading
          eyebrow="Contact Channels"
          title="Reach me directly."
          description="Whether it's an agentic AI system, an automation pipeline, or a full product build — I'm open to collaborations, freelance work and conversations with product teams."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* channels */}
          <div className="flex flex-col gap-4">
            <Reveal delay={80}>
              <a
                href={`mailto:${site.email}`}
                className="panel panel-hover group flex items-center gap-4 p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber/20 to-ember/20 text-amber">
                  <MailIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">Email</span>
                  <span className="mt-0.5 block text-[15px] font-medium text-snow transition-colors group-hover:text-amber">
                    {site.email}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={140}>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="panel panel-hover group flex items-center gap-4 p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400/20 to-blue-500/20 text-sky-300">
                  <LinkedInIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">LinkedIn</span>
                  <span className="mt-0.5 block text-[15px] font-medium text-snow transition-colors group-hover:text-sky-300">
                    Connect with me professionally
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={200}>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="panel panel-hover group flex items-center gap-4 p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 text-mist">
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">GitHub</span>
                  <span className="mt-0.5 block text-[15px] font-medium text-snow transition-colors group-hover:text-snow">
                    Explore the code behind these projects
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal delay={260}>
              <div className="panel flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">Resume</p>
                  <p className="mt-1 text-[15px] font-medium text-snow">Full background & technical summary</p>
                </div>
                <a href={site.resume} download className="btn btn-primary !py-2.5 !text-[13px]">
                  <DownloadIcon className="h-4 w-4" /> Download
                </a>
              </div>
            </Reveal>
          </div>

          {/* form */}
          <Reveal delay={160}>
            <form onSubmit={handleSubmit} className="panel h-full p-7 sm:p-8" noValidate>
              <h3 className="font-display text-[15px] font-bold uppercase tracking-[0.08em] text-snow">Send a message</h3>
              <p className="mt-1.5 text-[13px] text-fog">
                Opens your email client with the message pre-filled — nothing is stored on this site.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-fog">Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setStatus("idle"); }}
                    placeholder="Your name"
                    autoComplete="name"
                    className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-sm text-snow placeholder:text-fog/50 transition-colors focus:border-amber/50 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-fog">Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setStatus("idle"); }}
                    placeholder="you@company.com"
                    autoComplete="email"
                    className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-sm text-snow placeholder:text-fog/50 transition-colors focus:border-amber/50 focus:outline-none"
                  />
                </label>
              </div>

              <label className="mt-4 block">
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-fog">Message</span>
                <textarea
                  value={message}
                  onChange={(e) => { setMessage(e.target.value); setStatus("idle"); }}
                  placeholder="Tell me about the problem you're solving…"
                  rows={6}
                  className="w-full resize-none rounded-xl border border-line bg-ink/70 px-4 py-3 text-sm leading-relaxed text-snow placeholder:text-fog/50 transition-colors focus:border-amber/50 focus:outline-none"
                />
              </label>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button type="submit" className="btn btn-primary">
                  <SendIcon className="h-4 w-4" /> Send Message
                </button>
                {status === "invalid" && (
                  <p role="alert" className="text-[13px] text-ember">Please fill in all fields with a valid email.</p>
                )}
                {status === "sent" && (
                  <p role="status" className="text-[13px] text-green-400">
                    Your email client should now be open with the message ready to send.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
        </div>
      </div>
    </section>
  );
}
