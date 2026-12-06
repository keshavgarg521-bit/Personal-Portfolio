"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import styles from "./Navbar.module.scss";

export function Navbar() {
  const { scrollTo, motionEnabled, toggleMotion } = useSmoothScroll();
  const [activeId, setActiveId] = useState<string>("#hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState<string>("--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const ids = ["#hero", ...NAV_ITEMS.map((item) => item.href)];
    const sections = ids
      .map((id) => document.querySelector(id))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setActiveId(href);
    setMobileOpen(false);
    scrollTo(href, href === "#hero" ? 0 : -84);
  };

  return (
    <header className={`${styles.header} no-print`}>
      <div className={styles.inner}>
        <div className="flex items-center gap-4">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            data-cursor="TOP"
            className="group inline-flex items-center gap-2.5 text-white no-underline"
          >
            <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-transform group-hover:scale-125" />
            <span className="font-display text-sm font-semibold tracking-tight uppercase">
              {PERSONAL_INFO.name}
            </span>
          </a>

          <span className="hidden font-mono-meta text-[10px] text-[#A1A1AA] sm:inline">
            DELHI &bull; {istTime} IST
          </span>
        </div>

        <nav className={styles.navList} aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`${styles.navLink} ${
                  isActive ? styles.navLinkActive : ""
                }`}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId="hud-nav-line"
                    className={styles.activeUnderline}
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={!motionEnabled}
            className="hidden rounded-full border border-white/15 px-3 py-1.5 font-mono-meta text-[10px] text-[#D4D4D8] uppercase transition-colors hover:border-white hover:text-white sm:inline-flex"
          >
            MOTION {motionEnabled ? "ON" : "OFF"}
          </button>

          <Link
            href="/resume"
            data-cursor="RESUME"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-mono-meta text-[11px] font-semibold text-black uppercase transition-transform hover:scale-[1.03]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-3 rounded-2xl border border-white/15 bg-[#09090B]/95 p-4 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-center justify-between py-3 font-mono-meta text-xs text-white uppercase"
                >
                  <span>{item.label}</span>
                  <span className="text-[#A1A1AA]">{item.index}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={toggleMotion}
                className="flex items-center justify-between py-3 text-left font-mono-meta text-xs text-[#D4D4D8] uppercase"
              >
                <span>Motion Effects</span>
                <span className="text-white">
                  {motionEnabled ? "ON" : "OFF"}
                </span>
              </button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
