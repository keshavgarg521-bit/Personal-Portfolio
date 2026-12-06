"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import {
  SpotlightCard,
  type SpotlightAccent,
} from "@/components/ui/SpotlightCard";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { ProjectModal } from "./ProjectModal";
import styles from "./ProjectsSection.module.scss";

gsap.registerPlugin(ScrollTrigger);

const HACKATHON_IDS = new Set([
  "sih-voice-assistant",
  "bloodconnect",
  "contextbell",
]);

const SELECTED_PROJECTS = FEATURED_PROJECTS.filter(
  (p) => !HACKATHON_IDS.has(p.id)
);
const HACKATHON_PROJECTS = FEATURED_PROJECTS.filter((p) =>
  HACKATHON_IDS.has(p.id)
).map((p, i) => ({
  ...p,
  index: `0${i + 1}`,
}));

function ProjectThumbnailPreview({ project }: { project: ProjectItem }) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const updateSpot = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (revealRef.current) {
      const mask = `radial-gradient(circle 135px at ${x}px ${y}px, black 42%, rgba(0, 0, 0, 0.4) 72%, transparent 100%)`;
      revealRef.current.style.maskImage = mask;
      revealRef.current.style.webkitMaskImage = mask;
    }
    if (ringRef.current) {
      ringRef.current.style.left = `${x}px`;
      ringRef.current.style.top = `${y}px`;
    }
  };

  const setSpotOpacity = (value: string) => {
    if (revealRef.current && revealRef.current.style.opacity !== value) {
      revealRef.current.style.opacity = value;
    }
    if (ringRef.current && ringRef.current.style.opacity !== value) {
      ringRef.current.style.opacity = value;
    }
  };

  return (
    <div className={`${styles.visualStage} flex flex-col justify-between p-3.5 md:p-4`}>
      {/* Minimal Browser Top Bar */}
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-white/10 pb-2 font-mono-meta text-[9px] text-[#A1A1AA] uppercase">
        <div className="flex items-center gap-2 truncate">
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-300" />
          </span>
          <span className="truncate">{project.previewMeta.domain}</span>
        </div>
        <span className="shrink-0 text-white">{project.previewMeta.status}</span>
      </div>

      {/* Frosted blue-blur base -> cursor spotlight reveals full-color sharp spot */}
      <div
        ref={boxRef}
        onPointerEnter={(e) => {
          updateSpot(e);
          setSpotOpacity("1");
        }}
        onPointerMove={(e) => {
          updateSpot(e);
          setSpotOpacity("1");
        }}
        onPointerLeave={() => setSpotOpacity("0")}
        className="relative aspect-[16/10] w-full cursor-crosshair overflow-hidden rounded-lg border border-white/12 bg-[#040814]"
      >
        {/* Base Frosted Blur + Cool Blue Format */}
        <Image
          src={project.thumbnail}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 1024px) 92vw, 420px"
          loading="eager"
          className="scale-[1.03] object-cover object-top blur-[5px] grayscale-[0.35] contrast-[1.08] brightness-[0.76]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0B3B8C]/45 mix-blend-color"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712]/70 via-[#0A1F44]/25 to-[#030712]/30"
        />

        {/* Sharp Full-Color Spot Reveal */}
        <div
          ref={revealRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-150"
        >
          <Image
            src={project.thumbnail}
            alt=""
            fill
            sizes="(max-width: 1024px) 92vw, 420px"
            loading="eager"
            className="object-cover object-top"
          />
        </div>

        {/* Subtle glowing cursor focus ring */}
        <div
          ref={ringRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/35 opacity-0 shadow-[0_0_24px_rgba(56,189,248,0.2)] transition-opacity duration-150"
        />
      </div>

      {/* Bottom Metadata Bar */}
      <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 font-mono-meta text-[9px] text-[#A1A1AA] uppercase">
        <span>{project.previewMeta.architecture}</span>
        <span className="text-white">{project.accentLabel}</span>
      </div>
    </div>
  );
}

const PROJECT_ACCENT_MAP: Record<ProjectItem["visualTheme"], SpotlightAccent> = {
  obsidian: "platinum",
  cobalt: "slate",
  amber: "default",
  emerald: "graphite",
  crimson: "slate",
};

function ProjectCardSlide({
  project,
  isDesktop,
  motionEnabled,
  onInspect,
}: {
  project: ProjectItem;
  isDesktop: boolean;
  motionEnabled: boolean;
  onInspect: (project: ProjectItem) => void;
}) {
  return (
    <article
      className={
        isDesktop && motionEnabled
          ? "w-[min(86vw,960px)] shrink-0"
          : "w-full"
      }
    >
      <SpotlightCard
        accent={PROJECT_ACCENT_MAP[project.visualTheme]}
        className="h-full p-5 md:p-6"
      >
        <div className="grid h-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ProjectThumbnailPreview project={project} />
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono-meta text-[11px]">
              <span className="text-white">{project.index}</span>
              <span className="h-[1px] w-6 bg-white/25" />
              <span className="text-[#A1A1AA] uppercase">
                {project.category}
              </span>
            </div>

            <h3 className="font-display mt-2.5 text-2xl font-semibold text-white md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 font-mono-meta text-[11px] text-[#D4D4D8] uppercase">
              {project.subtitle}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#E4E4E7]">
              {project.description}
            </p>

            {project.note ? (
              <p className="mt-1.5 font-mono-meta text-[10px] text-[#A1A1AA]">
                * {project.note}
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono-meta text-[10px] text-white uppercase"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LIVE"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono-meta text-[11px] font-semibold text-black uppercase transition-transform hover:scale-[1.03]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CODE"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 font-mono-meta text-[11px] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <button
                type="button"
                onClick={() => onInspect(project)}
                data-cursor="INSPECT"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 font-mono-meta text-[11px] text-[#D4D4D8] uppercase transition-colors hover:border-white/40 hover:text-white"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Case Study</span>
              </button>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </article>
  );
}

const SELECTED_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "frontend", label: "Web UI" },
  { id: "fullstack", label: "Full-Stack & Python" },
] as const;

export function ProjectsSection() {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const mainPinRef = useRef<HTMLDivElement | null>(null);
  const mainTrackRef = useRef<HTMLDivElement | null>(null);
  const mainProgressRef = useRef<HTMLDivElement | null>(null);
  const mainStRef = useRef<ScrollTrigger | null>(null);

  const hackRef = useRef<HTMLDivElement | null>(null);
  const hackPinRef = useRef<HTMLDivElement | null>(null);
  const hackTrackRef = useRef<HTMLDivElement | null>(null);
  const hackProgressRef = useRef<HTMLDivElement | null>(null);
  const hackStRef = useRef<ScrollTrigger | null>(null);

  const { motionEnabled, scrollTo } = useSmoothScroll();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [mainIdx, setMainIdx] = useState(0);
  const [hackIdx, setHackIdx] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const filteredSelected = SELECTED_PROJECTS.filter((p) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "frontend")
      return (
        p.category === "Frontend Development" ||
        p.category === "Frontend Fundamentals"
      );
    if (activeFilter === "fullstack")
      return p.id === "aquasense" || p.id === "cyber-security-game";
    return true;
  });

  // Upper Track: Scroll brings next project in from the RIGHT side (x: 0 -> -dist)
  useGSAP(
    () => {
      mainStRef.current = null;
      if (
        !motionEnabled ||
        !isDesktop ||
        !mainPinRef.current ||
        !mainTrackRef.current ||
        filteredSelected.length <= 1
      ) {
        if (mainTrackRef.current) gsap.set(mainTrackRef.current, { x: 0 });
        return;
      }

      const trackEl = mainTrackRef.current;
      const getDist = () => {
        const viewport = trackEl.parentElement;
        if (!viewport) return 0;
        const pad = parseFloat(getComputedStyle(viewport).paddingLeft || "0");
        return Math.max(trackEl.offsetWidth - (viewport.clientWidth - pad * 2), 0);
      };

      const tween = gsap.to(trackEl, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: mainPinRef.current,
          start: "top top",
          end: () => `+=${Math.max(getDist(), 420)}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (mainProgressRef.current) {
              mainProgressRef.current.style.transform = `scaleX(${self.progress})`;
            }
            setMainIdx(
              Math.min(
                filteredSelected.length - 1,
                Math.round(self.progress * (filteredSelected.length - 1))
              )
            );
          },
        },
      });

      mainStRef.current = tween.scrollTrigger ?? null;
      ScrollTrigger.refresh();
    },
    {
      scope: mainRef,
      dependencies: [motionEnabled, isDesktop, activeFilter, filteredSelected.length],
    }
  );

  // Lower Hackathon Track: Opposite direction — next project glides in from the LEFT side (x: -dist -> 0)
  useGSAP(
    () => {
      hackStRef.current = null;
      if (
        !motionEnabled ||
        !isDesktop ||
        !hackPinRef.current ||
        !hackTrackRef.current ||
        HACKATHON_PROJECTS.length <= 1
      ) {
        if (hackTrackRef.current) gsap.set(hackTrackRef.current, { x: 0 });
        return;
      }

      const trackEl = hackTrackRef.current;
      const getDist = () => {
        const viewport = trackEl.parentElement;
        if (!viewport) return 0;
        const pad = parseFloat(getComputedStyle(viewport).paddingLeft || "0");
        return Math.max(trackEl.offsetWidth - (viewport.clientWidth - pad * 2), 0);
      };

      const tween = gsap.fromTo(
        trackEl,
        { x: () => -getDist() },
        {
          x: 0,
          ease: "none",
          scrollTrigger: {
            trigger: hackPinRef.current,
            start: "top top",
            end: () => `+=${Math.max(getDist(), 420)}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (hackProgressRef.current) {
                hackProgressRef.current.style.transform = `scaleX(${self.progress})`;
              }
              setHackIdx(
                Math.min(
                  HACKATHON_PROJECTS.length - 1,
                  Math.round(self.progress * (HACKATHON_PROJECTS.length - 1))
                )
              );
            },
          },
        }
      );

      hackStRef.current = tween.scrollTrigger ?? null;
      ScrollTrigger.refresh();
    },
    {
      scope: hackRef,
      dependencies: [motionEnabled, isDesktop],
    }
  );

  const jumpTrack = (
    st: ScrollTrigger | null,
    total: number,
    targetIdx: number,
    setter: (idx: number) => void
  ) => {
    const clamped = Math.max(0, Math.min(total - 1, targetIdx));
    setter(clamped);
    if (st && total > 1) {
      const targetY = st.start + (clamped / (total - 1)) * (st.end - st.start);
      scrollTo(targetY, 0);
    }
  };

  return (
    <>
      {/* SECTION 02A: SELECTED ENGINEERING BUILDS (Moves Right -> Left on Scroll) */}
      <section id="projects" ref={mainRef} className={styles.projectsSection}>
        <div ref={mainPinRef} className={styles.pinStage}>
          <div className={styles.container}>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-5"
            >
              <div>
                <p className="font-mono-meta mb-1.5 text-[11px] text-[#A1A1AA] uppercase">
                  02 {"//"} SELECTED PROJECTS
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Selected web &amp; software builds.
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {SELECTED_FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          setActiveFilter(f.id);
                          setMainIdx(0);
                        }}
                        className={`relative rounded-full border px-3.5 py-1 font-mono-meta text-[10px] uppercase transition-colors ${
                          active
                            ? "border-white text-black"
                            : "border-white/18 text-[#D4D4D8] hover:border-white/45 hover:text-white"
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="project-filter-pill"
                            className="absolute inset-0 rounded-full bg-white"
                            transition={{
                              type: "spring",
                              stiffness: 350,
                              damping: 30,
                            }}
                          />
                        ) : null}
                        <span className="relative z-10 font-semibold">
                          {f.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {isDesktop && filteredSelected.length > 1 ? (
                  <div className="hidden items-center gap-2 border-l border-white/12 pl-3 lg:flex">
                    <button
                      type="button"
                      aria-label="Previous project"
                      onClick={() =>
                        jumpTrack(
                          mainStRef.current,
                          filteredSelected.length,
                          mainIdx - 1,
                          setMainIdx
                        )
                      }
                      disabled={mainIdx === 0}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-black disabled:opacity-35"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono-meta min-w-[44px] text-center text-[10px] text-zinc-300">
                      {String(mainIdx + 1).padStart(2, "0")} /{" "}
                      {String(filteredSelected.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      aria-label="Next project"
                      onClick={() =>
                        jumpTrack(
                          mainStRef.current,
                          filteredSelected.length,
                          mainIdx + 1,
                          setMainIdx
                        )
                      }
                      disabled={mainIdx === filteredSelected.length - 1}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-black disabled:opacity-35"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </div>

          <div className={styles.trackViewport}>
            <div
              ref={mainTrackRef}
              className={
                isDesktop && motionEnabled
                  ? "flex w-max items-stretch gap-8 will-change-transform"
                  : "flex flex-col gap-6"
              }
            >
              {filteredSelected.map((project, i) => (
                <ProjectCardSlide
                  key={project.id}
                  project={{ ...project, index: `0${i + 1}` }}
                  isDesktop={isDesktop}
                  motionEnabled={motionEnabled}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          </div>

          {isDesktop && motionEnabled && filteredSelected.length > 1 ? (
            <div className={`${styles.container} mt-6 hidden lg:block`}>
              <div className="flex items-center justify-between gap-4">
                <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/12">
                  <div
                    ref={mainProgressRef}
                    className="h-full w-full origin-left scale-x-0 bg-white"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  {filteredSelected.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-label={`Jump to ${p.title}`}
                      onClick={() =>
                        jumpTrack(
                          mainStRef.current,
                          filteredSelected.length,
                          i,
                          setMainIdx
                        )
                      }
                      className={`h-1.5 rounded-full transition-all ${
                        mainIdx === i
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/25 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
                  Scroll &rarr; enters from right
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* SECTION 02B: HACKATHON PROJECTS (Unique Section Moving Opposite: Left -> Right on Scroll) */}
      <section
        id="hackathon-projects"
        ref={hackRef}
        className={styles.hackathonSection}
      >
        <div ref={hackPinRef} className={styles.pinStage}>
          <div className={styles.container}>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-5"
            >
              <div>
                <p className="font-mono-meta mb-1.5 text-[11px] text-[#A1A1AA] uppercase">
                  02B {"//"} HACKATHON PROJECTS
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  Hackathon &amp; team builds.
                </h2>
              </div>

              {isDesktop && HACKATHON_PROJECTS.length > 1 ? (
                <div className="hidden items-center gap-2 lg:flex">
                  <button
                    type="button"
                    aria-label="Previous hackathon project"
                    onClick={() =>
                      jumpTrack(
                        hackStRef.current,
                        HACKATHON_PROJECTS.length,
                        hackIdx - 1,
                        setHackIdx
                      )
                    }
                    disabled={hackIdx === 0}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-black disabled:opacity-35"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono-meta min-w-[44px] text-center text-[10px] text-zinc-300">
                    {String(hackIdx + 1).padStart(2, "0")} /{" "}
                    {String(HACKATHON_PROJECTS.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    aria-label="Next hackathon project"
                    onClick={() =>
                      jumpTrack(
                        hackStRef.current,
                        HACKATHON_PROJECTS.length,
                        hackIdx + 1,
                        setHackIdx
                      )
                    }
                    disabled={hackIdx === HACKATHON_PROJECTS.length - 1}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-black disabled:opacity-35"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : null}
            </motion.div>
          </div>

          <div className={styles.trackViewport}>
            <div
              ref={hackTrackRef}
              className={
                isDesktop && motionEnabled
                  ? "flex w-max flex-row-reverse items-stretch gap-8 will-change-transform"
                  : "flex flex-col gap-6"
              }
            >
              {HACKATHON_PROJECTS.map((project) => (
                <ProjectCardSlide
                  key={project.id}
                  project={project}
                  isDesktop={isDesktop}
                  motionEnabled={motionEnabled}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          </div>

          {isDesktop && motionEnabled && HACKATHON_PROJECTS.length > 1 ? (
            <div className={`${styles.container} mt-6 hidden lg:block`}>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
                  &larr; Enters from left on scroll
                </span>
                <div className="flex items-center gap-1.5">
                  {HACKATHON_PROJECTS.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-label={`Jump to ${p.title}`}
                      onClick={() =>
                        jumpTrack(
                          hackStRef.current,
                          HACKATHON_PROJECTS.length,
                          i,
                          setHackIdx
                        )
                      }
                      className={`h-1.5 rounded-full transition-all ${
                        hackIdx === i
                          ? "w-5 bg-white"
                          : "w-1.5 bg-white/25 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
                <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/12">
                  <div
                    ref={hackProgressRef}
                    className="h-full w-full origin-right scale-x-0 bg-white"
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
