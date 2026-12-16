/**
 * Central site configuration.
 * ───────────────────────────
 * TODO (personalize): replace the placeholder GitHub / LinkedIn / email
 * values below with your real profile URLs and email address.
 */
export const site = {
  name: "Dhinesh",
  brand: "Jayadev Labs",
  role: "AI Engineer · AI Automation Developer · Full-Stack Developer",
  headline: "Engineering Intelligence. Building What Comes Next.",
  subheadline:
    "I build intelligent AI systems, autonomous workflows, and software solutions that transform complex problems into practical products.",
  email: "dhinesh@jayadevlabs.dev", // TODO: replace with your real email
  github: "https://github.com/dhinesh", // TODO: replace with your GitHub profile
  linkedin: "https://www.linkedin.com/in/dhinesh", // TODO: replace with your LinkedIn profile
  resume: "/resume.pdf",
  location: "India · Open to remote & international collaboration",
} as const;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Engineering", href: "#engineering" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
] as const;
