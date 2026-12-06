"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ACHIEVEMENTS, PERSONAL_INFO } from "@/data/portfolio";
import type { CodolioSummary } from "@/lib/codolio";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import {
  SpotlightCard,
  type SpotlightAccent,
} from "@/components/ui/SpotlightCard";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const PLATFORM_ACCENTS: SpotlightAccent[] = ["platinum", "slate", "graphite"];
const ACH_ACCENTS: SpotlightAccent[] = [
  "default",
  "slate",
  "platinum",
  "graphite",
  "slate",
];

const ACH_FILTERS = ["All", "Hackathon", "Competition", "Credential"] as const;

// Deterministic varied lateral/vertical scatter vectors so cards dodge left/right organically on hover
const SCATTER_VECTORS = [
  { dx: -14, dy: -6, rot: -1.4 },
  { dx: 15, dy: 7, rot: 1.5 },
  { dx: -11, dy: 8, rot: -1.1 },
  { dx: 13, dy: -7, rot: 1.3 },
  { dx: -16, dy: 5, rot: -1.6 },
  { dx: 12, dy: 6, rot: 1.2 },
];

export function CompetitiveSection({
  codolio,
}: {
  codolio: CodolioSummary;
}) {
  const { motionEnabled } = useSmoothScroll();
  const [achFilter, setAchFilter] = useState<string>("All");
  const [hoveredPlatIdx, setHoveredPlatIdx] = useState<number | null>(null);
  const [hoveredAchIdx, setHoveredAchIdx] = useState<number | null>(null);

  const primaryPlatforms = codolio.platforms.slice(0, 3);
  const secondaryPlatforms = codolio.platforms.slice(3);

  const filteredAchievements =
    achFilter === "All"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.type === achFilter);

  const getScatterMotion = (idx: number, activeIdx: number | null) => {
    if (!motionEnabled || activeIdx === null) {
      return { x: 0, y: 0, rotate: 0, scale: 1 };
    }
    const vec = SCATTER_VECTORS[idx % SCATTER_VECTORS.length];
    if (idx === activeIdx) {
      return {
        x: vec.dx * 0.45,
        y: -8,
        rotate: vec.rot * 0.5,
        scale: 1.025,
      };
    }
    // Neighboring cards shift aside in varied left/right directions
    const dir = idx < activeIdx ? -1 : 1;
    return {
      x: dir * Math.abs(vec.dx) * 0.85 + vec.dx * 0.25,
      y: vec.dy * 0.65,
      rotate: vec.rot * 0.85,
      scale: 0.99,
    };
  };

  return (
    <section
      id="competitive"
      className="border-t border-white/12 bg-[#050507] py-20 text-white md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-8"
        >
          <div>
            <p className="font-mono-meta mb-2.5 text-[11px] text-[#A1A1AA] uppercase">
              05 {"//"} COMPETITIVE PROGRAMMING &amp; ACHIEVEMENTS
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Competitive programming &amp; hackathons.
            </h2>
          </div>

          <a
            href={PERSONAL_INFO.links.codolio}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="CODOLIO"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono-meta text-xs font-semibold text-black uppercase transition-transform hover:scale-[1.03]"
          >
            <span>Live Codolio Profile</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <SpotlightCard
              accent="platinum"
              className="flex h-full flex-col justify-between p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-meta text-[10px] text-[#D4D4D8] uppercase">
                    TOTAL SOLVED
                  </span>
                  <span className="font-mono-meta rounded-full border border-white/18 px-2.5 py-0.5 text-[10px] text-white uppercase">
                    {codolio.lastSynced}
                  </span>
                </div>
                <p className="font-display mt-4 text-6xl font-bold tracking-tight text-white md:text-7xl">
                  <AnimatedCounter value={codolio.totalSolved} suffix="+" />
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                  Problems solved across LeetCode, Codeforces, CodeChef,
                  GeeksforGeeks, and Code360.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-6 border-t border-white/12 pt-5">
                {secondaryPlatforms.map((sp) => (
                  <div key={sp.platform}>
                    <p className="font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
                      {sp.name}
                    </p>
                    <p className="font-display mt-0.5 text-lg font-semibold text-white">
                      {sp.solved} solved
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <div
            className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-8"
            onMouseLeave={() => setHoveredPlatIdx(null)}
          >
            {primaryPlatforms.map((plat, idx) => (
              <motion.a
                key={plat.platform}
                href={plat.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                onMouseEnter={() => setHoveredPlatIdx(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                animate={getScatterMotion(idx, hoveredPlatIdx)}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 22,
                }}
                className="block"
              >
                <SpotlightCard
                  accent={PLATFORM_ACCENTS[idx % PLATFORM_ACCENTS.length]}
                  className="group flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-meta text-[11px] text-[#E4E4E7] uppercase">
                        {plat.name}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>

                    <p className="font-display mt-5 text-4xl font-semibold text-white">
                      {plat.rating ? <AnimatedCounter value={plat.rating} /> : "—"}
                    </p>
                    <p className="font-mono-meta mt-1 text-[11px] text-[#D4D4D8]">
                      Current Rating &bull; Peak: {plat.maxRating ?? "—"} &bull; {plat.badge}
                    </p>
                  </div>

                  <div className="mt-8 space-y-2.5 border-t border-white/12 pt-4">
                    <div className="flex justify-between font-mono-meta text-xs">
                      <span className="text-[#A1A1AA]">SOLVED</span>
                      <span className="text-white">{plat.solved}</span>
                    </div>
                    <div className="flex justify-between font-mono-meta text-xs">
                      <span className="text-[#A1A1AA]">CONTESTS</span>
                      <span className="text-white">{plat.contests ?? "—"}</span>
                    </div>
                    {plat.breakdown ? (
                      <div className="pt-2">
                        <div className="mb-1.5 flex justify-between font-mono-meta text-[10px] text-[#A1A1AA]">
                          <span>E:{plat.breakdown.easy}</span>
                          <span>M:{plat.breakdown.medium}</span>
                          <span>H:{plat.breakdown.hard}</span>
                        </div>
                        <div className="flex h-1.5 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="origin-left bg-white"
                            style={{
                              width: `${
                                (plat.breakdown.easy /
                                  Math.max(plat.solved, 1)) *
                                100
                              }%`,
                            }}
                          />
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.35 }}
                            className="origin-left bg-zinc-400"
                            style={{
                              width: `${
                                (plat.breakdown.medium /
                                  Math.max(plat.solved, 1)) *
                                100
                              }%`,
                            }}
                          />
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="origin-left bg-zinc-600"
                            style={{
                              width: `${
                                (plat.breakdown.hard /
                                  Math.max(plat.solved, 1)) *
                                100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    ) : null}
                  </div>
                </SpotlightCard>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono-meta text-[11px] text-[#A1A1AA] uppercase">
              HACKATHONS, ICPC &amp; ACHIEVEMENTS
            </p>

            <div className="flex flex-wrap gap-2">
              {ACH_FILTERS.map((f) => {
                const active = achFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setAchFilter(f)}
                    className={`rounded-full border px-3.5 py-1 font-mono-meta text-[10px] uppercase transition-colors ${
                      active
                        ? "border-white bg-white font-semibold text-black"
                        : "border-white/18 text-[#D4D4D8] hover:border-white/45"
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            onMouseLeave={() => setHoveredAchIdx(null)}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredAchievements.map((ach, idx) => (
                <motion.div
                  key={ach.title}
                  layout
                  onMouseEnter={() => setHoveredAchIdx(idx)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{
                    opacity: 1,
                    ...getScatterMotion(idx, hoveredAchIdx),
                  }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    type: "spring",
                    stiffness: 290,
                    damping: 20,
                  }}
                >
                  <SpotlightCard
                    accent={ACH_ACCENTS[idx % ACH_ACCENTS.length]}
                    className="h-full p-5"
                  >
                    <span className="font-mono-meta rounded-full border border-white/18 px-2.5 py-0.5 text-[10px] text-white uppercase">
                      {ach.type}
                    </span>
                    <h3 className="font-display mt-3 text-lg font-semibold text-white">
                      {ach.title}
                    </h3>
                    <p className="font-mono-meta mt-1 text-[11px] text-[#A1A1AA]">
                      {ach.issuer}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#D4D4D8]">
                      {ach.detail}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
