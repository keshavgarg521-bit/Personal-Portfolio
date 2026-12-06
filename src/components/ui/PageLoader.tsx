"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolio";

export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const timer = window.setTimeout(() => setVisible(false), reduced ? 0 : 580);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-black text-white"
        >
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="font-mono-meta text-[10px] tracking-[0.28em] text-[#A1A1AA] uppercase">
              INITIALIZING PORTFOLIO
            </span>
            <p className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
              {PERSONAL_INFO.name}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
