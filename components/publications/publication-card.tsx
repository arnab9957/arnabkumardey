import { getTranslations } from "next-intl/server";
import { ExternalLink, FileText } from "lucide-react";
import { SiArxiv, SiGithub } from "react-icons/si";
import type { Publication } from "@/lib/mdx";
import { siteConfig } from "@/siteConfig";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { MdxContent } from "@/components/blog/mdx-content";
import { CopyButton } from "./copy-bibtex";

const tone = {
  published: "success",
  "under-review": "accent",
  preprint: "accent",
  "in-progress": "warm",
} as const;

export async function PublicationCard({
  pub,
  headingLevel = 3,
}: {
  pub: Publication;
  headingLevel?: 2 | 3;
}) {
  const t = await getTranslations("publications");
  const H = headingLevel === 2 ? "h2" : "h3";
  const links = [
    pub.pdf && { href: pub.pdf, label: t("pdf"), icon: <FileText /> },
    pub.doi && { href: `https://doi.org/${pub.doi}`, label: t("doi"), icon: <ExternalLink /> },
    pub.arxiv && {
      href: `https://arxiv.org/abs/${pub.arxiv}`,
      label: t("arxiv"),
      icon: <SiArxiv />,
    },
    pub.code && { href: pub.code, label: t("code"), icon: <SiGithub /> },
  ].filter((l): l is { href: string; label: string; icon: React.ReactElement } => Boolean(l));

  return (
    <article id={pub.slug} className="gradient-border space-y-4 p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={tone[pub.status]}>{t(`status.${pub.status}`)}</Badge>
        <span className="text-fg-subtle font-mono text-xs">
          {pub.venue} · {pub.year}
        </span>
      </div>
      <H className="text-xl font-semibold sm:text-2xl">{pub.title}</H>
      <p className="text-fg-muted text-sm">
        {pub.authors.map((a, i) => (
          <span key={a}>
            {i > 0 && ", "}
            {a === siteConfig.name ? <strong className="text-fg">{a}</strong> : a}
          </span>
        ))}
      </p>
      {pub.abstract && (
        <div>
          <p className="text-fg-subtle mb-1 font-mono text-xs tracking-widest uppercase">
            {t("abstract")}
          </p>
          <p className="text-fg-muted">{pub.abstract}</p>
        </div>
      )}
      {pub.content && <MdxContent source={pub.content} />}
      <div className="flex flex-wrap gap-2 pt-1">
        {links.map((l) => (
          <Button key={l.label} asChild size="sm" variant="outline">
            <a href={l.href} target="_blank" rel="noreferrer">
              {l.icon} {l.label}
            </a>
          </Button>
        ))}
        {pub.bibtex && (
          <CopyButton
            text={pub.bibtex}
            label={t("copyBibtex")}
            copiedLabel={t("copied")}
            variant="ghost"
          />
        )}
      </div>
    </article>
  );
}
