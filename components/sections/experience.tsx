import { getLocale, getTranslations } from "next-intl/server";
import { experience } from "@/content/experience";
import { formatDate, loc } from "@/lib/utils";
import { Section, subHeadings } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/chip";
import { TimelineTrack } from "./timeline-track";

export async function Experience({ as }: { as?: "h1" | "h2" }) {
  const { H3 } = subHeadings(as);
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  return (
    <Section
      id="experience"
      as={as}
      eyebrow={t("sections.experience.eyebrow")}
      title={t("sections.experience.title")}
    >
      <TimelineTrack>
        <ol className="space-y-10">
          {experience.map((job, i) => {
            const start = formatDate(job.start, locale, { day: true });
            const end = job.end ? formatDate(job.end, locale) : t("experience.present");
            return (
              <li key={job.id} className="relative pl-10 sm:pl-14">
                <span
                  aria-hidden
                  className="border-border bg-bg absolute top-1.5 left-0 flex size-6 items-center justify-center rounded-full border sm:size-8"
                >
                  <span
                    className={
                      i === 0
                        ? "animate-pulse-dot bg-accent size-2.5 rounded-full"
                        : "bg-fg-subtle size-2 rounded-full"
                    }
                  />
                </span>
                <Reveal as="article" className="gradient-border gradient-border-hover p-5 sm:p-7">
                  <header className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                    <div>
                      <H3 className="text-lg font-semibold sm:text-xl">{loc(job.role, locale)}</H3>
                      <p className="text-accent">{job.org}</p>
                    </div>
                    <div className="text-fg-muted shrink-0 text-sm md:text-right">
                      <p className="font-mono">
                        <time dateTime={job.start}>{start}</time> –{" "}
                        {job.end ? <time dateTime={job.end}>{end}</time> : end}
                      </p>
                      <p className="text-fg-subtle">
                        {[job.mode, job.location].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                  </header>
                  <ul className="text-fg-muted mt-4 space-y-2">
                    {job.points.map((p, j) => (
                      <li key={j} className="flex gap-3">
                        <span
                          aria-hidden
                          className="bg-accent/70 mt-2.5 size-1.5 shrink-0 rounded-full"
                        />
                        <span>{loc(p, locale)}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
                    {job.tags.map((tag) => (
                      <li key={tag}>
                        <Chip>{tag}</Chip>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </TimelineTrack>
    </Section>
  );
}
