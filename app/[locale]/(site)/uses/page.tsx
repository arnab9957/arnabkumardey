import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { uses } from "@/content/uses";
import { PageShell } from "@/components/layout/page-shell";
import { Section } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale });
  return pageMetadata({
    locale,
    path: "/uses",
    title: t("uses.title"),
    description: t("uses.intro"),
  });
}

export default async function UsesPage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("uses");
  const groups = uses.filter((g) => g.items.some((i) => !i.name.startsWith("TODO")));

  return (
    <PageShell>
      <Section id="uses" as="h1" eyebrow="/uses" title={t("title")} intro={<p>{t("intro")}</p>}>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <RevealItem
              key={g.group}
              className="border-border bg-surface/70 rounded-[14px] border p-5"
            >
              <h2 className="text-accent mb-3 font-mono text-xs tracking-widest uppercase">
                {g.group}
              </h2>
              <ul className="space-y-2">
                {g.items
                  .filter((i) => !i.name.startsWith("TODO"))
                  .map((i) => (
                    <li key={i.name} className="flex justify-between gap-3">
                      <span>{i.name}</span>
                      {i.note && <span className="text-fg-subtle text-sm">{i.note}</span>}
                    </li>
                  ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </PageShell>
  );
}
