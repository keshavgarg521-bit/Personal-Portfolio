"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Quote } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/12 bg-black pt-20 pb-12 text-white md:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-radial from-white/12 via-white/[0.03] to-transparent blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 md:px-14">
        {/* Editorial Engineering Quote Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-16 overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#0D0D10] via-[#060608] to-black p-8 md:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-4xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1">
                <Quote className="h-3 w-3 text-zinc-300" />
                <span className="font-mono-meta text-[10px] text-zinc-300 uppercase">
                  ENGINEERING PHILOSOPHY
                </span>
              </div>
              <blockquote className="font-display text-2xl leading-snug font-semibold tracking-tight text-white md:text-4xl">
                &ldquo;Simplicity is about subtracting the obvious and{" "}
                <span className="text-[#A1A1AA]">
                  adding the meaningful.&rdquo;
                </span>
              </blockquote>
            </div>
            <p className="font-mono-meta shrink-0 text-[11px] text-[#A1A1AA] uppercase">
              &mdash; John Maeda
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="border-b border-white/12 pb-16"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.05] px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            <span className="font-mono-meta text-[11px] text-white uppercase">
              06 {"//"} {PERSONAL_INFO.availability}
            </span>
          </div>

          <h2 className="font-display max-w-4xl text-4xl font-bold tracking-tight text-white md:text-7xl">
            Let&apos;s build fast,{" "}
            <span className="text-[#A1A1AA]">interactive web products.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#D4D4D8] md:text-base">
            Open to Frontend Development &amp; Web Development Internship
            opportunities. Reach out to discuss React.js, UI engineering, or any
            of my builds.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                data-cursor="EMAIL"
                className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-4 font-mono-meta text-xs font-semibold text-black uppercase shadow-[0_0_24px_rgba(255,255,255,0.2)] transition-transform hover:scale-[1.03]"
              >
                <Mail className="h-4 w-4" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="COPY"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0A0A0C] px-5 py-4 font-mono-meta text-xs text-white uppercase transition-colors hover:border-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#A1A1AA]" />
                  <span>Copy Address</span>
                </>
              )}
            </button>

            <Link
              href="/resume"
              data-cursor="RESUME"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 px-5 py-4 font-mono-meta text-xs text-[#E4E4E7] uppercase transition-colors hover:border-white hover:text-white"
            >
              <span>View Resume</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col justify-between gap-6 font-mono-meta text-[11px] text-[#A1A1AA] uppercase sm:flex-row sm:items-center">
          <div>
            <p className="text-white">
              {PERSONAL_INFO.name} &bull; {PERSONAL_INFO.location}
            </p>
            <p className="mt-1">
              {PERSONAL_INFO.degree} &bull; {PERSONAL_INFO.college}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-white">
            <a
              href={PERSONAL_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-opacity hover:opacity-75"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-opacity hover:opacity-75"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.links.codolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-opacity hover:opacity-75"
            >
              <span>Codolio</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-opacity hover:opacity-75"
            >
              <span>LeetCode</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
