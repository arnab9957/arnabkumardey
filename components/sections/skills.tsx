import { getLocale, getTranslations } from "next-intl/server";
import { skillGroups } from "@/content/skills";
import type { SkillLevel } from "@/content/types";
import { cn, loc } from "@/lib/utils";
import { Section, subHeadings } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { TechIcon } from "@/components/ui/tech-icon";

const levelDot: Record<SkillLevel, string> = {
  using: "bg-accent",
  exploring: "bg-warm",
  learning: "bg-transparent ring-1 ring-inset ring-fg-muted",
};

// Bento spans: bigger cards for the larger groups.
const spans: Record<string, string> = {
  "ai-eng": "lg:col-span-2",
  "llm-eval": "lg:col-span-2",
  data: "lg:col-span-2",
  ops: "lg:col-span-2",
};

export async function Skills({ as }: { as?: "h1" | "h2" }) {
  const { H3 } = subHeadings(as);
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  const levels: SkillLevel[] = ["using", "exploring", "learning"];

  const legend = (
    <div
      className="text-fg-muted flex flex-wrap gap-x-5 gap-y-2 text-xs"
      aria-label={t("skills.legend")}
    >
      {levels.map((l) => (
        <span key={l} className="inline-flex items-center gap-2" title={t(`skills.levelHint.${l}`)}>
          <span className={cn("size-2.5 rounded-full", levelDot[l])} aria-hidden />
          {t(`skills.levels.${l}`)}
        </span>
      ))}
    </div>
  );

  return (
    <Section
      id="skills"
      as={as}
      eyebrow={t("sections.skills.eyebrow")}
      title={t("sections.skills.title")}
      action={legend}
    >
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <RevealItem
            as="article"
            key={group.id}
            className={cn(
              "gradient-border gradient-border-hover flex flex-col gap-5 p-5 sm:p-6",
              spans[group.id],
            )}
          >
            <header className="flex items-center gap-3">
              <span className="bg-accent-soft text-accent inline-flex size-10 items-center justify-center rounded-xl">
                <TechIcon name={group.icon} className="size-5" />
              </span>
              <H3 className="text-lg font-semibold">{loc(group.title, locale)}</H3>
            </header>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <li
                  key={s.name}
                  className="border-border bg-surface-2/50 text-fg-muted hover:border-accent/50 hover:text-fg inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-sm transition-colors"
                >
                  <TechIcon name={s.icon} className="size-3.5 shrink-0" />
                  {s.name}
                  <span
                    className={cn("size-1.5 shrink-0 rounded-full", levelDot[s.level])}
                    aria-hidden
                  />
                  <span className="sr-only">({t(`skills.levels.${s.level}`)})</span>
                </li>
              ))}
            </ul>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
