import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { requireFeature } from "@/lib/nav";
import { pageMetadata } from "@/lib/seo";
import { PageShell } from "@/components/layout/page-shell";
import { FreelancePageContent } from "@/components/sections/freelance";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale });
  return pageMetadata({
    locale,
    path: "/freelance",
    title: t("nav.freelance"),
    description: t("freelance.intro"),
  });
}

export default async function FreelancePage({ params }: Props) {
  requireFeature("freelance");
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  return (
    <PageShell>
      <FreelancePageContent />
    </PageShell>
  );
}
