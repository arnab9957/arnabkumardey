import { getLocale, getTranslations } from "next-intl/server";
import type { PostMeta } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";
import { PostList } from "./post-list";

/** Server wrapper: formats dates/reading time for the locale, then hands off to the client list. */
export async function BlogList({ posts }: { posts: PostMeta[] }) {
  const [t, locale] = await Promise.all([getTranslations("blog"), getLocale()]);
  return (
    <PostList
      posts={posts}
      labels={{ all: t("allTags"), draft: t("draft"), empty: t("empty"), filter: "Tags" }}
      dates={Object.fromEntries(
        posts.map((p) => [p.slug, formatDate(p.date, locale, { day: true })]),
      )}
      readingTimes={Object.fromEntries(
        posts.map((p) => [p.slug, t("readingTime", { minutes: p.readingMinutes })]),
      )}
    />
  );
}
