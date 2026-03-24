"use client";

import { cn } from "@/lib/utils";

interface AgentNodeProps {
  name: string;
  icon: string;
  status: "active" | "idle" | "processing";
  description: string;
  color: string;
  x: number;
  y: number;
  delay?: number;
}

export default function AgentNode({
  name,
  icon,
  status,
  description,
  color,
  x,
  y,
}: AgentNodeProps) {
  return (
    <div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
    >
      <div
        className={cn(
          "glass-card rounded-xl px-4 py-3 min-w-[140px] group hover:scale-105 transition-all duration-300",
          "relative overflow-hidden"
        )}
      >
        {/* Glow border effect on hover */}
        <div
          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            boxShadow: `0 0 30px ${color}30, inset 0 0 20px ${color}10`,
          }}
        />

        <div className="relative z-10 flex items-center gap-3">
          {/* Agent icon */}
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0"
            style={{ background: `${color}20` }}
          >
            {icon}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-hf-white truncate">
                {name}
              </span>
              {/* Status dot */}
              <span className="relative flex h-2 w-2 shrink-0">
                {status === "active" && (
                  <span
                    className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                    style={{ backgroundColor: color }}
                  />
                )}
                <span
                  className={cn(
                    "relative inline-flex rounded-full h-2 w-2",
                    status === "active" && "bg-hf-green",
                    status === "processing" && "bg-hf-yellow animate-pulse",
                    status === "idle" && "bg-hf-muted"
                  )}
                  style={status === "active" ? { backgroundColor: color } : {}}
                />
              </span>
            </div>
            <p className="text-[10px] text-hf-muted mt-0.5 truncate">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
