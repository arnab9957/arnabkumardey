"use client";

import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { localeNames, routing, type AppLocale } from "@/i18n/routing";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const t = useTranslations("language");
  const router = useRouter();
  const pathname = usePathname();

  const onChange = (next: string) => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    // Keep the current path (already resolved, e.g. /projects/modelops) and hash when switching.
    router.replace(`${pathname}${hash}`, { locale: next as AppLocale, scroll: false });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size={compact ? "icon" : "sm"}
          aria-label={compact ? t("label") : `${locale.toUpperCase()}: ${t("label")}`}
          className="gap-1.5"
        >
          <Languages className="size-[1.1rem]" />
          {/* Code hidden on small phones so the full name fits in the navbar; aria-label keeps it. */}
          {!compact && (
            <span className="font-mono text-xs uppercase max-[439px]:hidden">{locale}</span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={locale} onValueChange={onChange}>
          {routing.locales.map((l) => (
            <DropdownMenuRadioItem key={l} value={l} lang={l}>
              <span>{localeNames[l].native}</span>
              {l !== "en" && (
                <span className="text-fg-subtle ml-auto text-xs">{localeNames[l].english}</span>
              )}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
