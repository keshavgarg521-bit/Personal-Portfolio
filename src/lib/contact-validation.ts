import { z } from "zod";
import { PERSONAL_INFO } from "@/data/portfolio";

export type ContactIntent =
  | "Recruiter / Internship"
  | "Connect & Network"
  | "Project Collaboration"
  | "General Inquiry";

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ComposeUrls {
  mailto: string;
  gmail: string;
  outlook: string;
}

export interface ContactValidationResult {
  valid: boolean;
  data?: ContactFormValues;
  fieldErrors: ContactFieldErrors;
  emailSuggestion?: string;
  intent?: ContactIntent;
}

export const SUBJECT_SUGGESTIONS = [
  "Internship Opportunity",
  "Recruiter Inquiry — Role / Hiring",
  "Let's Connect & Network",
  "Project Collaboration / Freelance",
] as const;

const COMMON_EMAIL_DOMAIN_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.cm": "gmail.com",
  "gmail.om": "gmail.com",
  "gnail.com": "gmail.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yahoo.co": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "outlok.com": "outlook.com",
  "outloo.com": "outlook.com",
  "outlook.con": "outlook.com",
  "hotmial.com": "hotmail.com",
  "hotmal.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "icloud.co": "icloud.com",
  "icloud.con": "icloud.com",
  "protonmial.com": "protonmail.com",
};

const DISPOSABLE_OR_FAKE_DOMAINS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "testing.com",
  "invalid.com",
  "localhost",
  "localhost.localdomain",
  "mailinator.com",
  "tempmail.com",
  "temp-mail.org",
  "guerrillamail.com",
  "guerrillamail.org",
  "sharklasers.com",
  "yopmail.com",
  "10minutemail.com",
  "trashmail.com",
  "fakeinbox.com",
  "dispostable.com",
  "throwawaymail.com",
  "getnada.com",
  "maildrop.cc",
  "asdf.com",
  "abc.com",
  "xyz.com",
]);

const PLACEHOLDER_LOCAL_PARTS = new Set([
  "test",
  "testing",
  "asdf",
  "qwerty",
  "fake",
  "noreply",
  "no-reply",
  "donotreply",
  "example",
  "admin123",
  "abc",
  "123",
  "1234",
  "12345",
  "none",
  "null",
]);

const SPAM_PATTERNS = [
  /\b(buy\s+followers|cheap\s+traffic|seo\s+backlinks|backlink\s+service)\b/i,
  /\b(crypto\s+giveaway|free\s+bitcoin|guaranteed\s+profit|forex\s+signals)\b/i,
  /\b(casino|gambling|slot\s+machine|viagra|cialis|porn|xxx)\b/i,
  /\b(click\s+here\s+to\s+claim|won\s+a\s+lottery|urgent\s+wire\s+transfer)\b/i,
];

const KEYBOARD_SMASH_FRAGMENTS = [
  "asdfgh",
  "qwerty",
  "zxcvbn",
  "qazwsx",
  "hjkl",
  "sdfgh",
  "dfghj",
  "fghjk",
  "jkl;",
  "poiuyt",
  "lkjhgf",
  "mnbvcx",
];

const RECRUITER_KEYWORDS = [
  "intern",
  "internship",
  "hire",
  "hiring",
  "recruit",
  "recruiter",
  "recruiting",
  "recruitment",
  "talent",
  "hr",
  "opportunity",
  "opportunities",
  "position",
  "role",
  "opening",
  "openings",
  "job",
  "jobs",
  "career",
  "careers",
  "candidate",
  "resume",
  "cv",
  "interview",
  "assessment",
  "application",
  "offer",
  "stipend",
  "full-time",
  "fulltime",
  "part-time",
  "parttime",
  "sde",
  "swe",
  "frontend",
  "front-end",
  "backend",
  "back-end",
  "full-stack",
  "fullstack",
  "software",
  "developer",
  "engineer",
  "engineering",
  "web dev",
  "web development",
  "react",
  "next.js",
  "nextjs",
  "node",
  "python",
  "flask",
  "company",
  "team",
  "startup",
  "vacancy",
  "shortlist",
  "onboarding",
  "ai",
  "ml",
  "ai/ml",
  "machine learning",
  "data science",
  "data analyst",
  "analyst",
  "devops",
  "cloud",
  "mobile",
  "android",
  "ios",
  "cybersecurity",
  "security",
  "research",
  "product",
  "summer",
  "winter",
  "tech",
];

const CONNECT_KEYWORDS = [
  "connect",
  "connecting",
  "connection",
  "network",
  "networking",
  "reach out",
  "reaching out",
  "touch",
  "portfolio",
  "hello",
  "hey",
  "hi",
  "keshav",
  "chat",
  "call",
  "meet",
  "meeting",
  "coffee",
  "mentor",
  "mentorship",
  "guidance",
  "advice",
  "feedback",
  "question",
  "intro",
  "introduce",
  "linkedin",
  "github",
  "codolio",
  "leetcode",
  "mait",
  "review",
  "reviewed",
  "impressed",
  "awesome",
  "great work",
  "profile",
  "discuss",
  "discussion",
];

const COLLAB_KEYWORDS = [
  "collaborate",
  "collaboration",
  "collab",
  "project",
  "projects",
  "build",
  "building",
  "hackathon",
  "freelance",
  "contract",
  "client",
  "website",
  "web app",
  "webapp",
  "app",
  "application",
  "product",
  "mvp",
  "open source",
  "opensource",
  "contribute",
  "idea",
  "partner",
  "partnership",
  "together",
  "team up",
  "work together",
  "ai",
  "ml",
  "design",
];

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const contactSchema = z.object({
  name: z.string().trim(),
  email: z.string().trim(),
  subject: z.string().trim(),
  message: z.string().trim(),
});

function hasExcessiveRepetition(text: string): boolean {
  return /(.)\1{4,}/i.test(text);
}

function isGibberishText(text: string): boolean {
  const cleaned = text.trim().toLowerCase();
  if (!cleaned) return true;
  if (hasExcessiveRepetition(cleaned)) return true;

  for (const smash of KEYBOARD_SMASH_FRAGMENTS) {
    if (cleaned.includes(smash)) return true;
  }

  const alphaOnly = cleaned.replace(/[^a-z]/g, "");
  if (alphaOnly.length >= 6) {
    const vowels = (alphaOnly.match(/[aeiouy]/g) ?? []).length;
    if (vowels / alphaOnly.length < 0.12) {
      return true;
    }
  }

  const words = cleaned
    .split(/\s+/)
    .map((w) => w.replace(/[^a-z0-9]/g, ""))
    .filter(Boolean);

  if (words.length >= 3) {
    const uniqueWords = new Set(words);
    if (uniqueWords.size === 1) return true;
  }

  return false;
}

function countMatchedKeywords(haystack: string, keywords: string[]): number {
  let matches = 0;
  for (const keyword of keywords) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escaped}\\b`, "i");
    if (regex.test(haystack)) {
      matches += 1;
    }
  }
  return matches;
}

export function classifyContactIntent(
  subject: string,
  message: string
): { intent: ContactIntent; score: number } {
  const combined = `${subject} ${message}`.toLowerCase();

  const recruiterScore = countMatchedKeywords(combined, RECRUITER_KEYWORDS);
  const collabScore = countMatchedKeywords(combined, COLLAB_KEYWORDS);
  const connectScore = countMatchedKeywords(combined, CONNECT_KEYWORDS);

  if (recruiterScore > 0 && recruiterScore >= collabScore) {
    return {
      intent: "Recruiter / Internship",
      score: recruiterScore + collabScore + connectScore,
    };
  }

  if (collabScore > 0 && collabScore >= connectScore) {
    return {
      intent: "Project Collaboration",
      score: recruiterScore + collabScore + connectScore,
    };
  }

  if (connectScore > 0) {
    return {
      intent: "Connect & Network",
      score: recruiterScore + collabScore + connectScore,
    };
  }

  return {
    intent: "General Inquiry",
    score: 0,
  };
}

export function validateEmailAddress(rawEmail: string): {
  valid: boolean;
  normalized: string;
  error?: string;
  suggestion?: string;
} {
  const normalized = rawEmail.trim().toLowerCase();

  if (!normalized) {
    return {
      valid: false,
      normalized,
      error: "Please enter your email address.",
    };
  }

  if (!EMAIL_REGEX.test(normalized) || normalized.includes("..")) {
    return {
      valid: false,
      normalized,
      error: "Please enter a valid email address (e.g. name@company.com).",
    };
  }

  const parts = normalized.split("@");
  if (parts.length !== 2) {
    return {
      valid: false,
      normalized,
      error: "Please enter a valid email address.",
    };
  }

  const [localPart, domain] = parts;
  const tld = domain.split(".").pop() ?? "";

  if (tld.length < 2 || !/^[a-z]{2,24}$/i.test(tld)) {
    return {
      valid: false,
      normalized,
      error: "Please enter an email address with a valid domain extension.",
    };
  }

  const suggestedDomain = COMMON_EMAIL_DOMAIN_TYPOS[domain];
  if (suggestedDomain) {
    return {
      valid: false,
      normalized,
      error: `Did you mean ${localPart}@${suggestedDomain}? Please check the domain spelling.`,
      suggestion: `${localPart}@${suggestedDomain}`,
    };
  }

  if (DISPOSABLE_OR_FAKE_DOMAINS.has(domain)) {
    return {
      valid: false,
      normalized,
      error: "Please use your real work, college, or personal email address.",
    };
  }

  if (
    PLACEHOLDER_LOCAL_PARTS.has(localPart) &&
    (domain === "gmail.com" ||
      domain === "yahoo.com" ||
      domain === "outlook.com")
  ) {
    return {
      valid: false,
      normalized,
      error: "That looks like a placeholder email. Please enter your real email.",
    };
  }

  if (normalized === PERSONAL_INFO.email.toLowerCase()) {
    return {
      valid: false,
      normalized,
      error: "Please enter your own email address so I can reply to you.",
    };
  }

  return { valid: true, normalized };
}

export function validateContactForm(
  input: ContactFormValues
): ContactValidationResult {
  const parsed = contactSchema.parse(input);
  const fieldErrors: ContactFieldErrors = {};

  // 1. Name validation
  if (parsed.name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  } else if (parsed.name.length > 80) {
    fieldErrors.name = "Name must be 80 characters or fewer.";
  } else if (
    !/\p{L}{2,}/u.test(parsed.name) ||
    isGibberishText(parsed.name)
  ) {
    fieldErrors.name = "Please enter a valid name.";
  }

  // 2. Email validation
  const emailCheck = validateEmailAddress(parsed.email);
  if (!emailCheck.valid) {
    fieldErrors.email = emailCheck.error;
  }

  // 3. Subject validation
  const subjectWords = parsed.subject
    .split(/\s+/)
    .filter((w) => w.replace(/[^a-zA-Z0-9]/g, "").length > 0);

  if (parsed.subject.length < 4) {
    fieldErrors.subject =
      "Please add a clear subject (e.g. Internship Opportunity or Let's Connect).";
  } else if (parsed.subject.length > 140) {
    fieldErrors.subject = "Subject must be 140 characters or fewer.";
  } else if (isGibberishText(parsed.subject) || subjectWords.length === 0) {
    fieldErrors.subject =
      "Please enter a meaningful subject related to connecting, internships, or projects.";
  } else if (SPAM_PATTERNS.some((pattern) => pattern.test(parsed.subject))) {
    fieldErrors.subject =
      "This subject looks like promotional spam and cannot be composed.";
  }

  // 4. Message validation
  const messageWords = parsed.message
    .split(/\s+/)
    .filter((w) => w.replace(/[^a-zA-Z0-9]/g, "").length >= 2);

  if (parsed.message.length < 20) {
    fieldErrors.message =
      "Please write a brief message (at least 20 characters) about connecting, an internship, or a collaboration.";
  } else if (parsed.message.length > 3000) {
    fieldErrors.message = "Message must be 3,000 characters or fewer.";
  } else if (messageWords.length < 4 || isGibberishText(parsed.message)) {
    fieldErrors.message =
      "Please write a genuine message with clear details so I know how to respond.";
  } else if (SPAM_PATTERNS.some((pattern) => pattern.test(parsed.message))) {
    fieldErrors.message =
      "Promotional or spam messages are not accepted. Please write a genuine outreach message.";
  }

  // 5. Intent & relevance verification
  const classification = classifyContactIntent(parsed.subject, parsed.message);

  if (
    !fieldErrors.subject &&
    !fieldErrors.message &&
    classification.score === 0
  ) {
    fieldErrors.message =
      "Please clarify how you'd like to connect—such as an internship, hiring opportunity, project collaboration, or portfolio inquiry.";
  }

  const hasErrors = Object.keys(fieldErrors).length > 0;
  if (hasErrors) {
    return {
      valid: false,
      fieldErrors,
      emailSuggestion: emailCheck.suggestion,
    };
  }

  return {
    valid: true,
    data: {
      name: parsed.name,
      email: emailCheck.normalized,
      subject: parsed.subject,
      message: parsed.message,
    },
    fieldErrors: {},
    intent: classification.intent,
  };
}

export function buildFormattedEmailBody(
  data: ContactFormValues,
  intent?: ContactIntent
): string {
  const lines = [
    data.message.trim(),
    "",
    "---",
    `Sender: ${data.name.trim()}`,
    `Reply-To: ${data.email.trim()}`,
  ];

  if (intent) {
    lines.push(`Topic: ${intent}`);
  }

  return lines.join("\r\n");
}

export function buildComposeUrls(
  data: ContactFormValues,
  intent?: ContactIntent
): ComposeUrls {
  const to = PERSONAL_INFO.email;
  const subject = data.subject.trim();
  const body = buildFormattedEmailBody(data, intent);

  const mailto = `mailto:${to}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    to
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    to
  )}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { mailto, gmail, outlook };
}
