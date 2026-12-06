"use client";

import React, { useEffect, useRef } from "react";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const update = () => {
      if (!barRef.current) return;
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(window.scrollY / max, 0), 1);
      barRef.current.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 right-0 left-0 z-[80] h-[2px] bg-white/10"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#71717A] via-[#FFFFFF] to-[#A1A1AA]"
      />
    </div>
  );
}
