import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { codingProfiles } from "@/content/profiles";
import { siteConfig } from "@/siteConfig";
import { getGithubProfile } from "@/lib/github";
import { getLeetCodeStats } from "@/lib/leetcode";
import { socialMeta } from "@/components/ui/brand-icons";
import { Section } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export async function Profiles({ as }: { as?: "h1" | "h2" }) {
  const [t, gh, lc] = await Promise.all([
    getTranslations(),
    getGithubProfile(),
    getLeetCodeStats(),
  ]);

  const liveStat: Partial<Record<string, string>> = {
    github: `${gh.data.publicRepos} ${t("profiles.repos")} · ${gh.data.followers} ${t("profiles.followers")}`,
    leetcode: `${lc.data.solved.all} ${t("profiles.solved")}`,
  };

  return (
    <Section
      id="profiles"
      as={as}
      eyebrow={t("sections.profiles.eyebrow")}
      title={t("sections.profiles.title")}
    >
      <RevealGroup as="ul" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {codingProfiles.map((p) => {
          const href = siteConfig.socials[p.id];
          const Icon = socialMeta[p.id].icon;
          const stat = liveStat[p.id] ?? p.stat;
          const body = (
            <>
              <span className="flex items-center justify-between">
                <Icon className="text-fg size-6" aria-hidden />
                {href && (
                  <ArrowUpRight
                    className="text-fg-subtle group-hover:text-accent size-4 transition-colors"
                    aria-hidden
                  />
                )}
              </span>
              <span className="mt-4 block font-semibold">{p.name}</span>
              <span className="text-fg-subtle block truncate font-mono text-xs">
                {href ? p.handle : t("profiles.comingSoon")}
              </span>
              {stat && <span className="text-accent mt-3 block text-sm">{stat}</span>}
            </>
          );
          return (
            <RevealItem as="li" key={p.id}>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group gradient-border gradient-border-hover block h-full p-5"
                  title={t("profiles.visit")}
                >
                  {body}
                </a>
              ) : (
                <div
                  className={cn(
                    "border-border h-full rounded-[14px] border border-dashed p-5 opacity-70",
                  )}
                >
                  {body}
                </div>
              )}
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
