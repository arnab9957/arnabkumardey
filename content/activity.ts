import type { ActivityItem } from "./types";

/**
 * Teaching & mentoring log (Sutra Tech Club / CodeSphere, AGEMC).
 * Add one entry per session or workshop. Entries with `todo: true` are hidden.
 */
export const teachingActivity: ActivityItem[] = [
  {
    id: "sutra-sessions",
    title: { en: "Programming sessions for juniors" },
    date: "2026",
    description: {
      en: "Running programming sessions and hands-on activities for about 20–25 junior students at Sutra Tech Club / CodeSphere, AGEMC.",
    },
    audience: "~20–25 students",
  },
  {
    id: "sutra-mentoring",
    title: { en: "Peer mentoring & workshop planning" },
    date: "2026",
    description: {
      en: "Mentoring on fundamentals, problem-solving, debugging and team projects; helping plan club workshops.",
    },
  },
  {
    id: "todo-session",
    title: { en: "TODO: session title (e.g. 'Intro to Git & GitHub')" },
    date: "TODO",
    description: { en: "TODO: what was covered and how many attended." },
    todo: true,
  },
];

export const visibleTeachingActivity = teachingActivity.filter((a) => !a.todo);
