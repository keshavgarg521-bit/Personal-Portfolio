"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import {
  SUBJECT_SUGGESTIONS,
  buildComposeUrls,
  buildFormattedEmailBody,
  classifyContactIntent,
  validateContactForm,
  type ComposeUrls,
  type ContactFieldErrors,
  type ContactIntent,
} from "@/lib/contact-validation";

interface ComposedDraftState {
  intent: ContactIntent;
  deliveredDirectly: boolean;
  composeUrls: ComposeUrls;
  to: string;
  subject: string;
  formattedBody: string;
}

function triggerMailClient(mailtoUrl: string) {
  const anchor = document.createElement("a");
  anchor.href = mailtoUrl;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [emailSuggestion, setEmailSuggestion] = useState<string | undefined>();
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [composedDraft, setComposedDraft] = useState<ComposedDraftState | null>(
    null
  );

  const liveIntent = useMemo(() => {
    if (!subject.trim() && !message.trim()) return null;
    const result = classifyContactIntent(subject, message);
    return result.score > 0 ? result.intent : null;
  }, [subject, message]);

  const clearFieldError = (field: keyof ContactFieldErrors) => {
    if (fieldErrors[field] || generalError) {
      setFieldErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
      setGeneralError(null);
    }
    if (field === "email" && emailSuggestion) {
      setEmailSuggestion(undefined);
    }
    if (composedDraft) {
      setComposedDraft(null);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      triggerMailClient(`mailto:${PERSONAL_INFO.email}`);
    }
  };

  const handleCopyDraft = async () => {
    if (!composedDraft) return;
    const text = [
      `To: ${composedDraft.to}`,
      `Subject: ${composedDraft.subject}`,
      "",
      composedDraft.formattedBody,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setGeneralError(
        "Could not access clipboard. You can use Gmail, Outlook, or your mail app below."
      );
    }
  };

  const handleComposeEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGeneralError(null);

    const clientCheck = validateContactForm({
      name,
      email,
      subject,
      message,
    });

    if (!clientCheck.valid || !clientCheck.data) {
      setFieldErrors(clientCheck.fieldErrors);
      setEmailSuggestion(clientCheck.emailSuggestion);
      setComposedDraft(null);
      return;
    }

    setFieldErrors({});
    setEmailSuggestion(undefined);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(clientCheck.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: ContactFieldErrors;
        emailSuggestion?: string;
        intent?: ContactIntent;
        deliveredDirectly?: boolean;
        composeUrls?: ComposeUrls;
        to?: string;
        subject?: string;
        formattedBody?: string;
      };

      if (!response.ok || !payload.ok) {
        if (response.status === 400 && payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
          setEmailSuggestion(payload.emailSuggestion);
          setComposedDraft(null);
          return;
        }
        throw new Error(payload.error || "Unable to verify email right now.");
      }

      const intent =
        payload.intent ?? clientCheck.intent ?? "Connect & Network";
      const composeUrls =
        payload.composeUrls ?? buildComposeUrls(clientCheck.data, intent);
      const formattedBody =
        payload.formattedBody ??
        buildFormattedEmailBody(clientCheck.data, intent);

      const draft: ComposedDraftState = {
        intent,
        deliveredDirectly: Boolean(payload.deliveredDirectly),
        composeUrls,
        to: payload.to ?? PERSONAL_INFO.email,
        subject: payload.subject ?? clientCheck.data.subject,
        formattedBody,
      };

      setComposedDraft(draft);

      if (!draft.deliveredDirectly) {
        triggerMailClient(draft.composeUrls.mailto);
      }
    } catch {
      // Fallback to verified client-side compose if the API route is unreachable
      const intent = clientCheck.intent ?? "Connect & Network";
      const composeUrls = buildComposeUrls(clientCheck.data, intent);
      const formattedBody = buildFormattedEmailBody(clientCheck.data, intent);

      setComposedDraft({
        intent,
        deliveredDirectly: false,
        composeUrls,
        to: PERSONAL_INFO.email,
        subject: clientCheck.data.subject,
        formattedBody,
      });

      triggerMailClient(composeUrls.mailto);
    } finally {
      setIsSubmitting(false);
    }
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
            I&apos;m open to internship opportunities across software
            engineering, frontend, full-stack, backend, or AI/ML roles—as well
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
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-zinc-200" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Send a Message
                  </h3>
                </div>
                {liveIntent && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono-meta text-[10px] text-emerald-300">
                    <Sparkles className="h-3 w-3" />
                    {liveIntent}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                Enter a valid email and a message about connecting, internships,
                hiring, or collaboration to compose and send your email.
              </p>

              <form
                noValidate
                onSubmit={handleComposeEmail}
                className="mt-6 space-y-4"
              >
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
                      onChange={(e) => {
                        setName(e.target.value);
                        clearFieldError("name");
                      }}
                      aria-invalid={Boolean(fieldErrors.name)}
                      placeholder="Your name"
                      className={`w-full rounded-xl border bg-black/55 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:bg-black/75 focus:outline-none ${
                        fieldErrors.name
                          ? "border-rose-400/60 focus:border-rose-400"
                          : "border-white/12 focus:border-white/45"
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{fieldErrors.name}</span>
                      </p>
                    )}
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
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError("email");
                      }}
                      aria-invalid={Boolean(fieldErrors.email)}
                      placeholder="recruiter@company.com"
                      className={`w-full rounded-xl border bg-black/55 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:bg-black/75 focus:outline-none ${
                        fieldErrors.email
                          ? "border-rose-400/60 focus:border-rose-400"
                          : "border-white/12 focus:border-white/45"
                      }`}
                    />
                    {fieldErrors.email && (
                      <div className="mt-1.5 space-y-1.5">
                        <p className="flex items-start gap-1.5 text-xs text-rose-300">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{fieldErrors.email}</span>
                        </p>
                        {emailSuggestion && (
                          <button
                            type="button"
                            onClick={() => {
                              setEmail(emailSuggestion);
                              clearFieldError("email");
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-zinc-200 transition-colors hover:border-white/40 hover:bg-white/[0.12]"
                          >
                            Use {emailSuggestion}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-subject"
                      className="font-mono-meta block text-[10px] text-[#A1A1AA] uppercase"
                    >
                      SUBJECT <span className="text-zinc-500">*</span>
                    </label>
                    <span className="font-mono-meta text-[10px] text-zinc-500">
                      Quick select or type your own
                    </span>
                  </div>

                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {SUBJECT_SUGGESTIONS.map((suggestion) => {
                      const active = subject.trim() === suggestion;
                      return (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => {
                            setSubject(suggestion);
                            clearFieldError("subject");
                          }}
                          className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                            active
                              ? "border-white/50 bg-white/15 text-white"
                              : "border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {suggestion}
                        </button>
                      );
                    })}
                  </div>

                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      clearFieldError("subject");
                    }}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    placeholder="Internship Opportunity / Recruiter Inquiry"
                    className={`w-full rounded-xl border bg-black/55 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:bg-black/75 focus:outline-none ${
                      fieldErrors.subject
                        ? "border-rose-400/60 focus:border-rose-400"
                        : "border-white/12 focus:border-white/45"
                    }`}
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{fieldErrors.subject}</span>
                    </p>
                  )}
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
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearFieldError("message");
                    }}
                    aria-invalid={Boolean(fieldErrors.message)}
                    placeholder={`Hi ${PERSONAL_INFO.firstName}, I reviewed your portfolio and wanted to connect regarding an internship or project opportunity...`}
                    className={`w-full resize-none rounded-xl border bg-black/55 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:bg-black/75 focus:outline-none ${
                      fieldErrors.message
                        ? "border-rose-400/60 focus:border-rose-400"
                        : "border-white/12 focus:border-white/45"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{fieldErrors.message}</span>
                    </p>
                  )}
                </div>

                {generalError && (
                  <p className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{generalError}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-cursor="SEND"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-white to-zinc-200 px-6 py-3.5 text-xs font-semibold text-black shadow-[0_0_24px_rgba(255,255,255,0.16)] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Verifying &amp; Composing...</span>
                    </>
                  ) : (
                    <>
                      <span>Compose Email</span>
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </form>

              {composedDraft && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.06] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>
                        {composedDraft.deliveredDirectly
                          ? "Message Sent & Email Draft Ready"
                          : "Email Draft Ready — Choose how to send"}
                      </span>
                    </div>
                    <span className="font-mono-meta rounded-full border border-white/15 bg-white/[0.05] px-2 py-0.5 text-[10px] text-zinc-200">
                      {composedDraft.intent}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-zinc-300">
                    {composedDraft.deliveredDirectly
                      ? `Your message has been delivered to ${composedDraft.to}. You can also open a copy in your preferred mail client below.`
                      : `Your mail client should open automatically. If nothing opened (common when no desktop mail app is set), launch Gmail or Outlook in one click below:`}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={composedDraft.composeUrls.gmail}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-zinc-200"
                    >
                      <span>Open in Gmail</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <a
                      href={composedDraft.composeUrls.outlook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.12]"
                    >
                      <span>Open in Outlook</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <a
                      href={composedDraft.composeUrls.mailto}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.12]"
                    >
                      <Mail className="h-3 w-3" />
                      <span>Open Mail App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.12]"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Draft</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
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
