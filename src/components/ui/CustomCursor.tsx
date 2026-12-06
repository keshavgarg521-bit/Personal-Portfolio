"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./CustomCursor.module.scss";

function subscribePointerCapability(callback: () => void) {
  const mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  mqFine.addEventListener("change", callback);
  mqMotion.addEventListener("change", callback);
  return () => {
    mqFine.removeEventListener("change", callback);
    mqMotion.removeEventListener("change", callback);
  };
}

function getPointerCapabilitySnapshot() {
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return finePointer && !reducedMotion;
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const enabled = useSyncExternalStore(
    subscribePointerCapability,
    getPointerCapabilitySnapshot,
    () => false
  );
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("has-custom-cursor");

    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let rafId = 0;
    let running = false;

    const render = () => {
      ring.x += (mouse.x - ring.x) * 0.16;
      ring.y += (mouse.y - ring.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }

      const settled =
        Math.abs(mouse.x - ring.x) < 0.15 && Math.abs(mouse.y - ring.y) < 0.15;

      if (!settled) {
        rafId = window.requestAnimationFrame(render);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(render);
      }
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorZone) {
        setLabel(cursorZone.getAttribute("data-cursor"));
        setInteractive(true);
      } else {
        setLabel(null);
        const clickable = target?.closest("a, button, [role='button']");
        setInteractive(Boolean(clickable));
      }

      startLoop();
    };

    const onLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="no-print">
      <div
        ref={ringRef}
        className={[
          styles.cursorRing,
          visible ? styles.visible : "",
          label ? styles.expanded : interactive ? styles.ringCompact : "",
        ].join(" ")}
      >
        {label ? <span className={styles.cursorLabel}>{label}</span> : null}
      </div>
      <div
        ref={dotRef}
        className={[styles.cursorDot, visible ? styles.visible : ""].join(" ")}
      />
    </div>
  );
}
