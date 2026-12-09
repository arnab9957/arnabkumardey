import type { Difficulty, LeetCodeStats } from "@/lib/leetcode";

const colors: Record<Difficulty, string> = {
  easy: "var(--success)",
  medium: "var(--warm)",
  hard: "#f43f5e",
};

/** Donut split by each difficulty's share of solved problems, with solved/total alongside. */
export function LeetCodeRings({
  stats,
  labels,
  solvedLabel,
}: {
  stats: LeetCodeStats;
  labels: Record<Difficulty, string>;
  solvedLabel: string;
}) {
  const diffs: Difficulty[] = ["easy", "medium", "hard"];
  const size = 136;
  const stroke = 11;
  const r = size / 2 - stroke / 2;
  const c = 2 * Math.PI * r;
  const total = Math.max(stats.solved.easy + stats.solved.medium + stats.solved.hard, 1);
  const gap = 4; // px of empty arc between segments

  let offset = 0;
  const segments = diffs.map((d) => {
    const len = (stats.solved[d] / total) * c;
    const seg = { d, len: Math.max(len - gap, 0), offset };
    offset += len;
    return seg;
  });

  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          aria-hidden
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="var(--surface-2)"
            strokeWidth={stroke}
          />
          {segments.map((s) => (
            <circle
              key={s.d}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={colors[s.d]}
              strokeWidth={stroke}
              strokeDasharray={`${s.len} ${c}`}
              strokeDashoffset={-s.offset}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-bold">{stats.solved.all}</span>
          <span className="text-fg-subtle text-[0.65rem] tracking-wide uppercase">
            {solvedLabel}
          </span>
        </div>
      </div>
      <dl className="grid min-w-40 flex-1 gap-3 text-sm">
        {diffs.map((d) => (
          <div key={d} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1">
            <dt className="text-fg-muted flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ background: colors[d] }}
                aria-hidden
              />
              {labels[d]}
            </dt>
            <dd className="text-fg font-mono">
              {stats.solved[d]}
              <span className="text-fg-subtle"> / {stats.totals[d]}</span>
            </dd>
            <dd className="bg-surface-2 col-span-2 h-1 overflow-hidden rounded-full" aria-hidden>
              <span
                className="block h-full rounded-full"
                style={{
                  width: `${(stats.solved[d] / Math.max(stats.totals[d], 1)) * 100}%`,
                  background: colors[d],
                }}
              />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
