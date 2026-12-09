import type { LinkedInPost } from "./types";

/**
 * LinkedIn posts rendered with LinkedIn's official embed iframe (no scraping).
 *
 * How to add one:
 *  1. Open the post on LinkedIn → "⋯" menu → "Embed this post".
 *  2. Copy the URN from the iframe src, e.g. `urn:li:share:7212345678901234567`.
 *  3. Add an entry below with the post's public URL, date and a short excerpt.
 */
export const linkedinPosts: LinkedInPost[] = [];
