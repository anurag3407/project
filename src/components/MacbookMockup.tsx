"use client";

import { motion } from "framer-motion";
import OrchestrationUI from "./OrchestrationUI";

export default function MacbookMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 2 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className="relative w-full max-w-5xl mx-auto"
      style={{ perspective: "1500px" }}
    >
      {/* Glow underneath the MacBook */}
      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-r from-hf-cyan/20 via-hf-blue/30 to-hf-purple/20 blur-3xl rounded-full opacity-60" />

      {/* MacBook Frame */}
      <div
        className="relative rounded-t-xl overflow-hidden border border-hf-border"
        style={{
          background: "linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Top Bar - Toolbar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0d0d1a]/90 border-b border-hf-border">
          {/* Traffic Lights */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#28CA42]" />
          </div>

          {/* Address Bar */}
          <div className="flex-1 max-w-md mx-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/5">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-hf-muted/50"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span className="text-[11px] text-hf-muted/60 font-mono">
                app.hireflow.ai/orchestration
              </span>
            </div>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-2 text-hf-muted/40">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </div>
        </div>

        {/* Screen Content */}
        <div className="relative" style={{ minHeight: "420px" }}>
          <OrchestrationUI />
        </div>
      </div>

      {/* MacBook Bottom Chin */}
      <div
        className="relative h-5 rounded-b-xl overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #1a1a2e 0%, #12121e 100%)",
          borderLeft: "1px solid rgba(255,255,255,0.08)",
          borderRight: "1px solid rgba(255,255,255,0.08)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 rounded-b bg-hf-surface/60" />
      </div>

      {/* Keyboard / Stand hint */}
      <div className="relative mx-auto h-2 rounded-b-lg" style={{ width: "108%", maxWidth: "110%", background: "linear-gradient(180deg, #0f0f1a 0%, #080812 100%)", marginLeft: "-4%", borderBottomLeftRadius: "12px", borderBottomRightRadius: "12px", borderLeft: "1px solid rgba(255,255,255,0.04)", borderRight: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      </div>
    </motion.div>
  );
}
