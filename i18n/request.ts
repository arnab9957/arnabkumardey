import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import en from "@/messages/en.json";

type Messages = typeof en;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Deep-merge so any key missing in bn/hi falls back to English. */
function mergeFallback(base: Record<string, unknown>, override: Record<string, unknown>) {
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(override)) {
    const b = base[k];
    out[k] = isRecord(b) && isRecord(v) ? mergeFallback(b, v) : v;
  }
  return out;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const localized = locale === "en" ? en : (await import(`@/messages/${locale}.json`)).default;
  return {
    locale,
    timeZone: "Asia/Kolkata",
    messages: mergeFallback(en, localized) as Messages,
  };
});
