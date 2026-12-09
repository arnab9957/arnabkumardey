import { getLocale, getTranslations } from "next-intl/server";
import { GitFork, Star } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { getGithubRepos } from "@/lib/github";
import { siteConfig } from "@/siteConfig";
import { formatDate } from "@/lib/utils";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export async function GithubRepos({ headingAs: H = "h3" }: { headingAs?: "h2" | "h3" }) {
  const [t, locale, repos] = await Promise.all([
    getTranslations("projects"),
    getLocale(),
    getGithubRepos(6),
  ]);
  if (repos.data.length === 0) return null;

  return (
    <div className="mt-16 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <H className="flex items-center gap-2 text-xl font-semibold">
            <SiGithub className="size-5" aria-hidden /> {t("githubTitle")}
          </H>
          <p className="text-fg-muted text-sm">{t("githubSubtitle")}</p>
        </div>
        <Button asChild variant="ghost" size="sm">
          <a
            href={`${siteConfig.socials.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
          >
            {t("viewAllRepos")} →
          </a>
        </Button>
      </div>
      <RevealGroup as="ul" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {repos.data.map((r) => (
          <RevealItem as="li" key={r.name} className="min-w-0">
            <a
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="border-border bg-surface/70 hover:border-accent/60 flex h-full flex-col gap-3 rounded-[14px] border p-4 transition-colors"
            >
              <span className="text-fg truncate font-mono text-sm">{r.name}</span>
              <span className="text-fg-muted line-clamp-2 flex-1 text-sm">
                {r.description ?? "—"}
              </span>
              <span className="text-fg-subtle flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                {r.language && <span>{r.language}</span>}
                <span className="inline-flex items-center gap-1">
                  <Star className="size-3.5" aria-hidden /> {r.stars}{" "}
                  <span className="sr-only">{t("stars")}</span>
                </span>
                {r.forks > 0 && (
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="size-3.5" aria-hidden /> {r.forks}
                  </span>
                )}
                <span>
                  {t("updated")} {formatDate(r.updatedAt.slice(0, 10), locale, { day: true })}
                </span>
              </span>
            </a>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
