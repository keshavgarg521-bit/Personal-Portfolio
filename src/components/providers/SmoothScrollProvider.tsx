"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  motionEnabled: boolean;
  toggleMotion: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  motionEnabled: true,
  toggleMotion: () => {},
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const [systemReduced, setSystemReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReduced(mq.matches);
    const raf = window.requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(raf);
      mq.removeEventListener("change", update);
    };
  }, []);

  const motionEnabled =
    motionOverride !== null ? motionOverride : !systemReduced;

  const toggleMotion = useCallback(() => {
    setMotionOverride((prev) => (prev === null ? systemReduced : !prev));
  }, [systemReduced]);

  useEffect(() => {
    if (!motionEnabled) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 0.75,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      gsap.ticker.remove(tick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [motionEnabled]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = -64) => {
      if (lenisRef.current && motionEnabled) {
        lenisRef.current.scrollTo(target, { offset });
      } else if (typeof target === "string") {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: "auto" });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
      } else {
        target.scrollIntoView({ behavior: "auto" });
      }
    },
    [motionEnabled]
  );

  return (
    <MotionConfig reducedMotion={motionEnabled ? "user" : "always"}>
      <ScrollContext.Provider
        value={{ scrollTo, motionEnabled, toggleMotion }}
      >
        {children}
      </ScrollContext.Provider>
    </MotionConfig>
  );
}
