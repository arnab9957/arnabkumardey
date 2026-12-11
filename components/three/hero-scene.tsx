"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { siteConfig } from "@/siteConfig";
import { useMediaQuery } from "@/hooks/use-media";
import { AgentNetwork, type NetworkPalette } from "./agent-network";
// Own chunk: the GLTF loader and meshopt decoder are only fetched when the avatar is shown.
const AvatarModel = lazy(() =>
  import("./avatar-model").then((mod) => ({ default: mod.AvatarModel })),
);

/** The 3D portrait only on wide, landscape screens: on phones and portrait tablets the network
 * sits behind the headline, and the model download would cost mobile performance. */
const AVATAR_QUERY = "(min-width: 768px) and (min-aspect-ratio: 23/20)";

export type SceneQuality = "high" | "low";

/**
 * Checks the model file exists before mounting the loader, so a missing file means "no avatar"
 * rather than an uncaught loader error in the console. Only runs when the avatar would show.
 */
function useModelAvailable(url: string, wanted: boolean) {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    if (!wanted || !url) return;
    let cancelled = false;
    fetch(url, { method: "HEAD" })
      .then((res) => !cancelled && setAvailable(res.ok))
      .catch(() => !cancelled && setAvailable(false));
    return () => {
      cancelled = true;
    };
  }, [url, wanted]);
  return available;
}

const palettes: Record<"dark" | "light", NetworkPalette> = {
  dark: { primary: "#22d3ee", warm: "#fb923c", violet: "#a78bfa", line: "#38bdf8" },
  light: { primary: "#0e7490", warm: "#c2410c", violet: "#7c3aed", line: "#0e7490" },
};

type Props = {
  quality: SceneQuality;
  /** false = render a single still frame (reduced motion). */
  animate: boolean;
  /** false when the hero is scrolled out of view: stop the render loop. */
  visible: boolean;
  theme: "dark" | "light";
  pointer: React.RefObject<{ x: number; y: number }>;
};

/** Default export so it can be loaded with next/dynamic (ssr: false). */
export default function HeroScene({ quality, animate, visible, theme, pointer }: Props) {
  // Drops to "low" if the GPU can't keep up (PerformanceMonitor decline).
  const [degraded, setDegraded] = useState(false);
  const low = quality === "low" || degraded;
  const dark = theme === "dark";
  const bloom = !low && dark;
  const roomForAvatar = useMediaQuery(AVATAR_QUERY);
  const wantAvatar = Boolean(siteConfig.avatarModel) && roomForAvatar;
  const showAvatar = useModelAvailable(siteConfig.avatarModel, wantAvatar) && wantAvatar;

  return (
    <Canvas
      frameloop={animate && visible ? "always" : "demand"}
      dpr={low ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 45, near: 0.1, far: 50 }}
      gl={{ antialias: !low, alpha: true, powerPreference: low ? "low-power" : "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDegraded(true)} flipflops={3} />
      <AdaptiveDpr pixelated />
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 6]} intensity={40} color={palettes[theme].primary} />
      <pointLight position={[-5, -3, 2]} intensity={20} color={palettes[theme].warm} />
      <AgentNetwork
        nodeCount={low ? 130 : 220}
        pulseCount={animate ? (low ? 18 : 42) : 0}
        palette={palettes[theme]}
        glow={bloom ? 1.8 : 1}
        additive={dark}
        showCore={!low && !showAvatar}
        distortCore={!low && animate}
        pointer={pointer}
      />
      {showAvatar && (
        // Loads after the network is on screen; a missing or broken model renders nothing.
        <Suspense fallback={null}>
          <AvatarModel
            url={siteConfig.avatarModel}
            animate={animate}
            theme={theme}
            pointer={pointer}
          />
        </Suspense>
      )}
      {bloom && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.9} luminanceSmoothing={0.2} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
