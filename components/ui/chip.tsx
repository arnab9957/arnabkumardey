import { cn } from "@/lib/utils";

export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "border-border bg-surface-2/60 text-fg-muted inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.7rem] leading-none",
        className,
      )}
    >
      {children}
    </span>
  );
}

const tones = {
  accent: "border-accent/40 bg-accent-soft text-accent",
  warm: "border-warm/40 bg-warm-soft text-warm",
  success: "border-success/40 bg-success/10 text-success",
  muted: "border-border bg-surface-2 text-fg-muted",
} as const;

export function Badge({
  children,
  tone = "muted",
  className,
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.7rem] leading-none font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
