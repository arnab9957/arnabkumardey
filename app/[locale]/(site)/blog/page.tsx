import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Rss } from "lucide-react";
import { asLocale } from "@/i18n/routing";
import { requireFeature } from "@/lib/nav";
import { getPostMetas, hasFeed } from "@/lib/mdx";
import { pageMetadata } from "@/lib/seo";
import { PageShell } from "@/components/layout/page-shell";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { BlogList } from "@/components/blog/blog-list";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale });
  return pageMetadata({
    locale,
    path: "/blog",
    title: t("nav.blog"),
    description: t("sections.blog.title"),
  });
}

export default async function BlogPage({ params }: Props) {
  requireFeature("blog");
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <PageShell>
      <Section
        id="blog"
        as="h1"
        eyebrow={t("sections.blog.eyebrow")}
        title={t("sections.blog.title")}
        action={
          hasFeed() ? (
            <Button asChild variant="outline" size="sm">
              <a href="/rss.xml">
                <Rss /> {t("blog.rss")}
              </a>
            </Button>
          ) : undefined
        }
      >
        <BlogList posts={getPostMetas()} />
      </Section>
    </PageShell>
  );
}
