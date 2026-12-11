/**
 * Single source of truth for feature flags, links and availability.
 * Turning a feature off removes its home section, its nav link and its route (404).
 */
export const siteConfig = {
  name: "Arnab Kumar Dey",
  shortName: "Arnab",
  /** Other names people search for; used in structured data so search engines link them to you. */
  alternateNames: ["AKD", "arnabkumardey", "Arnab Dey"] as string[],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  timezone: { label: "IST", offset: "UTC+5:30", iana: "Asia/Kolkata" },
  availability: {
    openToWork: true,
    label: "Open to AI / ML internships & freelance",
    /** Optional translations of the label (owner: please review). */
    labelTranslations: {
      bn: "এআই / এমএল ইন্টার্নশিপ ও ফ্রিল্যান্স কাজের জন্য উপলব্ধ",
      hi: "एआई / एमएल इंटर्नशिप और फ्रीलांस के लिए उपलब्ध",
    } as { bn?: string; hi?: string },
  },
  resume: "/Arnab_Kumar_Dey_Resume.pdf",
  /** Portrait in /public, 4:5. Cropped so no street address or sign is visible. */
  profileImage: "/profile.jpg" as string,
  /**
   * 3D portrait in the hero (a compressed .glb in /public/models). Empty = off.
   * Set to "/models/avatar.glb" once the model is added; see README → "3D portrait".
   */
  avatarModel: (process.env.NEXT_PUBLIC_AVATAR_MODEL ?? "") as string,
  features: {
    blog: true,
    publications: true,
    hiring: false,
    freelance: true,
    donations: false,
    testimonials: false,
    announcements: true,
    /** Show freelance pricing tiers (content/freelance.ts). Prices are TODO. */
    freelancePricing: false,
    /** Vercel Analytics + Speed Insights */
    analytics: true,
  },
  socials: {
    github: "https://github.com/arnab9957",
    linkedin: "https://www.linkedin.com/in/arnab-kumardey",
    leetcode: "https://leetcode.com/u/arnab9957",
    neetcode: "", // TODO: add NeetCode profile URL
    gfg: "", // TODO: add GeeksforGeeks profile URL
    email: "arnabkumardey9957@gmail.com",
  },
  usernames: {
    github: "arnab9957",
    leetcode: "arnab9957",
  },
  donation: {
    buyMeACoffee: "",
    githubSponsors: "",
    upiQr: "", // e.g. "/upi-qr.png"
  },
} as const;

export type SiteConfig = typeof siteConfig;
export type FeatureKey = keyof SiteConfig["features"];

export const donationsVisible =
  siteConfig.features.donations &&
  Boolean(
    siteConfig.donation.buyMeACoffee ||
    siteConfig.donation.githubSponsors ||
    siteConfig.donation.upiQr,
  );
