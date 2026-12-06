"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const CATEGORY_IDS = SKILL_CATEGORIES.map((c) => c.id);

function createStarSprite() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.25, "rgba(244, 244, 245, 0.7)");
  grad.addColorStop(0.6, "rgba(212, 212, 216, 0.16)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function SkillsSphere3D({
  activeCategory,
  onSelectCategory,
}: {
  activeCategory: string;
  onSelectCategory: (catId: string) => void;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeCatRef = useRef(activeCategory);
  const { motionEnabled } = useSmoothScroll();
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    activeCatRef.current = activeCategory;
  }, [activeCategory]);

  useEffect(() => {
    const host = mountRef.current;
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

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    );
    renderer.setSize(host.clientWidth, Math.max(host.clientHeight, 1));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.32;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.035);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(
      34,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.05, 5.45);

    // High-contrast studio lighting for crisp liquid-chrome speculars
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(3.5, 4.5, 4.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe4e4e7, 2.4);
    rimLight.position.set(-4.0, -2.2, -3.0);
    scene.add(rimLight);

    const underLight = new THREE.PointLight(0xffffff, 1.4, 14);
    underLight.position.set(0, -3.0, 2.8);
    scene.add(underLight);

    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, 0.14, 0);
    rootGroup.scale.setScalar(0.88);
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Hero Sculpture: High-resolution Liquid-Titanium Trefoil Knot
    const knotGeo = new THREE.TorusKnotGeometry(0.76, 0.215, 280, 56, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4d4d8,
      metalness: 1.0,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.9,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);
    disposables.push(knotGeo, knotMat);

    // 2. Contrasting Obsidian-Core Sphere nestled inside the weave
    const coreGeo = new THREE.SphereGeometry(0.34, 48, 48);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x09090c,
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // Subtle glowing filament equator around the core
    const coreRingGeo = new THREE.TorusGeometry(0.46, 0.008, 12, 96);
    const coreRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
    });
    const coreRing = new THREE.Mesh(coreRingGeo, coreRingMat);
    coreRing.rotation.set(Math.PI / 2.4, 0.25, 0);
    rootGroup.add(coreRing);
    disposables.push(coreRingGeo, coreRingMat);

    // 3. Calibrated Precision Orbital Ring + Degree Ticks
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.set(0.44, -0.22, 0.12);
    rootGroup.add(orbitGroup);

    const mainRingGeo = new THREE.TorusGeometry(1.3, 0.011, 16, 160);
    const mainRingMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      metalness: 0.96,
      roughness: 0.14,
    });
    const mainRing = new THREE.Mesh(mainRingGeo, mainRingMat);
    orbitGroup.add(mainRing);
    disposables.push(mainRingGeo, mainRingMat);

    const outerHairlineGeo = new THREE.TorusGeometry(1.42, 0.005, 12, 160);
    const outerHairlineMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
    });
    const outerHairline = new THREE.Mesh(outerHairlineGeo, outerHairlineMat);
    orbitGroup.add(outerHairline);
    disposables.push(outerHairlineGeo, outerHairlineMat);

    // 36 Precision calibration ticks along the ring
    const tickGeo = new THREE.BoxGeometry(0.008, 0.045, 0.008);
    const tickMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.28,
    });
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2;
      const tick = new THREE.Mesh(tickGeo, tickMat);
      tick.position.set(Math.cos(angle) * 1.36, Math.sin(angle) * 1.36, 0);
      tick.rotation.z = angle - Math.PI / 2;
      orbitGroup.add(tick);
    }
    disposables.push(tickGeo, tickMat);

    // 4. 5 Sleek Glowing Category Orbs mounted on the calibrated orbital track
    const orbGeo = new THREE.SphereGeometry(0.048, 24, 24);
    const haloGeo = new THREE.RingGeometry(0.072, 0.088, 32);
    disposables.push(orbGeo, haloGeo);

    const categoryOrbs = CATEGORY_IDS.map((catId, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 0.25,
        metalness: 0.4,
        roughness: 0.15,
      });
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
      });
      disposables.push(mat, haloMat);

      const group = new THREE.Group();
      const mesh = new THREE.Mesh(orbGeo, mat);
      const halo = new THREE.Mesh(haloGeo, haloMat);
      group.add(mesh, halo);

      const angle = (idx / CATEGORY_IDS.length) * Math.PI * 2;
      group.position.set(Math.cos(angle) * 1.3, Math.sin(angle) * 1.3, 0);
      orbitGroup.add(group);

      return { group, mesh, halo, mat, haloMat, catId, angle };
    });

    // 5. Subtle 3D Orbital Stardust Belt
    const dustCount = isMobile ? 110 : 200;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 1.05 + Math.random() * 0.58;
      const theta = Math.random() * Math.PI * 2;
      const ySpread = (Math.random() - 0.5) * 0.46;
      dustPositions[i * 3] = Math.cos(theta) * r;
      dustPositions[i * 3 + 1] = ySpread;
      dustPositions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(dustPositions, 3)
    );
    const starTex = createStarSprite();
    if (starTex) disposables.push(starTex);

    const dustMat = new THREE.PointsMaterial({
      size: 0.036,
      map: starTex ?? undefined,
      color: 0xe4e4e7,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    dustPoints.rotation.set(0.32, 0, -0.18);
    rootGroup.add(dustPoints);
    disposables.push(dustGeo, dustMat);

    // Smooth inertia drag + subtle hover parallax
    const rot = { x: 0.12, y: 0.25 };
    const vel = { x: 0, y: 0 };
    const pointer = {
      isDown: false,
      lastX: 0,
      lastY: 0,
      hoverX: 0,
      hoverY: 0,
    };

    const onPointerDown = (e: PointerEvent) => {
      pointer.isDown = true;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
      vel.x = 0;
      vel.y = 0;
      setDragging(true);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointer.isDown) {
        const dx = e.clientX - pointer.lastX;
        const dy = e.clientY - pointer.lastY;
        vel.y = dx * 0.0085;
        vel.x = dy * 0.0085;
        rot.y += vel.y;
        rot.x += vel.x;
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
      } else {
        const rect = host.getBoundingClientRect();
        pointer.hoverX =
          ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.35;
        pointer.hoverY =
          ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.28;
      }
    };

    const onPointerUp = () => {
      pointer.isDown = false;
      setDragging(false);
    };

    host.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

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
      { threshold: 0.01 }
    );
    observer.observe(host);

    const clock = new THREE.Clock();
    let rafId = 0;
    const targetVec = new THREE.Vector3();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();

      if (motionEnabled) {
        if (!pointer.isDown) {
          rot.y += vel.y + 0.0036;
          rot.x += vel.x;
          vel.x *= 0.93;
          vel.y *= 0.93;
        }

        rootGroup.rotation.y +=
          (rot.y + pointer.hoverX - rootGroup.rotation.y) * 0.07;
        rootGroup.rotation.x +=
          (rot.x + pointer.hoverY - rootGroup.rotation.x) * 0.07;

        knotMesh.rotation.y = t * 0.24;
        knotMesh.rotation.x = Math.sin(t * 0.38) * 0.22;

        coreRing.rotation.z = t * 0.65;
        orbitGroup.rotation.z = -t * 0.16;
        dustPoints.rotation.y = t * 0.08;

        const curActive = activeCatRef.current;
        for (const orb of categoryOrbs) {
          const isSelected = curActive === orb.catId;
          const active = curActive === "all" || isSelected;
          const targetScale = isSelected ? 1.55 : active ? 1.0 : 0.65;

          targetVec.set(targetScale, targetScale, targetScale);
          orb.group.scale.lerp(targetVec, 0.12);
          orb.halo.lookAt(camera.position);

          const targetEmissive = isSelected ? 1.2 : active ? 0.35 : 0.05;
          orb.mat.emissiveIntensity +=
            (targetEmissive - orb.mat.emissiveIntensity) * 0.12;

          const targetHaloOpacity = isSelected ? 0.85 : active ? 0.25 : 0.05;
          orb.haloMat.opacity +=
            (targetHaloOpacity - orb.haloMat.opacity) * 0.12;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      host.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      observer.disconnect();

      for (const item of disposables) {
        item.dispose();
      }
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [motionEnabled]);

  const activeObj = SKILL_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="relative flex h-[380px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/14 bg-radial from-white/[0.06] via-[#060608] to-black select-none md:h-[430px]">
      {/* Top Studio Telemetry */}
      <div className="pointer-events-none relative z-10 flex items-center justify-between px-5 pt-4 font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
        <span>INTERACTIVE SKILLS CORE</span>
        <span className="text-white">
          {activeObj ? (activeObj.shortTitle ?? activeObj.title.split(" ")[0]) : "ALL CATEGORIES"}
        </span>
      </div>

      {/* Real-Time PBR WebGL 3D Sculpture Canvas */}
      <div
        ref={mountRef}
        className={`absolute inset-0 ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      />

      {/* Quick Category Selectors + Hint */}
      <div className="relative z-10 flex flex-col items-center gap-2 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-4 pt-6 pb-4">
        <div className="flex flex-wrap justify-center gap-1.5">
          {SKILL_CATEGORIES.map((cat) => {
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  onSelectCategory(selected ? "all" : cat.id)
                }
                className={`rounded-full border px-2.5 py-0.5 font-mono-meta text-[9px] uppercase backdrop-blur-md transition-colors ${
                  selected
                    ? "border-white bg-white font-semibold text-black"
                    : "border-white/18 bg-black/75 text-[#D4D4D8] hover:border-white/50 hover:text-white"
                }`}
              >
                {cat.shortTitle ?? cat.title.split(" ")[0]}
              </button>
            );
          })}
        </div>
        <span className="font-mono-meta pointer-events-none text-[9px] text-[#71717A] uppercase">
          Drag to orbit 3D sculpture &bull; Select layer to isolate
        </span>
      </div>
    </div>
  );
}
