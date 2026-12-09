import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { requireFeature } from "@/lib/nav";
import { getPublications } from "@/lib/mdx";
import { JsonLd, localizedUrl, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/siteConfig";
import { PageShell } from "@/components/layout/page-shell";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { PublicationCard } from "@/components/publications/publication-card";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale });
  return pageMetadata({
    locale,
    path: "/publications",
    title: t("nav.publications"),
    description: t("sections.publications.title"),
  });
}

export default async function PublicationsPage({ params }: Props) {
  requireFeature("publications");
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations();
  const pubs = getPublications();

  return (
    <PageShell>
      {pubs.map((p) => (
        <JsonLd
          key={p.slug}
          data={{
            "@context": "https://schema.org",
            "@type": "ScholarlyArticle",
            headline: p.title,
            abstract: p.abstract,
            author: p.authors.map((name) => ({ "@type": "Person", name })),
            datePublished: String(p.year),
            creativeWorkStatus: p.status,
            url: `${localizedUrl(locale, "/publications")}#${p.slug}`,
            ...(p.doi ? { sameAs: `https://doi.org/${p.doi}` } : {}),
            publisher: p.venue ? { "@type": "Organization", name: p.venue } : undefined,
            isPartOf: { "@type": "WebSite", name: siteConfig.name },
          }}
        />
      ))}
      <Section
        id="publications"
        as="h1"
        eyebrow={t("sections.publications.eyebrow")}
        title={t("sections.publications.title")}
      >
        {pubs.length === 0 ? (
          <p className="text-fg-muted">{t("publications.empty")}</p>
        ) : (
          <div className="space-y-5">
            {pubs.map((p) => (
              <Reveal key={p.slug}>
                <PublicationCard pub={p} headingLevel={2} />
              </Reveal>
            ))}
          </div>
        )}
      </Section>
    </PageShell>
  );
}
