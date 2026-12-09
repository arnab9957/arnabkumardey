import type Lenis from "lenis";

/** Module-level handle to the active Lenis instance (null when reduced motion or not mounted). */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;

let measured = false;
let settled: Promise<void> = Promise.resolve();

/**
 * Sections use `content-visibility: auto`, so ones never rendered have a placeholder height and an
 * anchor target computed now would be wrong by the time the scroll ends. Render them all once
 * (only before the first jump); their real heights are remembered afterwards. Returns a promise
 * that resolves once layout and the browser's scroll-anchoring correction have settled.
 */
export function prepareAnchorJump(): Promise<void> {
  if (measured || typeof document === "undefined") return settled;
  measured = true;
  const root = document.documentElement;
  root.classList.add("cv-measure");
  void root.offsetHeight; // force the layout now, before anyone reads positions
  settled = new Promise((resolve) =>
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        root.classList.remove("cv-measure");
        // Sections above the viewport may have changed height and scroll anchoring moved the
        // native scroll position; Lenis tracks its own copy, so resync it.
        instance?.scrollTo(window.scrollY, { immediate: true, force: true });
        resolve();
      }),
    ),
  );
  return settled;
}

/**
 * Smooth-scroll to an element id or the top, falling back to native scrolling.
 * Offset is 0 because Lenis (like native scrollIntoView) already honours the sections' scroll-margin-top.
 */
export async function scrollToTarget(target: string | number, offset = 0) {
  if (typeof target === "string") await prepareAnchorJump();
  if (instance) {
    instance.scrollTo(target, { offset: typeof target === "number" ? 0 : offset });
    return;
  }
  const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
    return;
  }
  const el = document.querySelector<HTMLElement>(target);
  if (!el) return;
  const topOf = () =>
    el.getBoundingClientRect().top +
    window.scrollY -
    (Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
  window.scrollTo({ top: topOf(), behavior });
  // Long native smooth scrolls can stop short; once scrolling ends, finish the last stretch.
  if (behavior === "smooth" && "onscrollend" in window) {
    window.addEventListener(
      "scrollend",
      () => {
        const top = topOf();
        if (Math.abs(top - window.scrollY) > 4) window.scrollTo({ top, behavior });
      },
      { once: true },
    );
  }
}
