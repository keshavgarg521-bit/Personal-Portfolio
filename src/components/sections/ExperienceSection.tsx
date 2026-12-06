"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Activity, Minus, Plus } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import {
  SpotlightCard,
  type SpotlightAccent,
} from "@/components/ui/SpotlightCard";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const EXP_ACCENTS: SpotlightAccent[] = [
  "platinum",
  "slate",
  "graphite",
  "default",
];

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useSmoothScroll();
  const [expandedId, setExpandedId] = useState<string>("cdc-mait");

  useGSAP(
    () => {
      if (!motionEnabled || !spineRef.current) return;

      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".exp-timeline-wrap",
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [motionEnabled] }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/12 bg-black py-20 text-white md:py-28"
    >
      {/* Subtle blackish studio radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-radial from-white/[0.045] to-transparent blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 md:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:sticky lg:top-28"
            >
              <p className="font-mono-meta mb-2.5 text-[11px] text-[#A1A1AA] uppercase">
                04 {"//"} EXPERIENCE &amp; LEADERSHIP
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Leadership &amp; campus roles.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D4D4D8] md:text-base">
                Coordinating placement communication with HR teams at CDC MAIT
                while organizing DSA and competitive programming activities as
                Technical Head of Mindflare. Click any role to view details.
              </p>

              {/* Animated Leadership Telemetry Card */}
              <SpotlightCard accent="platinum" className="mt-8 p-6">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      {motionEnabled ? (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                      ) : null}
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                    </span>
                    <span className="font-mono-meta text-[10px] text-zinc-300 uppercase">
                      ACTIVE CAMPUS ROLES
                    </span>
                  </div>
                  <Activity className="h-3.5 w-3.5 text-zinc-400" />
                </div>

                <div className="grid grid-cols-2">
                  <motion.div
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className="pr-4"
                  >
                    <p className="font-display text-xl font-semibold text-white">
                      CDC MAIT
                    </p>
                    <p className="font-mono-meta mt-1 text-[10px] text-[#A1A1AA] uppercase">
                      HR &amp; Placement Coordination
                    </p>
                  </motion.div>
                  <motion.div
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className="border-l border-white/12 pl-4"
                  >
                    <p className="font-display text-xl font-semibold text-white">
                      Mindflare
                    </p>
                    <p className="font-mono-meta mt-1 text-[10px] text-[#A1A1AA] uppercase">
                      Technical Head &bull; Mindflare
                    </p>
                  </motion.div>
                </div>

                {/* Animated scanning bar */}
                <div className="relative mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    animate={
                      motionEnabled
                        ? { x: ["-100%", "200%"] }
                        : { x: "0%" }
                    }
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-white to-transparent"
                  />
                </div>

                {/* Quick clickable role index pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {EXPERIENCES.map((exp, i) => {
                    const active = expandedId === exp.id;
                    return (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => setExpandedId(exp.id)}
                        className={`relative rounded-full border px-2.5 py-1 font-mono-meta text-[9px] uppercase transition-colors ${
                          active
                            ? "border-white bg-white font-semibold text-black"
                            : "border-white/15 text-[#A1A1AA] hover:border-white/40 hover:text-white"
                        }`}
                      >
                        0{i + 1} &bull; {exp.organization.split(" ")[0]}
                      </button>
                    );
                  })}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>

          <div className="exp-timeline-wrap relative pl-7 lg:col-span-7 md:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 w-[1px] bg-white/15"
            />
            <div
              ref={spineRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 w-[1px] origin-top bg-white shadow-[0_0_8px_rgba(255,255,255,0.65)]"
            />

            <div className="space-y-4">
              {EXPERIENCES.map((exp, idx) => {
                const isOpen = expandedId === exp.id;
                return (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    {/* Animated Node Marker */}
                    <span
                      aria-hidden="true"
                      className="absolute top-8 -left-[33px] flex h-2.5 w-2.5 items-center justify-center md:-left-[45px]"
                    >
                      {isOpen && motionEnabled ? (
                        <span className="absolute h-5 w-5 animate-ping rounded-full bg-white/30" />
                      ) : null}
                      <span
                        className={`h-2.5 w-2.5 rounded-full border border-white transition-all duration-300 ${
                          isOpen
                            ? "scale-110 bg-white shadow-[0_0_12px_#fff]"
                            : "bg-black"
                        }`}
                      />
                    </span>

                    <SpotlightCard
                      accent={EXP_ACCENTS[idx % EXP_ACCENTS.length]}
                      className={`p-6 transition-all duration-300 ${
                        isOpen ? "border-white/30 bg-[#0D0D11]/95" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isOpen ? "" : exp.id)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 text-left"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono-meta text-[11px] text-[#A1A1AA] uppercase">
                              {`0${idx + 1}`} {"//"} {exp.category}
                            </span>
                            <span className="font-mono-meta rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] text-white">
                              {exp.period}
                            </span>
                          </div>
                          <h3 className="font-display mt-2 text-xl font-semibold text-white md:text-2xl">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-medium text-[#D4D4D8]">
                            {exp.organization}
                          </p>
                        </div>

                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-white bg-white text-black"
                              : "border-white/20 text-white"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.35,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 border-t border-white/12 pt-4">
                              <p className="text-sm leading-relaxed text-[#E4E4E7] md:text-base">
                                {exp.summary}
                              </p>

                              <ul className="mt-4 space-y-2.5 text-sm text-[#D4D4D8]">
                                {exp.responsibilities.map((r, rIdx) => (
                                  <motion.li
                                    key={r}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      duration: 0.28,
                                      delay: rIdx * 0.06,
                                    }}
                                    className="flex items-start gap-2.5"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                                    <span>{r}</span>
                                  </motion.li>
                                ))}
                              </ul>

                              <div className="mt-5 flex flex-wrap gap-2">
                                {exp.skills.map((s, sIdx) => (
                                  <motion.span
                                    key={s}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{
                                      duration: 0.22,
                                      delay: 0.1 + sIdx * 0.04,
                                    }}
                                    className="rounded-full border border-white/16 bg-white/[0.04] px-3 py-1 font-mono-meta text-[10px] text-white uppercase"
                                  >
                                    {s}
                                  </motion.span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
