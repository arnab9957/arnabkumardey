import { getPostMetas } from "@/lib/mdx";
import { siteConfig } from "@/siteConfig";
import { localizedUrl } from "@/lib/seo";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const posts = siteConfig.features.blog ? getPostMetas().filter((p) => !p.draft) : [];
  const items = posts
    .map((p) => {
      const url = localizedUrl("en", `/blog/${p.slug}`);
      return `<item>
  <title>${esc(p.title)}</title>
  <link>${url}</link>
  <guid isPermaLink="true">${url}</guid>
  <pubDate>${new Date(p.date).toUTCString()}</pubDate>
  <description>${esc(p.summary)}</description>
${p.tags.map((t) => `  <category>${esc(t)}</category>`).join("\n")}
</item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(siteConfig.name)}: Blog</title>
  <link>${localizedUrl("en", "/blog")}</link>
  <description>Notes on AI engineering, LLM evaluation, RAG and MLOps.</description>
  <language>en</language>
  <atom:link href="${siteConfig.url}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
</channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
