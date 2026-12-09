import { NextResponse } from "next/server";
import { getLeetCodeStats } from "@/lib/leetcode";

export const revalidate = 21600;

export async function GET() {
  const stats = await getLeetCodeStats();
  return NextResponse.json({ ...stats.data, live: stats.live });
}
