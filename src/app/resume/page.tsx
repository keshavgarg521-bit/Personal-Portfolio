import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  ACHIEVEMENTS,
  EXPERIENCES,
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { getCodolioStats } from "@/lib/codolio";
import { PrintResumeButton } from "@/components/ui/PrintResumeButton";

export default async function ResumePage() {
  const codolio = await getCodolioStats();
  const lc = codolio.platforms.find((p) => p.platform === "leetcode");
  const cc = codolio.platforms.find((p) => p.platform === "codechef");
  const cf = codolio.platforms.find((p) => p.platform === "codeforces");

  return (
    <div className="min-h-screen bg-black px-4 py-10 text-[#0E1015] md:py-14 print:bg-white print:p-0">
      {/* Top Action Bar */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#09090B] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <PrintResumeButton />
      </div>

      {/* Printable ATS-Friendly Sheet */}
      <main className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-2xl md:p-12 print:max-w-none print:rounded-none print:bg-white print:p-6 print:shadow-none">
        <header className="border-b border-[#0E1015]/15 pb-5">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0E1015] md:text-4xl">
            {PERSONAL_INFO.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-[#3F424A]">
            {PERSONAL_INFO.role} | React.js, JavaScript, Node.js &amp; Flask |
            CSE-AIML @ MAIT &apos;29 | {codolio.totalSolved}+ Problems Solved
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#4B4E57]">
            <span>{PERSONAL_INFO.email}</span>
            <span>•</span>
            <a
              href={PERSONAL_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href={PERSONAL_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              GitHub (keshavgarg521-bit)
            </a>
            <span>•</span>
            <a
              href={PERSONAL_INFO.links.codolio}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Codolio ({codolio.totalSolved}+ Problems Solved)
            </a>
          </div>
        </header>

        <section className="mt-5">
          <h2 className="font-mono-meta text-xs font-semibold tracking-wider text-[#18181B] uppercase">
            Objective &amp; Education
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#262830]">
            {PERSONAL_INFO.objective}
          </p>
          <div className="mt-2.5 flex flex-wrap justify-between gap-2 text-sm">
            <p className="font-semibold text-[#0E1015]">
              {PERSONAL_INFO.college} — {PERSONAL_INFO.degree}
            </p>
            <p className="font-mono-meta text-xs text-[#4B4E57]">
              Batch {PERSONAL_INFO.batch} ({PERSONAL_INFO.year})
            </p>
          </div>
        </section>

        <section className="mt-5 border-t border-[#0E1015]/12 pt-4">
          <h2 className="font-mono-meta text-xs font-semibold tracking-wider text-[#18181B] uppercase">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#262830] md:text-sm">
            {SKILL_CATEGORIES.map((cat) => (
              <p key={cat.id}>
                <strong className="text-[#0E1015]">{cat.title}:</strong>{" "}
                {cat.items.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-5 border-t border-[#0E1015]/12 pt-4">
          <h2 className="font-mono-meta text-xs font-semibold tracking-wider text-[#18181B] uppercase">
            Selected Projects
          </h2>
          <div className="mt-2.5 space-y-3.5">
            {FEATURED_PROJECTS.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0E1015]">
                    {proj.title}{" "}
                    <span className="font-normal text-[#4B4E57]">
                      ({proj.stack.join(", ")})
                    </span>
                  </h3>
                  <div className="flex gap-3 text-xs">
                    {proj.liveUrl ? (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        Live
                      </a>
                    ) : null}
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#3F424A]">
                  {proj.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5 border-t border-[#0E1015]/12 pt-4">
          <h2 className="font-mono-meta text-xs font-semibold tracking-wider text-[#18181B] uppercase">
            Experience &amp; Leadership
          </h2>
          <div className="mt-2.5 space-y-3">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0E1015]">
                    {exp.role} — {exp.organization}
                  </h3>
                  <span className="font-mono-meta text-xs text-[#4B4E57]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#3F424A]">
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5 border-t border-[#0E1015]/12 pt-4">
          <h2 className="font-mono-meta text-xs font-semibold tracking-wider text-[#18181B] uppercase">
            Competitive Programming &amp; Hackathons
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#262830]">
            <strong>{codolio.totalSolved}+ problems solved</strong> across
            coding platforms • LeetCode: {lc?.rating ?? 1414} current (
            {lc?.maxRating ?? 1453} peak, {lc?.solved ?? 390} solved) •
            CodeChef: {cc?.badge ?? "2-Star"}, {cc?.rating ?? 1409} current (
            {cc?.maxRating ?? 1442} peak) • Codeforces: {cf?.rating ?? 1051}{" "}
            current ({cf?.maxRating ?? 1116} peak, {cf?.solved ?? 160} solved) •
            ICPC Participant (5 problems solved with teammates Amirut &amp;
            Aysh).
          </p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-[#3F424A]">
            {ACHIEVEMENTS.slice(0, 4).map((a) => (
              <li key={a.title}>
                <strong>{a.title}</strong> — {a.issuer}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
