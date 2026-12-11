"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Code2,
  Cpu,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  SpotlightCard,
  type SpotlightAccent,
} from "@/components/ui/SpotlightCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import styles from "./AboutSection.module.scss";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  "REACT.JS",
  "JAVASCRIPT ES6+",
  "HTML5 & CSS3",
  "TAILWIND CSS",
  "GSAP & FRAMER MOTION",
  "NODE.JS & FLASK",
  "DATA STRUCTURES & ALGORITHMS",
  "MINDFLARE TECHNICAL HEAD",
  "CDC MAIT",
];

const SCRUB_STATEMENT =
  "Second-year CSE (AI & ML) undergraduate at MAIT Delhi building responsive applications, clean UIs, and reliable backend software.";

const CONSOLE_TABS = [
  {
    id: "profile",
    file: "profile.json",
    lines: [
      { key: '"name"', val: '"Keshav Garg",' },
      { key: '"role"', val: '"Developer",' },
      { key: '"stack"', val: '["React.js", "JavaScript", "Node.js", "Flask"],' },
      { key: '"status"', val: '"Open to Internships"' },
    ],
  },
  {
    id: "education",
    file: "education.ts",
    lines: [
      { key: "institute", val: '"MAIT Delhi (GGSIPU)"' },
      { key: "degree", val: '"B.Tech CSE — AI & Machine Learning"' },
      { key: "batch", val: '"2025 – 2029 (Second Year)"' },
      { key: "location", val: '"New Delhi, India"' },
    ],
  },
  {
    id: "leadership",
    file: "roles.md",
    lines: [
      { key: "01 //", val: "Technical Head — Mindflare (MAIT Algorithm Society)" },
      { key: "02 //", val: "Placement Coordinator — Career Development Cell (CDC)" },
      { key: "03 //", val: "Campus Ambassador — TRYSTS 2026, IIT Delhi" },
      { key: "04 //", val: "Open Track Contributor — GSSoC 2026" },
    ],
  },
] as const;

const STAT_CARDS: {
  id: string;
  label: string;
  accent: SpotlightAccent;
  icon: React.ComponentType<{ className?: string }>;
  valueType: "counter" | "text";
  counterValue?: number;
  counterSuffix?: string;
  textValue?: string;
  caption: string;
}[] = [
  {
    id: "dsa",
    label: "DSA SOLVED",
    accent: "platinum",
    icon: Code2,
    valueType: "counter",
    counterSuffix: "+",
    caption: "Across LeetCode, Codeforces, CodeChef & GFG",
  },
  {
    id: "hackathons",
    label: "HACKATHONS",
    accent: "slate",
    icon: Trophy,
    valueType: "counter",
    counterValue: 15,
    counterSuffix: "+",
    caption: "3× Finalist finishes under 24–36 hr sprints",
  },
  {
    id: "college",
    label: "MAIT DELHI",
    accent: "graphite",
    icon: GraduationCap,
    valueType: "text",
    textValue: "CSE-AIML '29",
    caption: "B.Tech Computer Science • Second Year",
  },
  {
    id: "leadership",
    label: "LEADERSHIP",
    accent: "default",
    icon: Users,
    valueType: "text",
    textValue: "Mindflare & CDC",
    caption: "Technical Head & Placement Coordinator",
  },
];

export function AboutSection({ totalSolved }: { totalSolved: number }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { motionEnabled } = useSmoothScroll();
  const [activeConsole, setActiveConsole] = useState(0);

  useGSAP(
    () => {
      if (!motionEnabled) return;

      gsap.fromTo(
        ".scrub-word",
        { opacity: 0.25 },
        {
          opacity: 1,
          stagger: 0.07,
          ease: "none",
          scrollTrigger: {
            trigger: ".scrub-paragraph",
            start: "top 84%",
            end: "top 44%",
            scrub: 0.55,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [motionEnabled] }
  );

  const currentTab = CONSOLE_TABS[activeConsole];

  return (
    <section id="about" ref={sectionRef} className={styles.aboutSection}>
      {/* Kinetic Marquee Strip */}
      <div className={styles.marqueeStrip} aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-mono-meta inline-flex items-center gap-6 px-4 text-[11px] text-[#D4D4D8] uppercase"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
            </span>
          ))}
        </div>
      </div>

      <div className={styles.container}>
        {/* Clear, Spacious Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-white/12 pb-8"
        >
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-3.5 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-white" />
              <span className="font-mono-meta text-[10px] text-zinc-200 uppercase">
                01 {"//"} ABOUT ME
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
              A little about me.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] md:text-base">
              An overview of my academic background, web development work, and
              competitive programming journey.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-white/[0.04] px-4 py-2 font-mono-meta text-[11px] text-zinc-100 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-white" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
        </motion.div>

        {/* Row 1: Story Introduction + Interactive Code Dossier */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 lg:col-span-6"
          >
            <div className="border-l-2 border-white/45 pl-5 md:pl-6">
              <p className="scrub-paragraph font-display text-2xl leading-[1.38] font-medium text-white md:text-[1.85rem]">
                {SCRUB_STATEMENT.split(" ").map((word, idx, words) => (
                  <React.Fragment key={idx}>
                    <span className="scrub-word inline-block">{word}</span>
                    {idx < words.length - 1 ? " " : ""}
                  </React.Fragment>
                ))}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#A1A1AA] md:text-base">
              I bridge clean visual craft with solid computer science
              fundamentals—building full-stack React, Node.js, and Python/Flask
              products while mentoring peers and competing on Codeforces &amp;
              LeetCode.
            </p>

            {/* Quick-Scan Highlights */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-3.5 py-1.5 font-mono-meta text-[10px] text-zinc-200 uppercase">
                <Cpu className="h-3.5 w-3.5 text-white" />
                <span>Full-Stack Development</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-3.5 py-1.5 font-mono-meta text-[10px] text-zinc-200 uppercase">
                <Code2 className="h-3.5 w-3.5 text-white" />
                <span>{totalSolved}+ DSA &amp; ICPC</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-3.5 py-1.5 font-mono-meta text-[10px] text-zinc-200 uppercase">
                <Users className="h-3.5 w-3.5 text-white" />
                <span>Mindflare &amp; CDC</span>
              </span>
            </div>
          </motion.div>

          {/* Right: Interactive Code Console */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <SpotlightCard accent="slate" className="p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-white" />
                    <span className="font-mono-meta text-[10px] text-[#D4D4D8] uppercase">
                      QUICK DOSSIER
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {CONSOLE_TABS.map((tab, idx) => {
                    const active = activeConsole === idx;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveConsole(idx)}
                        className={`relative rounded-full px-3 py-1 font-mono-meta text-[10px] transition-colors ${
                          active
                            ? "font-semibold text-black"
                            : "border border-white/15 text-[#D4D4D8] hover:border-white/40 hover:text-white"
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="dossier-tab-pill"
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-white via-zinc-100 to-zinc-300"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 30,
                            }}
                          />
                        ) : null}
                        <span className="relative z-10">{tab.file}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 space-y-2.5 font-mono-meta text-xs md:text-[13px]"
                >
                  {currentTab.lines.map((line, i) => (
                    <motion.div
                      key={line.key}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.055 }}
                      className="flex items-start leading-relaxed"
                    >
                      <span className="mr-4 shrink-0 text-[#52525B] select-none">
                        0{i + 1}
                      </span>
                      <p className="break-words">
                        <span className="text-white">{line.key}</span>{" "}
                        <span className="text-zinc-500">
                          {currentTab.id === "leadership" ? "" : ":"}
                        </span>{" "}
                        <span className="text-zinc-300">{line.val}</span>
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Row 2: 4 Spacious Bento Stat Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {STAT_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <SpotlightCard accent={card.accent} className="h-full p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
                      {card.label}
                    </p>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/18 bg-white/[0.06] text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="font-display mt-5 text-3xl font-bold tracking-tight text-white md:text-[2.1rem]">
                    {card.valueType === "counter" ? (
                      <AnimatedCounter
                        value={
                          card.id === "dsa"
                            ? totalSolved
                            : (card.counterValue ?? 0)
                        }
                        suffix={card.counterSuffix}
                      />
                    ) : (
                      card.textValue
                    )}
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {card.caption}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
