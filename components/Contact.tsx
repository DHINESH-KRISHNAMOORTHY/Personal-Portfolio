"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import Reveal from "./Reveal";
import SectionHeading, { SplitChars } from "./SectionHeading";
import { GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon, SendIcon } from "./icons";

type Status = "idle" | "invalid" | "submitting" | "success" | "error";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const submissionId = useRef<string | null>(null);
  const sending = useRef(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting" || sending.current) return;
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("invalid");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("invalid");
      return;
    }
    setStatus("submitting");
    sending.current = true;
    submissionId.current ??= crypto.randomUUID();
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          website,
          source: "contact_form",
          submission_id: submissionId.current,
        }),
      });
      const result = await response.json().catch(() => null) as { success?: boolean } | null;
      if (response.ok && result?.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        submissionId.current = null;
      } else if ([400, 413, 415].includes(response.status)) {
        setStatus("invalid");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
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
                if it’s a problem worth engineering, I’d like to hear about it.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Link href="/conversation" className="btn btn-primary">
                  <MailIcon className="h-4 w-4" /> Start a Conversation
                </Link>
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

            {site.mobileNumber && (
              <Reveal delay={120}>
                <a
                  href={`tel:${site.mobileNumber.replace(/[^\d+]/g, "")}`}
                  className="panel panel-hover group flex items-center gap-4 p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber/20 to-ember/20 text-xl text-amber" aria-hidden="true">☎</span>
                  <span>
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog">Phone</span>
                    <span className="mt-0.5 block text-[15px] font-medium text-snow transition-colors group-hover:text-amber">
                      {site.mobileNumber}
                    </span>
                  </span>
                </a>
              </Reveal>
            )}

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
                <div className="flex flex-wrap gap-2">
                  <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5 !text-[13px]">
                    View PDF
                  </a>
                  <a href={site.resume} download className="btn btn-primary !py-2.5 !text-[13px]">
                    <DownloadIcon className="h-4 w-4" /> Download
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* form */}
          <Reveal delay={160}>
            <form onSubmit={handleSubmit} className="panel h-full p-7 sm:p-8" noValidate>
              <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  autoComplete="off"
                  tabIndex={-1}
                />
              </div>
              <h3 className="font-display text-[15px] font-bold uppercase tracking-[0.08em] text-snow">Send a message</h3>
              <p className="mt-1.5 text-[13px] text-fog">
                Your message is stored securely so I can follow up.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-fog">Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => { setName(e.target.value); if (status !== "submitting") { setStatus("idle"); submissionId.current = null; } }}
                    maxLength={100}
                    placeholder="Your name"
                    autoComplete="name"
                    className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-sm text-snow placeholder:text-fog/75 transition-colors focus:border-amber/50 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-fog">Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (status !== "submitting") { setStatus("idle"); submissionId.current = null; } }}
                    maxLength={254}
                    placeholder="you@company.com"
                    autoComplete="email"
                    className="w-full rounded-xl border border-line bg-ink/70 px-4 py-3 text-sm text-snow placeholder:text-fog/75 transition-colors focus:border-amber/50 focus:outline-none"
                  />
                </label>
              </div>

              <label className="mt-4 block">
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-fog">Message</span>
                <textarea
                  value={message}
                  onChange={(e) => { setMessage(e.target.value); if (status !== "submitting") { setStatus("idle"); submissionId.current = null; } }}
                  placeholder="Tell me about the problem you're solving…"
                  rows={6}
                  maxLength={5000}
                  className="w-full resize-none rounded-xl border border-line bg-ink/70 px-4 py-3 text-sm leading-relaxed text-snow placeholder:text-fog/75 transition-colors focus:border-amber/50 focus:outline-none"
                />
              </label>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
                  <SendIcon className="h-4 w-4" /> {status === "submitting" ? "Sending…" : "Send Message"}
                </button>
                {status === "invalid" && (
                  <p role="alert" className="text-[13px] text-ember">Please check your details and try again.</p>
                )}
                {status === "success" && (
                  <p role="status" className="text-[13px] text-green-400">
                    Your message has been received. Thank you for reaching out.
                  </p>
                )}
                {status === "error" && (
                  <p role="alert" className="text-[13px] text-ember">
                    We couldn’t submit your message. Please try again.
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
