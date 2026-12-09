"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Bell, Briefcase, CalendarDays, Megaphone, Newspaper, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Announcement, AnnouncementType } from "@/content/types";
import { cn, safeStorage } from "@/lib/utils";

const STORAGE_KEY = "announcements:dismissed";
const ROTATE_MS = 6000;

const icons: Record<AnnouncementType, typeof Bell> = {
  info: Megaphone,
  hiring: Briefcase,
  "new-post": Newspaper,
  event: CalendarDays,
};

/**
 * `items` are already filtered to the active date window on the server, so the bar is part of
 * the initial HTML (no layout shift). After mount, the client re-checks dates and drops
 * announcements this visitor dismissed.
 */
export function AnnouncementBar({ items }: { items: Announcement[] }) {
  const t = useTranslations("announcement");
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [today, setToday] = useState<string | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setDismissed(safeStorage.get<string[]>(STORAGE_KEY, []));
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  const active = useMemo(
    () =>
      items.filter(
        (a) =>
          !dismissed.includes(a.id) && (!today || (a.startDate <= today && today <= a.endDate)),
      ),
    [items, dismissed, today],
  );

  useEffect(() => {
    if (active.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % active.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [active.length]);

  if (active.length === 0) return null;
  const current = active[index % active.length]!;
  const Icon = icons[current.type];

  const dismiss = () => {
    const next = [...dismissed, current.id];
    safeStorage.set(STORAGE_KEY, next);
    setDismissed(next);
    setIndex(0);
  };

  const body = (
    <span className="flex min-w-0 items-center gap-2">
      <Icon className="size-3.5 shrink-0" aria-hidden />
      <span className="truncate">{current.message}</span>
    </span>
  );

  return (
    <div
      role="region"
      aria-label={t("label")}
      className={cn(
        "border-border relative z-50 border-b text-xs sm:text-sm",
        current.type === "hiring" ? "bg-warm-soft text-fg" : "bg-accent-soft text-fg",
      )}
    >
      <div className="container-site flex min-h-11 items-center justify-center gap-3 !px-12">
        <AnimatePresence mode="wait">
          <m.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="max-w-full min-w-0"
            aria-live="polite"
          >
            {current.link ? (
              current.link.startsWith("/") ? (
                <Link href={current.link} className="underline-offset-4 hover:underline">
                  {body}
                </Link>
              ) : (
                <a
                  href={current.link}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  {body}
                </a>
              )
            ) : (
              body
            )}
          </m.div>
        </AnimatePresence>
        <button
          type="button"
          onClick={dismiss}
          aria-label={t("dismiss")}
          className="text-fg-muted hover:text-fg absolute right-1 inline-flex size-11 items-center justify-center rounded-full transition-colors"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
