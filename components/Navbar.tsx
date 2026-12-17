"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { nav, site } from "@/lib/site";
import { MenuIcon, CloseIcon } from "./icons";

interface NavbarProps {
  active: string;
}

/**
 * Tab-style navigation. The active tab is styled with the signature orange
 * (matching the reference design); clicks are plain `#section` anchors that
 * the HomeClient router intercepts to show only the selected section.
 */
export default function Navbar({ active }: NavbarProps) {
  const pathname = usePathname();
  const onConversationPage = pathname === "/conversation";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /** Close the menu; the global router in HomeClient handles the navigation. */
  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* orange ticker marquee — always visible (reference: deadline bar) */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {[
                "Available for AI engineering & automation work",
                "Jayadev Labs — building what comes next",
                "Agentic AI · RAG · ML · Full-Stack",
                "Open to freelance & collaborations",
              ].map((t) => (
                <span key={t} className="ticker-item">
                  {t}
                  <span className="ticker-sep" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-ink/85 backdrop-blur-xl shadow-[0_8px_40px_-16px_rgba(0,0,0,0.8)]"
            : "border-b border-transparent bg-ink/40 backdrop-blur-md"
        }`}
      >
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <a href={onConversationPage ? "/" : "#home"} className="group flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full ring-1 ring-white/10 transition-shadow duration-300 group-hover:ring-amber/60 group-hover:shadow-[0_0_18px_-2px_rgba(255,101,0,0.55)]">
            <Image
              src="/images/logo.webp"
              alt=""
              width={40}
              height={40}
              priority
              className="h-full w-full object-cover"
            />
          </span>
          <span className="font-display text-[14px] font-bold uppercase tracking-[0.1em] text-snow">
            {site.brand}
            <span className="ml-2 hidden font-mono text-[10px] font-normal uppercase tracking-[0.2em] text-fog sm:inline">
              by Dhinesh
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={onConversationPage ? `/${item.href}` : item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-lg px-3 py-2 font-mono text-[12px] font-medium uppercase tracking-[0.1em] transition-colors duration-300 ${
                    isActive ? "text-amber" : "text-mist hover:bg-white/5 hover:text-snow"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-gradient-to-r from-amber to-ember transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link href="/conversation" className="btn btn-primary hidden !px-5 !py-2.5 !text-[13px] lg:inline-flex">
            Hire Me
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-mist transition-colors hover:border-line-2 hover:text-snow lg:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
        </nav>
      </div>

      {/* Mobile menu — fully opaque so the page behind is never visible */}
      <div
        className={`fixed inset-x-0 top-[106px] bottom-0 z-40 origin-top border-t border-line bg-ink transition-all duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <ul className="flex h-full flex-col gap-1 overflow-y-auto px-6 py-8">
          {nav.map((item, i) => {
            const isActive = active === item.href.slice(1);
            return (
              <li key={item.href} style={{ transitionDelay: `${i * 40}ms` }}>
                <a
                  href={onConversationPage ? `/${item.href}` : item.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3.5 font-display text-[15px] font-bold uppercase tracking-[0.08em] transition-colors hover:bg-white/5 hover:text-amber ${
                    isActive ? "text-amber" : "text-mist"
                  }`}
                >
                  <span className="mr-3 font-mono text-xs text-amber/70">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            );
          })}
          <li className="mt-4 px-4">
            <Link href="/conversation" onClick={closeMenu} className="btn btn-primary w-full">
              Hire Me
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
