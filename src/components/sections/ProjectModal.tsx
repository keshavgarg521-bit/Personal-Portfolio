"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-md" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-[95] max-h-[88vh] w-[min(92vw,760px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-white/20 bg-[#070709] p-6 text-white shadow-2xl outline-none md:p-9">
          {project ? (
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
                <div>
                  <span className="font-mono-meta text-[11px] text-[#A1A1AA] uppercase">
                    {project.index} {"//"} {project.category}
                  </span>
                  <Dialog.Title className="font-display mt-1 text-2xl font-semibold md:text-3xl">
                    {project.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 text-sm text-[#D4D4D8]">
                    {project.subtitle}
                  </Dialog.Description>
                </div>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close project details"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </Dialog.Close>
              </div>

              <div className="mt-6 space-y-6">
                <p className="text-sm leading-relaxed text-[#E4E4E7] md:text-base">
                  {project.description}
                </p>

                {project.note ? (
                  <p className="rounded-xl border border-white/20 bg-white/[0.05] px-4 py-2.5 text-xs text-white">
                    Note: {project.note}
                  </p>
                ) : null}

                <div>
                  <h4 className="font-mono-meta mb-3 text-[11px] text-[#A1A1AA] uppercase">
                    KEY IMPLEMENTATION HIGHLIGHTS
                  </h4>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#E4E4E7]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono-meta mb-3 text-[11px] text-[#A1A1AA] uppercase">
                    TECHNOLOGY STACK
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/16 bg-white/[0.04] px-3 py-1 font-mono-meta text-xs text-white uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-white/12 pt-5">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono-meta text-xs font-semibold text-black uppercase transition-transform hover:scale-[1.02]"
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 font-mono-meta text-xs text-white uppercase transition-colors hover:border-white hover:bg-white/10"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>
            </div>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
