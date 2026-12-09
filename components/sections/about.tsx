import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Languages, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { siteConfig } from "@/siteConfig";
import { getGithubProfile } from "@/lib/github";
import { getLeetCodeStats } from "@/lib/leetcode";
import { loc } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { NowStrip } from "./now-strip";

export async function About({ as }: { as?: "h1" | "h2" }) {
  const [t, locale, gh, lc] = await Promise.all([
    getTranslations(),
    getLocale(),
    getGithubProfile(),
    getLeetCodeStats(),
  ]);

  const stats = [
    { label: t("about.stats.projects"), value: projects.length },
    { label: t("about.stats.leetcode"), value: lc.data.solved.all },
    { label: t("about.stats.repos"), value: gh.data.publicRepos },
  ];

  return (
    <Section
      id="about"
      as={as}
      eyebrow={t("sections.about.eyebrow")}
      title={t("sections.about.title")}
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="space-y-5">
          <div className="gradient-border gradient-border-animated relative aspect-[4/5] w-full max-w-xs overflow-hidden p-1.5">
            {siteConfig.profileImage ? (
              <Image
                src={siteConfig.profileImage}
                alt={t("about.photoAlt")}
                fill
                // On the standalone /about page the photo is the largest thing above the fold.
                priority={as === "h1"}
                sizes="(min-width: 1024px) 20rem, 80vw"
                className="rounded-[10px] object-cover"
              />
            ) : (
              // Fallback when siteConfig.profileImage is empty
              <div className="bg-surface-2 flex h-full items-center justify-center rounded-[10px]">
                <span className="font-display text-gradient text-7xl font-bold">AKD</span>
              </div>
            )}
          </div>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="sr-only">{t("about.location")}</dt>
              <dd className="text-fg-muted flex items-start gap-3">
                <MapPin className="text-accent mt-0.5 size-4 shrink-0" aria-hidden />
                {profile.location}
              </dd>
            </div>
            <div>
              <dt className="sr-only">{t("about.languages")}</dt>
              <dd className="text-fg-muted flex items-start gap-3">
                <Languages className="text-accent mt-0.5 size-4 shrink-0" aria-hidden />
                {profile.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
              </dd>
            </div>
          </dl>
        </Reveal>

        <div className="space-y-10">
          <RevealGroup className="text-fg-muted space-y-5 text-lg">
            {profile.story.map((p, i) => (
              <RevealItem key={i}>
                <p className={i === 0 ? "text-fg" : undefined}>{loc(p, locale)}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <RevealGroup as="ul" className="grid grid-cols-3 gap-3 sm:gap-4">
            {stats.map((s) => (
              <RevealItem
                as="li"
                key={s.label}
                className="border-border bg-surface/70 rounded-2xl border p-4 sm:p-5"
              >
                <p className="font-display text-fg text-3xl font-bold sm:text-4xl">
                  <CountUp value={s.value} locale={locale === "en" ? "en-IN" : `${locale}-IN`} />
                </p>
                <p className="text-fg-muted mt-1 text-xs sm:text-sm">{s.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
      <Reveal className="mt-12">
        <NowStrip label={t("about.now")} items={profile.now} />
      </Reveal>
    </Section>
  );
}
