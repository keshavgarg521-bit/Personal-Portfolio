"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import {
  SpotlightCard,
  type SpotlightAccent,
} from "@/components/ui/SpotlightCard";

const SkillsSphere3D = dynamic(
  () =>
    import("@/components/three/SkillsSphere3D").then(
      (mod) => mod.SkillsSphere3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full items-center justify-center rounded-3xl border border-white/14 bg-radial from-white/[0.06] via-[#060608] to-black md:h-[430px]">
        <span className="font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
          INTERACTIVE SKILLS CORE
        </span>
      </div>
    ),
  }
);

const SKILL_ACCENT_MAP: Record<string, SpotlightAccent> = {
  frontend: "platinum",
  "ui-animation": "default",
  languages: "slate",
  backend: "graphite",
  tools: "default",
  "cs-core": "slate",
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const sphereHostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sphereHostRef.current;
    if (!el || shouldLoad3D) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad3D]);

  const visibleCategories =
    activeCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section
      id="skills"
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
              03 {"//"} TECHNICAL SKILLS
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Technical skills &amp; CS fundamentals.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical capabilities"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`relative rounded-full border px-3.5 py-1.5 font-mono-meta text-[10px] uppercase transition-colors ${
                activeCategory === "all"
                  ? "border-white text-black"
                  : "border-white/18 text-[#D4D4D8] hover:border-white/45"
              }`}
            >
              {activeCategory === "all" ? (
                <motion.span
                  layoutId="skill-tab-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              ) : null}
              <span className="relative z-10 font-semibold">All</span>
            </button>

            {SKILL_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-full border px-3.5 py-1.5 font-mono-meta text-[10px] uppercase transition-colors ${
                    selected
                      ? "border-white text-black"
                      : "border-white/18 text-[#D4D4D8] hover:border-white/45"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="skill-tab-pill"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                    />
                  ) : null}
                  <span className="relative z-10 font-semibold">
                    {cat.shortTitle ?? cat.title.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: High-Detail Liquid-Chrome 3D Sculpture */}
          <div ref={sphereHostRef} className="lg:sticky lg:top-28 lg:col-span-5">
            {shouldLoad3D ? (
              <SkillsSphere3D
                activeCategory={activeCategory}
                onSelectCategory={(catId) => setActiveCategory(catId)}
              />
            ) : (
              <div className="flex h-[380px] w-full items-center justify-center rounded-3xl border border-white/14 bg-radial from-white/[0.06] via-[#060608] to-black md:h-[430px]">
                <span className="font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
                  INTERACTIVE SKILLS CORE
                </span>
              </div>
            )}
          </div>

          {/* Right: Interactive Skill Category Cards */}
          <motion.div layout className="space-y-4 lg:col-span-7">
            <AnimatePresence mode="popLayout">
              {visibleCategories.map((cat, idx) => (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                >
                  <SpotlightCard
                    accent={SKILL_ACCENT_MAP[cat.id] ?? "default"}
                    className="p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="font-mono-meta text-[10px] text-[#A1A1AA]">
                          {cat.code}
                        </span>
                        <h3 className="font-display mt-0.5 text-xl font-semibold text-white">
                          {cat.title}
                        </h3>
                      </div>
                      <span className="font-mono-meta text-[10px] text-[#D4D4D8]">
                        {cat.items.length} SKILLS
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {cat.items.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ scale: 1.07, y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          className="rounded-full border border-white/18 bg-black/80 px-3.5 py-1.5 font-mono-meta text-xs text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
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
