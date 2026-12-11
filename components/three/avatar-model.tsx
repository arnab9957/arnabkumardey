"use client";

import { Component, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, useGLTF } from "@react-three/drei";

/** Height of the model in scene units after normalisation (camera at z=9, fov 45). */
const TARGET_HEIGHT = 3.2;

type Props = {
  url: string;
  /** false = still pose (reduced motion). */
  animate: boolean;
  theme: "dark" | "light";
  pointer: React.RefObject<{ x: number; y: number }>;
};

/**
 * 3D portrait (GLB from an image-to-3D tool). Normalised to a fixed height whatever the
 * exporter's units, placed where the network's core sits, turning towards the pointer.
 */
function AvatarModelInner({ url, animate, theme, pointer }: Props) {
  // Meshopt only: Draco would fetch its decoder from a third-party CDN.
  const { scene } = useGLTF(url, false, true);
  const turn = useRef<THREE.Group>(null);

  const { model, scale, offset } = useMemo(() => {
    const model = scene.clone(true);
    model.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const mesh = o as THREE.Mesh;
        mesh.castShadow = false;
        mesh.receiveShadow = false;
      }
    });
    const box = new THREE.Box3().setFromObject(model);
    const dims = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = TARGET_HEIGHT / Math.max(dims.y, 1e-6);
    return { model, scale, offset: center.multiplyScalar(-1) };
  }, [scene]);

  useFrame((_, delta) => {
    const g = turn.current;
    if (!g || !animate) return;
    const dt = Math.min(delta, 0.05);
    const p = pointer.current ?? { x: 0, y: 0 };
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, p.x * 0.45, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, p.y * 0.15, 4, dt);
  });

  const dark = theme === "dark";
  const body = (
    <group ref={turn}>
      <group scale={scale}>
        <primitive object={model} position={offset} />
      </group>
    </group>
  );

  return (
    // Same spot as the network's core on wide screens (AgentNetwork moves to x = 3.1);
    // the scene only mounts the avatar on wide, landscape viewports.
    <group position={[3.1, -0.15, 0]}>
      {/* Neutral lights so the face isn't tinted by the network's coloured point lights. */}
      <hemisphereLight args={["#ffffff", dark ? "#1e293b" : "#cbd5e1", dark ? 1.1 : 1.4]} />
      <directionalLight position={[2, 3, 5]} intensity={dark ? 2.2 : 2.6} color="#ffffff" />
      {animate ? (
        <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
          {body}
        </Float>
      ) : (
        body
      )}
    </group>
  );
}

/** If the model is missing or fails to parse, render nothing; the network still shows. */
class AvatarBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV === "development") console.warn("Avatar model failed to load", error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function AvatarModel(props: Props) {
  return (
    <AvatarBoundary>
      <AvatarModelInner {...props} />
    </AvatarBoundary>
  );
}
