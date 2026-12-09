"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/siteConfig";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { visiblePrimaryNav, visibleSecondaryNav, type NavItem } from "@/lib/nav";
import type { NotificationItem } from "@/lib/notifications";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NavLink } from "./nav-link";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { NotificationsBell } from "./notifications-bell";
import { MobileMenu } from "./mobile-menu";

const sectionIds = [...visiblePrimaryNav, ...visibleSecondaryNav]
  .map((i) => i.section)
  .filter((s): s is string => Boolean(s));

export function Navbar({ notifications }: { notifications: NotificationItem[] }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useScrollSpy(sectionIds, isHome);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (item: NavItem) =>
    item.section ? isHome && activeSection === item.section : pathname.startsWith(item.href);

  return (
    <header className="sticky top-0 z-50 px-2 pt-2 sm:px-4">
      <nav
        aria-label={t("mainNav")}
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border px-2 transition-all duration-300 sm:px-3",
          scrolled
            ? "glass border-border h-14 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.6)]"
            : "h-16 border-transparent bg-transparent",
        )}
      >
        <Link
          href="/"
          className="font-display flex min-h-11 min-w-0 items-center gap-1.5 rounded-full px-1 font-bold tracking-tight sm:gap-2 sm:px-2"
        >
          <Image
            src="/avatar.jpg"
            alt=""
            width={32}
            height={32}
            className="ring-accent/60 size-8 shrink-0 rounded-full object-cover ring-2"
          />
          {/* Full name from 360px up; below that only the photo fits beside the controls. */}
          <span className="text-sm whitespace-nowrap max-[359px]:sr-only sm:text-base">{siteConfig.name}</span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {visiblePrimaryNav.map((item) => (
            <li key={item.key}>
              <NavLink
                item={item}
                aria-current={isActive(item) ? "location" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center rounded-full px-3.5 text-sm transition-colors",
                  isActive(item) ? "text-fg" : "text-fg-muted hover:text-fg",
                )}
              >
                {isActive(item) && (
                  <span className="bg-accent absolute inset-x-3 bottom-2 h-px" aria-hidden />
                )}
                {t(item.key)}
              </NavLink>
            </li>
          ))}
          <li>
            <DropdownMenu>
              <DropdownMenuTrigger className="text-fg-muted hover:text-fg inline-flex min-h-11 items-center gap-1 rounded-full px-3.5 text-sm transition-colors">
                {t("more")}
                <ChevronDown className="size-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center">
                {visibleSecondaryNav.map((item) => (
                  <DropdownMenuItem key={item.key} asChild>
                    <NavLink item={item}>{t(item.key)}</NavLink>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
        </ul>

        <div className="flex items-center gap-0.5">
          <NotificationsBell items={notifications} />
          <LanguageSwitcher />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
