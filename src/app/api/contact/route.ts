import dns from "node:dns/promises";
import { NextResponse } from "next/server";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  buildComposeUrls,
  buildFormattedEmailBody,
  validateContactForm,
  type ContactFormValues,
} from "@/lib/contact-validation";

const DNS_TIMEOUT_MS = 2500;

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(Object.assign(new Error("DNS_TIMEOUT"), { code: "ETIMEOUT" }));
        }, ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function verifyEmailDomain(
  domain: string
): Promise<{ valid: boolean; reason?: string }> {
  try {
    const mxRecords = await withTimeout(dns.resolveMx(domain), DNS_TIMEOUT_MS);
    if (Array.isArray(mxRecords) && mxRecords.length > 0) {
      return { valid: true };
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOTFOUND" || code === "NXDOMAIN") {
      return {
        valid: false,
        reason:
          "This email domain does not exist. Please check your email address.",
      };
    }
  }

  // Fallback to OS DNS lookup (handles Windows c-ares ECONNREFUSED and domains without MX per RFC 5321)
  try {
    const record = await withTimeout(dns.lookup(domain), DNS_TIMEOUT_MS);
    if (record?.address) {
      return { valid: true };
    }
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (
      code === "ENOTFOUND" ||
      code === "NXDOMAIN" ||
      code === "ENODATA" ||
      code === "NODATA"
    ) {
      return {
        valid: false,
        reason:
          "This email domain does not exist or cannot receive emails. Please check your email address.",
      };
    }
    // Transient offline/network error — do not falsely block valid users.
    return { valid: true };
  }

  return { valid: true };
}

async function trySendViaResend(
  data: ContactFormValues,
  intent: string
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [PERSONAL_INFO.email],
        reply_to: data.email,
        subject: `[${intent}] ${data.subject}`,
        text: buildFormattedEmailBody(data),
      }),
    });

    return response.ok;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const body = rawBody as Record<string, unknown>;
  const input: ContactFormValues = {
    name: typeof body.name === "string" ? body.name : "",
    email: typeof body.email === "string" ? body.email : "",
    subject: typeof body.subject === "string" ? body.subject : "",
    message: typeof body.message === "string" ? body.message : "",
  };

  const validation = validateContactForm(input);
  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      {
        ok: false,
        fieldErrors: validation.fieldErrors,
        emailSuggestion: validation.emailSuggestion,
      },
      { status: 400 }
    );
  }

  const domain = validation.data.email.split("@")[1];
  const domainCheck = await verifyEmailDomain(domain);
  if (!domainCheck.valid) {
    return NextResponse.json(
      {
        ok: false,
        fieldErrors: {
          email: domainCheck.reason,
        },
      },
      { status: 400 }
    );
  }

  const intent = validation.intent ?? "General Inquiry";
  const composeUrls = buildComposeUrls(validation.data, intent);
  const formattedBody = buildFormattedEmailBody(validation.data, intent);
  const deliveredDirectly = await trySendViaResend(validation.data, intent);

  return NextResponse.json({
    ok: true,
    intent,
    deliveredDirectly,
    composeUrls,
    to: PERSONAL_INFO.email,
    subject: validation.data.subject,
    formattedBody,
  });
}
