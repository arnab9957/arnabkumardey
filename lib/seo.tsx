import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/siteConfig";
import { hasFeed } from "@/lib/mdx";

/**
 * Absolute URL for a path without locale, e.g. "/projects/modelops" or "/".
 * The default locale (English) has no prefix: "/" and "/about"; others get "/bn", "/hi".
 */
export function localizedUrl(locale: string, path: string) {
  const base = siteConfig.url.replace(/\/$/, "");
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  if (path === "/") return `${base}${prefix || "/"}`;
  return `${base}${prefix}${path}`;
}

export function alternates(locale: string, path: string): Metadata["alternates"] {
  return {
    canonical: localizedUrl(locale, path),
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(l, path)])),
      "x-default": localizedUrl(routing.defaultLocale, path),
    },
    // Advertise the feed only when it has items.
    ...(siteConfig.features.blog && hasFeed()
      ? { types: { "application/rss+xml": `${siteConfig.url}/rss.xml` } }
      : {}),
  };
}

type PageMetaInput = {
  locale: string;
  path: string;
  title?: string;
  description?: string;
  /** Path of an OG image route, e.g. "/en/og?title=..." (defaults to the site OG). */
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
};

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  type = "website",
  publishedTime,
}: PageMetaInput): Metadata {
  const ogImage = image ?? `/api/og?title=${encodeURIComponent(title ?? siteConfig.name)}`;
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: alternates(locale, path),
    openGraph: {
      type,
      url: localizedUrl(locale, path),
      siteName: siteConfig.name,
      locale,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [{ url: ogImage, width: 1200, height: 630 }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", images: [ogImage] },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe; escape "<" so a string can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
