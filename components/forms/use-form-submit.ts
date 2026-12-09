"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import type { FormInput, FormResponse } from "@/lib/schemas";
import { siteConfig } from "@/siteConfig";

async function celebrate() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const confetti = (await import("canvas-confetti")).default;
  confetti({
    particleCount: 110,
    spread: 75,
    origin: { y: 0.7 },
    colors: ["#22d3ee", "#fb923c", "#a78bfa"],
  });
}

function mailtoFor(data: FormInput) {
  const subject =
    data.kind === "contact"
      ? data.subject
      : data.kind === "freelance"
        ? `Freelance project: ${data.name}`
        : `Application: ${data.role}`;
  const body =
    data.kind === "freelance"
      ? `${data.description}\n\nBudget: ${data.budget}\nTimeline: ${data.timeline}`
      : data.message;
  return `mailto:${siteConfig.socials.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${body}\n\n${data.name} <${data.email}>`)}`;
}

/** POSTs a form to /api/contact and handles toasts, confetti and the mailto fallback. */
export function useFormSubmit() {
  const t = useTranslations("form");
  const [sent, setSent] = useState(false);

  const submit = async (data: FormInput): Promise<boolean> => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as FormResponse;
      if (json.ok) {
        toast.success(t("success"));
        setSent(true);
        void celebrate();
        return true;
      }
      if (json.error === "not_configured") {
        toast.info(t("mailtoFallback"));
        window.location.href = mailtoFor(data);
        return false;
      }
      toast.error(json.error === "rate_limited" ? t("rateLimited") : t("error"));
      return false;
    } catch {
      toast.error(t("error"));
      return false;
    }
  };

  return { submit, sent, reset: () => setSent(false) };
}
