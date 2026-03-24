"use client";

import { useEffect, useState, useRef } from "react";

const agentLogs = [
  { agent: "Scout", color: "#22D3EE", message: "Initializing web scraper modules..." },
  { agent: "Scout", color: "#22D3EE", message: "Scanning LinkedIn, Indeed, Glassdoor..." },
  { agent: "Scout", color: "#22D3EE", message: "Found 142 new job listings" },
  { agent: "Scout", color: "#22D3EE", message: "Normalizing 142 job listings..." },
  { agent: "Analyzer", color: "#3B82F6", message: "Loading skill embeddings from Pinecone..." },
  { agent: "Analyzer", color: "#3B82F6", message: "Semantic match: 'Full Stack Developer' → 89% match" },
  { agent: "Analyzer", color: "#3B82F6", message: "Skill gap detected: Docker, Kubernetes" },
  { agent: "Analyzer", color: "#3B82F6", message: "Ranked 42 positions by compatibility score" },
  { agent: "Writer", color: "#8B5CF6", message: "Generating ATS-optimized LaTeX resume..." },
  { agent: "Writer", color: "#8B5CF6", message: "Tailoring cover letter for Google SWE role..." },
  { agent: "Writer", color: "#8B5CF6", message: "ATS compatibility score: 94/100 ✓" },
  { agent: "Coach", color: "#22C55E", message: "Preparing behavioral interview simulation..." },
  { agent: "Coach", color: "#22C55E", message: "Loading LeetCode-style coding challenges..." },
  { agent: "Coach", color: "#22C55E", message: "Session ready: System Design — URL Shortener" },
  { agent: "Reporter", color: "#EAB308", message: "Compiling daily digest report..." },
  { agent: "Reporter", color: "#EAB308", message: "Dashboard updated: 3 interviews scheduled" },
  { agent: "Reporter", color: "#EAB308", message: "Follow-up reminder set for Amazon (Day 5)" },
  { agent: "Scout", color: "#22D3EE", message: "New posting detected: Meta ML Engineer" },
  { agent: "Analyzer", color: "#3B82F6", message: "Running compatibility analysis on Meta role..." },
  { agent: "Analyzer", color: "#3B82F6", message: "Match score: 92% — Strong candidate" },
];

export default function LogsPanel() {
  const [visibleLogs, setVisibleLogs] = useState<typeof agentLogs>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLogs((prev) => {
        const newLog = agentLogs[indexRef.current % agentLogs.length];
        indexRef.current++;
        const updated = [...prev, newLog];
        // Keep last 12 logs visible
        return updated.slice(-12);
      });
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleLogs]);

  const getTimestamp = (idx: number) => {
    const h = String(10 + Math.floor(idx / 6)).padStart(2, "0");
    const m = String((idx * 3) % 60).padStart(2, "0");
    const s = String((idx * 7) % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-hf-border">
        <div className="w-2 h-2 rounded-full bg-hf-green animate-pulse" />
        <span className="text-[10px] font-semibold text-hf-muted uppercase tracking-wider">
          Live Agent Logs
        </span>
      </div>

      {/* Logs */}
      <div ref={scrollRef} className="flex-1 overflow-hidden px-3 py-2 space-y-1">
        {visibleLogs.map((log, i) => (
          <div key={`${indexRef.current}-${i}`} className="log-entry flex gap-2 text-[10px] font-mono leading-relaxed">
            <span className="text-hf-muted/50 shrink-0">
              {getTimestamp(i)}
            </span>
            <span
              className="font-semibold shrink-0"
              style={{ color: log.color }}
            >
              [{log.agent}]
            </span>
            <span className="text-hf-muted">{log.message}</span>
          </div>
        ))}

        {/* Blinking cursor */}
        <div className="flex items-center gap-1 text-[10px] font-mono text-hf-muted/50">
          <span>{">"}</span>
          <span className="w-1.5 h-3 bg-hf-cyan/80 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
