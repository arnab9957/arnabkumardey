"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

const noopSubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("theme");
  // The server cannot know the stored theme, so until hydration finishes assume the
  // default (dark); reading resolvedTheme earlier makes the title differ from the HTML.
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const isDark = !hydrated || resolvedTheme !== "light";

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t("toggle")}
      title={isDark ? t("light") : t("dark")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {/* Both icons render; CSS picks one so SSR markup matches before the theme is known. */}
      <Sun className="hidden size-[1.15rem] dark:block" />
      <Moon className="block size-[1.15rem] dark:hidden" />
    </Button>
  );
}
