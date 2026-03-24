"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function GlassCursor() {
  const [mounted, setMounted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useSpring(0, { stiffness: 500, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 500, damping: 28 });

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.classList.contains("cursor-pointer")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (!mounted) return null;

  // Only show on devices with a pointer (no touch)
  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-screen"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: isHovering ? 48 : 16,
            height: isHovering ? 48 : 16,
            borderWidth: isHovering ? 2 : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="rounded-full border-hf-cyan"
          style={{
            background: isHovering
              ? "rgba(34, 211, 238, 0.08)"
              : "rgba(34, 211, 238, 0.8)",
            backdropFilter: isHovering ? "blur(8px)" : "none",
            boxShadow: isHovering
              ? "0 0 30px rgba(34, 211, 238, 0.3), inset 0 0 20px rgba(34, 211, 238, 0.1)"
              : "0 0 12px rgba(34, 211, 238, 0.6)",
          }}
        />
      </motion.div>

      {/* Trailing glow circle */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: isHovering ? 64 : 40,
            height: isHovering ? 64 : 40,
            opacity: isHovering ? 0.4 : 0.2,
          }}
          transition={{ type: "spring", stiffness: 150, damping: 15 }}
          className="rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, rgba(139, 92, 246, 0.1) 50%, transparent 70%)",
            backdropFilter: "blur(4px)",
          }}
        />
      </motion.div>
    </>
  );
}
