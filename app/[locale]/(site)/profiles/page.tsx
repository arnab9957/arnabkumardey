import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { PageShell } from "@/components/layout/page-shell";
import { Profiles } from "@/components/sections/profiles";

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 10800;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale });
  return pageMetadata({
    locale,
    path: "/profiles",
    title: t("nav.profiles"),
    description: t("sections.profiles.title"),
  });
}

export default async function Page({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);
  return (
    <PageShell>
      <Profiles as="h1" />
    </PageShell>
  );
}
