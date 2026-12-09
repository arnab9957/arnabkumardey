import { Sparkle } from "lucide-react";

/** Infinite marquee of current focus areas. Duplicated once for a seamless loop; pauses on hover. */
export function NowStrip({ label, items }: { label: string; items: readonly string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li
          key={item}
          className="font-display text-fg flex items-center gap-6 text-lg whitespace-nowrap sm:text-xl"
        >
          {item}
          <Sparkle className="text-warm size-4" aria-hidden />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="border-border bg-surface/70 flex items-stretch overflow-hidden rounded-2xl border">
      <span className="border-border bg-surface text-accent z-10 flex shrink-0 items-center gap-2 border-r px-4 font-mono text-xs tracking-widest uppercase">
        <span className="animate-pulse-dot bg-success size-2 rounded-full" aria-hidden />
        {label}
      </span>
      <div className="relative flex min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] py-3.5">
        <div className="animate-marquee flex w-max hover:[animation-play-state:paused] motion-reduce:animate-none">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
