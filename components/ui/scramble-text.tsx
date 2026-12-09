"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media";

const GLYPHS = "!<>-_\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/**
 * Scrambles Latin text into place when it scrolls into view.
 * - Layout-stable: the real text stays in flow (invisible) and the scramble is drawn on top,
 *   so glyph widths never re-wrap the line and shift the page.
 * - Text already on screen at load is left alone (no "real text → noise → real text" flash).
 * - Non-Latin scripts (Bengali, Devanagari) and reduced-motion users get the plain text.
 */
export function ScrambleText({ text, duration = 900 }: { text: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = usePrefersReducedMotion();
  const [out, setOut] = useState<string | null>(null);
  const skip = useRef<boolean | null>(null);
  const latin = /^[\x20-\x7E·’'–—]*$/.test(text);

  useEffect(() => {
    // Decide once, at mount: was the title already visible on first paint?
    if (skip.current === null && ref.current) {
      skip.current = ref.current.getBoundingClientRect().top < window.innerHeight;
    }
  }, []);

  useEffect(() => {
    if (!inView || reduce || !latin || skip.current) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const revealed = Math.floor(p * text.length);
      setOut(
        p >= 1
          ? null
          : text
              .split("")
              .map((ch, i) =>
                i < revealed || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
              )
              .join(""),
      );
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, latin, text, duration]);

  return (
    <span ref={ref} className="relative block">
      {/* Transparent (not visibility:hidden) so it stays in the accessibility tree while the overlay animates. */}
      <span className={out === null ? undefined : "text-transparent"}>{text}</span>
      {out !== null && (
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {out}
        </span>
      )}
    </span>
  );
}
