"use client";

import { useEffect } from "react";
import { prepareAnchorJump, setLenis } from "@/lib/lenis";
import { usePrefersReducedMotion } from "@/hooks/use-media";

/**
 * Lenis smooth scrolling for mouse/trackpad users. Off under reduced motion, and skipped on
 * touch devices (Lenis leaves native touch scrolling alone anyway), so phones never download it.
 */
export function SmoothScroll() {
  const reduce = usePrefersReducedMotion();

  // Any same-page hash link (hero CTA, scroll hint, footer): measure sections before the jump.
  // Capture phase so this runs before Lenis' or Next's own click handling.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']");
      if (!(a instanceof HTMLAnchorElement)) return;
      if (a.pathname === location.pathname && a.hash.length > 1) void prepareAnchorJump();
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    let destroyed = false;
    let destroy = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (destroyed) return;
      const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });
      setLenis(lenis);
      // Lenis drives native window scrolling, so GSAP ScrollTrigger needs no extra wiring.
      destroy = () => {
        lenis.destroy();
        setLenis(null);
      };
    });
    return () => {
      destroyed = true;
      destroy();
    };
  }, [reduce]);

  return null;
}
