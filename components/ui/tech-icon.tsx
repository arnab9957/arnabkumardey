import { ICONS } from "@/lib/icon-names.mjs";
import { cn } from "@/lib/utils";

/** References a symbol in /public/icons.svg (built by scripts/build-icons.mjs). */
export function TechIcon({ name, className }: { name?: string; className?: string }) {
  const id = name && name in ICONS ? name : "code";
  return (
    <svg aria-hidden className={cn("shrink-0", className)} width="1em" height="1em">
      <use href={`/icons.svg#${id}`} />
    </svg>
  );
}
