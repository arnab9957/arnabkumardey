import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import { siteConfig } from "@/siteConfig";

const root = () => siteConfig.url.replace(/\/$/, "");
const personId = () => `${root()}/#person`;

/** Person entity: tells search engines that every name variant refers to the same person and site. */
export function personJsonLd() {
  const current = experience.find((e) => e.end === null);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(),
    name: profile.name,
    alternateName: siteConfig.alternateNames,
    givenName: "Arnab",
    additionalName: "Kumar",
    familyName: "Dey",
    url: root(),
    mainEntityOfPage: root(),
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
    alumniOf: education.map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.institution,
      ...(e.shortName ? { alternateName: e.shortName } : {}),
    })),
    sameAs: [
      siteConfig.socials.github,
      siteConfig.socials.linkedin,
      siteConfig.socials.leetcode,
      siteConfig.socials.neetcode,
      siteConfig.socials.gfg,
    ].filter(Boolean),
    ...(siteConfig.profileImage ? { image: `${root()}${siteConfig.profileImage}` } : {}),
  };
}

/**
 * WebSite entity: Google uses `name` / `alternateName` for the site name shown in results.
 * Must sit on the home page and match the visible title.
 */
export function websiteJsonLd() {
  const host = new URL(root()).host;
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${root()}/#website`,
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateNames, host],
    url: `${root()}/`,
    inLanguage: ["en", "bn", "hi"],
    publisher: { "@id": personId() },
    about: { "@id": personId() },
  };
}
