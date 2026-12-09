import type { ContributionCalendar } from "@/lib/github";
import { cn } from "@/lib/utils";

// Fill colours per level (0 = empty). Classes keep it theme-aware.
const levelClass = [
  "fill-surface-2",
  "fill-accent/25",
  "fill-accent/45",
  "fill-accent/70",
  "fill-accent",
];
const swatch = ["bg-surface-2", "bg-accent/25", "bg-accent/45", "bg-accent/70", "bg-accent"];

/** Bucket counts into 5 levels relative to the busiest day (GitHub-style). */
function level(count: number, max: number) {
  if (count === 0 || max === 0) return 0;
  return Math.min(4, Math.ceil((count / max) * 4));
}

const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;
const TOP = 16; // room for month labels

/** One compact SVG (not hundreds of elements with titles) so the page stays light. */
export function ContributionHeatmap({
  calendar,
  label,
  lessLabel,
  moreLabel,
  locale,
}: {
  calendar: ContributionCalendar;
  label: string;
  lessLabel: string;
  moreLabel: string;
  locale: string;
}) {
  const days = calendar.weeks.flat();
  // Cap the scale at the 95th percentile so one huge day doesn't wash out the rest.
  const sorted = days
    .map((d) => d.count)
    .filter(Boolean)
    .sort((a, b) => a - b);
  const max = sorted[Math.floor(sorted.length * 0.95)] ?? sorted.at(-1) ?? 0;
  const monthFmt = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const width = calendar.weeks.length * STEP - GAP;
  const height = TOP + 7 * STEP - GAP;
  const paths = ["", "", "", "", ""];
  calendar.weeks.forEach((week, i) =>
    week.forEach((d) => {
      const x = i * STEP;
      const y = TOP + new Date(d.date).getUTCDay() * STEP;
      paths[level(d.count, max)] += `M${x} ${y}h${CELL}v${CELL}h-${CELL}z`;
    }),
  );

  return (
    <figure className="space-y-3">
      {/* Fluid on wide screens; scrolls horizontally below ~680px */}
      <div className="-mx-1 overflow-x-auto px-1 pb-2">
        <svg
          role="img"
          aria-label={label}
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto w-full min-w-[680px]"
        >
          {calendar.weeks.map((week, i) => {
            const first = week[0];
            const prev = calendar.weeks[i - 1]?.[0];
            const show =
              first &&
              i < calendar.weeks.length - 2 &&
              (!prev || first.date.slice(5, 7) !== prev.date.slice(5, 7));
            return show ? (
              <text key={`m${i}`} x={i * STEP} y={10} className="fill-fg-subtle text-[9px]">
                {monthFmt.format(new Date(first.date))}
              </text>
            ) : null;
          })}
          {/* One path per level: far fewer DOM nodes than a rect per day. */}
          {paths.map((d, lvl) => (d ? <path key={lvl} d={d} className={levelClass[lvl]} /> : null))}
        </svg>
      </div>
      <figcaption
        className="text-fg-subtle flex items-center justify-end gap-1.5 text-xs"
        aria-hidden
      >
        {lessLabel}
        {swatch.map((c) => (
          <span key={c} className={cn("size-[11px] rounded-[3px]", c)} />
        ))}
        {moreLabel}
      </figcaption>
    </figure>
  );
}
