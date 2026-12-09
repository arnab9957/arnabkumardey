import { getLocale, getTranslations } from "next-intl/server";
import { BookOpen, GraduationCap, Lightbulb } from "lucide-react";
import { education, learning } from "@/content/education";
import { roadmap } from "@/content/roadmap";
import { loc } from "@/lib/utils";
import { Section, subHeadings } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Badge, Chip } from "@/components/ui/chip";
import { TimelineTrack } from "./timeline-track";

export async function Education({ as }: { as?: "h1" | "h2" }) {
  const { H3, H4 } = subHeadings(as);
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  return (
    <Section
      id="education"
      as={as}
      eyebrow={t("sections.education.eyebrow")}
      title={t("sections.education.title")}
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-10">
          <TimelineTrack>
            <ol className="space-y-6">
              {education.map((e) => (
                <li key={e.id} className="relative pl-10 sm:pl-14">
                  <span
                    aria-hidden
                    className="border-border bg-bg text-accent absolute top-1 left-0 flex size-6 items-center justify-center rounded-full border sm:size-8"
                  >
                    <GraduationCap className="size-3.5 sm:size-4" />
                  </span>
                  <Reveal
                    as="article"
                    className="border-border bg-surface/70 rounded-[14px] border p-5"
                  >
                    <H3 className="text-lg font-semibold">{loc(e.degree, locale)}</H3>
                    <p className="text-accent">
                    {e.institution}
                    {e.shortName && ` (${e.shortName})`}
                  </p>
                    <p className="text-fg-muted mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm">
                      <span>{e.period}</span>
                      <span className="text-fg">{e.grade}</span>
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </TimelineTrack>

          <div className="space-y-4">
            <H3 className="text-fg-subtle flex items-center gap-2 font-mono text-xs tracking-widest uppercase">
              <BookOpen className="size-4" aria-hidden /> {t("education.learningTitle")}
            </H3>
            {learning.map((l) => (
              <Reveal
                key={l.id}
                as="article"
                className="border-border bg-surface/70 rounded-[14px] border p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <H4 className="font-semibold">
                    {l.title} <span className="text-fg-muted font-normal">· {l.provider}</span>
                  </H4>
                  <Badge tone="accent">{t("education.learningBadge")}</Badge>
                </div>
                <p className="text-fg-muted mt-2 text-sm">{loc(l.description, locale)}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {l.topics.map((topic) => (
                    <li key={topic}>
                      <Chip>{topic}</Chip>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <H3 className="flex items-center gap-2 text-xl font-semibold">
            <Lightbulb className="text-warm size-5" aria-hidden /> {t("education.roadmapTitle")}
          </H3>
          <p className="text-fg-muted text-sm">{t("education.roadmapNote")}</p>
          <RevealGroup as="ul" className="space-y-3">
            {roadmap.map((r) => (
              <RevealItem
                as="li"
                key={r.id}
                className="border-border-strong bg-surface/40 rounded-[14px] border border-dashed p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <H4 className="font-semibold">{loc(r.title, locale)}</H4>
                  <Badge tone="warm">{t("education.ideaBadge")}</Badge>
                </div>
                <p className="text-fg-muted mt-2 text-sm">{loc(r.description, locale)}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {r.tags.map((tag) => (
                    <li key={tag}>
                      <Chip>{tag}</Chip>
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </Section>
  );
}
