"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

type FinishKey = "obsidian" | "chrome" | "graphite";

const FINISH_CONFIG: Record<
  FinishKey,
  { label: string; body: number; rim: number; roughness: number }
> = {
  obsidian: { label: "Titanium Black", body: 0x111114, rim: 0xffffff, roughness: 0.22 },
  chrome: { label: "Liquid Silver", body: 0xd4d4d8, rim: 0xffffff, roughness: 0.14 },
  graphite: { label: "Graphite Matte", body: 0x27272a, rim: 0xe4e4e7, roughness: 0.34 },
};

export function ProjectPhone3D() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useSmoothScroll();
  const [finish, setFinish] = useState<FinishKey>("obsidian");
  const materialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useEffect(() => {
    if (materialRef.current) {
      const cfg = FINISH_CONFIG[finish];
      materialRef.current.color.setHex(cfg.body);
      materialRef.current.roughness = cfg.roughness;
    }
  }, [finish]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0, 4.4);

    // Studio monochrome lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe4e4e7, 1.6);
    rimLight.position.set(-4, -2, -2);
    scene.add(rimLight);

    const phoneGroup = new THREE.Group();
    scene.add(phoneGroup);

    // Titanium Chassis
    const chassisGeo = new THREE.BoxGeometry(1.18, 2.38, 0.13);
    const chassisMat = new THREE.MeshStandardMaterial({
      color: FINISH_CONFIG.obsidian.body,
      metalness: 0.88,
      roughness: FINISH_CONFIG.obsidian.roughness,
    });
    materialRef.current = chassisMat;
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    phoneGroup.add(chassis);

    // Glass Display Face
    const screenGeo = new THREE.PlaneGeometry(1.08, 2.26);
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x050507,
      metalness: 0.35,
      roughness: 0.08,
    });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.z = 0.068;
    phoneGroup.add(screen);

    // Metallic Bezel Wireframe Accent
    const edgesGeo = new THREE.EdgesGeometry(chassisGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.32,
    });
    const edges = new THREE.LineSegments(edgesGeo, edgesMat);
    phoneGroup.add(edges);

    // Back Camera Rings (S24 Ultra signature silhouette)
    const ringGeo = new THREE.TorusGeometry(0.11, 0.02, 12, 32);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.95,
      roughness: 0.15,
    });
    const camCoords: [number, number][] = [
      [-0.28, 0.78],
      [-0.28, 0.48],
      [-0.28, 0.18],
      [0.02, 0.63],
    ];
    camCoords.forEach(([x, y]) => {
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(x, y, -0.072);
      ring.rotation.y = Math.PI;
      phoneGroup.add(ring);
    });

    const pointer = { x: 0.25, y: 0.12, tx: 0.25, ty: 0.12 };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      if (
        e.clientX >= r.left &&
        e.clientX <= r.right &&
        e.clientY >= r.top &&
        e.clientY <= r.bottom
      ) {
        pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 1.4;
        pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 0.9;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = Math.max(host.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(host);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;
      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      if (motionEnabled) {
        phoneGroup.rotation.y = Math.sin(t * 0.7) * 0.45 + pointer.x;
        phoneGroup.rotation.x = Math.cos(t * 0.5) * 0.12 + pointer.y;
        phoneGroup.position.y = Math.sin(t * 1.2) * 0.06;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      observer.disconnect();

      chassisGeo.dispose();
      chassisMat.dispose();
      screenGeo.dispose();
      screenMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      materialRef.current = null;
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [motionEnabled]);

  return (
    <div className="flex w-full flex-col items-center">
      <div ref={hostRef} className="h-56 w-full cursor-grab md:h-64" />
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {(Object.keys(FINISH_CONFIG) as FinishKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFinish(key)}
            className={`rounded-full border px-3 py-1 font-mono-meta text-[10px] uppercase transition-colors ${
              finish === key
                ? "border-white bg-white font-semibold text-black"
                : "border-white/20 text-[#D4D4D8] hover:border-white/50"
            }`}
          >
            {FINISH_CONFIG[key].label}
          </button>
        ))}
      </div>
    </div>
  );
}
