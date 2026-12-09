import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { getProject, projects } from "@/content/projects";
import { asLocale, routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { JsonLd, localizedUrl, pageMetadata } from "@/lib/seo";
import { loc } from "@/lib/utils";
import { siteConfig } from "@/siteConfig";
import { Badge, Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale: raw } = await params;
  const locale = asLocale(raw);
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: `${p.title}: ${loc(p.subtitle, locale)}`,
    description: loc(p.summary, locale),
  });
}

const statusTone = {
  research: "accent",
  "in-progress": "warm",
  completed: "muted",
  live: "success",
} as const;

export default async function ProjectPage({ params }: Props) {
  const { slug, locale: raw } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);
  const p = getProject(slug);
  if (!p) notFound();
  const t = await getTranslations("projects");

  const i = projects.findIndex((x) => x.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length]!;
  const next = projects[(i + 1) % projects.length]!;

  return (
    <article className="container-site section-pad max-w-4xl">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": p.repo ? "SoftwareSourceCode" : "CreativeWork",
          name: p.title,
          headline: `${p.title}: ${loc(p.subtitle, "en")}`,
          description: loc(p.summary, "en"),
          url: localizedUrl(locale, `/projects/${slug}`),
          keywords: p.tags.join(", "),
          author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
          ...(p.repo ? { codeRepository: p.repo } : {}),
        }}
      />
      <Link
        href="/projects"
        className="text-fg-muted hover:text-accent inline-flex min-h-11 items-center gap-2 text-sm"
      >
        <ArrowLeft className="size-4" aria-hidden /> {t("back")}
      </Link>

      <Reveal className="mt-6 space-y-5">
        <Badge tone={statusTone[p.status]}>{t(`status.${p.status}`)}</Badge>
        <h1 className="text-display">{p.title}</h1>
        <p className="font-display text-accent text-xl sm:text-2xl">{loc(p.subtitle, locale)}</p>
        <p className="text-fg-muted max-w-2xl text-lg">{loc(p.summary, locale)}</p>
        <div className="flex flex-wrap gap-3">
          {p.repo && (
            <Button asChild variant="outline">
              <a href={p.repo} target="_blank" rel="noreferrer">
                <SiGithub /> {t("code")}
              </a>
            </Button>
          )}
          {p.live && (
            <Button asChild variant="accent">
              <a href={p.live} target="_blank" rel="noreferrer">
                <ExternalLink /> {t("live")}
              </a>
            </Button>
          )}
          {!p.repo && !p.live && (
            <span className="text-fg-subtle text-sm">{t("linksPending")}</span>
          )}
        </div>
      </Reveal>

      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_16rem]">
        <Reveal as="div" className="space-y-5">
          <h2 className="text-2xl font-semibold">{t("overview")}</h2>
          {p.details.map((d, j) => (
            <p key={j} className="text-fg-muted">
              {loc(d, locale)}
            </p>
          ))}
          <h2 className="pt-4 text-2xl font-semibold">{t("highlights")}</h2>
          <ul className="space-y-3">
            {p.highlights.map((h, j) => (
              <li key={j} className="text-fg-muted flex gap-3">
                <CheckCircle2 className="text-accent mt-1 size-4 shrink-0" aria-hidden />
                {loc(h, locale)}
              </li>
            ))}
          </ul>
        </Reveal>
        <aside className="space-y-3">
          <h2 className="text-fg-subtle font-mono text-xs tracking-widest uppercase">
            {t("stack")}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <li key={tag}>
                <Chip>{tag}</Chip>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <nav
        aria-label="Projects"
        className="border-border mt-20 grid gap-3 border-t pt-8 sm:grid-cols-2"
      >
        <Link
          href={`/projects/${prev.slug}`}
          className="group border-border hover:border-accent/60 rounded-[14px] border p-4 transition-colors"
        >
          <span className="text-fg-subtle flex items-center gap-1 text-xs">
            <ArrowLeft className="size-3.5" aria-hidden /> {prev.title}
          </span>
          <span className="text-fg group-hover:text-accent mt-1 block">
            {loc(prev.subtitle, locale)}
          </span>
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="group border-border hover:border-accent/60 rounded-[14px] border p-4 text-right transition-colors"
        >
          <span className="text-fg-subtle flex items-center justify-end gap-1 text-xs">
            {next.title} <ArrowRight className="size-3.5" aria-hidden />
          </span>
          <span className="text-fg group-hover:text-accent mt-1 block">
            {loc(next.subtitle, locale)}
          </span>
        </Link>
      </nav>
    </article>
  );
}
