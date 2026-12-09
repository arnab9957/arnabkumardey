import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import GithubSlugger from "github-slugger";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const PUB_DIR = path.join(process.cwd(), "content", "publications");

/** Drafts are visible in `next dev` only. */
const showDrafts = process.env.NODE_ENV === "development";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  lang: string;
  cover?: string;
  draft: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & { content: string; toc: TocItem[] };
export type TocItem = { id: string; text: string; depth: 2 | 3 };

export type PublicationStatus = "published" | "under-review" | "preprint" | "in-progress";

export type Publication = {
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  status: PublicationStatus;
  abstract: string;
  pdf?: string;
  doi?: string;
  arxiv?: string;
  code?: string;
  bibtex: string;
  /** Optional MDX body (notes, figures). */
  content: string;
};

function readDir(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f));
}

const str = (v: unknown, fallback = "") =>
  typeof v === "string" ? v : v instanceof Date ? v.toISOString().slice(0, 10) : fallback;
const strArr = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

/** h2/h3 headings from markdown source (ignoring fenced code), slugged like rehype-slug. */
export function extractToc(source: string): TocItem[] {
  const slugger = new GithubSlugger();
  const out: TocItem[] = [];
  let inFence = false;
  for (const line of source.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(##|###)\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[2]!.replace(/[`*_[\]]/g, "").replace(/\(.*?\)/g, "");
    out.push({ id: slugger.slug(text), text, depth: m[1] === "##" ? 2 : 3 });
  }
  return out;
}

function parsePost(file: string): Post {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: str(data.title, "Untitled"),
    date: str(data.date, "1970-01-01"),
    summary: str(data.summary),
    tags: strArr(data.tags),
    lang: str(data.lang, "en"),
    cover: str(data.cover) || undefined,
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    content,
    toc: extractToc(content),
  };
}

export function getAllPosts(): Post[] {
  return readDir(BLOG_DIR)
    .map(parsePost)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getPostMetas = (): PostMeta[] =>
  getAllPosts().map(({ content: _c, toc: _t, ...meta }) => meta);

/** Posts that belong in the RSS feed: published only, even in development. */
export const getFeedPosts = (): PostMeta[] => getPostMetas().filter((p) => !p.draft);

/** RSS links are shown only when the feed has at least one item; an empty feed looks broken. */
export const hasFeed = () => getFeedPosts().length > 0;

export function getPost(slug: string) {
  const posts = getAllPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) return null;
  // Posts are newest-first: "previous" = older, "next" = newer.
  return { post: posts[i]!, older: posts[i + 1] ?? null, newer: posts[i - 1] ?? null };
}

export function getPublications(): Publication[] {
  return readDir(PUB_DIR)
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(PUB_DIR, file), "utf8"));
      return {
        slug: file.replace(/\.mdx?$/, ""),
        title: str(data.title, "Untitled"),
        authors: strArr(data.authors),
        venue: str(data.venue),
        year: Number(data.year) || new Date().getFullYear(),
        status: str(data.status, "in-progress") as PublicationStatus,
        abstract: str(data.abstract),
        pdf: str(data.pdf) || undefined,
        doi: str(data.doi) || undefined,
        arxiv: str(data.arxiv) || undefined,
        code: str(data.code) || undefined,
        bibtex: str(data.bibtex).trim(),
        content: content.trim(),
      };
    })
    .sort((a, b) => b.year - a.year);
}
