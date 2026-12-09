import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { formSchema, type FormInput, type FormResponse } from "@/lib/schemas";
import { siteConfig } from "@/siteConfig";

export const runtime = "nodejs";

// Simple in-memory sliding-window limiter (per server instance): 5 requests / 10 min / IP.
// For multi-instance production traffic, swap in Upstash Ratelimit.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // crude memory bound
  return recent.length > LIMIT;
}

const json = (body: FormResponse, status = 200) => NextResponse.json(body, { status });

function compose(data: FormInput): { subject: string; text: string } {
  const head = `From: ${data.name} <${data.email}>`;
  switch (data.kind) {
    case "contact":
      return {
        subject: `[Portfolio · ${data.reason}] ${data.subject}`,
        text: `${head}\nReason: ${data.reason}\n\n${data.message}`,
      };
    case "freelance":
      return {
        subject: `[Freelance] New project from ${data.name}`,
        text: `${head}\nBudget: ${data.budget}\nTimeline: ${data.timeline}\n\n${data.description}`,
      };
    case "hiring":
      return {
        subject: `[Hiring · ${data.role}] Application from ${data.name}`,
        text: `${head}\nRole: ${data.role}\nPortfolio: ${data.portfolio || "-"}\n\n${data.message}`,
      };
  }
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  // Honeypot filled: pretend success so bots don't learn anything.
  if (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    (body as { website?: unknown }).website
  ) {
    return json({ ok: true });
  }

  const parsed = formSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        error: "validation",
        issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
      },
      422,
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "local";
  if (rateLimited(ip)) return json({ ok: false, error: "rate_limited" }, 429);

  const key = process.env.RESEND_API_KEY;
  // Empty strings (as left by .env.example) count as unset.
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.socials.email;
  if (!key || !to) return json({ ok: false, error: "not_configured" }, 503);

  const { subject, text } = compose(parsed.data);
  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>",
      to,
      replyTo: parsed.data.email,
      subject,
      text,
    });
    if (error) throw new Error(error.message);
    return json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err);
    return json({ ok: false, error: "send_failed" }, 502);
  }
}
