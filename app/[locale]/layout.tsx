import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { asLocale, routing } from "@/i18n/routing";
import { fontClasses } from "@/lib/fonts";
import { siteConfig } from "@/siteConfig";
import { activeAnnouncements } from "@/content/announcements";
import { getNotifications } from "@/lib/notifications-server";
import { Providers } from "@/components/layout/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Background } from "@/components/layout/background";
import { RevealObserver } from "@/components/layout/reveal-observer";

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: asLocale(locale), namespace: "meta" });
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t("title"), template: `%s · ${siteConfig.name}` },
    description: t("description"),
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    openGraph: { type: "website", siteName: siteConfig.name, locale },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070a12" },
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
  ],
  colorScheme: "dark light",
};

// Reveals blocks already on screen during HTML parsing, without a fade (class `reveal-instant`
// disables transitions for the first frames), so above-the-fold content paints immediately.
const revealInViewport =
  "(function(){var r=document.documentElement,h=innerHeight;r.classList.add('reveal-instant');document.querySelectorAll('[data-reveal]').forEach(function(e){if(e.getBoundingClientRect().top<h)e.setAttribute('data-revealed','')});requestAnimationFrame(function(){requestAnimationFrame(function(){r.classList.remove('reveal-instant')})})})()";

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("nav");
  const notifications = await getNotifications();

  return (
    <html lang={locale} className={fontClasses(locale)} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint, so reveal targets are only hidden when they can be revealed. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <NextIntlClientProvider>
          <Providers>
            <a
              href="#main"
              className="bg-accent text-accent-fg sr-only z-[100] rounded-full px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              {t("skipToContent")}
            </a>
            <Background />
            <RevealObserver />
            {siteConfig.features.announcements && <AnnouncementBar items={activeAnnouncements()} />}
            <Navbar notifications={notifications} />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            {/* Runs during HTML parsing: show reveal blocks already on screen without waiting for hydration. */}
            <script dangerouslySetInnerHTML={{ __html: revealInViewport }} />
            <Footer />
          </Providers>
        </NextIntlClientProvider>
        {siteConfig.features.analytics && process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
