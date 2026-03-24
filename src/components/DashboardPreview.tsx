"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/* ── Dashboard Widget Data ────────────────────────── */
const agentStatusList = [
  { name: "Scout Agent", status: "Active", icon: "🔍", color: "#22D3EE" },
  { name: "Analyzer Agent", status: "Active", icon: "📊", color: "#3B82F6" },
  { name: "Writer Agent", status: "Processing", icon: "✍️", color: "#8B5CF6" },
  { name: "Coach Agent", status: "Active", icon: "🎯", color: "#22C55E" },
  { name: "Reporter Agent", status: "Idle", icon: "📋", color: "#EAB308" },
];

const matchScores = [
  { company: "Google", role: "SWE III", score: 92 },
  { company: "Meta", role: "ML Engineer", score: 89 },
  { company: "Stripe", role: "Full Stack", score: 85 },
  { company: "Notion", role: "Frontend", score: 82 },
  { company: "Linear", role: "SWE", score: 78 },
];

const skillGaps = [
  { skill: "System Design", level: 85, color: "#22D3EE" },
  { skill: "React/Next.js", level: 92, color: "#3B82F6" },
  { skill: "Python/ML", level: 68, color: "#8B5CF6" },
  { skill: "Docker/K8s", level: 45, color: "#EAB308" },
  { skill: "SQL/NoSQL", level: 78, color: "#22C55E" },
];

function AnimatedCard({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-card rounded-2xl p-5 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ── Circular Progress Ring ───────────────────── */
function ProgressRing({ percentage, size = 120 }: { percentage: number; size?: number }) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
        />
        {/* Progress ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          fill="none"
          stroke="url(#progressGradient)"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-hf-white">{percentage}%</span>
        <span className="text-[10px] text-hf-muted">Ready</span>
      </div>
    </div>
  );
}

/* ── Bar chart for match scores ───────────────── */
function MatchScoreChart() {
  return (
    <div className="space-y-3">
      {matchScores.map((item, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="w-24 text-xs text-hf-muted truncate">{item.company}</div>
          <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${item.score}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, #22D3EE ${100 - item.score}%, #3B82F6 50%, #8B5CF6 100%)`,
              }}
            />
          </div>
          <span className="text-xs font-semibold text-hf-white w-8 text-right">
            {item.score}%
          </span>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPreview() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="dashboard" className="relative py-20 lg:py-32" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold text-hf-cyan uppercase tracking-widest mb-3">
            Dashboard Preview
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Everything at a{" "}
            <span className="gradient-text">Glance</span>
          </h2>
          <p className="mt-4 text-hf-muted max-w-xl mx-auto">
            Monitor your entire job search pipeline with a real-time dashboard
            powered by five specialized AI agents.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {/* Match Scores — spans 2 cols */}
          <AnimatedCard className="lg:col-span-2" delay={0.1}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-hf-white">Job Match Scores</h3>
              <span className="text-[10px] text-hf-muted px-2 py-0.5 rounded-full bg-white/5">
                This Week
              </span>
            </div>
            <MatchScoreChart />
          </AnimatedCard>

          {/* Interview Readiness */}
          <AnimatedCard delay={0.2}>
            <h3 className="text-sm font-semibold text-hf-white mb-4">
              Interview Readiness
            </h3>
            <div className="flex flex-col items-center">
              <ProgressRing percentage={73} />
              <div className="mt-4 grid grid-cols-3 gap-3 w-full text-center">
                <div>
                  <div className="text-xs font-semibold text-hf-white">12</div>
                  <div className="text-[10px] text-hf-muted">Sessions</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-hf-cyan">89%</div>
                  <div className="text-[10px] text-hf-muted">Accuracy</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-hf-purple">5</div>
                  <div className="text-[10px] text-hf-muted">Mock OAs</div>
                </div>
              </div>
            </div>
          </AnimatedCard>

          {/* Agent Status */}
          <AnimatedCard delay={0.3}>
            <h3 className="text-sm font-semibold text-hf-white mb-4">
              Agent Status
            </h3>
            <div className="space-y-3">
              {agentStatusList.map((agent, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{agent.icon}</span>
                    <span className="text-xs text-hf-muted">{agent.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      {agent.status === "Active" && (
                        <span
                          className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                          style={{ backgroundColor: agent.color }}
                        />
                      )}
                      <span
                        className="relative inline-flex rounded-full h-2 w-2"
                        style={{
                          backgroundColor:
                            agent.status === "Active"
                              ? agent.color
                              : agent.status === "Processing"
                                ? "#EAB308"
                                : "#64748B",
                        }}
                      />
                    </span>
                    <span
                      className="text-[10px] font-medium"
                      style={{
                        color:
                          agent.status === "Active"
                            ? agent.color
                            : agent.status === "Processing"
                              ? "#EAB308"
                              : "#64748B",
                      }}
                    >
                      {agent.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedCard>

          {/* Skill Gap Analysis — spans 2 cols */}
          <AnimatedCard className="lg:col-span-2" delay={0.4}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-hf-white">Skill Gap Analysis</h3>
              <span className="text-[10px] text-hf-muted px-2 py-0.5 rounded-full bg-white/5">
                Based on target roles
              </span>
            </div>
            <div className="space-y-3">
              {skillGaps.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-28 text-xs text-hf-muted">{item.skill}</div>
                  <div className="flex-1 h-2.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-hf-white w-8 text-right">
                    {item.level}%
                  </span>
                </div>
              ))}
            </div>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}
