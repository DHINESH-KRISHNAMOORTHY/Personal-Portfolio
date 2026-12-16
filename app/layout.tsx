import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

const siteUrl = "https://jayadevlabs.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dhinesh — AI Engineer | AI Automation Developer | Full-Stack Developer",
    template: "%s | Dhinesh · Jayadev Labs",
  },
  description:
    "Dhinesh builds intelligent AI systems, autonomous agentic workflows, and scalable software. Portfolio featuring ATLAS AI, Silent Churn Detection Agent, CreatorOps AI and more — by Jayadev Labs.",
  keywords: [
    "AI Engineer",
    "AI Automation Developer",
    "Full-Stack Developer",
    "Agentic AI",
    "LLM Integration",
    "RAG Systems",
    "n8n Automation",
    "Jayadev Labs",
    "Dhinesh",
  ],
  authors: [{ name: "Dhinesh" }],
  creator: "Dhinesh",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Dhinesh — Engineering Intelligence. Building What Comes Next.",
    description:
      "Intelligent AI systems, autonomous workflows, and software solutions that transform complex problems into practical products.",
    siteName: "Jayadev Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhinesh — AI Engineer | AI Automation Developer",
    description:
      "Intelligent AI systems, autonomous workflows, and practical software products. Jayadev Labs.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#06060a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth ${manrope.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
