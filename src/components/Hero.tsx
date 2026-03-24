"use client";

import { motion } from "framer-motion";
import MacbookMockup from "./MacbookMockup";

const partnerLogos = [
  "LinkedIn",
  "Indeed",
  "Glassdoor",
  "Google Jobs",
  "AngelList",
  "Wellfound",
];

export default function Hero() {
  return (
    <section className="relative pt-32 pb-12 lg:pb-20 overflow-hidden">
      {/* Radial glow behind hero content */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-b from-hf-blue/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-hf-cyan/20 text-xs font-medium text-hf-cyan">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-hf-cyan opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-hf-cyan" />
            </span>
            The Future of Job Search is Agentic
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight max-w-4xl mx-auto"
        >
          Automate Your Career
          <br />
          with{" "}
          <span className="gradient-text">HireFlow</span> AI
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 text-center text-base sm:text-lg text-hf-muted max-w-2xl mx-auto leading-relaxed"
        >
          The world&apos;s first Agentic Multi-Agent System that scrapes,
          analyzes, writes, and coaches you to your next role — all on autopilot.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#"
            className="btn-shimmer px-8 py-3 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
          >
            Get Started Free
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a
            href="#"
            className="px-8 py-3 rounded-xl text-sm font-semibold text-hf-muted border border-hf-border hover:border-hf-border-light hover:text-hf-white transition-all duration-300 flex items-center gap-2 hover:bg-white/5"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Watch Demo
          </a>
        </motion.div>

        {/* MacBook Mockup */}
        <div className="mt-16 lg:mt-20">
          <MacbookMockup />
        </div>

        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 lg:mt-20"
        >
          <p className="text-center text-xs text-hf-muted/50 uppercase tracking-widest mb-6">
            Scraping jobs from top platforms
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
            {partnerLogos.map((logo) => (
              <span
                key={logo}
                className="text-sm font-semibold text-hf-muted/30 hover:text-hf-muted/60 transition-colors duration-300"
              >
                {logo}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
