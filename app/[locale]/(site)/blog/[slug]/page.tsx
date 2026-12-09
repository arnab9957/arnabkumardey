import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { asLocale, routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { requireFeature } from "@/lib/nav";
import { getAllPosts, getPost } from "@/lib/mdx";
import { JsonLd, localizedUrl, pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/siteConfig";
import { Badge, Chip } from "@/components/ui/chip";
import { MdxContent } from "@/components/blog/mdx-content";
import { Toc } from "@/components/blog/toc";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getAllPosts();
  return routing.locales.flatMap((locale) => posts.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale: raw } = await params;
  const locale = asLocale(raw);
  const found = getPost(slug);
  if (!found) return {};
  const { post } = found;
  return {
    ...pageMetadata({
      locale,
      path: `/blog/${slug}`,
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    }),
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function PostPage({ params }: Props) {
  requireFeature("blog");
  const { slug, locale: raw } = await params;
  const locale = asLocale(raw);
  setRequestLocale(locale);
  const found = getPost(slug);
  if (!found) notFound();
  const { post, older, newer } = found;
  const t = await getTranslations("blog");

  return (
    <article className="container-site section-pad" lang={post.lang}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.date,
          inLanguage: post.lang,
          keywords: post.tags.join(", "),
          url: localizedUrl(locale, `/blog/${slug}`),
          author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
        }}
      />
      <Link
        href="/blog"
        className="text-fg-muted hover:text-accent inline-flex min-h-11 items-center gap-2 text-sm"
      >
        <ArrowLeft className="size-4" aria-hidden /> {t("back")}
      </Link>

      <header className="mt-6 max-w-3xl space-y-4">
        <p className="text-fg-subtle flex flex-wrap items-center gap-3 font-mono text-xs">
          <time dateTime={post.date}>{formatDate(post.date, locale, { day: true })}</time>
          <span aria-hidden>·</span>
          <span>{t("readingTime", { minutes: post.readingMinutes })}</span>
          {post.draft && <Badge tone="warm">{t("draft")}</Badge>}
        </p>
        <h1 className="text-h2 !text-[clamp(2rem,4vw+1rem,3.25rem)]">{post.title}</h1>
        <p className="text-fg-muted text-lg">{post.summary}</p>
        <p className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Chip key={tag}>#{tag}</Chip>
          ))}
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-16">
        <div className="order-2 min-w-0 lg:order-1">
          <MdxContent source={post.content} />
        </div>
        <aside className="order-1 lg:order-2">
          <div className="lg:sticky lg:top-28">
            <Toc items={post.toc} title={t("toc")} />
          </div>
        </aside>
      </div>

      {(older || newer) && (
        <nav
          aria-label="Posts"
          className="border-border mt-20 grid max-w-3xl gap-3 border-t pt-8 sm:grid-cols-2"
        >
          {older ? (
            <Link
              href={`/blog/${older.slug}`}
              className="group border-border hover:border-accent/60 rounded-[14px] border p-4"
            >
              <span className="text-fg-subtle flex items-center gap-1 text-xs">
                <ArrowLeft className="size-3.5" aria-hidden /> {t("previous")}
              </span>
              <span className="text-fg group-hover:text-accent mt-1 block">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link
              href={`/blog/${newer.slug}`}
              className="group border-border hover:border-accent/60 rounded-[14px] border p-4 text-right"
            >
              <span className="text-fg-subtle flex items-center justify-end gap-1 text-xs">
                {t("next")} <ArrowRight className="size-3.5" aria-hidden />
              </span>
              <span className="text-fg group-hover:text-accent mt-1 block">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
