import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HireFlow AI — Automate Your Career with Agentic AI",
  description:
    "The world's first Agentic Multi-Agent System that scrapes, analyzes, writes, and coaches you to your next role. Five specialized AI agents working in concert to automate your entire job search.",
  keywords: [
    "AI job search",
    "agentic AI",
    "resume optimization",
    "interview prep",
    "ATS resume",
    "multi-agent system",
  ],
  openGraph: {
    title: "HireFlow AI — Automate Your Career",
    description:
      "Five specialized AI agents that scrape, analyze, write, and coach you to your next role.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen font-[family-name:var(--font-inter)] antialiased">
        {children}
      </body>
    </html>
  );
}
