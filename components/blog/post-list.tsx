"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Link } from "@/i18n/navigation";
import type { PostMeta } from "@/lib/mdx";
import { cn } from "@/lib/utils";
import { Badge, Chip } from "@/components/ui/chip";

type Labels = { all: string; draft: string; empty: string; filter: string };

export function PostList({
  posts,
  labels,
  dates,
  readingTimes,
}: {
  posts: PostMeta[];
  labels: Labels;
  /** Pre-formatted on the server for the current locale. */
  dates: Record<string, string>;
  readingTimes: Record<string, string>;
}) {
  const tags = useMemo(() => [...new Set(posts.flatMap((p) => p.tags))].sort(), [posts]);
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;

  if (posts.length === 0) return <p className="text-fg-muted">{labels.empty}</p>;

  return (
    <div className="space-y-8">
      {tags.length > 0 && (
        <div
          role="group"
          aria-label={labels.filter}
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        >
          {[null, ...tags].map((t) => (
            <button
              key={t ?? "all"}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={cn(
                "min-h-11 shrink-0 rounded-full border px-4 font-mono text-xs transition-colors",
                tag === t
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-border text-fg-muted hover:text-fg",
              )}
            >
              {t ? `#${t}` : labels.all}
            </button>
          ))}
        </div>
      )}
      <ul className="divide-border border-border divide-y border-y">
        <AnimatePresence initial={false}>
          {shown.map((p) => (
            <m.li
              key={p.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Link href={`/blog/${p.slug}`} className="group block py-6 sm:py-8" lang={p.lang}>
                <p className="text-fg-subtle flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                  <time dateTime={p.date}>{dates[p.slug]}</time>
                  <span aria-hidden>·</span>
                  <span>{readingTimes[p.slug]}</span>
                  {p.draft && <Badge tone="warm">{labels.draft}</Badge>}
                </p>
                <h3 className="group-hover:text-accent mt-2 text-xl font-semibold transition-colors sm:text-2xl">
                  {p.title}
                </h3>
                <p className="text-fg-muted mt-2 max-w-2xl">{p.summary}</p>
                <p className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Chip key={t}>#{t}</Chip>
                  ))}
                </p>
              </Link>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
