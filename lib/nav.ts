import { notFound } from "next/navigation";
import { siteConfig, type FeatureKey } from "@/siteConfig";
import type en from "@/messages/en.json";

export type NavKey = keyof (typeof en)["nav"];

export type NavItem = {
  key: NavKey;
  /** Section id on the home page (for scroll-spy + in-page anchors). */
  section?: string;
  /** Standalone route. */
  href: string;
  feature?: FeatureKey;
};

/** Primary links shown in the navbar (desktop). */
export const primaryNav: NavItem[] = [
  { key: "about", section: "about", href: "/#about" },
  { key: "skills", section: "skills", href: "/#skills" },
  { key: "experience", section: "experience", href: "/#experience" },
  { key: "projects", section: "projects", href: "/#projects" },
  { key: "blog", href: "/blog", feature: "blog" },
  { key: "contact", section: "contact", href: "/#contact" },
];

/** Secondary links shown under "More" (desktop) and in the mobile menu. */
export const secondaryNav: NavItem[] = [
  { key: "education", section: "education", href: "/#education" },
  { key: "achievements", section: "achievements", href: "/#achievements" },
  { key: "activity", section: "activity", href: "/#activity" },
  { key: "profiles", section: "profiles", href: "/#profiles" },
  { key: "publications", href: "/publications", feature: "publications" },
  { key: "freelance", href: "/freelance", feature: "freelance" },
  { key: "hiring", href: "/hiring", feature: "hiring" },
  { key: "resume", href: "/resume" },
  { key: "uses", href: "/uses" },
];

export const isEnabled = (item: Pick<NavItem, "feature">) =>
  !item.feature || siteConfig.features[item.feature];

export const visiblePrimaryNav = primaryNav.filter(isEnabled);
export const visibleSecondaryNav = secondaryNav.filter(isEnabled);

/** Call at the top of a flagged route: returns 404 when the feature is off. */
export function requireFeature(feature: FeatureKey) {
  if (!siteConfig.features[feature]) notFound();
}
