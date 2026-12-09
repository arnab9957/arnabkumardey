"use client";

import { useScrollSpy } from "@/hooks/use-scroll-spy";
import type { TocItem } from "@/lib/mdx";
import { cn } from "@/lib/utils";

export function Toc({ items, title }: { items: TocItem[]; title: string }) {
  const active = useScrollSpy(items.map((i) => i.id));
  if (items.length === 0) return null;

  const list = (
    <ul className="space-y-1 text-sm">
      {items.map((item) => (
        <li key={item.id} className={item.depth === 3 ? "pl-4" : undefined}>
          <a
            href={`#${item.id}`}
            className={cn(
              "block border-l py-1.5 pl-3 transition-colors",
              active === item.id
                ? "border-accent text-accent"
                : "border-border text-fg-muted hover:text-fg",
            )}
          >
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <nav aria-label={title}>
      <details className="border-border bg-surface/70 rounded-[14px] border p-4 lg:hidden">
        <summary className="text-fg-subtle min-h-8 cursor-pointer font-mono text-xs tracking-widest uppercase">
          {title}
        </summary>
        <div className="mt-3">{list}</div>
      </details>
      <div className="hidden lg:block">
        <p className="text-fg-subtle mb-3 font-mono text-xs tracking-widest uppercase">{title}</p>
        {list}
      </div>
    </nav>
  );
}
