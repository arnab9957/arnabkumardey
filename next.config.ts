import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Public site URL: an explicit NEXT_PUBLIC_SITE_URL wins; on Vercel, fall back to the
// project's production domain (your custom domain once it is primary), so canonical URLs,
// the sitemap and OG images are right without any setup. Locally: localhost.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Lets a test build use its own folder (NEXT_DIST_DIR=.next-test) without disturbing `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  env: { NEXT_PUBLIC_BUILD_DATE: new Date().toISOString(), NEXT_PUBLIC_SITE_URL: siteUrl },
  // English used to live under /en; it now lives at the root. Permanent (308) redirects keep
  // old links and anything search engines already saw pointing at the right page.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "opengraph.githubassets.com" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "react-icons", "framer-motion", "@react-three/drei"],
    // Inline the (small) stylesheet into the HTML: removes a render-blocking round-trip before first paint.
    inlineCss: true,
  },
};

export default withNextIntl(nextConfig);
