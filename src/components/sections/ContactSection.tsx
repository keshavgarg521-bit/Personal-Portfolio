"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleComposeEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const resolvedSubject =
      subject.trim() || "Web Development Internship / Collaboration";
    const resolvedBody = [
      message.trim() ||
        `Hi ${PERSONAL_INFO.firstName}, I reviewed your portfolio and wanted to connect.`,
      "",
      `From: ${name.trim()} (${email.trim()})`,
    ].join("\n");

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(resolvedBody)}`;

    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 3000);
    window.location.href = mailtoUrl;
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/12 bg-black pt-20 pb-12 text-white md:pt-28"
    >
      {/* Subtle obsidian-platinum ambient radial spotlight matching the theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-radial from-white/[0.065] via-slate-300/[0.02] to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] bottom-16 h-[340px] w-[420px] rounded-full bg-radial from-slate-200/[0.045] via-white/[0.015] to-transparent blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1220px] px-5 md:px-12">
        {/* Top Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <p className="font-mono-meta mb-3 text-[11px] text-[#A1A1AA] uppercase">
            06 / CONTACT
          </p>

          <h2 className="font-display max-w-2xl text-4xl leading-[1.05] font-bold tracking-tight text-white md:text-6xl">
            Let&apos;s build something meaningful.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] md:text-base">
            I&apos;m open to web development and software engineering internship
            opportunities—across frontend, full-stack, or backend roles—as well
            as collaborative projects to build and learn on real-world products.
          </p>
        </motion.div>

        {/* Two-Column Contact Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column: Direct Email + Social / Document Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Direct Email & Location Box */}
            <SpotlightCard accent="slate" className="p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
                    DIRECT EMAIL
                  </p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    data-cursor="EMAIL"
                    className="mt-1.5 block truncate text-sm font-medium text-white transition-colors hover:text-zinc-300 md:text-[15px]"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-[#D4D4D8] transition-colors hover:border-white/40 hover:bg-white/[0.09] hover:text-white"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
                <span className="text-[#A1A1AA]">Location</span>
                <span className="font-mono-meta text-[11px] text-white">
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </SpotlightCard>

            {/* GitHub Card */}
            <a
              href={PERSONAL_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CODE"
              className="block"
            >
              <SpotlightCard accent="platinum" className="p-4 md:px-5 md:py-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.04] text-white">
                      <GitHubIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">GitHub</p>
                      <p className="truncate font-mono-meta text-[11px] text-[#A1A1AA]">
                        github.com/keshavgarg521-bit
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </SpotlightCard>
            </a>

            {/* LinkedIn Card */}
            <a
              href={PERSONAL_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="block"
            >
              <SpotlightCard accent="graphite" className="p-4 md:px-5 md:py-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.04] text-white">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">
                        LinkedIn
                      </p>
                      <p className="truncate font-mono-meta text-[11px] text-[#A1A1AA]">
                        in/keshav-garg-169399365
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </SpotlightCard>
            </a>

            {/* Resume Card */}
            <Link href="/resume" data-cursor="RESUME" className="block">
              <SpotlightCard accent="slate" className="p-4 md:px-5 md:py-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.04] text-white">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">Resume</p>
                      <p className="truncate font-mono-meta text-[11px] text-[#A1A1AA]">
                        PDF / Printable View
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </SpotlightCard>
            </Link>
          </motion.div>

          {/* Right Column: Send a Message Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard accent="platinum" className="p-6 md:p-8">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-zinc-200" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Send a Message
                </h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                Fill out the details below to open a pre-formatted draft in your
                default mail client.
              </p>

              <form onSubmit={handleComposeEmail} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-meta mb-1.5 block text-[10px] text-[#A1A1AA] uppercase"
                    >
                      NAME <span className="text-zinc-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/12 bg-black/55 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-white/45 focus:bg-black/75 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-meta mb-1.5 block text-[10px] text-[#A1A1AA] uppercase"
                    >
                      EMAIL <span className="text-zinc-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/12 bg-black/55 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-white/45 focus:bg-black/75 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-mono-meta mb-1.5 block text-[10px] text-[#A1A1AA] uppercase"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Web Development Internship / Collaboration"
                    className="w-full rounded-xl border border-white/12 bg-black/55 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-white/45 focus:bg-black/75 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-meta mb-1.5 block text-[10px] text-[#A1A1AA] uppercase"
                  >
                    MESSAGE <span className="text-zinc-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Hi ${PERSONAL_INFO.firstName}, I reviewed your portfolio and wanted to connect...`}
                    className="w-full resize-none rounded-xl border border-white/12 bg-black/55 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-white/45 focus:bg-black/75 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  data-cursor="SEND"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-white to-zinc-200 px-6 py-3.5 text-xs font-semibold text-black shadow-[0_0_24px_rgba(255,255,255,0.16)] transition-transform hover:scale-[1.01] active:scale-[0.99]"
                >
                  <span>
                    {submitted ? "Opening Mail Client..." : "Compose Email"}
                  </span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Closing AI Engineering Perspective Quote */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 border-t border-white/10 pt-10"
        >
          <SpotlightCard accent="graphite" className="p-6 md:p-8">
            <p className="font-mono-meta text-[10px] text-[#A1A1AA] uppercase">
              AI &amp; ENGINEERING PERSPECTIVE
            </p>
            <blockquote className="font-display mt-3 text-lg leading-relaxed font-medium text-white md:text-xl">
              &ldquo;Real AI engineering isn&apos;t about chasing model size or
              hype—it&apos;s about clean data, sound representations, rigorous
              evaluation, and shipping systems that generalize reliably in the
              real world.&rdquo;
            </blockquote>
            <p className="font-mono-meta mt-3 text-[11px] text-[#A1A1AA] uppercase">
              &mdash; {PERSONAL_INFO.name} &bull; CSE (AI &amp; ML), MAIT Delhi
            </p>
          </SpotlightCard>
        </motion.div>

        {/* Minimal Bottom Metadata & Coding Profile Links */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 font-mono-meta text-[11px] text-[#A1A1AA] uppercase sm:flex-row sm:items-center">
          <p>
            <span className="text-white">{PERSONAL_INFO.name}</span> &bull;{" "}
            {PERSONAL_INFO.degree} &bull; {PERSONAL_INFO.college}
          </p>

          <div className="flex flex-wrap items-center gap-5 text-[#D4D4D8]">
            <a
              href={PERSONAL_INFO.links.codolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              <span>Codolio</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              <span>LeetCode</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.links.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              <span>Codeforces</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.links.codechef}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              <span>CodeChef</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
