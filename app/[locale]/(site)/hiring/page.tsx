import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { requireFeature } from "@/lib/nav";
import { pageMetadata } from "@/lib/seo";
import { PageShell } from "@/components/layout/page-shell";
import { Hiring } from "@/components/sections/hiring";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale });
  return pageMetadata({
    locale,
    path: "/hiring",
    title: t("nav.hiring"),
    description: t("hiring.intro"),
  });
}

export default async function HiringPage({ params }: Props) {
  requireFeature("hiring");
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  return (
    <PageShell>
      <Hiring as="h1" />
    </PageShell>
  );
}
