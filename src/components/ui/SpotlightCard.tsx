"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";

export type SpotlightAccent = "default" | "platinum" | "slate" | "graphite";

const ACCENT_STYLES: Record<
  SpotlightAccent,
  {
    surface: string;
    cornerGlow: string;
    hairline: string;
    hoverBorder: string;
    spotlight: string;
  }
> = {
  default: {
    surface: "from-[#15171D]/95 via-[#0B0C10]/96 to-[#050507]/99",
    cornerGlow:
      "radial-gradient(ellipse 85% 60% at 12% 0%, rgba(255, 255, 255, 0.065), transparent 60%), radial-gradient(ellipse 75% 55% at 90% 100%, rgba(148, 163, 184, 0.045), transparent 58%)",
    hairline: "via-white/30",
    hoverBorder: "hover:border-white/30",
    spotlight: "rgba(255, 255, 255, 0.095)",
  },
  platinum: {
    surface: "from-[#181A20]/95 via-[#0D0E12]/97 to-[#060608]/99",
    cornerGlow:
      "radial-gradient(ellipse 85% 60% at 10% 0%, rgba(244, 244, 245, 0.08), transparent 58%), radial-gradient(ellipse 70% 55% at 92% 100%, rgba(161, 161, 170, 0.05), transparent 55%)",
    hairline: "via-zinc-200/40",
    hoverBorder: "hover:border-zinc-200/35",
    spotlight: "rgba(255, 255, 255, 0.11)",
  },
  slate: {
    surface: "from-[#121620]/95 via-[#0A0C12]/97 to-[#050608]/99",
    cornerGlow:
      "radial-gradient(ellipse 85% 60% at 12% 0%, rgba(203, 213, 225, 0.085), transparent 60%), radial-gradient(ellipse 75% 55% at 90% 100%, rgba(100, 116, 139, 0.06), transparent 55%)",
    hairline: "via-slate-300/35",
    hoverBorder: "hover:border-slate-300/35",
    spotlight: "rgba(226, 232, 240, 0.105)",
  },
  graphite: {
    surface: "from-[#121317]/95 via-[#090A0D]/97 to-[#040406]/99",
    cornerGlow:
      "radial-gradient(ellipse 80% 55% at 88% 0%, rgba(255, 255, 255, 0.055), transparent 58%), radial-gradient(ellipse 75% 55% at 10% 100%, rgba(113, 113, 122, 0.055), transparent 55%)",
    hairline: "via-white/25",
    hoverBorder: "hover:border-white/28",
    spotlight: "rgba(244, 244, 245, 0.09)",
  },
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: SpotlightAccent;
}

export function SpotlightCard({
  children,
  className = "",
  accent = "default",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const theme = ACCENT_STYLES[accent];

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current || !spotlightRef.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.background = `radial-gradient(420px circle at ${x}px ${y}px, ${theme.spotlight}, transparent 58%)`;
  };

  const handleEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    handleMove(e);
    if (spotlightRef.current) spotlightRef.current.style.opacity = "1";
  };

  const handleLeave = () => {
    if (spotlightRef.current) spotlightRef.current.style.opacity = "0";
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br ${theme.surface} shadow-[0_14px_40px_-20px_rgba(0,0,0,0.92)] backdrop-blur-md transition-colors duration-300 ${theme.hoverBorder} ${className}`}
    >
      {/* Ambient obsidian-aligned color gradient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: theme.cornerGlow }}
      />

      {/* Subtle tinted top hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent ${theme.hairline} to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* Dynamic accent-matched cursor spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
