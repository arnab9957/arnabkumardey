# Arnab Kumar Dey: portfolio

Personal site built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, React Three Fiber, Framer Motion and next-intl. Available in English, Bengali and Hindi.

- [Quick start](#quick-start)
- [Before launch: owner checklist](#before-launch-owner-checklist)
- [Editing content](#editing-content)
- [Feature toggles](#feature-toggles)
- [Blog posts](#blog-posts)
- [Publications](#publications)
- [LinkedIn posts](#linkedin-posts)
- [Announcements](#announcements)
- [Live data and fallbacks](#live-data-and-fallbacks)
- [Forms and email](#forms-and-email)
- [Translations](#translations)
- [Icons](#icons)
- [Environment variables](#environment-variables)
- [Deploying to Vercel](#deploying-to-vercel)
- [Quality checks](#quality-checks)

## Quick start

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # every variable is optional for local work
npm run dev                  # http://localhost:3000 (English at the root)
```

| Script                               | What it does                                                              |
| ------------------------------------ | ------------------------------------------------------------------------- |
| `npm run dev`                        | Development server. Draft blog posts are visible here only.               |
| `npm run build` / `npm start`        | Production build and server.                                              |
| `npm run lint` / `npm run typecheck` | ESLint and `tsc --noEmit`. Both should pass with zero errors.             |
| `npm run format`                     | Prettier over the whole repo.                                             |
| `npm run refresh-fallback`           | Re-downloads the GitHub/LeetCode snapshot used when live APIs fail.       |
| `npm run icons`                      | Rebuilds `public/icons.svg`. Runs automatically before `dev` and `build`. |

## Before launch: owner checklist

These are deliberately left for you. Nothing here was invented.

1. **Resume PDF.** Add `public/Arnab_Kumar_Dey_Resume.pdf`. Use a version **without your phone number**: the site never shows it publicly. Until the file exists, the "Download resume" button links to the `/resume` page instead.
2. **Profile photo.** Done: `public/profile.jpg` (662×828, 4:5, metadata stripped), set as `profileImage` in `siteConfig.ts`. To replace it, overwrite that file. Make sure nothing in the frame shows an address or other personal detail, because everything in `public/` is served publicly.
3. **Missing profile links.** Fill in `socials.neetcode` and `socials.gfg` in `siteConfig.ts`. Empty links are hidden.
4. **TODOs in content.** Run `grep -rn TODO content siteConfig.ts`. Items include achievement dates, the IRSARGO authors and venue, freelance FAQs and pricing, roadmap ideas and the hiring role. Unknown values were left blank rather than guessed, so some entries show less detail (an achievement without a date, for example), and placeholder entries stay hidden until you complete them.
5. **Translations.** Bengali and Hindi strings in `messages/bn.json` and `messages/hi.json` were machine-drafted. Please review them, or ask a native speaker to.
6. **Production URL.** On Vercel this is automatic (the project's production domain). Elsewhere, set `NEXT_PUBLIC_SITE_URL` to the real domain. Canonical URLs, hreflang, the sitemap, RSS and OG images all use it.
7. **Email.** Set `RESEND_API_KEY` and verify a sending domain (see [Forms and email](#forms-and-email)).

## Editing content

All content lives in typed files under `content/`. Text that can be translated uses `{ en, bn?, hi? }`. Missing translations fall back to English.

| What                                                       | File                       |
| ---------------------------------------------------------- | -------------------------- |
| Name, roles, pitch, about text, "now" strip                | `content/profile.ts`       |
| Skills (groups, icons, `using` / `exploring` / `learning`) | `content/skills.ts`        |
| Experience timeline                                        | `content/experience.ts`    |
| Projects, filters and case-study pages                     | `content/projects.ts`      |
| Education and the CampusX learning programme               | `content/education.ts`     |
| Achievements                                               | `content/achievements.ts`  |
| Teaching and community activity                            | `content/activity.ts`      |
| Coding profiles                                            | `content/profiles.ts`      |
| Freelance services, process, FAQs and pricing              | `content/freelance.ts`     |
| Hiring role (only if you hire)                             | `content/hiring.ts`        |
| Roadmap ideas (ideas, not finished work)                   | `content/roadmap.ts`       |
| Testimonials                                               | `content/testimonials.ts`  |
| `/uses` page                                               | `content/uses.ts`          |
| UI strings (buttons, labels, headings)                     | `messages/{en,bn,hi}.json` |
| Availability badge, links, feature flags                   | `siteConfig.ts`            |

Rules worth keeping: only list real achievements, employers, metrics and publications. **Testimonials must be real and used with the person's permission.** The section stays hidden until the list is non-empty _and_ `features.testimonials` is `true`.

## Feature toggles

`siteConfig.features` controls optional parts of the site. Turning a feature off removes its home-page section, its nav link and its route (the route returns 404).

| Flag               | Default | Notes                                                                                   |
| ------------------ | ------- | --------------------------------------------------------------------------------------- |
| `blog`             | on      | `/blog`, the RSS feed and the home teaser.                                              |
| `publications`     | on      | `/publications` and the home teaser.                                                    |
| `freelance`        | on      | `/freelance` and the home teaser.                                                       |
| `freelancePricing` | off     | Pricing tiers in `content/freelance.ts`. The prices are still TODO.                     |
| `hiring`           | off     | `/hiring` with an application form.                                                     |
| `testimonials`     | off     | Also needs at least one real entry.                                                     |
| `donations`        | off     | Also needs a Buy Me a Coffee, GitHub Sponsors or UPI QR value in `siteConfig.donation`. |
| `announcements`    | on      | The dismissible top bar (see [Announcements](#announcements)).                          |
| `analytics`        | on      | Vercel Analytics and Speed Insights. Only loaded when running on Vercel.                |

`availability.openToWork` and `availability.label` control the green status pill in the hero and on the contact page.

## Blog posts

Add a `.mdx` file to `content/blog/`. The file name becomes the URL slug: `content/blog/rag-evals.mdx` is served at `/blog/rag-evals` (and `/bn/blog/rag-evals`, `/hi/blog/rag-evals`).

```mdx
---
title: "Evaluating RAG pipelines"
date: "2027-01-15"
summary: "One or two sentences shown on cards and in RSS."
tags: ["rag", "evaluation"]
lang: "en" # language of the post body
cover: "/blog/rag-evals.png" # optional, image in public/
draft: false # true = visible in `npm run dev` only
---

## A heading

Body text, with code blocks highlighted at build time.
```

- `##` and `###` headings build the table of contents automatically.
- Reading time is calculated for you.
- `content/blog/hello-world.mdx` is a draft placeholder. Delete it once you have a real post.

## Publications

Add a `.mdx` file to `content/publications/`. Allowed `status` values: `published`, `under-review`, `preprint` or `in-progress`.

```mdx
---
title: "Paper title"
authors: ["Arnab Kumar Dey", "Co-author"]
venue: "Conference or journal"
year: 2027
status: "under-review"
abstract: "…"
pdf: "" # optional links; empty ones are hidden
doi: ""
arxiv: ""
code: ""
bibtex: |
  @inproceedings{…}
---

Optional MDX notes or figures.
```

Only IRSARGO is listed for now, as in-progress. Update its authors, venue and BibTeX when they are final.

## LinkedIn posts

LinkedIn offers no public API for a person's posts, and scraping breaks its terms, so posts are added by hand using LinkedIn's official embed:

1. On the post, open the **⋯** menu and choose **Embed this post**.
2. Copy the URN from the `src` of the iframe, for example `urn:li:share:7212345678901234567`.
3. Add an entry to `content/linkedin-posts.ts`:

```ts
{
  postUrl: "https://www.linkedin.com/posts/…",
  embedUrn: "urn:li:share:7212345678901234567",
  date: "2027-01-15",
  excerpt: "Short text, used as the iframe title for screen readers.",
}
```

Each embed loads only when it scrolls into view. While the list is empty, the Activity section shows a link to your LinkedIn profile.

## 3D portrait

The hero can show a 3D model of you on the right, inside the network animation. The model turns towards the mouse and floats gently. It is off until you add a model.

1. Make a `.glb` file from a photo with an image-to-3D tool, such as Meshy, Tripo or Hunyuan3D. Use `public/profile.jpg`, or another photo with nothing personal in the background, and export **GLB with textures**.
2. Save it as `raw/avatar.glb`. The `raw/` folder is git-ignored.
3. Compress it (aim for about 2 MB or less):
   ```bash
   npx @gltf-transform/cli optimize raw/avatar.glb public/models/avatar.glb --compress meshopt --texture-compress webp --texture-size 1024
   ```
4. Turn it on: set the environment variable `NEXT_PUBLIC_AVATAR_MODEL=/models/avatar.glb` (in Vercel, then redeploy), or write the path into `avatarModel` in `siteConfig.ts`.

The model loads only after the page has painted, and only on wide, landscape screens (768px and up). Phones and portrait tablets never download it. If the file is missing or broken, the hero shows the network animation alone. Set `avatarModel: ""` to turn it off.

## Announcements

Edit `content/announcements.json`. Each item appears only between `startDate` and `endDate` (inclusive, `YYYY-MM-DD`). Visitors can dismiss an announcement, and the dismissal is remembered in their browser.

```json
{
  "id": "unique-id",
  "message": "Text",
  "link": "/contact",
  "type": "info",
  "startDate": "2027-01-01",
  "endDate": "2027-01-31"
}
```

`type` is one of `info`, `hiring`, `new-post` or `event`. Change the `id` if you want visitors who dismissed an earlier version to see the announcement again. The notifications bell also lists recent posts and publications automatically.

## Live data and fallbacks

The Activity and Projects sections show live data, always fetched on the server and never from the browser:

| Data                                       | Source                                | Refreshed |
| ------------------------------------------ | ------------------------------------- | --------- |
| Contribution calendar                      | GitHub GraphQL (needs `GITHUB_TOKEN`) | every 3 h |
| Recent repos and events                    | GitHub REST                           | every 3 h |
| Solved counts, ranking, recent submissions | LeetCode's public GraphQL             | every 6 h |

If a request fails or times out, the site uses the snapshot in `content/fallback/*.json` and shows a small "snapshot" note. Run `npm run refresh-fallback` from time to time (with `GITHUB_TOKEN` set) to keep the snapshot recent, then commit the result.

## Forms and email

The contact, freelance and hiring forms post to `/api/contact`, which:

- validates input with Zod and returns field errors in the visitor's language;
- drops bot submissions caught by a hidden honeypot field;
- rate-limits each IP to 5 submissions per 10 minutes, in memory per server instance (a basic guard, not a hard limit);
- sends the message with [Resend](https://resend.com).

**Without `RESEND_API_KEY`**, forms still work: they open the visitor's mail app with the message pre-filled (a `mailto:` fallback).

To send through Resend:

1. Create an API key and set `RESEND_API_KEY`.
2. Verify a domain, then set `RESEND_FROM`, for example `Portfolio <hello@yourdomain.com>`. Without it, Resend's test sender only delivers to your own Resend account email.
3. Set `CONTACT_TO_EMAIL` to the inbox that should receive submissions.

Your email address is shown with a copy button. Your phone number is never displayed.

## Translations

- UI strings live in `messages/en.json`, `messages/bn.json` and `messages/hi.json`. Keep the keys identical in all three; any key missing from bn or hi falls back to English.
- Content strings use `{ en, bn?, hi? }` in `content/*.ts`.
- Bengali and Devanagari fonts load only on their own locale.
- English lives at the root (`/`, `/about`); Bengali and Hindi are prefixed (`/bn/…`, `/hi/…`). Old `/en/…` links redirect permanently to the root. `/` always serves English (no browser-language redirect), and each page emits hreflang alternates.

## Icons

Tech and skill icons come from a single SVG sprite (`public/icons.svg`), which keeps the HTML small. To add one:

1. Add `id: "ComponentName"` to `lib/icon-names.mjs`. Lucide names (`Brain`), Simple Icons (`SiDocker`), `FaAws` and `VscAzure` are supported.
2. Use it as `<TechIcon name="id" />`, or reference the id from `content/skills.ts`.
3. Restart `npm run dev`, or run `npm run icons`.

## Environment variables

| Variable               | Required           | Purpose                                                                                                                                                                                                               |
| ---------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | optional on Vercel | Public URL, e.g. `https://arnab.dev`. Used for canonical URLs, sitemap, RSS and OG images. On Vercel it defaults to the project's production domain (your custom domain once it is primary); set it only to override. |
| `GITHUB_TOKEN`         | recommended        | Read-only token with no scopes. Enables the contribution calendar and raises rate limits.                                                                                                                             |
| `RESEND_API_KEY`       | optional           | Sends form submissions. Without it, forms fall back to `mailto:`.                                                                                                                                                     |
| `RESEND_FROM`          | optional           | Verified sender address for Resend.                                                                                                                                                                                   |
| `CONTACT_TO_EMAIL`     | optional           | Inbox for submissions. Defaults to the address in `siteConfig.ts`.                                                                                                                                                    |

Never commit `.env.local`.

## Deploying to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repo and keep the detected Next.js settings.
3. Optionally add the environment variables above (none are required) for Production, and for Preview if you like.
4. Deploy, then add your custom domain under **Settings → Domains**. Redeploy once it is the primary domain, so canonical URLs and the sitemap pick it up.
5. Analytics and Speed Insights switch on automatically on Vercel. Turn them on in the project's dashboard too.

Pages are statically generated and revalidated in the background (live data every 3 to 6 hours), so a redeploy is only needed when you change code or content.

## Quality checks

Before each deploy:

```bash
npm run lint && npm run typecheck && npm run build
```

Lighthouse, measured against a local production build:

| Page                         | Performance | Accessibility | Best practices | SEO |
| ---------------------------- | ----------- | ------------- | -------------- | --- |
| Home, desktop                | 93–94       | 100           | 100            | 100 |
| Home, mobile (simulated)     | 72–78       | 100           | 100            | 100 |
| Subpages, mobile (simulated) | 83–91       | 100           | 100            | 100 |

- SEO is 100 when `NEXT_PUBLIC_SITE_URL` matches the host.
- On mobile, the observed first paint and LCP are about 0.3–0.4 s with zero layout shift. The lower simulated scores come from the cost of hydrating the long single-page home (about 1,700 elements) on a 4× throttled CPU.
- Run [PageSpeed Insights](https://pagespeed.web.dev/) on the deployed URL for field-like numbers.
- If mobile performance needs to reach 90+, the next step is to move some home sections (for example Activity and Profiles) to their own pages only, leaving a short teaser on the home page.
