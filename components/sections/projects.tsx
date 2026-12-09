import { getLocale, getTranslations } from "next-intl/server";
import { projectFilters, projects } from "@/content/projects";
import { loc } from "@/lib/utils";
import { Section, subHeadings } from "@/components/ui/section";
import { ProjectGrid } from "./project-grid";
import { GithubRepos } from "./github-repos";

export async function Projects({
  as,
  withRepos = true,
}: {
  as?: "h1" | "h2";
  withRepos?: boolean;
}) {
  const [t, locale] = await Promise.all([getTranslations("projects"), getLocale()]);
  const st = await getTranslations("sections.projects");
  const { H3 } = subHeadings(as);

  return (
    <Section id="projects" as={as} eyebrow={st("eyebrow")} title={st("title")}>
      <ProjectGrid
        projects={projects.map((p) => ({
          slug: p.slug,
          title: p.title,
          subtitle: loc(p.subtitle, locale),
          summary: loc(p.summary, locale),
          tags: p.tags,
          categories: p.categories,
          status: p.status,
          repo: p.repo,
          live: p.live,
        }))}
        filters={projectFilters.map((f) => ({ id: f.id, label: t(`filters.${f.id}`) }))}
        labels={{
          status: {
            research: t("status.research"),
            "in-progress": t("status.in-progress"),
            completed: t("status.completed"),
            live: t("status.live"),
          },
          code: t("code"),
          live: t("live"),
          details: t("details"),
          linksPending: t("linksPending"),
        }}
        filterLabel={t("filterLabel")}
        emptyLabel={t("noProjects")}
        headingAs={H3}
      />
      {withRepos && <GithubRepos headingAs={H3} />}
    </Section>
  );
}
