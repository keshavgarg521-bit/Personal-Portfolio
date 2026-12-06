"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { PERSONAL_INFO } from "@/data/portfolio";

const VERTEX_SHADER = /* glsl */ `
  uniform float uBreak;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uSize;

  attribute vec3 aOrigin;
  attribute vec4 aUvRect;
  attribute vec4 aSeed;

  varying vec2 vUv;
  varying vec2 vQuadUv;
  varying float vFullV;
  varying float vLocalBreak;
  varying vec3 vNormal;

  vec3 rotateAxis(vec3 v, vec3 axis, float angle) {
    float s = sin(angle);
    float c = cos(angle);
    return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
  }

  void main() {
    vQuadUv = uv;
    vUv = aUvRect.xy + uv * aUvRect.zw;
    vFullV = vUv.y;

    float delay = (1.0 - aSeed.w) * 0.22 + aSeed.z * 0.14;
    float p = clamp((uBreak - delay) / max(1.0 - delay, 0.001), 0.0, 1.0);
    float ease = p * p * (3.0 - 2.0 * p);
    vLocalBreak = p;

    float tileScale = mix(1.03, 0.84, smoothstep(0.0, 0.28, p));
    vec3 localPos = vec3(position.xy * tileScale, 0.0);

    vec3 axis = normalize(vec3(aSeed.x, aSeed.y, 0.45 + aSeed.z));
    float spinSign = aSeed.x >= 0.0 ? 1.0 : -1.0;
    float angle = ease * (1.8 + aSeed.z * 4.2) * spinSign;

    vec3 rotatedPos = rotateAxis(localPos, axis, angle);
    vec3 rotatedNormal = rotateAxis(vec3(0.0, 0.0, 1.0), axis, angle);
    vNormal = rotatedNormal;

    vec2 normOrigin = aOrigin.xy / max(uSize * 0.5, vec2(1.0));
    vec3 scatterDir = normalize(vec3(
      normOrigin.x * 1.15 + aSeed.x * 0.65,
      normOrigin.y * 0.9 + aSeed.y * 0.55 + 0.22,
      aSeed.z * 1.1 - 0.15
    ));
    float spread = ease * (95.0 + aSeed.z * 240.0);

    vec3 center = aOrigin + scatterDir * spread;
    center.x += sin(uTime * 1.35 + aSeed.y * 6.2831) * 10.0 * ease;
    center.y += cos(uTime * 1.15 + aSeed.x * 6.2831) * 10.0 * ease;
    center.z += sin(uTime * 1.1 + aSeed.z * 6.2831) * 14.0 * ease;

    float dPtr = distance(center.xy, uPointer);
    vec2 pushDir = normalize(center.xy - uPointer + vec2(0.001));
    float ptrForce = exp(-dPtr / 95.0) * (24.0 + 36.0 * ease);
    center.xy += pushDir * ptrForce * step(0.01, uBreak);
    center.z += exp(-dPtr / 95.0) * 28.0 * ease;

    vec3 worldPos = center + rotatedPos;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uBreak;

  varying vec2 vUv;
  varying vec2 vQuadUv;
  varying float vFullV;
  varying float vLocalBreak;
  varying vec3 vNormal;

  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    if (tex.a < 0.06) discard;

    float bottomFade = smoothstep(0.0, 0.09, vFullV);

    vec3 n = normalize(vNormal);
    float facing = abs(dot(n, normalize(vec3(0.25, 0.45, 1.0))));
    float shade = mix(0.66, 1.16, facing);

    float edgeDist = min(
      min(vQuadUv.x, 1.0 - vQuadUv.x),
      min(vQuadUv.y, 1.0 - vQuadUv.y)
    );
    float rim = (1.0 - smoothstep(0.0, 0.14, edgeDist)) * smoothstep(0.04, 0.28, vLocalBreak) * 0.12;

    vec3 color = clamp(tex.rgb * shade + vec3(rim), 0.0, 1.0);
    float fadeOut = 1.0 - smoothstep(0.64, 1.0, vLocalBreak);
    float alpha = tex.a * bottomFade * fadeOut;

    if (alpha < 0.02) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;

export function PortraitBreakCanvas() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const sharpImgRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useSmoothScroll();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const host = canvasHostRef.current;
    const wrap = wrapRef.current;
    const sharpEl = sharpImgRef.current;
    if (!host || !wrap) return;

    if (!motionEnabled) {
      host.style.opacity = "0";
      if (sharpEl) {
        sharpEl.style.opacity = "1";
        sharpEl.style.transform = "none";
      }
      return;
    }

    let disposed = false;
    let started = false;
    let cleanupWebGL: (() => void) | null = null;

    const initWebGL = async () => {
      if (started || disposed) return;
      started = true;

      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
      renderer.setPixelRatio(dpr);

      const getStageSize = () => ({
        w: Math.min(window.innerWidth, 1200),
        h: Math.min(Math.max(window.innerHeight * 1.15, 640), 860),
      });

      const stage = getStageSize();
      host.style.width = `${stage.w}px`;
      host.style.height = `${stage.h}px`;
      renderer.setSize(stage.w, stage.h);
      host.appendChild(renderer.domElement);

      const cameraZ = 900;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        (2 * Math.atan(stage.h / (2 * cameraZ)) * 180) / Math.PI,
        stage.w / stage.h,
        10,
        3000
      );
      camera.position.set(0, 0, cameraZ);

      const baseW = Math.max(wrap.offsetWidth, 180);
      const baseH = Math.max(wrap.offsetHeight, 210);

      let instancedMesh: import("three").InstancedMesh | null = null;
      let tileGeo: import("three").PlaneGeometry | null = null;
      let mat: import("three").ShaderMaterial | null = null;
      let canvasTexture: import("three").CanvasTexture | null = null;

      const uniforms = {
        uTexture: { value: null as import("three").Texture | null },
        uBreak: { value: Math.min(Math.max(window.scrollY / 440, 0), 1) },
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(9999, 9999) },
        uSize: { value: new THREE.Vector2(baseW, baseH) },
      };

      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = PERSONAL_INFO.photoCutout;
      img.onload = () => {
        if (disposed) return;

        const texScale = isMobile ? 1.5 : 2;
        const texW = Math.round(baseW * texScale);
        const texH = Math.round(baseH * texScale);
        const offscreen = document.createElement("canvas");
        offscreen.width = texW;
        offscreen.height = texH;
        const ctx = offscreen.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;

        const imgAspect = img.naturalWidth / Math.max(img.naturalHeight, 1);
        const boxAspect = texW / texH;
        let sx = 0;
        const sy = 0;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;

        if (imgAspect > boxAspect) {
          sw = img.naturalHeight * boxAspect;
          sx = (img.naturalWidth - sw) * 0.5;
        } else {
          sh = img.naturalWidth / boxAspect;
        }

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, texW, texH);
        const pixelData = ctx.getImageData(0, 0, texW, texH).data;

        canvasTexture = new THREE.CanvasTexture(offscreen);
        canvasTexture.minFilter = THREE.LinearFilter;
        canvasTexture.magFilter = THREE.LinearFilter;
        canvasTexture.colorSpace = THREE.SRGBColorSpace;
        uniforms.uTexture.value = canvasTexture;

        const targetTilePx = isMobile ? 5.2 : 4.0;
        const cols = Math.max(22, Math.round(baseW / targetTilePx));
        const rows = Math.max(26, Math.round(baseH / targetTilePx));
        const tileW = baseW / cols;
        const tileH = baseH / rows;

        const activeMask = new Uint8Array(cols * rows);
        let activeCount = 0;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x0 = Math.floor((c / cols) * texW);
            const x1 = Math.min(texW, Math.ceil(((c + 1) / cols) * texW));
            const y0 = Math.floor((r / rows) * texH);
            const y1 = Math.min(texH, Math.ceil(((r + 1) / rows) * texH));

            let alphaSum = 0;
            let samples = 0;
            for (let py = y0; py < y1; py++) {
              for (let px = x0; px < x1; px++) {
                alphaSum += pixelData[(py * texW + px) * 4 + 3];
                samples++;
              }
            }
            const avgAlpha = samples > 0 ? alphaSum / (samples * 255) : 0;
            if (avgAlpha >= 0.12) {
              activeMask[r * cols + c] = 1;
              activeCount++;
            }
          }
        }

        if (activeCount === 0) return;

        const origins = new Float32Array(activeCount * 3);
        const uvRects = new Float32Array(activeCount * 4);
        const seeds = new Float32Array(activeCount * 4);

        let idx = 0;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (!activeMask[r * cols + c]) continue;

            let borderDist = 1.0;
            for (let dr = -2; dr <= 2; dr++) {
              for (let dc = -2; dc <= 2; dc++) {
                const nr = r + dr;
                const nc = c + dc;
                if (
                  nr < 0 ||
                  nr >= rows ||
                  nc < 0 ||
                  nc >= cols ||
                  !activeMask[nr * cols + nc]
                ) {
                  const dist = Math.hypot(dr, dc) / 2.83;
                  if (dist < borderDist) borderDist = dist;
                }
              }
            }

            origins[idx * 3] = (c + 0.5) * tileW - baseW * 0.5;
            origins[idx * 3 + 1] = baseH * 0.5 - (r + 0.5) * tileH;
            origins[idx * 3 + 2] = 0;

            uvRects[idx * 4] = c / cols;
            uvRects[idx * 4 + 1] = 1.0 - (r + 1) / rows;
            uvRects[idx * 4 + 2] = 1.0 / cols;
            uvRects[idx * 4 + 3] = 1.0 / rows;

            seeds[idx * 4] = (Math.random() - 0.5) * 2.0;
            seeds[idx * 4 + 1] = (Math.random() - 0.5) * 2.0;
            seeds[idx * 4 + 2] = Math.random();
            seeds[idx * 4 + 3] = borderDist;

            idx++;
          }
        }

        tileGeo = new THREE.PlaneGeometry(tileW, tileH);
        tileGeo.setAttribute(
          "aOrigin",
          new THREE.InstancedBufferAttribute(origins, 3)
        );
        tileGeo.setAttribute(
          "aUvRect",
          new THREE.InstancedBufferAttribute(uvRects, 4)
        );
        tileGeo.setAttribute(
          "aSeed",
          new THREE.InstancedBufferAttribute(seeds, 4)
        );

        mat = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.NormalBlending,
        });

        instancedMesh = new THREE.InstancedMesh(tileGeo, mat, activeCount);
        instancedMesh.frustumCulled = false;

        const identity = new THREE.Matrix4();
        for (let i = 0; i < activeCount; i++) {
          instancedMesh.setMatrixAt(i, identity);
        }
        instancedMesh.instanceMatrix.needsUpdate = true;

        scene.add(instancedMesh);
        startLoop();
      };

      const pointer = { x: 9999, y: 9999, tx: 9999, ty: 9999 };
      const onMove = (e: PointerEvent) => {
        const rect = wrap.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dx = e.clientX - cx;
        const dy = -(e.clientY - cy);
        if (Math.abs(dx) < rect.width * 1.4 && Math.abs(dy) < rect.height * 1.4) {
          pointer.tx = dx;
          pointer.ty = dy;
        } else {
          pointer.tx = 9999;
          pointer.ty = 9999;
        }
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const onResize = () => {
        const next = getStageSize();
        host.style.width = `${next.w}px`;
        host.style.height = `${next.h}px`;
        camera.fov = (2 * Math.atan(next.h / (2 * cameraZ)) * 180) / Math.PI;
        camera.aspect = next.w / next.h;
        camera.updateProjectionMatrix();
        renderer.setSize(next.w, next.h);

        if (instancedMesh) {
          instancedMesh.scale.set(
            Math.max(wrap.offsetWidth, 1) / baseW,
            Math.max(wrap.offsetHeight, 1) / baseH,
            1
          );
        }
      };
      window.addEventListener("resize", onResize, { passive: true });

      let isVisible = true;
      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible && window.scrollY > 2) startLoop();
        },
        { threshold: 0.01 }
      );
      observer.observe(wrap);

      const clock = new THREE.Clock();
      let rafId = 0;
      let running = false;

      const animate = () => {
        if (disposed || !isVisible || document.hidden) {
          running = false;
          return;
        }

        const t = clock.getElapsedTime();
        uniforms.uTime.value = t;

        pointer.x += (pointer.tx - pointer.x) * 0.14;
        pointer.y += (pointer.ty - pointer.y) * 0.14;
        uniforms.uPointer.value.set(pointer.x, pointer.y);

        const scrollY = window.scrollY;
        const breakVal = Math.min(Math.max(scrollY / 440, 0), 1);
        uniforms.uBreak.value += (breakVal - uniforms.uBreak.value) * 0.22;

        const smoothBreak = uniforms.uBreak.value;

        if (instancedMesh) {
          const canvasOpacity =
            smoothBreak > 0.002 ? Math.min(smoothBreak * 40, 1) : 0;
          host.style.opacity = String(canvasOpacity);
        }
        if (sharpEl) {
          const imgOpacity =
            1 - Math.min(Math.max((smoothBreak - 0.025) * 18, 0), 1);
          sharpEl.style.opacity = String(imgOpacity);
          sharpEl.style.transform = `scale(${1 + smoothBreak * 0.012})`;
        }

        if (instancedMesh && smoothBreak > 0.002) {
          renderer.render(scene, camera);
        }

        if (breakVal <= 0.001 && smoothBreak <= 0.002) {
          if (sharpEl) {
            sharpEl.style.opacity = "1";
            sharpEl.style.transform = "none";
          }
          host.style.opacity = "0";
          running = false;
          return;
        }

        rafId = window.requestAnimationFrame(animate);
      };

      const startLoop = () => {
        if (running || disposed) return;
        running = true;
        rafId = window.requestAnimationFrame(animate);
      };

      const onScrollWake = () => {
        if (window.scrollY > 2 && isVisible) {
          startLoop();
        }
      };
      window.addEventListener("scroll", onScrollWake, { passive: true });

      cleanupWebGL = () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScrollWake);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
        observer.disconnect();

        tileGeo?.dispose();
        mat?.dispose();
        canvasTexture?.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
        host.style.opacity = "0";
      };
    };

    // Defer Three.js download & mosaic compilation until first scroll or portrait interaction
    const triggerInit = () => {
      if (window.scrollY > 2) {
        void initWebGL();
      }
    };
    const triggerOnPointer = () => {
      void initWebGL();
    };

    if (window.scrollY > 2) {
      void initWebGL();
    } else {
      window.addEventListener("scroll", triggerInit, { passive: true });
      wrap.addEventListener("pointerenter", triggerOnPointer, { passive: true });
    }

    return () => {
      disposed = true;
      window.removeEventListener("scroll", triggerInit);
      wrap.removeEventListener("pointerenter", triggerOnPointer);
      cleanupWebGL?.();
    };
  }, [motionEnabled]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!motionEnabled) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 8 });
  };

  return (
    <motion.div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      style={{ transformStyle: "preserve-3d" }}
      className="relative mx-auto flex h-[210px] w-[180px] items-center justify-center sm:h-[245px] sm:w-[210px] md:h-[280px] md:w-[240px]"
    >
      {/* Wide, subtle atmospheric studio backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-16 rounded-full bg-radial from-white/[0.08] via-white/[0.02] to-transparent blur-3xl"
      />

      {/* Optimized Next.js Image cutout for instant LCP */}
      <div
        ref={sharpImgRef}
        className="relative z-10 h-full w-full"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 88%, transparent 100%)",
        }}
      >
        <Image
          src={PERSONAL_INFO.photoCutout}
          alt="Keshav Garg — Frontend Developer"
          width={240}
          height={280}
          priority
          sizes="(max-width: 640px) 180px, (max-width: 768px) 210px, 240px"
          className="h-full w-full object-contain object-bottom contrast-[1.05]"
        />
      </div>

      {/* Synchronized WebGL 3D Square-Tile Fracture Layer */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 opacity-0"
      />
    </motion.div>
  );
}
