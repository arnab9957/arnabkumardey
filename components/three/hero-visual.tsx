"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { m, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/use-media";
import type { SceneQuality } from "./hero-scene";

// Three.js is only fetched on the client, after first paint.
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

/** "none" = no WebGL; "software" = CPU rasteriser (SwiftShader/llvmpipe): too slow for the scene. */
function probeWebGL(): "none" | "software" | "gpu" {
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ??
      canvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return "none";
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|llvmpipe|software|basic render/i.test(renderer) ? "software" : "gpu";
  } catch {
    return "none";
  }
}

function detectQuality(): SceneQuality {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const small = window.matchMedia("(max-width: 767px)").matches;
  const weakCpu = (nav.hardwareConcurrency ?? 8) <= 4;
  const lowMem = (nav.deviceMemory ?? 8) <= 4;
  const saveData = nav.connection?.saveData === true;
  return small || weakCpu || lowMem || saveData ? "low" : "high";
}

/**
 * Hero backdrop: a CSS gradient placeholder renders immediately (so LCP is the
 * headline, not the canvas); the WebGL scene mounts once the browser is idle.
 */
export function HeroVisual({ label }: { label: string }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const reduce = usePrefersReducedMotion();
  const { resolvedTheme } = useTheme();
  const [mode, setMode] = useState<"pending" | "webgl" | "static">("pending");
  const [quality, setQuality] = useState<SceneQuality>("low");
  const [visible, setVisible] = useState(true);

  const { scrollYProgress } = useScroll({ target: wrapper, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    if (probeWebGL() !== "gpu") {
      setMode("static");
      return;
    }
    const q = detectQuality();
    setQuality(q);
    const start = () => setMode("webgl");

    // Low-power devices: wait for the first interaction so the scene never competes with page load.
    if (q === "low") {
      const events = ["pointerdown", "touchstart", "scroll", "keydown", "wheel"] as const;
      const once = () => {
        events.forEach((e) => window.removeEventListener(e, once));
        start();
      };
      events.forEach((e) => window.addEventListener(e, once, { passive: true, once: true }));
      return () => events.forEach((e) => window.removeEventListener(e, once));
    }
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 600);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce]);

  return (
    <div
      ref={wrapper}
      role="img"
      aria-label={label}
      className="absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Placeholder / static fallback */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 72% 45%, var(--accent-soft), transparent 70%), radial-gradient(ellipse 35% 35% at 80% 60%, var(--warm-soft), transparent 70%)",
        }}
      />
      {mode === "webgl" && (
        <m.div className="absolute inset-0" style={{ opacity }}>
          <m.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <HeroScene
              quality={reduce ? "low" : quality}
              animate={!reduce}
              visible={visible}
              theme={resolvedTheme === "light" ? "light" : "dark"}
              pointer={pointer}
            />
          </m.div>
        </m.div>
      )}
      {/* Readability scrim behind the headline */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--bg)_55%,transparent)_0%,transparent_70%)] md:bg-[linear-gradient(90deg,color-mix(in_srgb,var(--bg)_80%,transparent)_0%,color-mix(in_srgb,var(--bg)_35%,transparent)_45%,transparent_70%)]"
      />
      {/* Fade into the page at the bottom edge */}
      <div
        aria-hidden
        className="to-bg absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent"
      />
    </div>
  );
}
