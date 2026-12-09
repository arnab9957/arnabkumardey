/**
 * Coding profiles shown in the "Profiles" section.
 * GitHub and LeetCode stats are fetched live; the others have no stable public API,
 * so put stats here by hand (leave `stat` empty to hide it).
 */
export type CodingProfile = {
  id: "github" | "linkedin" | "leetcode" | "neetcode" | "gfg";
  name: string;
  handle: string;
  /** Manual stat, e.g. "150 problems". Live stats override this for GitHub/LeetCode. */
  stat?: string;
};

export const codingProfiles: CodingProfile[] = [
  { id: "github", name: "GitHub", handle: "@arnab9957" },
  { id: "linkedin", name: "LinkedIn", handle: "arnab-kumardey" },
  { id: "leetcode", name: "LeetCode", handle: "arnab9957" },
  { id: "neetcode", name: "NeetCode", handle: "TODO", stat: "" },
  { id: "gfg", name: "GeeksforGeeks", handle: "TODO", stat: "" },
];
