import { cn } from "@/lib/utils";

/**
 * Scroll reveals without per-element JS: elements carry `data-reveal`, and a single
 * <RevealObserver /> (in the layout) flips `data-revealed` when they enter the viewport.
 * CSS in globals.css does the fade-and-rise; reduced motion and no-JS show content immediately.
 * An inline script in the locale layout reveals blocks already in the first viewport before
 * hydration (so they never delay LCP); hence suppressHydrationWarning for that attribute.
 */
type Tag = "div" | "li" | "article" | "ul" | "ol";

export function Reveal({
  children,
  className,
  as: Comp = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
}) {
  return (
    <Comp data-reveal="" className={className} suppressHydrationWarning>
      {children}
    </Comp>
  );
}

/** Children marked with <RevealItem> animate in sequence (stagger via nth-child in CSS). */
export function RevealGroup({
  children,
  className,
  as: Comp = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
  stagger?: number;
}) {
  return (
    <Comp data-reveal-group="" className={cn(className)}>
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as: Comp = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
}) {
  return (
    <Comp data-reveal="" className={className} suppressHydrationWarning>
      {children}
    </Comp>
  );
}
