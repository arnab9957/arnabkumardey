export type Locale = "en" | "bn" | "hi";

/** A string with optional translations. Missing locales fall back to English. */
export type Localized = { en: string; bn?: string; hi?: string };

export type SkillLevel = "using" | "exploring" | "learning";

export type Skill = { name: string; level: SkillLevel; icon?: string };

export type SkillGroup = {
  id: string;
  title: Localized;
  icon: string;
  skills: Skill[];
};

export type Experience = {
  id: string;
  role: Localized;
  org: string;
  location?: string;
  mode?: string;
  start: string;
  end: string | null;
  points: Localized[];
  tags: string[];
};

export type ProjectCategory = "ai-llm" | "mlops" | "cv" | "fullstack" | "mobile";
export type ProjectStatus = "research" | "in-progress" | "completed" | "live";

export type Project = {
  slug: string;
  title: string;
  subtitle: Localized;
  summary: Localized;
  /** Longer write-up for the detail page. Paragraphs. */
  details: Localized[];
  highlights: Localized[];
  categories: ProjectCategory[];
  tags: string[];
  status: ProjectStatus;
  repo?: string;
  live?: string;
  /** TODO markers stay visible to the owner but are not rendered as links. */
  todo?: string;
  featured?: boolean;
};

export type Education = {
  id: string;
  degree: Localized;
  institution: string;
  /** Common short name, e.g. "AGEMC"; shown next to the full name and used in structured data. */
  shortName?: string;
  period: string;
  grade: string;
  note?: Localized;
};

export type Learning = {
  id: string;
  title: string;
  provider: string;
  kind: "learning-programme";
  description: Localized;
  topics: string[];
  link?: string;
};

export type Achievement = {
  id: string;
  title: Localized;
  org: string;
  date: string;
  description: Localized;
  link?: string;
  image?: string;
  todo?: boolean;
};

export type ActivityItem = {
  id: string;
  title: Localized;
  date: string;
  description: Localized;
  audience?: string;
  todo?: boolean;
};

export type RoadmapItem = {
  id: string;
  title: Localized;
  description: Localized;
  tags: string[];
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  org?: string;
  quote: Localized;
  avatar?: string;
  link?: string;
};

export type HiringRole = {
  id: string;
  title: string;
  type: string;
  location: string;
  description: Localized;
  requirements: string[];
  applyLink?: string;
};

export type AnnouncementType = "info" | "hiring" | "new-post" | "event";

export type Announcement = {
  id: string;
  message: string;
  link?: string;
  type: AnnouncementType;
  startDate: string;
  endDate: string;
};

export type LinkedInPost = {
  postUrl: string;
  /** e.g. "urn:li:share:7212345678901234567" or "urn:li:ugcPost:..." */
  embedUrn: string;
  date: string;
  excerpt: string;
  image?: string;
};
