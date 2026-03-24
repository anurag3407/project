"use client";

import AgentNode from "./AgentNode";
import LogsPanel from "./LogsPanel";

const agents = [
  {
    name: "Scout Agent",
    icon: "🔍",
    status: "active" as const,
    description: "Scraping job listings",
    color: "#22D3EE",
    x: 15,
    y: 20,
  },
  {
    name: "Analyzer Agent",
    icon: "📊",
    status: "active" as const,
    description: "Matching & ranking",
    color: "#3B82F6",
    x: 15,
    y: 55,
  },
  {
    name: "Writer Agent",
    icon: "✍️",
    status: "processing" as const,
    description: "Generating resume",
    color: "#8B5CF6",
    x: 15,
    y: 90,
  },
  {
    name: "Coach Agent",
    icon: "🎯",
    status: "active" as const,
    description: "Interview prep",
    color: "#22C55E",
    x: 50,
    y: 22,
  },
  {
    name: "Reporter Agent",
    icon: "📋",
    status: "idle" as const,
    description: "Daily digest ready",
    color: "#EAB308",
    x: 50,
    y: 78,
  },
];

/* ── SVG connection paths ── */
const connections = [
  // Scout → Orchestrator
  { from: { x: 28, y: 20 }, to: { x: 42, y: 50 }, color: "#22D3EE" },
  // Analyzer → Orchestrator
  { from: { x: 28, y: 55 }, to: { x: 42, y: 50 }, color: "#3B82F6" },
  // Writer → Orchestrator
  { from: { x: 28, y: 88 }, to: { x: 42, y: 55 }, color: "#8B5CF6" },
  // Coach → Orchestrator
  { from: { x: 50, y: 32 }, to: { x: 45, y: 45 }, color: "#22C55E" },
  // Reporter → Orchestrator
  { from: { x: 50, y: 70 }, to: { x: 45, y: 55 }, color: "#EAB308" },
];

export default function OrchestrationUI() {
  return (
    <div className="w-full h-full grid grid-cols-1 lg:grid-cols-[1fr_280px] bg-hf-dark/80 rounded-lg overflow-hidden">
      {/* Left: Agent Node Graph */}
      <div className="relative min-h-[300px] lg:min-h-0 grid-pattern p-4">
        {/* Glow in center */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-[40%] -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-hf-blue/10 blur-3xl" />
        </div>

        {/* SVG Connection Lines */}
        <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
          {connections.map((conn, i) => (
            <line
              key={i}
              x1={`${conn.from.x}%`}
              y1={`${conn.from.y}%`}
              x2={`${conn.to.x}%`}
              y2={`${conn.to.y}%`}
              stroke={conn.color}
              strokeWidth="1.5"
              strokeOpacity="0.4"
              className="pulse-line"
            />
          ))}
        </svg>

        {/* Central Orchestrator Node */}
        <div
          className="absolute z-10"
          style={{
            left: "42%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-hf-cyan/20 via-hf-blue/20 to-hf-purple/20 blur-xl scale-150" />
            <div className="relative glass-card rounded-xl px-4 py-3 border-hf-blue/30">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-hf-cyan via-hf-blue to-hf-purple flex items-center justify-center text-white text-lg">
                  ⚡
                </div>
                <div>
                  <span className="text-xs font-bold text-hf-white block">
                    Orchestrator
                  </span>
                  <span className="text-[10px] text-hf-cyan">
                    Coordinating 5 agents
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Agent Nodes */}
        <div className="relative z-10 w-full h-full">
          {agents.map((agent, i) => (
            <AgentNode key={i} {...agent} delay={i * 0.15} />
          ))}
        </div>
      </div>

      {/* Right: Logs Panel */}
      <div className="border-t lg:border-t-0 lg:border-l border-hf-border bg-hf-dark/60">
        <LogsPanel />
      </div>
    </div>
  );
}
