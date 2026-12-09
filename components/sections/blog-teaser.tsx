import { getTranslations } from "next-intl/server";
import { Rss } from "lucide-react";
import { getPostMetas, hasFeed } from "@/lib/mdx";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { BlogList } from "@/components/blog/blog-list";

export async function BlogTeaser() {
  const t = await getTranslations();
  const posts = getPostMetas();
  if (posts.length === 0) return null;

  return (
    <Section
      id="blog"
      eyebrow={t("sections.blog.eyebrow")}
      title={t("sections.blog.title")}
      action={
        <div className="flex gap-2">
          {hasFeed() && (
            <Button asChild variant="ghost" size="sm">
              <a href="/rss.xml" aria-label={t("blog.rss")}>
                <Rss />
              </a>
            </Button>
          )}
          <Button asChild variant="outline" size="sm">
            <Link href="/blog">{t("common.viewAll")} →</Link>
          </Button>
        </div>
      }
    >
      <BlogList posts={posts.slice(0, 3)} />
    </Section>
  );
}
