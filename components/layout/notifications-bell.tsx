"use client";

import { useEffect, useState } from "react";
import { Bell, FileText, Megaphone, Newspaper } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import type { NotificationItem } from "@/lib/notifications";
import { formatDate, safeStorage } from "@/lib/utils";

const STORAGE_KEY = "notifications:read";
const icons = { announcement: Megaphone, post: Newspaper, publication: FileText };

export function NotificationsBell({ items }: { items: NotificationItem[] }) {
  const t = useTranslations("notifications");
  const locale = useLocale();
  const [read, setRead] = useState<string[] | null>(null);

  useEffect(() => setRead(safeStorage.get<string[]>(STORAGE_KEY, [])), []);

  const unread = read ? items.filter((i) => !read.includes(i.id)) : [];

  const markAll = () => {
    const ids = items.map((i) => i.id);
    safeStorage.set(STORAGE_KEY, ids);
    setRead(ids);
  };
  const markOne = (id: string) => {
    if (!read || read.includes(id)) return;
    const next = [...read, id];
    safeStorage.set(STORAGE_KEY, next);
    setRead(next);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={`${t("open")}. ${t("unread", { count: unread.length })}`}
        >
          <Bell className="size-[1.1rem]" />
          {unread.length > 0 && (
            <span
              className="bg-warm ring-bg absolute top-2.5 right-2.5 size-2 rounded-full ring-2"
              aria-hidden
            />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="border-border flex items-center justify-between gap-3 border-b px-4 py-3">
          <p className="font-display text-sm font-semibold">{t("title")}</p>
          {unread.length > 0 && (
            <button
              type="button"
              onClick={markAll}
              className="text-accent min-h-9 text-xs hover:underline"
            >
              {t("markAllRead")}
            </button>
          )}
        </div>
        {items.length === 0 ? (
          <p className="text-fg-muted px-4 py-8 text-center text-sm">{t("empty")}</p>
        ) : (
          <ul className="max-h-[min(24rem,60vh)] overflow-y-auto p-1.5" data-lenis-prevent>
            {items.map((item) => {
              const Icon = icons[item.type];
              const isUnread = read !== null && !read.includes(item.id);
              const inner = (
                <>
                  <span className="bg-surface-2 text-accent mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="text-fg-subtle block text-[0.7rem] tracking-wide uppercase">
                      {t(`types.${item.type}`)} · {formatDate(item.date, locale, { day: true })}
                    </span>
                    <span className="text-fg block text-sm leading-snug">{item.title}</span>
                  </span>
                  {isUnread && (
                    <span
                      className="bg-warm mt-2 size-2 shrink-0 rounded-full"
                      aria-label="unread"
                    />
                  )}
                </>
              );
              const cls =
                "flex w-full gap-3 rounded-xl p-2.5 text-left transition-colors hover:bg-surface-2";
              return (
                <li key={item.id}>
                  {item.href ? (
                    <PopoverClose asChild>
                      <Link href={item.href} className={cls} onClick={() => markOne(item.id)}>
                        {inner}
                      </Link>
                    </PopoverClose>
                  ) : (
                    <button type="button" className={cls} onClick={() => markOne(item.id)}>
                      {inner}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}
