import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { projects } from "@/content/projects";
import { getPostMetas } from "@/lib/mdx";
import { localizedUrl } from "@/lib/seo";
import { siteConfig } from "@/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const f = siteConfig.features;
  const paths = [
    "/",
    "/about",
    "/skills",
    "/experience",
    "/projects",
    "/education",
    "/achievements",
    "/activity",
    "/profiles",
    "/contact",
    "/resume",
    "/uses",
    ...(f.blog
      ? [
          "/blog",
          ...getPostMetas()
            .filter((p) => !p.draft)
            .map((p) => `/blog/${p.slug}`),
        ]
      : []),
    ...(f.publications ? ["/publications"] : []),
    ...(f.freelance ? ["/freelance"] : []),
    ...(f.hiring ? ["/hiring"] : []),
    ...projects.map((p) => `/projects/${p.slug}`),
  ];
  const now = new Date();

  return paths.map((path) => ({
    url: localizedUrl(routing.defaultLocale, path),
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
    alternates: {
      languages: Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(l, path)])),
    },
  }));
}
