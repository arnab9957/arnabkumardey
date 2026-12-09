import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { PageShell } from "@/components/layout/page-shell";
import { Education } from "@/components/sections/education";

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 10800;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale });
  return pageMetadata({
    locale,
    path: "/education",
    title: t("nav.education"),
    description: t("sections.education.title"),
  });
}

export default async function Page({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  return (
    <PageShell>
      <Education as="h1" />
    </PageShell>
  );
}
