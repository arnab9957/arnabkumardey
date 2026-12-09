import { getTranslations } from "next-intl/server";
import { getPublications } from "@/lib/mdx";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { PublicationCard } from "@/components/publications/publication-card";

export async function PublicationsTeaser() {
  const t = await getTranslations();
  const pubs = getPublications();
  if (pubs.length === 0) return null;
  return (
    <Section
      id="publications"
      eyebrow={t("sections.publications.eyebrow")}
      title={t("sections.publications.title")}
      action={
        <Button asChild variant="outline" size="sm">
          <Link href="/publications">{t("common.viewAll")} →</Link>
        </Button>
      }
    >
      <div className="space-y-4">
        {pubs.slice(0, 2).map((p) => (
          <Reveal key={p.slug}>
            <PublicationCard pub={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
