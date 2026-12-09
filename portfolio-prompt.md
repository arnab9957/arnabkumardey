# Build Prompt: Arnab Kumar Dey — Personal Portfolio

> Paste everything below into Claude in VS Code, starting in an empty project folder.

---

## Role and goal

You are a senior frontend engineer and creative developer. Build a production-ready personal portfolio for **Arnab Kumar Dey**, an AI engineering student who focuses on **Agentic AI, LLM Evaluation, LLMOps, RAG, MLOps and DevOps**. He also works as a Founder's Office Associate at a startup, where he handles real business problems, e-commerce and marketing.

The site should look striking and memorable and use 3D motion, but stay **simple to read, fast and fully responsive** from 320px phones to 4K screens. Design rule: **one strong 3D hero, smooth motion everywhere else, clean type, lots of whitespace.**

Work in phases (see "Build phases" at the end). After each phase, run the dev server, fix every TypeScript, lint and console error, and give me a short summary before you continue.

---

## Tech stack (use exactly this unless something is broken)

- **Next.js 15 (App Router) + TypeScript (strict)**
- **Tailwind CSS v4** with CSS variables for theme tokens
- **Three.js** through **@react-three/fiber** + **@react-three/drei** (+ `@react-three/postprocessing` for subtle bloom only)
- **Framer Motion** for UI and section animations; **GSAP + ScrollTrigger** only where scroll-driven timelines need it
- **Lenis** for smooth scrolling (turn off when `prefers-reduced-motion`)
- **next-intl** for multilingual routing
- **MDX** (`next-mdx-remote` or `@next/mdx` + `gray-matter`) for blog posts and publications
- **shadcn/ui** (Radix) for accessible primitives: dialog, tabs, toast, dropdown
- **lucide-react** icons; **react-icons** (`si` set) for brand logos
- **Zod** + **React Hook Form** for the contact and hiring forms
- **Resend** for contact email (API key in `.env.local`); fall back to a `mailto:` link if no key is set
- Deploy target: **Vercel**

---

## Owner data (source of truth: do NOT invent anything beyond this)

Put all of this in `/content/*.ts` or `/content/*.json` files so the owner can edit content without touching components. Where data is missing, insert a clearly marked `TODO` placeholder. **Never invent achievements, metrics, testimonials, employers or publications.**

**Identity**

- Name: Arnab Kumar Dey
- Headline: AI Engineering · LLM Evaluation · RAG · Software Development
- Location: Alipurduar, West Bengal, India
- Email: arnabkumardey9957@gmail.com (show it behind a "copy email" button and the contact form; **do not display the phone number publicly**)
- Languages: Bengali (native), English (fluent), Hindi (fluent)

**Profiles**

- GitHub: https://github.com/arnab9957 (username `arnab9957`)
- LinkedIn: https://www.linkedin.com/in/arnab-kumardey
- LeetCode: https://leetcode.com/u/arnab9957 (username `arnab9957`)
- NeetCode, GeeksforGeeks: `TODO` add profile URLs

**Summary**
B.Tech Artificial Intelligence student with research experience in secure Retrieval-Augmented Generation (RAG) and hands-on projects in machine learning, LLM evaluation, MLOps and full-stack software development. Interested in engineering reliable AI applications through retrieval, prompt engineering, systematic evaluation, API development, model deployment and cloud workflows.

**Current focus (show as an animated "Now" strip):** Agentic AI · LLM Evaluation · LLMOps · DevOps/MLOps · exploring founder-side work: operations, e-commerce and marketing strategy.

**Skills (group into cards; each skill gets an icon and a "level" tag: `using` / `exploring` / `learning`)**

- AI Engineering & LLM Apps: RAG, LangChain, embeddings, vector search, retrieval workflows, prompt engineering, LLM application development, agentic AI fundamentals
- LLM Evaluation: factuality, groundedness, relevance, tone, cost awareness, RAG evaluation, offline and online evaluation, regression testing; DeepEval and LangSmith (exploring)
- ML / DL / Data Science: PyTorch, scikit-learn, NLP, computer vision, OpenCV, YOLO, explainable AI (XAI), neural networks
- Programming: Python, C, C++, JavaScript, TypeScript, Dart
- Backend: FastAPI, Node.js, Express.js, REST APIs
- Frontend: React.js, Next.js, Flutter, HTML, CSS, Tailwind CSS
- Databases & Vector Stores: PostgreSQL, MySQL, Supabase, Firebase, Qdrant, ChromaDB
- MLOps, Cloud & DevOps: MLflow, Docker, GitHub Actions, Pytest, CI/CD, Kubernetes fundamentals, Google Cloud; AWS and Azure (learning)

**Experience (vertical animated timeline)**

1. **Founder's Office Associate (Full-Time Intern)**, Ayan Some Labs · Hybrid · 23 Oct 2026 – Present
   - Shopify e-commerce development, storefront improvements and API integrations; work with teammates to resolve development issues and hit project milestones.
   - Founder's office research, documentation, operations and strategic initiatives, with clear progress updates, ownership and confidentiality.
2. **Research Intern**, Institute of Engineering & Management (IEM), Kolkata · May 2026 – Aug 2026
   - Researched secure, domain-adaptive RAG for knowledge-intensive and compliance-oriented applications.
   - Explored graph-guided retrieval, trust-aware knowledge access and formal constraint verification to improve grounding and policy alignment.
3. **Technical Instructor & Peer Mentor**, Sutra Tech Club / CodeSphere, AGEMC · Volunteer · 2026 – Present
   - Run programming sessions and hands-on activities for about 20–25 junior students.
   - Mentor on fundamentals, problem-solving, debugging and team projects; help plan workshops.

**Projects (each one gets a card plus its own detail page at `/projects/[slug]`)**

1. **IRSARGO — Secure Multi-Agent RAG Framework** (Research). Knowledge retrieval for aerospace and government compliance, exploring graph-guided retrieval, zero-trust access and formal constraint verification. Tags: RAG, Multi-Agent, Security, Knowledge Graphs. Links: `TODO`.
2. **ModelOps — Iris ML Training-to-Deployment Pipeline**. scikit-learn classifier with MLflow tracking, FastAPI inference, Docker packaging, GitHub Actions CI, 4 passing Pytest API tests and Kubernetes manifests. Repo: https://github.com/arnab9957/modelops. Tags: MLOps, MLflow, FastAPI, Docker, CI/CD, K8s.
3. **Real-Time Work Detection** (Computer Vision, in progress). Offline-first CV assistant for monitoring procedural experiments with YOLO/Ultralytics; synthetic-data generation and fine-tuning. Tags: YOLO, CV, Edge AI. Status badge: "In progress".
4. **PassonRide — Peer-to-Peer Vehicle Rental Platform**. Flutter app for small-town users with a Supabase backend and a vehicle discovery and booking flow. Live: https://passon-ride-rental-888.web.app. Tags: Flutter, Supabase, Dart.

Project cards: 3D tilt on hover (desktop only), tech-tag chips, GitHub/live buttons, status badge. Add a filter bar (All / AI & LLM / MLOps / CV / Full-stack / Mobile). Also show pinned/most-starred GitHub repos fetched live (see Data integrations).

**Education**

- B.Tech in Artificial Intelligence, Alipurduar Government Engineering and Management College · Expected 2028 · YGPA 8.19
- Minor Degree in Artificial Intelligence, IIT Raipur · Completed · Project grade 9.1

**Learning / Professional development**

- LLM Evaluation (CampusX): completed a 19-video playlist on LLM app evaluation, RAG evaluation, retriever and generator assessment, and offline/online evaluation. Label it a "learning programme", **not** a certification.

**Problem solving:** LeetCode, NeetCode, GeeksforGeeks. Strong topics: dynamic programming, hashing, greedy algorithms, arrays, strings.

---

## Site sections and pages

Home is one long scroll page with these sections in this order. Each major section also has its own route for deep linking and SEO.

1. **Announcement bar** (top, dismissible). Reads from `/content/announcements.json` (`id, message, link?, type: info|hiring|new-post|event, startDate, endDate`). Show only active items, rotate several with a fade, and remember dismissals in `localStorage` (wrap in try/catch).
2. **Navbar**: glassmorphism, sticky, shrinks on scroll, active-section highlight, language switcher, dark/light toggle, a **notifications bell** that opens a popover listing recent announcements, blog posts and publications with an unread dot (read state in `localStorage`). Mobile: full-screen animated menu.
3. **Hero (the 3D centrepiece)**: see the 3D section. Name, rotating role text (AI Engineer → LLM Evaluation → RAG Researcher → MLOps Builder → Founder's Office), a one-line pitch, CTAs: "View Projects", "Download Resume", "Hire Me". Show an "Available for internships / freelance" status pill that is driven by config.
4. **About / Personal profile**: photo (`TODO: /public/profile.jpg`), short story (student → researcher → founder's office), the "Now" strip, languages, location, quick stats (projects, LeetCode solved, GitHub repos; pull the live ones from APIs).
5. **Skills**: grouped cards or an interactive orbit/bento grid with `using/exploring/learning` tags and a legend.
6. **Experience**: animated timeline that draws its line on scroll.
7. **Projects**: filterable grid plus live GitHub repos.
8. **Education & Career path**: timeline of education, then a **"What I'm thinking about / want to build next"** card list from `/content/roadmap.ts` (`TODO` items: agentic eval harness, LLMOps observability, etc. Mark them as ideas, not done work).
9. **Achievements**: card grid from `/content/achievements.ts` (fields: `title, org, date, description, link?, image?`). Seed it with academic results (YGPA 8.19, IIT Raipur minor grade 9.1), completion of the CampusX LLM Evaluation programme and the research internship. Leave other entries as `TODO`.
10. **Activity**:
    - GitHub contribution heatmap and recent public events (pushes, PRs, new repos)
    - LeetCode stats: solved total, easy/medium/hard rings, ranking, recent submissions
    - **LinkedIn posts** (see Data integrations for how)
    - Teaching and mentoring activity (Sutra Tech Club / CodeSphere sessions) from `/content/activity.ts`
11. **Coding profiles**: cards for GitHub, LinkedIn, LeetCode, NeetCode, GeeksforGeeks, each with a logo, a live stat where available, and an external link.
12. **Blog / Thoughts** (`/blog`, `/blog/[slug]`): MDX posts in `/content/blog/*.mdx` with frontmatter `title, date, summary, tags, lang, cover?, draft`. Show reading time, a table of contents, code highlighting (Shiki), tag filter, an RSS feed at `/rss.xml`, and next/previous links. Add 1 sample post clearly marked as a draft placeholder.
13. **Publications** (`/publications`): MDX or JSON entries `title, authors, venue, year, status: published|under-review|preprint|in-progress, abstract, pdf?, doi?, arxiv?, code?, bibtex`. A "Copy BibTeX" button. Seed with **IRSARGO as `in-progress`** only; nothing else.
14. **Freelancing** (`/freelance`): services Arnab can offer (RAG/LLM app prototypes, LLM evaluation setup, MLOps pipelines and Dockerization, full-stack web and Flutter apps, Shopify storefront work), a 4-step process (discover → build → evaluate → ship), FAQ accordion and a "Start a project" form (name, email, budget range, timeline, description). Pricing: `TODO`, hidden by default via config.
15. **Testimonials / Reviews**: carousel from `/content/testimonials.ts`. **Ship it empty and hidden** (the section renders only when the file holds real entries). Never generate fake reviews.
16. **Hiring** (`/hiring`): shown only when `siteConfig.hiring.enabled = true`. Role cards (`title, type, location, description, requirements[], applyLink or form`) from `/content/hiring.ts` and an application form (name, email, role, portfolio/GitHub link, message). When disabled, hide the section and route, and remove it from the nav.
17. **Support / Donation**: a small, tasteful "Support my open-source work" section with a Buy Me a Coffee / GitHub Sponsors link and an optional UPI QR image (`TODO: /public/upi-qr.png`), all from config. Hidden if no links are set.
18. **Contact** (`/contact`): animated form (name, email, subject, reason dropdown: internship / freelance / collaboration / research / other, message), Zod validation, honeypot plus simple rate limiting in the API route, success toast and confetti, and social links. Copy-email button. Show availability and timezone (IST, UTC+5:30).
19. **Footer**: links, socials, "Built with Next.js + Three.js", last-updated date, back-to-top button.

Extra pages: `/resume` (embedded PDF viewer plus download; put the PDF at `/public/Arnab_Kumar_Dey_Resume.pdf`), a custom animated `404`, and `/uses` (optional: tools and setup).

---

## 3D and animation direction

**Hero scene (React Three Fiber):**

- Concept: an **"agent network" / neural constellation**, a slowly rotating cluster of glowing nodes connected by thin lines, with data pulses travelling along the edges (to suggest agents, retrieval and evaluation loops). Nodes react softly to cursor position (parallax), and the scene eases on scroll (camera dolly plus fade as the user scrolls past the hero).
- Optional centre object: a distorted icosahedron or torus-knot with `MeshTransmissionMaterial` or `MeshDistortMaterial` at low intensity.
- Use instanced meshes for nodes, `<AdaptiveDpr>`, `<PerformanceMonitor>` to lower quality on weak GPUs, and `frameloop="demand"` when the hero is off-screen.
- **Mobile / low-power / reduced-motion fallback:** fewer nodes (≤150), no post-processing, or a static gradient image if WebGL is unavailable.
- Load the canvas with `next/dynamic` (`ssr: false`) after first paint, with a lightweight gradient placeholder so LCP is not blocked.

**Elsewhere (keep it tasteful):**

- Section reveals: fade and rise with stagger (Framer Motion `whileInView`, `once: true`)
- Animated gradient-border cards, magnetic buttons, custom cursor (desktop only, off on touch)
- Text scramble/reveal on section headings, a number count-up on stats
- Timeline line drawn on scroll (GSAP ScrollTrigger)
- Page transitions between routes
- Subtle grain/noise overlay and a soft aurora gradient background
- Every animation respects `prefers-reduced-motion`

**Visual style:** dark-first (with light mode), deep navy/near-black base, one electric accent (cyan or violet) plus a secondary warm accent for CTAs. Font pairing: a geometric display face (e.g. _Space Grotesk_ or _Clash Display_) for headings, _Inter_ for body, _JetBrains Mono_ for code and tags, all via `next/font`.

**Inspiration (take ideas, don't copy):** Bruno Simon (playful 3D), Brittany Chiang v4 (clear layout and experience tabs), Lee Robinson (minimal content-first), Josh W. Comeau (delightful micro-interactions), Rauno Freiberg (polish and motion restraint). Write 3 short sentences in `DESIGN.md` saying what you borrowed in spirit from each.

---

## Multilingual (next-intl)

- Locales: **English (`en`, default), Bengali (`bn`), Hindi (`hi`)**. Route pattern `/[locale]/...`.
- All UI strings live in `/messages/{en,bn,hi}.json`. Content data files carry per-locale fields, falling back to English when a translation is missing.
- Provide proper Bengali and Hindi translations for UI labels and section headings, and add a comment that the owner should review them.
- Load Bengali/Devanagari-capable fonts (e.g. _Noto Sans Bengali_, _Noto Sans Devanagari_) for those locales only.
- The language switcher keeps the current path, sets `<html lang>` correctly and adds `hreflang` alternates for SEO.

---

## Data integrations

Put all external fetching in server-side route handlers or server components with caching (`revalidate` 1–6 hours). Never call third-party APIs from the browser. Every integration must **fail gracefully** with a static fallback from `/content/fallback/*.json`, so the site never shows a broken section.

- **GitHub** (`arnab9957`): REST API for profile, repos (sorted by stars/updated, exclude forks), languages; GraphQL for the contribution calendar (needs `GITHUB_TOKEN` in `.env.local`, read-only scope). Render the heatmap yourself.
- **LeetCode** (`arnab9957`): query `https://leetcode.com/graphql` server-side (matchedUser → submitStatsGlobal, userContestRanking, recentAcSubmissionList). It is an unofficial endpoint, so wrap it in try/catch with a timeout and fall back to static numbers.
- **LinkedIn posts:** LinkedIn's API does not give public access to a person's posts, and scraping breaks its terms, so **do not scrape**. Instead:
  1. Keep `/content/linkedin-posts.ts` with entries `{ postUrl, embedUrn, date, excerpt, image? }`.
  2. Render each with LinkedIn's official embed iframe (`https://www.linkedin.com/embed/feed/update/urn:li:share:<id>`), lazy-loaded, inside a styled card with a "View on LinkedIn" link.
  3. Add a short `README` note explaining how to copy a post's embed code ("⋯ → Embed this post") and paste the URN.
- **NeetCode / GeeksforGeeks:** link-out cards only (no stable public APIs); manual stats in content files.
- **Contact, freelance and hiring forms:** `/api/contact` route using Resend; validate with Zod, honeypot field, simple in-memory or Upstash rate limit (optional), return typed JSON errors.

Create `.env.example` listing `GITHUB_TOKEN`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`.

---

## Config

One `siteConfig.ts` controls feature flags and links:

```ts
export const siteConfig = {
  name: "Arnab Kumar Dey",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  availability: { openToWork: true, label: "Open to Data Science / ML internships & freelance" },
  features: {
    blog: true,
    publications: true,
    hiring: false,
    freelance: true,
    donations: false,
    testimonials: false,
    announcements: true,
  },
  socials: { github: "...", linkedin: "...", leetcode: "...", neetcode: "", gfg: "", email: "..." },
  donation: { buyMeACoffee: "", githubSponsors: "", upiQr: "" },
};
```

Turning a flag off must remove the section, its nav link and its route (return 404).

---

## Quality bar (non-negotiable)

- **Responsive:** test at 320, 375, 768, 1024, 1440 and 1920px. No horizontal scroll, touch targets ≥ 44px.
- **Performance:** Lighthouse ≥ 90 in all four categories on mobile; LCP < 2.5s; 3D lazy-loaded; images via `next/image` (AVIF/WebP); fonts self-hosted via `next/font`.
- **Accessibility:** semantic landmarks, keyboard navigation and visible focus rings, alt text, ARIA on custom widgets, colour contrast AA in both themes, reduced-motion support, skip-to-content link.
- **SEO:** per-page metadata, Open Graph images generated with `next/og`, `sitemap.xml`, `robots.txt`, JSON-LD (`Person` and `BlogPosting`/`ScholarlyArticle`), canonical URLs and `hreflang`.
- **Code:** strict TypeScript, ESLint + Prettier, no `any`, small reusable components, content separated from components, comments only where logic isn't obvious.
- **Analytics:** Vercel Analytics plus Speed Insights (optional flag).

---

## Folder structure (suggested)

```
/app/[locale]/(site)/page.tsx            # home (all sections)
/app/[locale]/(site)/{projects,blog,publications,freelance,hiring,contact,resume}/...
/app/api/{contact,github,leetcode}/route.ts
/components/{three,sections,ui,layout}/
/content/{profile,skills,experience,projects,education,achievements,activity,roadmap,testimonials,hiring,announcements,linkedin-posts}.ts
/content/blog/*.mdx   /content/publications/*.mdx   /content/fallback/*.json
/messages/{en,bn,hi}.json
/lib/{github,leetcode,mdx,utils}.ts
/public/{profile.jpg,Arnab_Kumar_Dey_Resume.pdf,og/*}
siteConfig.ts  DESIGN.md  README.md  .env.example
```

---

## Build phases

1. **Scaffold:** Next.js + TS + Tailwind + shadcn + next-intl + theme toggle + layout (navbar, footer, announcement bar, Lenis). Content files filled with the data above.
2. **Hero 3D scene** with fallbacks and a performance monitor.
3. **Core sections:** About, Skills, Experience, Projects (with detail pages), Education & Career path, Achievements.
4. **Live data:** GitHub, LeetCode, coding profiles, Activity, LinkedIn embeds, all with caching and fallbacks.
5. **Content system:** Blog, Publications, RSS, notifications bell.
6. **Business sections:** Freelance, Hiring (flagged), Testimonials (flagged), Donation (flagged), Contact plus API routes.
7. **Multilingual pass:** complete `bn` and `hi` translations and fonts.
8. **Polish:** micro-interactions, page transitions, 404, OG images, SEO, accessibility audit, Lighthouse run, responsive check at every breakpoint.
9. **Docs and deploy:** `README.md` covering how to edit content, add a blog post or publication, add a LinkedIn post embed, toggle features, set env vars and deploy to Vercel.

Start with Phase 1 now. Before writing code, show me the final file tree and the colour/typography tokens you picked, in 10 lines or fewer.
