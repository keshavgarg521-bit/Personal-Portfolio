"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const CATEGORY_IDS = ["frontend", "languages", "backend", "tools", "cs-core"];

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
    renderer.toneMappingExposure = 1.25;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(
      34,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.12, 4.75);

    // Studio 3-point lighting for realistic brushed-metal & obsidian reflections
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(3.2, 4.0, 3.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe4e4e7, 1.8);
    rimLight.position.set(-3.5, -1.8, -2.6);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffffff, 1.1, 12);
    fillLight.position.set(0, -2.5, 2.8);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Inner faceted obsidian core + precision platinum wireframe cage
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x111216,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const cageGeo = new THREE.IcosahedronGeometry(0.715, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xd4d4d8,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    rootGroup.add(cageMesh);

    const heartGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const heartMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.7,
      roughness: 0.2,
    });
    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    rootGroup.add(heartMesh);

    // 2. Three concentric precision brushed-titanium gimbal rings
    const ring1Geo = new THREE.TorusGeometry(1.02, 0.032, 24, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.94,
      roughness: 0.16,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(0.45, 0.2, 0);
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.28, 0.024, 24, 120);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x71717a,
      metalness: 0.92,
      roughness: 0.24,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-0.65, 0.55, 0.35);
    rootGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(1.52, 0.016, 20, 120);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0x3f3f46,
      metalness: 0.9,
      roughness: 0.28,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(0.2, -0.75, 0.5);
    rootGroup.add(ring3);

    // 3. 5 precision satellite nodes mapped to the 5 skill categories
    const satGroup = new THREE.Group();
    rootGroup.add(satGroup);

    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const satellites: {
      mesh: THREE.Mesh;
      mat: THREE.MeshStandardMaterial;
      catId: string;
      angle: number;
      tilt: number;
    }[] = CATEGORY_IDS.map((catId, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xe4e4e7,
        emissive: 0xffffff,
        emissiveIntensity: 0.12,
        metalness: 0.92,
        roughness: 0.15,
        flatShading: true,
      });
      const mesh = new THREE.Mesh(satGeo, mat);
      const angle = (idx / CATEGORY_IDS.length) * Math.PI * 2;
      const tilt = ((idx % 2 === 0 ? 1 : -1) * 0.38);
      satGroup.add(mesh);
      return { mesh, mat, catId, angle, tilt };
    });

    // Pointer hover + drag physics
    const rotTarget = { x: 0.18, y: 0.35 };
    const pointer = { isDown: false, lastX: 0, lastY: 0, hoverX: 0, hoverY: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointer.isDown = true;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
      setDragging(true);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointer.isDown) {
        const dx = e.clientX - pointer.lastX;
        const dy = e.clientY - pointer.lastY;
        rotTarget.y += dx * 0.0085;
        rotTarget.x += dy * 0.0085;
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
      } else {
        const rect = host.getBoundingClientRect();
        pointer.hoverX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.55;
        pointer.hoverY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.45;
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

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = clock.getElapsedTime();

      if (motionEnabled) {
        if (!pointer.isDown) {
          rotTarget.y += 0.0042;
        }
        rootGroup.rotation.y +=
          (rotTarget.y + pointer.hoverX - rootGroup.rotation.y) * 0.07;
        rootGroup.rotation.x +=
          (rotTarget.x + pointer.hoverY - rootGroup.rotation.x) * 0.07;

        coreMesh.rotation.y = t * 0.35;
        coreMesh.rotation.x = Math.sin(t * 0.5) * 0.25;
        cageMesh.rotation.copy(coreMesh.rotation);

        ring1.rotation.z = t * 0.32;
        ring1.rotation.x = 0.45 + Math.sin(t * 0.4) * 0.14;

        ring2.rotation.y = -t * 0.44;
        ring2.rotation.z = 0.35 + Math.cos(t * 0.35) * 0.16;

        ring3.rotation.x = t * 0.24;
        ring3.rotation.y = -0.75 + Math.sin(t * 0.28) * 0.12;

        const curActive = activeCatRef.current;
        satellites.forEach((s, i) => {
          const theta = s.angle + t * 0.36;
          const orbitR = 1.52;
          s.mesh.position.set(
            Math.cos(theta) * orbitR,
            Math.sin(theta * 1.0 + i) * Math.sin(s.tilt) * 0.85,
            Math.sin(theta) * orbitR
          );
          s.mesh.rotation.x = t * 1.1 + i;
          s.mesh.rotation.y = t * 0.9;

          const active = curActive === "all" || curActive === s.catId;
          const targetScale = curActive === s.catId ? 1.55 : active ? 1.05 : 0.65;
          s.mesh.scale.lerp(
            new THREE.Vector3(targetScale, targetScale, targetScale),
            0.12
          );
          s.mat.emissiveIntensity +=
            ((curActive === s.catId ? 0.95 : active ? 0.2 : 0.03) -
              s.mat.emissiveIntensity) *
            0.12;
        });

        heartMat.emissiveIntensity = 0.55 + Math.sin(t * 2.4) * 0.25;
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

      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      heartGeo.dispose();
      heartMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      satGeo.dispose();
      satellites.forEach((s) => s.mat.dispose());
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
    <div className="relative flex h-[360px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/14 bg-radial from-white/[0.06] via-[#060608] to-black select-none md:h-[420px]">
      {/* Top Studio Telemetry */}
      <div className="pointer-events-none relative z-10 flex items-center justify-between px-5 pt-4 font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
        <span>3D ARCHITECTURE CORE</span>
        <span className="text-white">
          {activeObj ? activeObj.title.split(" ")[0] : "ALL SYSTEMS"}
        </span>
      </div>

      {/* Real-Time PBR WebGL 3D Canvas */}
      <div
        ref={mountRef}
        className={`absolute inset-0 ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      />

      {/* Quick Category Selectors + Hint */}
      <div className="relative z-10 flex flex-col items-center gap-2 px-4 pb-4">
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
                {cat.title.split(" ")[0]}
              </button>
            );
          })}
        </div>
        <span className="font-mono-meta pointer-events-none text-[9px] text-[#71717A] uppercase">
          Drag to rotate 3D core &bull; Click nodes to isolate stack
        </span>
      </div>
    </div>
  );
}
