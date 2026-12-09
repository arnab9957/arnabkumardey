import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale, Localized } from "@/content/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Pick the locale's string, falling back to English. */
export function loc(value: Localized, locale: string): string {
  return value[locale as Locale] ?? value.en;
}

export function absoluteUrl(path = "/") {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

const intlLocale: Record<string, string> = { en: "en-IN", bn: "bn-IN", hi: "hi-IN" };

/** Format an ISO-ish date ("2026", "2026-05", "2026-10-23") for display. */
export function formatDate(iso: string, locale: string, opts?: { day?: boolean }) {
  if (/^\d{4}$/.test(iso)) return iso;
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m) return iso;
  const date = new Date(Date.UTC(y, m - 1, d ?? 1));
  return new Intl.DateTimeFormat(intlLocale[locale] ?? "en-IN", {
    year: "numeric",
    month: "short",
    ...(opts?.day && d ? { day: "numeric" } : {}),
    timeZone: "UTC",
  }).format(date);
}

export function formatNumber(n: number, locale: string) {
  return new Intl.NumberFormat(intlLocale[locale] ?? "en-IN").format(n);
}

/** Read/write localStorage safely (private mode, quota, SSR). */
export const safeStorage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable: ignore */
    }
  },
};

/** fetch with a timeout; throws on non-2xx. */
export async function fetchWithTimeout(
  input: string,
  init: RequestInit & { timeoutMs?: number; next?: { revalidate?: number; tags?: string[] } } = {},
) {
  const { timeoutMs = 6000, ...rest } = init;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(input, { ...rest, signal: controller.signal });
    if (!res.ok) throw new Error(`${input} → ${res.status}`);
    return res;
  } finally {
    clearTimeout(timer);
  }
}
