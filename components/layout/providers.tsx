"use client";

import { ThemeProvider } from "next-themes";
import { LazyMotion, MotionConfig } from "framer-motion";
import { SmoothScroll } from "./smooth-scroll";
import { Cursor } from "./cursor";
import { Toaster } from "@/components/ui/sonner";

const loadMotionFeatures = () => import("./motion-features").then((mod) => mod.default);

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      {/* `m` components render immediately; their animation features arrive in a separate chunk. */}
      <LazyMotion strict features={loadMotionFeatures}>
        <MotionConfig reducedMotion="user">
          <SmoothScroll />
          {children}
          <Toaster />
          <Cursor />
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
