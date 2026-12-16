"use client";

import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Engineering from "./Engineering";
import Timeline from "./Timeline";
import Contact from "./Contact";
import Footer from "./Footer";
import WaveBackground from "./WaveBackground";
import { nav } from "@/lib/site";

const SECTION_IDS = nav.map((n) => n.href.slice(1));

/**
 * Tab-based single-page router (video reference):
 * – "Home" shows the FULL scrolling page — every section stacked, like the
 *   reference site's long landing page.
 * – Any other tab (Projects, About, …) shows ONLY that section, hiding all
 *   the other information.
 * The active section lives in the URL hash (#projects) so refresh / back /
 * forward keep working. All in-page `#section` anchors are routed through one
 * document-level click handler so every link switches tabs consistently.
 */
export default function HomeClient() {
  const [active, setActive] = useState<string>("home");

  /* ---------- sync state ↔ URL hash ---------- */
  useEffect(() => {
    const applyHash = () => {
      const id = window.location.hash.replace("#", "");
      setActive(SECTION_IDS.includes(id) ? id : "home");
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  /* ---------- route every in-page #anchor click through the tab system ---------- */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const a = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.length <= 1 || !SECTION_IDS.includes(href.slice(1))) return;
      e.preventDefault();
      if (window.location.hash === href) {
        // same tab clicked again — just glide back to its top
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.location.hash = href; // fires hashchange → setActive
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  /* ---------- a freshly shown section always starts at the top ---------- */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [active]);

  return (
    <div className="relative min-h-screen">
      {/* global 3D light wave background (behind everything) */}
      <WaveBackground />

      {/* vertical hairline column rules (video reference) */}
      <div className="hairlines" aria-hidden="true" />

      <Navbar active={active} />

      <main id="main" className="relative z-10">
        <div key={active} className="section-enter">
          {active === "home" ? (
            /* Home = the complete page, every section, long scroll */
            <>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Engineering />
              <Timeline />
              <Contact />
            </>
          ) : (
            /* Specific tabs show only their own section */
            <>
              {active === "about" && <About />}
              {active === "expertise" && <Skills />}
              {active === "projects" && <Projects />}
              {active === "engineering" && <Engineering />}
              {active === "journey" && <Timeline />}
              {active === "contact" && <Contact />}
            </>
          )}
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
