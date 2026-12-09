import { defineRouting } from "next-intl/routing";

export const locales = ["en", "bn", "hi"] as const;
export type AppLocale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always",
  // hreflang/canonical tags are emitted per page from NEXT_PUBLIC_SITE_URL (lib/seo.tsx);
  // the middleware's request-host `Link` headers would only contradict them.
  alternateLinks: false,
});

export const localeNames: Record<AppLocale, { native: string; english: string }> = {
  en: { native: "English", english: "English" },
  bn: { native: "বাংলা", english: "Bengali" },
  hi: { native: "हिन्दी", english: "Hindi" },
};

/** Narrow an incoming route param to a supported locale (defaults to English). */
export function asLocale(value: string): AppLocale {
  return (locales as readonly string[]).includes(value)
    ? (value as AppLocale)
    : routing.defaultLocale;
}
