import "server-only";
import { activeAnnouncements } from "@/content/announcements";
import { siteConfig } from "@/siteConfig";
import { getPostMetas, getPublications } from "./mdx";
import type { NotificationItem } from "./notifications";

/** Recent announcements, blog posts and publications for the navbar bell (newest first). */
export async function getNotifications(): Promise<NotificationItem[]> {
  const items: NotificationItem[] = activeAnnouncements().map((a) => ({
    id: `a:${a.id}`,
    type: "announcement",
    title: a.message,
    date: a.startDate,
    href: a.link,
  }));
  if (siteConfig.features.blog) {
    for (const p of getPostMetas().slice(0, 5)) {
      items.push({
        id: `p:${p.slug}`,
        type: "post",
        title: p.title,
        date: p.date,
        href: `/blog/${p.slug}`,
      });
    }
  }
  if (siteConfig.features.publications) {
    for (const p of getPublications().slice(0, 3)) {
      items.push({
        id: `pub:${p.slug}:${p.status}`,
        type: "publication",
        title: p.title,
        date: `${p.year}-01-01`,
        href: `/publications#${p.slug}`,
      });
    }
  }
  return items.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12);
}
