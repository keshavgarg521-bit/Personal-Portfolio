"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import styles from "./CustomCursor.module.scss";

type CursorMode = "default" | "interactive" | "label" | "text";

interface PathSample {
  x: number;
  y: number;
  time: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  const { motionEnabled } = useSmoothScroll();
  const pointerCapable = useSyncExternalStore(
    subscribePointerCapability,
    getPointerCapabilitySnapshot,
    () => false
  );
  const enabled = pointerCapable && motionEnabled;

  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("has-custom-cursor");

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas && ctx) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resize();

    const TRAIL_MAX_AGE_MS = 220;
    const MAX_SAMPLES = 36;
    const samples: PathSample[] = [];
    const ripples: Ripple[] = [];

    const mouse = { x: -100, y: -100 };
    const follower = { x: -100, y: -100 };
    let hasMoved = false;
    let pressedScale = 1;
    let targetPressedScale = 1;
    let rafId = 0;
    let running = false;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const headAlpha = 1 - Math.exp(-42 * dt);
      follower.x += (mouse.x - follower.x) * headAlpha;
      follower.y += (mouse.y - follower.y) * headAlpha;
      pressedScale += (targetPressedScale - pressedScale) * (1 - Math.exp(-26 * dt));

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0) scale(${pressedScale.toFixed(3)})`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0)`;
      }

      // Prune expired path samples
      while (samples.length > 0 && now - samples[0].time > TRAIL_MAX_AGE_MS) {
        samples.shift();
      }

      if (ctx) {
        ctx.clearRect(0, 0, width, height);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Draw curved path-history ribbon trail
        if (samples.length > 1) {
          for (let i = 0; i < samples.length - 1; i++) {
            const p0 = samples[i];
            const p1 = samples[i + 1];
            const age = now - p1.time;
            const life = Math.max(0, 1 - age / TRAIL_MAX_AGE_MS);
            if (life <= 0.01) continue;

            const midX = (p0.x + p1.x) * 0.5;
            const midY = (p0.y + p1.y) * 0.5;
            const prevMidX = i === 0 ? p0.x : (samples[i - 1].x + p0.x) * 0.5;
            const prevMidY = i === 0 ? p0.y : (samples[i - 1].y + p0.y) * 0.5;

            ctx.beginPath();
            ctx.moveTo(prevMidX, prevMidY);
            ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(life * life * 0.52).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.5, life * 3.4);
            ctx.stroke();
          }
        }

        // Click ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          r.radius += dt * 110;
          r.alpha -= dt * 2.1;
          if (r.alpha <= 0) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${r.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }

      const settled =
        Math.abs(mouse.x - follower.x) < 0.12 &&
        Math.abs(mouse.y - follower.y) < 0.12 &&
        Math.abs(targetPressedScale - pressedScale) < 0.005 &&
        samples.length <= 1 &&
        ripples.length === 0;

      if (!settled && !document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        if (ctx && settled) {
          ctx.clearRect(0, 0, width, height);
        }
        running = false;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    let lastMode: CursorMode = "default";
    let lastLabel: string | null = null;

    const resolveTarget = (target: HTMLElement | null) => {
      let nextMode: CursorMode = "default";
      let nextLabel: string | null = null;

      if (target) {
        const cursorZone = target.closest("[data-cursor]") as HTMLElement | null;
        if (cursorZone) {
          nextLabel = cursorZone.getAttribute("data-cursor");
          nextMode = "label";
        } else if (
          target.closest("input, textarea, select, [contenteditable='true']")
        ) {
          nextMode = "text";
        } else if (
          target.closest(
            "a, button, [role='button'], .cursor-grab, .cursor-grabbing"
          )
        ) {
          nextMode = "interactive";
        }
      }

      if (nextMode !== lastMode) {
        lastMode = nextMode;
        setMode(nextMode);
      }
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (!hasMoved) {
        follower.x = mouse.x;
        follower.y = mouse.y;
        hasMoved = true;
      }

      const now = performance.now();
      const lastSample = samples[samples.length - 1];
      if (
        !lastSample ||
        Math.hypot(mouse.x - lastSample.x, mouse.y - lastSample.y) >= 2.5
      ) {
        samples.push({ x: mouse.x, y: mouse.y, time: now });
        if (samples.length > MAX_SAMPLES) {
          samples.shift();
        }
      }

      setVisible(true);
      resolveTarget(e.target as HTMLElement | null);
      startLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      targetPressedScale = 0.82;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.6,
      });
      startLoop();
    };

    const onPointerUp = () => {
      targetPressedScale = 1;
      startLoop();
    };

    const onLeave = () => {
      setVisible(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", resize);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="no-print">
      <canvas
        ref={canvasRef}
        className={[styles.trailCanvas, visible ? styles.visible : ""].join(" ")}
      />

      <div
        ref={cursorRef}
        className={[
          styles.cursorOuter,
          visible ? styles.visible : "",
          mode === "interactive" ? styles.interactive : "",
          mode === "label" ? styles.labeled : "",
          mode === "text" ? styles.textMode : "",
        ].join(" ")}
      />

      <div
        ref={labelRef}
        className={[
          styles.cursorLabel,
          visible && label ? styles.cursorLabelVisible : "",
        ].join(" ")}
      >
        {label ? <span className={styles.cursorLabelText}>{label}</span> : null}
      </div>
    </div>
  );
}
