import { getLocale, getTranslations } from "next-intl/server";
import {
  ArrowUpRight,
  GitCommitHorizontal,
  GitFork,
  GitPullRequest,
  Plus,
  Star,
  Tag,
  TriangleAlert,
  Users,
} from "lucide-react";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { getContributionCalendar, getGithubEvents } from "@/lib/github";
import { getLeetCodeStats } from "@/lib/leetcode";
import { visibleTeachingActivity } from "@/content/activity";
import { linkedinPosts } from "@/content/linkedin-posts";
import { siteConfig } from "@/siteConfig";
import { formatDate, formatNumber, loc } from "@/lib/utils";
import { Section, subHeadings } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ContributionHeatmap } from "./contribution-heatmap";
import { LeetCodeRings } from "./leetcode-rings";
import { LinkedInEmbed } from "./linkedin-embed";

const eventIcon: Record<string, typeof Star> = {
  PushEvent: GitCommitHorizontal,
  PullRequestEvent: GitPullRequest,
  CreateEvent: Plus,
  ForkEvent: GitFork,
  ReleaseEvent: Tag,
  IssuesEvent: TriangleAlert,
};

const intl = (locale: string) => `${locale}-IN`;

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`border-border bg-surface/70 rounded-[14px] border p-5 sm:p-6 ${className}`}>
      {children}
    </div>
  );
}

function CardTitle({
  icon,
  children,
  href,
  as: H = "h3",
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  href?: string;
  as?: "h2" | "h3";
}) {
  return (
    <H className="mb-5 flex items-center justify-between gap-3 text-lg font-semibold">
      <span className="flex items-center gap-2">
        {icon}
        {children}
      </span>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${String(children)} profile`}
          className="text-fg-muted hover:text-accent inline-flex size-11 items-center justify-center rounded-full"
        >
          <ArrowUpRight className="size-4" />
        </a>
      )}
    </H>
  );
}

export async function Activity({ as }: { as?: "h1" | "h2" }) {
  const [t, locale, calendar, events, lc] = await Promise.all([
    getTranslations(),
    getLocale(),
    getContributionCalendar(),
    getGithubEvents(7),
    getLeetCodeStats(),
  ]);
  const { H3, H4 } = subHeadings(as);
  const ta = (k: Parameters<typeof t>[0]) => t(k);

  const eventLabel = (type: string) =>
    type in eventIcon
      ? ta(`activity.events.${type}` as Parameters<typeof t>[0])
      : t("activity.events.other");

  return (
    <Section
      id="activity"
      as={as}
      eyebrow={t("sections.activity.eyebrow")}
      title={t("sections.activity.title")}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* GitHub heatmap */}
        <Reveal className="lg:col-span-2">
          <Card>
            <CardTitle
              as={H3}
              icon={<SiGithub className="size-5" aria-hidden />}
              href={siteConfig.socials.github}
            >
              {t("activity.github")}
            </CardTitle>
            <p className="text-fg-muted mb-4 text-sm">
              {t("activity.contributions", { count: formatNumber(calendar.data.total, locale) })}
              {!calendar.live && (
                <span className="text-fg-subtle ml-2">· {t("activity.staticData")}</span>
              )}
            </p>
            <ContributionHeatmap
              calendar={calendar.data}
              label={t("activity.contributions", { count: calendar.data.total })}
              lessLabel={t("activity.less")}
              moreLabel={t("activity.more")}
              locale={intl(locale)}
            />
          </Card>
        </Reveal>

        {/* LeetCode */}
        <Reveal>
          <Card className="h-full">
            <CardTitle
              as={H3}
              icon={<SiLeetcode className="text-warm size-5" aria-hidden />}
              href={siteConfig.socials.leetcode}
            >
              {t("activity.leetcode")}
            </CardTitle>
            <LeetCodeRings
              stats={lc.data}
              solvedLabel={t("activity.solved")}
              labels={{
                easy: t("activity.easy"),
                medium: t("activity.medium"),
                hard: t("activity.hard"),
              }}
            />
            {lc.data.ranking && (
              <p className="text-fg-muted mt-5 text-sm">
                {t("activity.ranking")}:{" "}
                <span className="text-fg font-mono">#{formatNumber(lc.data.ranking, locale)}</span>
                {lc.data.contest && (
                  <span className="ml-3">
                    · Contest <span className="text-fg font-mono">{lc.data.contest.rating}</span>
                  </span>
                )}
              </p>
            )}
            {lc.data.recent.length > 0 && (
              <>
                <H4 className="text-fg-subtle mt-6 mb-2 font-mono text-xs tracking-widest uppercase">
                  {t("activity.recentSubmissions")}
                </H4>
                <ul className="space-y-1">
                  {lc.data.recent.slice(0, 5).map((s) => (
                    <li key={`${s.slug}-${s.timestamp}`}>
                      <a
                        href={`https://leetcode.com/problems/${s.slug}/`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-fg-muted hover:bg-surface-2 hover:text-fg flex min-h-10 items-center justify-between gap-3 rounded-lg px-2 text-sm transition-colors"
                      >
                        <span className="truncate">{s.title}</span>
                        <span className="text-fg-subtle shrink-0 font-mono text-xs">
                          {formatDate(
                            new Date(s.timestamp * 1000).toISOString().slice(0, 10),
                            locale,
                            { day: true },
                          )}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {!lc.live && <p className="text-fg-subtle mt-4 text-xs">{t("activity.staticData")}</p>}
          </Card>
        </Reveal>

        {/* GitHub events */}
        <Reveal>
          <Card className="h-full">
            <CardTitle
              as={H3}
              icon={<GitCommitHorizontal className="text-accent size-5" aria-hidden />}
            >
              {t("activity.recentEvents")}
            </CardTitle>
            <ol className="space-y-1">
              {events.data.map((e) => {
                const Icon = eventIcon[e.type] ?? Star;
                return (
                  <li key={e.id}>
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:bg-surface-2 flex min-h-11 items-start gap-3 rounded-lg p-2 text-sm transition-colors"
                    >
                      <Icon className="text-accent mt-0.5 size-4 shrink-0" aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span className="text-fg-muted">{eventLabel(e.type)} </span>
                        <span className="text-fg font-mono break-all">{e.repo}</span>
                        {e.detail && (
                          <span className="text-fg-subtle block truncate text-xs">{e.detail}</span>
                        )}
                      </span>
                      <time
                        dateTime={e.createdAt}
                        className="text-fg-subtle shrink-0 font-mono text-xs"
                      >
                        {formatDate(e.createdAt.slice(0, 10), locale, { day: true })}
                      </time>
                    </a>
                  </li>
                );
              })}
            </ol>
            {!events.live && (
              <p className="text-fg-subtle mt-4 text-xs">{t("activity.staticData")}</p>
            )}
          </Card>
        </Reveal>

        {/* Teaching & mentoring */}
        <Reveal className="lg:col-span-2">
          <Card>
            <CardTitle as={H3} icon={<Users className="text-warm size-5" aria-hidden />}>
              {t("activity.teaching")}
            </CardTitle>
            <RevealGroup as="ul" className="grid gap-3 md:grid-cols-2">
              {visibleTeachingActivity.map((a) => (
                <RevealItem
                  as="li"
                  key={a.id}
                  className="border-border bg-bg/40 rounded-xl border p-4"
                >
                  <p className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-medium">{loc(a.title, locale)}</span>
                    <span className="text-fg-subtle font-mono text-xs">{a.date}</span>
                  </p>
                  <p className="text-fg-muted mt-1.5 text-sm">{loc(a.description, locale)}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Card>
        </Reveal>

        {/* LinkedIn */}
        <Reveal className="lg:col-span-2">
          <Card>
            <CardTitle
              as={H3}
              icon={<FaLinkedin className="size-5 text-[#0a66c2]" aria-hidden />}
              href={siteConfig.socials.linkedin}
            >
              {t("activity.linkedin")}
            </CardTitle>
            {linkedinPosts.length === 0 ? (
              <p className="text-fg-muted text-sm">
                {t("activity.linkedinEmpty")}{" "}
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent inline-flex min-h-11 items-center hover:underline"
                >
                  {t("activity.viewOnLinkedIn")} →
                </a>
              </p>
            ) : (
              <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {linkedinPosts.map((post) => (
                  <li key={post.embedUrn} className="space-y-3">
                    <LinkedInEmbed urn={post.embedUrn} title={post.excerpt} />
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <time dateTime={post.date} className="text-fg-subtle font-mono text-xs">
                        {formatDate(post.date, locale, { day: true })}
                      </time>
                      <a
                        href={post.postUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent inline-flex min-h-11 items-center hover:underline"
                      >
                        {t("activity.viewOnLinkedIn")} →
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
