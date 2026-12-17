/**
 * Central site configuration.
 * ───────────────────────────
 */
export const site = {
  name: "Dhinesh",
  brand: "Jayadev Labs",
  role: "AI Engineer · AI Automation Developer · Full-Stack Developer",
  headline: "Engineering Intelligence. Building What Comes Next.",
  subheadline:
    "I build intelligent AI systems, autonomous workflows, and software solutions that transform complex problems into practical products.",
  email: "futuredhin2007@gmail.com",
  github: "https://github.com/DHINESH-KRISHNAMOORTHY",
  linkedin: "https://www.linkedin.com/in/dhinesh-k-aa3b2036b",
  // Update this central value if your public contact number changes.
  mobileNumber: "+91 70105 38607" as string,
  resume: "/resume/Dhinesh_Resume.pdf",
  achievementImages: {
    pyExpo: "/images/achievements/py-expo-2026-special-appreciation.webp",
    // Replace this independent slot when the second achievement image is provided.
    secondary: "" as string,
  },
  location: "India · Open to remote & international collaboration",
  codingProfiles: [
    { name: "LeetCode", url: "https://leetcode.com/u/DHINESH_K_24/", icon: "leetcode" },
    { name: "CodeChef", url: "https://www.codechef.com/users/dhinesh_2026", icon: "codechef" },
    { name: "HackerRank", url: "https://www.hackerrank.com/profile/luckydhinesh2007", icon: "hackerrank" },
  ],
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
