import "server-only";
import { unstable_cache } from "next/cache";
import { siteConfig } from "@/siteConfig";
import fallback from "@/content/fallback/leetcode.json";
import { fetchWithTimeout } from "./utils";
import type { Live } from "./github";

const USER = siteConfig.usernames.leetcode;

export type Difficulty = "easy" | "medium" | "hard";

export type LeetCodeStats = {
  username: string;
  ranking: number | null;
  solved: Record<"all" | Difficulty, number>;
  totals: Record<"all" | Difficulty, number>;
  contest: {
    rating: number;
    attended: number;
    globalRanking: number;
    topPercentage: number;
  } | null;
  recent: { title: string; slug: string; timestamp: number }[];
};

const QUERY = `query($u: String!) {
  matchedUser(username: $u) {
    username
    profile { ranking }
    submitStatsGlobal { acSubmissionNum { difficulty count } }
  }
  allQuestionsCount { difficulty count }
  userContestRanking(username: $u) { rating attendedContestsCount globalRanking topPercentage }
  recentAcSubmissionList(username: $u, limit: 6) { title titleSlug timestamp }
}`;

type Count = { difficulty: string; count: number };
type Raw = {
  data?: {
    matchedUser: {
      username: string;
      profile: { ranking: number | null };
      submitStatsGlobal: { acSubmissionNum: Count[] };
    } | null;
    allQuestionsCount: Count[];
    userContestRanking: {
      rating: number;
      attendedContestsCount: number;
      globalRanking: number;
      topPercentage: number;
    } | null;
    recentAcSubmissionList: { title: string; titleSlug: string; timestamp: string }[] | null;
  };
};

const pick = (list: Count[], d: string) => list.find((c) => c.difficulty === d)?.count ?? 0;

export function normalizeLeetCode(raw: Raw): LeetCodeStats | null {
  const d = raw.data;
  if (!d?.matchedUser) return null;
  const ac = d.matchedUser.submitStatsGlobal.acSubmissionNum;
  const all = d.allQuestionsCount;
  const c = d.userContestRanking;
  return {
    username: d.matchedUser.username,
    ranking: d.matchedUser.profile.ranking,
    solved: {
      all: pick(ac, "All"),
      easy: pick(ac, "Easy"),
      medium: pick(ac, "Medium"),
      hard: pick(ac, "Hard"),
    },
    totals: {
      all: pick(all, "All"),
      easy: pick(all, "Easy"),
      medium: pick(all, "Medium"),
      hard: pick(all, "Hard"),
    },
    contest: c
      ? {
          rating: Math.round(c.rating),
          attended: c.attendedContestsCount,
          globalRanking: c.globalRanking,
          topPercentage: c.topPercentage,
        }
      : null,
    recent: (d.recentAcSubmissionList ?? []).map((s) => ({
      title: s.title,
      slug: s.titleSlug,
      timestamp: Number(s.timestamp),
    })),
  };
}

// Unofficial endpoint: short timeout, cached, and always falls back to static numbers.
const fetchStats = unstable_cache(
  async (): Promise<LeetCodeStats> => {
    const res = await fetchWithTimeout("https://leetcode.com/graphql", {
      method: "POST",
      timeoutMs: 5000,
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "Mozilla/5.0 (portfolio-site)",
      },
      body: JSON.stringify({ query: QUERY, variables: { u: USER } }),
      cache: "no-store",
    });
    const stats = normalizeLeetCode((await res.json()) as Raw);
    if (!stats) throw new Error("LeetCode user not found");
    return stats;
  },
  ["leetcode-stats", USER],
  { revalidate: 60 * 60 * 6 },
);

export async function getLeetCodeStats(): Promise<Live<LeetCodeStats>> {
  try {
    return { data: await fetchStats(), live: true };
  } catch {
    return { data: fallback as LeetCodeStats, live: false };
  }
}
