import type { Announcement } from "./types";
import raw from "./announcements.json";

export const announcements = raw as Announcement[];

/** Announcements whose [startDate, endDate] window contains `now` (inclusive, by day). */
export function activeAnnouncements(now: Date = new Date()): Announcement[] {
  const today = now.toISOString().slice(0, 10);
  return announcements.filter((a) => a.startDate <= today && today <= a.endDate);
}
