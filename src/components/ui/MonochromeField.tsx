"use client";

import React, { useEffect, useRef } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export function MonochromeField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { motionEnabled } = useSmoothScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;
    let startTimer = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const count = isMobile ? 24 : 55;
    const stars: Star[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      r: 0.7 + Math.random() * 1.3,
      alpha: 0.16 + Math.random() * 0.42,
    }));

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    let lastFrameTime = performance.now();
    const FRAME_INTERVAL_MS = 1000 / 30;

    const draw = (now = performance.now()) => {
      if (disposed) return;
      if (document.hidden) {
        if (motionEnabled) {
          rafId = window.requestAnimationFrame(draw);
        }
        return;
      }

      const elapsed = now - lastFrameTime;
      if (motionEnabled && elapsed < FRAME_INTERVAL_MS) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }
      const stepScale = Math.min(elapsed / 16.667, 3);
      lastFrameTime = now;

      ctx.clearRect(0, 0, width, height);

      if (mouse.x > 0 && mouse.y > 0) {
        const radius = 260;
        const grad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          radius
        );
        grad.addColorStop(0, "rgba(255, 255, 255, 0.05)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(mouse.x - radius, mouse.y - radius, radius * 2, radius * 2);
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (motionEnabled) {
          s.x += s.vx * stepScale;
          s.y += s.vy * stepScale;
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;
          if (s.y < 0) s.y = height;
          if (s.y > height) s.y = 0;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fill();

        if (mouse.x > 0) {
          const dx = s.x - mouse.x;
          const dy = s.y - mouse.y;
          const dmSq = dx * dx + dy * dy;
          if (dmSq < 25600) {
            const dm = Math.sqrt(dmSq);
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dm / 160) * 0.13})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      if (motionEnabled) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const boot = () => {
      if (disposed) return;
      resize();
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("resize", resize, { passive: true });
      draw();
    };

    // Defer ambient starfield until after initial paint
    startTimer = window.setTimeout(boot, 120);

    return () => {
      disposed = true;
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, [motionEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
