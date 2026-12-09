import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, Award } from "lucide-react";
import { visibleAchievements } from "@/content/achievements";
import { formatDate, loc } from "@/lib/utils";
import { Section, subHeadings } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

export async function Achievements({ as }: { as?: "h1" | "h2" }) {
  const { H3 } = subHeadings(as);
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);
  if (visibleAchievements.length === 0) return null;

  return (
    <Section
      id="achievements"
      as={as}
      eyebrow={t("sections.achievements.eyebrow")}
      title={t("sections.achievements.title")}
    >
      <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visibleAchievements.map((a) => (
          <RevealItem
            as="li"
            key={a.id}
            className="gradient-border gradient-border-hover flex flex-col gap-3 p-5"
          >
            {a.image ? (
              <Image
                src={a.image}
                alt=""
                width={320}
                height={180}
                className="rounded-lg object-cover"
              />
            ) : (
              <span className="bg-warm-soft text-warm inline-flex size-10 items-center justify-center rounded-xl">
                <Award className="size-5" aria-hidden />
              </span>
            )}
            <H3 className="text-lg font-semibold">{loc(a.title, locale)}</H3>
            <p className="text-accent text-sm">
              {a.org}
              {a.date && <span className="text-fg-subtle"> · {formatDate(a.date, locale)}</span>}
            </p>
            <p className="text-fg-muted flex-1 text-sm">{loc(a.description, locale)}</p>
            {a.link && (
              <a
                href={a.link}
                target="_blank"
                rel="noreferrer"
                className="text-accent inline-flex min-h-11 items-center gap-1 text-sm hover:underline"
              >
                {t("common.readMore")} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            )}
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
