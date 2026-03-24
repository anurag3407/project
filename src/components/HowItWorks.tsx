"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Upload Your Profile",
    description:
      "Upload your resume, LinkedIn profile, and set your preferences — target roles, locations, salary range, and skills.",
    icon: "📤",
    color: "#22D3EE",
    agent: "System",
  },
  {
    number: "02",
    title: "Discover Opportunities",
    description:
      "Scout Agent scrapes 12+ job platforms, normalizes listings, and surfaces the most relevant opportunities for you.",
    icon: "🔍",
    color: "#22D3EE",
    agent: "Scout Agent",
  },
  {
    number: "03",
    title: "Smart Matching",
    description:
      "Analyzer Agent performs semantic similarity checking using vector embeddings, providing match scores and skill gap analysis.",
    icon: "📊",
    color: "#3B82F6",
    agent: "Analyzer Agent",
  },
  {
    number: "04",
    title: "Generate Applications",
    description:
      "Writer Agent creates ATS-optimized LaTeX resumes and personalized cover letters tailored to each role.",
    icon: "✍️",
    color: "#8B5CF6",
    agent: "Writer Agent",
  },
  {
    number: "05",
    title: "Interview Prep",
    description:
      "Coach Agent runs simulated technical interviews, live coding challenges, and behavioral practice sessions with AI feedback.",
    icon: "🎯",
    color: "#22C55E",
    agent: "Coach Agent",
  },
  {
    number: "06",
    title: "Track & Report",
    description:
      "Reporter Agent compiles daily digests, tracks application statuses, and sends automated follow-up reminders.",
    icon: "📋",
    color: "#EAB308",
    agent: "Reporter Agent",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="relative py-20 lg:py-32" ref={ref}>
      {/* Subtle radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-hf-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold text-hf-cyan uppercase tracking-widest mb-3">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            From Upload to{" "}
            <span className="gradient-text">Interview Ready</span>
          </h2>
          <p className="mt-4 text-hf-muted max-w-xl mx-auto">
            Six steps, fully automated. HireFlow AI transforms your job search
            from months of manual work to days of intelligent automation.
          </p>
        </motion.div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Vertical connecting line - desktop only */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-hf-border to-transparent" />

          <div className="space-y-8 lg:space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative flex flex-col lg:flex-row items-center gap-6 lg:gap-12 ${
                  i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    i % 2 === 0 ? "lg:text-right" : "lg:text-left"
                  }`}
                >
                  <div
                    className={`glass-card rounded-2xl p-6 inline-block max-w-md ${
                      i % 2 === 0 ? "lg:ml-auto" : "lg:mr-auto"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                        style={{
                          color: step.color,
                          backgroundColor: `${step.color}15`,
                        }}
                      >
                        {step.agent}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-hf-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-hf-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center node */}
                <div className="relative z-10 shrink-0">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-xl glass border"
                    style={{
                      borderColor: `${step.color}30`,
                      boxShadow: `0 0 20px ${step.color}20`,
                    }}
                  >
                    {step.icon}
                  </div>
                  {/* Step number */}
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Empty space for alignment */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
