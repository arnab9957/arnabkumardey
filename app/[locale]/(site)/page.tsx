import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale } from "@/i18n/routing";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { personJsonLd, websiteJsonLd } from "@/lib/person-jsonld";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Education } from "@/components/sections/education";
import { Achievements } from "@/components/sections/achievements";
import { Activity } from "@/components/sections/activity";
import { Profiles } from "@/components/sections/profiles";
import { BlogTeaser } from "@/components/sections/blog-teaser";
import { PublicationsTeaser } from "@/components/sections/publications-teaser";
import { FreelanceTeaser } from "@/components/sections/freelance";
import { Testimonials } from "@/components/sections/testimonials";
import { Hiring } from "@/components/sections/hiring";
import { Support } from "@/components/sections/support";
import { Contact } from "@/components/sections/contact";
import { siteConfig } from "@/siteConfig";

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 10800;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    path: "/",
    description: t("description"),
    image: `/api/og?title=${encodeURIComponent(t("title"))}`,
  });
}

export default async function HomePage({ params }: Props) {
  const locale = asLocale((await params).locale);
  setRequestLocale(locale);

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={personJsonLd()} />
      <Hero />
      {/* Below-the-fold sections skip rendering until near the viewport (see .cv-sections in globals.css). */}
      <div className="cv-sections">
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Achievements />
        <Activity />
        <Profiles />
        {siteConfig.features.blog && <BlogTeaser />}
        {siteConfig.features.publications && <PublicationsTeaser />}
        {siteConfig.features.freelance && <FreelanceTeaser />}
        <Testimonials />
        {siteConfig.features.hiring && <Hiring withForm={false} />}
        <Support />
        <Contact />
      </div>
    </>
  );
}
