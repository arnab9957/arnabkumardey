import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { siteConfig } from "@/siteConfig";

export function personJsonLd() {
  const current = experience.find((e) => e.end === null);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteConfig.url,
    jobTitle: profile.headline,
    description: profile.summary.en,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Alipurduar",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    knowsLanguage: profile.languages.map((l) => l.name),
    ...(current ? { worksFor: { "@type": "Organization", name: current.org } } : {}),
    alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
    sameAs: [
      siteConfig.socials.github,
      siteConfig.socials.linkedin,
      siteConfig.socials.leetcode,
      siteConfig.socials.neetcode,
      siteConfig.socials.gfg,
    ].filter(Boolean),
    ...(siteConfig.profileImage ? { image: `${siteConfig.url}${siteConfig.profileImage}` } : {}),
  };
}
