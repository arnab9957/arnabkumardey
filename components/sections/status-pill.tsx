import { useLocale } from "next-intl";
import { siteConfig } from "@/siteConfig";
import { cn, loc } from "@/lib/utils";

export function StatusPill({ className }: { className?: string }) {
  const locale = useLocale();
  const { openToWork, label, labelTranslations } = siteConfig.availability;
  return (
    <p
      className={cn(
        "border-border bg-surface/70 text-fg-muted inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs backdrop-blur",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-2 rounded-full",
          openToWork ? "animate-pulse-dot bg-success" : "bg-fg-subtle",
        )}
      />
      {loc({ en: label, ...labelTranslations }, locale)}
    </p>
  );
}
