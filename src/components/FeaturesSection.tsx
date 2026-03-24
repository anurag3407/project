"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: "🔍",
    title: "Intelligent Job Discovery",
    description:
      "Scout Agent scrapes and normalizes job listings across 12+ platforms using rotating proxies and human-like browsing patterns.",
    color: "#22D3EE",
    stat: "12+ Platforms",
  },
  {
    icon: "📊",
    title: "Semantic Skill Matching",
    description:
      "Analyzer Agent uses Pinecone vector embeddings to perform deep semantic skill matching with customized gap analysis.",
    color: "#3B82F6",
    stat: "89% Avg Match",
  },
  {
    icon: "✍️",
    title: "ATS-Optimized Resumes",
    description:
      "Writer Agent generates LaTeX resumes and personalized cover letters that pass through ATS filters with 94%+ compatibility.",
    color: "#8B5CF6",
    stat: "94% ATS Score",
  },
  {
    icon: "🎯",
    title: "Interview Coaching",
    description:
      "Coach Agent provides simulated OA coding challenges, live coding sessions, and behavioral interview practice with real-time feedback.",
    color: "#22C55E",
    stat: "AI-Powered",
  },
  {
    icon: "📋",
    title: "Automated Reporting",
    description:
      "Reporter Agent manages daily digests, follow-up reminders, and provides a centralized dashboard for tracking all applications.",
    color: "#EAB308",
    stat: "Daily Digests",
  },
  {
    icon: "🔒",
    title: "Enterprise Security",
    description:
      "End-to-end encryption, GDPR/DPDP compliance, and a fact-checking layer to prevent LLM hallucinations in all outputs.",
    color: "#EF4444",
    stat: "E2E Encrypted",
  },
];

export default function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="relative py-20 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold text-hf-cyan uppercase tracking-widest mb-3">
            The Platform
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Five Agents,{" "}
            <span className="gradient-text">One Mission</span>
          </h2>
          <p className="mt-4 text-hf-muted max-w-xl mx-auto">
            HireFlow AI brings together five specialized agents that work in
            concert to automate your entire job search pipeline.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-card rounded-2xl p-6 group relative overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
                style={{ backgroundColor: `${feature.color}15` }}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4"
                  style={{ background: `${feature.color}15` }}
                >
                  {feature.icon}
                </div>

                <h3 className="text-base font-semibold text-hf-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-hf-muted leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Stat badge */}
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold"
                  style={{
                    color: feature.color,
                    backgroundColor: `${feature.color}12`,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: feature.color }} />
                  {feature.stat}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
