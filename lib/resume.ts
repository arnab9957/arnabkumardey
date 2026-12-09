import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { siteConfig } from "@/siteConfig";

/** True once the owner has placed the PDF in /public. Checked at build/render time. */
export function resumeAvailable() {
  return existsSync(path.join(process.cwd(), "public", siteConfig.resume.replace(/^\//, "")));
}
