import { z } from "zod";

/**
 * Shared by the forms (client) and /api/contact (server).
 * Error messages are translation keys: "required", "email", "url", "min:N", "max:N".
 */
const name = z.string().trim().min(1, "required").min(2, "min:2").max(80, "max:80");
const email = z.string().trim().min(1, "required").pipe(z.email("email"));
const longText = (min: number) =>
  z.string().trim().min(1, "required").min(min, `min:${min}`).max(5000, "max:5000");
/** Honeypot: real users never see or fill this field. */
const website = z.string().max(0).optional().or(z.literal(""));

export const reasons = ["internship", "freelance", "collaboration", "research", "other"] as const;
export const budgets = ["small", "medium", "large", "unsure"] as const;
export const timelines = ["asap", "month", "quarter", "flexible"] as const;

export const contactSchema = z.object({
  kind: z.literal("contact"),
  name,
  email,
  subject: z.string().trim().min(1, "required").min(3, "min:3").max(120, "max:120"),
  reason: z.enum(reasons, { error: "required" }),
  message: longText(10),
  website,
});

export const freelanceSchema = z.object({
  kind: z.literal("freelance"),
  name,
  email,
  budget: z.enum(budgets, { error: "required" }),
  timeline: z.enum(timelines, { error: "required" }),
  description: longText(20),
  website,
});

export const hiringSchema = z.object({
  kind: z.literal("hiring"),
  name,
  email,
  role: z.string().trim().min(1, "required").max(120, "max:120"),
  portfolio: z.union([z.literal(""), z.url("url")]).optional(),
  message: longText(20),
  website,
});

export const formSchema = z.discriminatedUnion("kind", [
  contactSchema,
  freelanceSchema,
  hiringSchema,
]);

export type ContactInput = z.infer<typeof contactSchema>;
export type FreelanceInput = z.infer<typeof freelanceSchema>;
export type HiringInput = z.infer<typeof hiringSchema>;
export type FormInput = z.infer<typeof formSchema>;

export type FormResponse =
  | { ok: true }
  | {
      ok: false;
      error: "validation" | "rate_limited" | "not_configured" | "send_failed" | "bad_request";
      issues?: { path: string; message: string }[];
    };
