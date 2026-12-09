// Refreshes content/fallback/{github,leetcode}.json from the live APIs.
// Usage: GITHUB_TOKEN=... node scripts/refresh-fallback.mjs   (token optional; needed for the calendar)
import { writeFileSync, readFileSync, existsSync } from "node:fs";

const GH_USER = "arnab9957";
const LC_USER = "arnab9957";
const token = process.env.GITHUB_TOKEN;
const ghHeaders = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-site",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

const get = async (url, init = {}) => {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json();
};

const prevGh = existsSync("content/fallback/github.json")
  ? JSON.parse(readFileSync("content/fallback/github.json", "utf8"))
  : {};

const u = await get(`https://api.github.com/users/${GH_USER}`, { headers: ghHeaders });
const profile = {
  login: u.login,
  name: u.name,
  avatarUrl: u.avatar_url,
  publicRepos: u.public_repos,
  followers: u.followers,
  following: u.following,
  htmlUrl: u.html_url,
};

const rawRepos = await get(
  `https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=pushed`,
  { headers: ghHeaders },
);
const repos = rawRepos
  .filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== GH_USER.toLowerCase())
  .sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at))
  .slice(0, 12)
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

const rawEvents = await get(`https://api.github.com/users/${GH_USER}/events/public?per_page=50`, {
  headers: ghHeaders,
});
const relevant = new Set([
  "PushEvent",
  "PullRequestEvent",
  "CreateEvent",
  "ReleaseEvent",
  "IssuesEvent",
  "ForkEvent",
]);
const events = rawEvents
  .filter((e) => relevant.has(e.type))
  .slice(0, 12)
  .map((e) => {
    const p = e.payload;
    let detail = null;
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

let calendar = prevGh.calendar ?? { total: 0, weeks: [] };
if (token) {
  const q = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
  const raw = await get("https://api.github.com/graphql", {
    method: "POST",
    headers: { ...ghHeaders, "Content-Type": "application/json" },
    body: JSON.stringify({ query: q, variables: { login: GH_USER } }),
  });
  const c = raw.data.user.contributionsCollection.contributionCalendar;
  calendar = {
    total: c.totalContributions,
    weeks: c.weeks.map((w) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })),
    ),
  };
} else {
  console.warn("GITHUB_TOKEN not set: keeping the previous contribution calendar.");
}

writeFileSync(
  "content/fallback/github.json",
  JSON.stringify(
    { updatedAt: new Date().toISOString(), profile, repos, events, calendar },
    null,
    2,
  ) + "\n",
);

const lcQuery = `query($u:String!){matchedUser(username:$u){username profile{ranking} submitStatsGlobal{acSubmissionNum{difficulty count}}} allQuestionsCount{difficulty count} userContestRanking(username:$u){rating attendedContestsCount globalRanking topPercentage} recentAcSubmissionList(username:$u,limit:6){title titleSlug timestamp}}`;
const lc = await get("https://leetcode.com/graphql", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Referer: "https://leetcode.com",
    "User-Agent": "Mozilla/5.0 (portfolio-site)",
  },
  body: JSON.stringify({ query: lcQuery, variables: { u: LC_USER } }),
});
const d = lc.data;
const pick = (l, k) => l.find((c) => c.difficulty === k)?.count ?? 0;
const ac = d.matchedUser.submitStatsGlobal.acSubmissionNum;
const c = d.userContestRanking;
const leetcode = {
  username: d.matchedUser.username,
  ranking: d.matchedUser.profile.ranking,
  solved: {
    all: pick(ac, "All"),
    easy: pick(ac, "Easy"),
    medium: pick(ac, "Medium"),
    hard: pick(ac, "Hard"),
  },
  totals: {
    all: pick(d.allQuestionsCount, "All"),
    easy: pick(d.allQuestionsCount, "Easy"),
    medium: pick(d.allQuestionsCount, "Medium"),
    hard: pick(d.allQuestionsCount, "Hard"),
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
writeFileSync("content/fallback/leetcode.json", JSON.stringify(leetcode, null, 2) + "\n");
console.log(
  `github: ${repos.length} repos, ${events.length} events, ${calendar.total} contributions · leetcode: ${leetcode.solved.all} solved`,
);
