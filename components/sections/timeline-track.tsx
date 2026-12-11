"use client";

import { useEffect, useRef } from "react";

/**
 * Vertical timeline whose accent line draws itself as you scroll. Plain scroll + rAF, no animation
 * library: the line starts when the track's top reaches 70% of the viewport and is complete when
 * its bottom reaches 60%. Positions are read on every frame, so height changes from
 * content-visibility sections need no refresh. Work only happens while the track is near view.
 * Under reduced motion (or before JS) the line is drawn in full by CSS (.timeline-progress).
 */
export function TimelineTrack({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const bar = line.current;
    if (!el || !bar || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Eases the line towards the scroll position, like a scrubbed tween.
    bar.style.transition = "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const { top, height } = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (0.7 * vh - top) / (height + 0.1 * vh)));
      bar.style.transform = `scaleY(${progress})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    let listening = false;
    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      const method = on ? "addEventListener" : "removeEventListener";
      window[method]("scroll", schedule, { passive: true });
      window[method]("resize", schedule, { passive: true });
      if (on) schedule();
    };
    const io = new IntersectionObserver(([entry]) => listen(entry?.isIntersecting ?? false), {
      rootMargin: "200px 0px",
    });
    io.observe(el);

    return () => {
      io.disconnect();
      listen(false);
      cancelAnimationFrame(frame);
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
