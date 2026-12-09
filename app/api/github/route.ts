import { NextResponse } from "next/server";
import {
  getContributionCalendar,
  getGithubEvents,
  getGithubProfile,
  getGithubRepos,
} from "@/lib/github";

export const revalidate = 10800;

/** Cached GitHub snapshot (profile, top repos, recent events, contribution calendar). */
export async function GET() {
  const [profile, repos, events, calendar] = await Promise.all([
    getGithubProfile(),
    getGithubRepos(6),
    getGithubEvents(8),
    getContributionCalendar(),
  ]);
  return NextResponse.json({
    profile: profile.data,
    repos: repos.data,
    events: events.data,
    calendar: calendar.data,
    live: {
      profile: profile.live,
      repos: repos.live,
      events: events.live,
      calendar: calendar.live,
    },
  });
}
