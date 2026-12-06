"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export type SpotlightAccent =
  | "default"
  | "cyan"
  | "indigo"
  | "emerald"
  | "amber"
  | "violet";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: SpotlightAccent;
}

export function SpotlightCard({
  children,
  className = "",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#0D0D10]/95 to-[#050507]/98 shadow-[0_14px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md transition-colors duration-300 hover:border-white/30 ${className}`}
    >
      {/* Subtle platinum top hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Dynamic monochrome silver cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(255, 255, 255, 0.11), transparent 58%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
