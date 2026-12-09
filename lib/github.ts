import "server-only";
import { unstable_cache } from "next/cache";
import { siteConfig } from "@/siteConfig";
import fallback from "@/content/fallback/github.json";
import { fetchWithTimeout } from "./utils";

const USER = siteConfig.usernames.github;
const REVALIDATE = 60 * 60 * 3; // 3 hours

export type GithubProfile = {
  login: string;
  name: string | null;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  htmlUrl: string;
};

export type GithubRepo = {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  topics: string[];
};

export type ContributionDay = { date: string; count: number };
export type ContributionCalendar = { total: number; weeks: ContributionDay[][] };

export type GithubEvent = {
  id: string;
  type: string;
  repo: string;
  url: string;
  createdAt: string;
  detail: string | null;
};

export type Live<T> = { data: T; live: boolean };

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function gh<T>(path: string): Promise<T> {
  const res = await fetchWithTimeout(`https://api.github.com${path}`, {
    headers: headers(),
    next: { revalidate: REVALIDATE },
  });
  return (await res.json()) as T;
}

// ---- Raw API shapes (only the fields we use) ----
type RawUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
};
type RawRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
  updated_at: string;
  topics?: string[];
  fork: boolean;
  archived: boolean;
};
type RawEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload: {
    action?: string;
    ref_type?: string;
    size?: number;
    commits?: unknown[];
    pull_request?: { title?: string; html_url?: string };
    issue?: { title?: string; html_url?: string };
  };
};

export function normalizeProfile(u: RawUser): GithubProfile {
  return {
    login: u.login,
    name: u.name,
    avatarUrl: u.avatar_url,
    publicRepos: u.public_repos,
    followers: u.followers,
    following: u.following,
    htmlUrl: u.html_url,
  };
}

export function normalizeRepos(raw: RawRepo[], limit = 6): GithubRepo[] {
  return raw
    .filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== USER.toLowerCase())
    .sort(
      (a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at),
    )
    .slice(0, limit)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage || null,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      updatedAt: r.pushed_at,
      topics: r.topics ?? [],
    }));
}

export function normalizeEvents(raw: RawEvent[], limit = 8): GithubEvent[] {
  const relevant = new Set([
    "PushEvent",
    "PullRequestEvent",
    "CreateEvent",
    "ReleaseEvent",
    "IssuesEvent",
    "ForkEvent",
  ]);
  return raw
    .filter((e) => relevant.has(e.type))
    .slice(0, limit)
    .map((e) => {
      const p = e.payload;
      let detail: string | null = null;
      if (e.type === "PushEvent") {
        const n = p.size ?? p.commits?.length;
        detail = n ? `${n} commit${n === 1 ? "" : "s"}` : null;
      } else if (e.type === "PullRequestEvent") detail = p.pull_request?.title ?? p.action ?? null;
      else if (e.type === "IssuesEvent") detail = p.issue?.title ?? null;
      else if (e.type === "CreateEvent") detail = p.ref_type ?? null;
      return {
        id: e.id,
        type: e.type,
        repo: e.repo.name,
        url: p.pull_request?.html_url ?? p.issue?.html_url ?? `https://github.com/${e.repo.name}`,
        createdAt: e.created_at,
        detail,
      };
    });
}

// ---- Public API: never throws; falls back to content/fallback/github.json ----

export const getGithubProfile = async (): Promise<Live<GithubProfile>> => {
  try {
    return { data: normalizeProfile(await gh<RawUser>(`/users/${USER}`)), live: true };
  } catch {
    return { data: fallback.profile, live: false };
  }
};

export const getGithubRepos = async (limit = 6): Promise<Live<GithubRepo[]>> => {
  try {
    const raw = await gh<RawRepo[]>(`/users/${USER}/repos?per_page=100&sort=pushed`);
    return { data: normalizeRepos(raw, limit), live: true };
  } catch {
    return { data: fallback.repos.slice(0, limit), live: false };
  }
};

export const getGithubEvents = async (limit = 8): Promise<Live<GithubEvent[]>> => {
  try {
    const raw = await gh<RawEvent[]>(`/users/${USER}/events/public?per_page=50`);
    return { data: normalizeEvents(raw, limit), live: true };
  } catch {
    return { data: fallback.events.slice(0, limit), live: false };
  }
};

const CALENDAR_QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

type RawCalendar = {
  data?: {
    user?: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: { contributionDays: { date: string; contributionCount: number }[] }[];
        };
      };
    };
  };
};

export function normalizeCalendar(raw: RawCalendar): ContributionCalendar | null {
  const c = raw.data?.user?.contributionsCollection.contributionCalendar;
  if (!c) return null;
  return {
    total: c.totalContributions,
    weeks: c.weeks.map((w) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })),
    ),
  };
}

// GraphQL is a POST, so cache it explicitly.
const fetchCalendar = unstable_cache(
  async (): Promise<ContributionCalendar> => {
    const res = await fetchWithTimeout("https://api.github.com/graphql", {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({ query: CALENDAR_QUERY, variables: { login: USER } }),
      cache: "no-store",
    });
    const cal = normalizeCalendar((await res.json()) as RawCalendar);
    if (!cal) throw new Error("No calendar in response");
    return cal;
  },
  ["github-calendar", USER],
  { revalidate: REVALIDATE },
);

export const getContributionCalendar = async (): Promise<Live<ContributionCalendar>> => {
  if (!process.env.GITHUB_TOKEN) return { data: fallback.calendar, live: false };
  try {
    return { data: await fetchCalendar(), live: true };
  } catch {
    return { data: fallback.calendar, live: false };
  }
};
