"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { PortraitBreakCanvas } from "@/components/three/PortraitBreakCanvas";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import styles from "./HeroSection.module.scss";

const ROLE_ROTATION = [
  "Frontend Developer",
  "React.js & Motion Engineer",
  "Competitive Programmer",
];

export function HeroSection({ totalSolved }: { totalSolved: number }) {
  const { scrollTo, motionEnabled } = useSmoothScroll();
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (!motionEnabled) return;
    const timer = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLE_ROTATION.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [motionEnabled]);

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.horizonGrid} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Availability Badge */}
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-3.5 py-1 backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white shadow-[0_0_8px_#fff]" />
          <span className="font-mono-meta text-[10px] text-white uppercase">
            {PERSONAL_INFO.availability}
          </span>
        </div>

        {/* Centered Top Portrait with Seamless Blend & Lazy WebGL Break-Apart on Scroll */}
        <div className="my-0.5">
          <PortraitBreakCanvas />
        </div>

        {/* Crisp Name, Dynamic Role & Value Prop Fitting Cleanly Above Fold */}
        <div className="mt-1 max-w-3xl">
          <h1 className={styles.heroTitle}>
            {PERSONAL_INFO.name}
          </h1>

          <div className="mt-2 flex h-7 items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={ROLE_ROTATION[roleIdx]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
                className="font-display text-base font-medium text-[#E4E4E7] md:text-xl"
              >
                {ROLE_ROTATION[roleIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-[#D4D4D8] md:text-sm">
            CSE-AIML @ MAIT Delhi (&apos;29) &bull; React.js, JavaScript &amp;
            Tailwind CSS &bull;{" "}
            <span className="font-semibold text-white">
              {totalSolved}+ DSA Solved
            </span>
          </p>
        </div>

        {/* High-Contrast CTA Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton>
            <button
              type="button"
              onClick={() => scrollTo("#projects", -84)}
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono-meta text-[11px] font-semibold text-black uppercase shadow-[0_0_24px_rgba(255,255,255,0.22)] transition-transform hover:scale-[1.03]"
            >
              <span>Explore Work</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </MagneticButton>

          <MagneticButton>
            <Link
              href="/resume"
              data-cursor="RESUME"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-5 py-2.5 font-mono-meta text-[11px] text-white uppercase backdrop-blur-md transition-colors hover:border-white hover:bg-white/10"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </MagneticButton>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            data-cursor="EMAIL"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono-meta text-[11px] text-[#E4E4E7] uppercase transition-colors hover:border-white hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 text-white" />
            <span>Contact</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => scrollTo("#about", -84)}
          className="mt-5 inline-flex flex-col items-center gap-1.5 font-mono-meta text-[9px] tracking-[0.22em] text-[#A1A1AA] uppercase transition-colors hover:text-white"
        >
          <span>Scroll to break portrait</span>
          <motion.span
            animate={motionEnabled ? { y: [0, 4, 0] } : undefined}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-4 w-[1px] bg-gradient-to-b from-white via-zinc-400 to-transparent"
          />
        </button>
      </div>
    </section>
  );
}
