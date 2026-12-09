"use client";

import { useEffect, useRef } from "react";

/**
 * Vertical timeline whose accent line draws itself as you scroll (GSAP ScrollTrigger, scrubbed).
 * GSAP is imported only once the timeline approaches the viewport, keeping it off the critical path.
 * ScrollTrigger.refresh() momentarily resets the scroll position to measure, which would cancel a
 * smooth anchor jump or touch momentum, so setup and refreshes wait until scrolling is idle.
 * Under reduced motion the line is simply shown in full.
 */
/** Run `fn` once the page has not scrolled for `quiet` ms. Returns a cancel function. */
function whenScrollIdle(fn: () => void, quiet = 200) {
  let timer = window.setTimeout(run, quiet);
  function onScroll() {
    window.clearTimeout(timer);
    timer = window.setTimeout(run, quiet);
  }
  function run() {
    window.removeEventListener("scroll", onScroll);
    fn();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("scroll", onScroll);
  };
}

export function TimelineTrack({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;

    const start = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !root.current || !line.current) return;
      gsap.registerPlugin(ScrollTrigger);
      // Resizes are handled below (debounced, idle-only); mobile URL-bar resizes fire mid-scroll.
      ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" });
      const tween = gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      // Sections use content-visibility:auto, so page height changes as they render;
      // keep trigger positions in sync (debounced).
      let cancelIdle = () => {};
      const ro = new ResizeObserver(() => {
        cancelIdle();
        cancelIdle = whenScrollIdle(() => ScrollTrigger.refresh());
      });
      ro.observe(document.body);
      cleanup = () => {
        ro.disconnect();
        cancelIdle();
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        cleanup = whenScrollIdle(() => void start());
      },
      { rootMargin: "400px 0px" },
    );
    if (root.current) io.observe(root.current);

    return () => {
      cancelled = true;
      io.disconnect();
      cleanup();
    };
  }, []);

  return (
    <div ref={root} className="relative">
      <div
        aria-hidden
        className="bg-border absolute top-2 bottom-2 left-[0.6875rem] w-px sm:left-[0.9375rem]"
      />
      <div
        ref={line}
        aria-hidden
        className="timeline-progress from-accent via-accent to-warm absolute top-2 bottom-2 left-[0.6875rem] w-px origin-top bg-gradient-to-b sm:left-[0.9375rem]"
      />
      {children}
    </div>
  );
}
