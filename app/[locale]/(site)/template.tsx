"use client";

import { useEffect } from "react";
import { m } from "framer-motion";

// The first page load must not start hidden (it would delay LCP until hydration),
// so only client-side navigations get the entrance animation. The flag flips in an
// effect, never during render: StrictMode renders twice, and flipping it in render
// made the hydrating pass start hidden while the server HTML was visible.
let hasNavigated = false;

export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  const animate = hasNavigated;
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return (
    <m.div
      initial={animate ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
