"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

export type NetworkPalette = { primary: string; warm: string; violet: string; line: string };

type Graph = {
  positions: THREE.Vector3[];
  edges: [number, number][];
  adjacency: number[][];
};

/** Deterministic PRNG so the constellation looks the same on every load. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Nodes on a jittered Fibonacci sphere shell; each linked to its nearest neighbours. */
function buildGraph(count: number, seed = 7): Graph {
  const rand = mulberry32(seed);
  const positions: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const radius = 2.1 + rand() * 1.5;
    positions.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius + (rand() - 0.5) * 0.35,
        y * radius * 0.85 + (rand() - 0.5) * 0.35,
        Math.sin(theta) * r * radius + (rand() - 0.5) * 0.35,
      ),
    );
  }

  const K = 3;
  const maxDist = 1.35;
  const seen = new Set<string>();
  const edges: [number, number][] = [];
  const adjacency: number[][] = positions.map(() => []);
  positions.forEach((p, i) => {
    const nearest = positions
      .map((q, j) => ({ j, d: p.distanceTo(q) }))
      .filter(({ j, d }) => j !== i && d < maxDist)
      .sort((a, b) => a.d - b.d)
      .slice(0, K);
    for (const { j } of nearest) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push([i, j]);
      adjacency[i]!.push(j);
      adjacency[j]!.push(i);
    }
  });
  return { positions, edges, adjacency };
}

const tmp = new THREE.Object3D();
const tmpColor = new THREE.Color();

function Nodes({ graph, palette, glow }: { graph: Graph; palette: NetworkPalette; glow: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = graph.positions.length;

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const rand = mulberry32(11);
    graph.positions.forEach((p, i) => {
      const hub = graph.adjacency[i]!.length >= 5;
      tmp.position.copy(p);
      tmp.scale.setScalar(hub ? 1.6 : 0.6 + rand() * 0.6);
      tmp.updateMatrix();
      mesh.setMatrixAt(i, tmp.matrix);
      const roll = rand();
      tmpColor.set(roll < 0.1 ? palette.warm : roll < 0.2 ? palette.violet : palette.primary);
      mesh.setColorAt(i, tmpColor.multiplyScalar(glow));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [graph, palette, glow]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[0.026, 10, 10]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

function Edges({ graph, color, additive }: { graph: Graph; color: string; additive: boolean }) {
  const geometry = useMemo(() => {
    const arr = new Float32Array(graph.edges.length * 6);
    graph.edges.forEach(([a, b], i) => {
      const pa = graph.positions[a]!;
      const pb = graph.positions[b]!;
      arr.set([pa.x, pa.y, pa.z, pb.x, pb.y, pb.z], i * 6);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, [graph]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        color={color}
        transparent
        opacity={additive ? 0.22 : 0.3}
        depthWrite={false}
        blending={additive ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </lineSegments>
  );
}

/** Data pulses that walk the graph edge-to-edge, like messages passed between agents. */
function Pulses({
  graph,
  count,
  color,
  glow,
}: {
  graph: Graph;
  count: number;
  color: string;
  glow: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const state = useMemo(() => {
    const rand = mulberry32(23);
    return Array.from({ length: count }, () => {
      const edge = graph.edges[Math.floor(rand() * graph.edges.length)] ?? [0, 0];
      return { from: edge[0], to: edge[1], t: rand(), speed: 0.35 + rand() * 0.5 };
    });
  }, [graph, count]);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    tmpColor.set(color).multiplyScalar(glow * 1.4);
    for (let i = 0; i < count; i++) mesh.setColorAt(i, tmpColor);
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [color, glow, count]);

  useFrame((_, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    const dt = Math.min(delta, 0.05);
    state.forEach((p, i) => {
      p.t += dt * p.speed;
      if (p.t >= 1) {
        // Hop to a neighbour of the node we just reached.
        const next = graph.adjacency[p.to] ?? [];
        const choices = next.filter((n) => n !== p.from);
        p.from = p.to;
        p.to = choices[Math.floor(Math.random() * choices.length)] ?? next[0] ?? p.from;
        p.t = 0;
      }
      const a = graph.positions[p.from]!;
      const b = graph.positions[p.to]!;
      tmp.position.lerpVectors(a, b, p.t);
      tmp.scale.setScalar(Math.sin(Math.PI * p.t) * 1.2 + 0.05);
      tmp.updateMatrix();
      mesh.setMatrixAt(i, tmp.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[0.024, 8, 8]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

function Core({ color, distort }: { color: string; distort: boolean }) {
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.8, distort ? 12 : 3]} />
        {distort ? (
          <MeshDistortMaterial
            color={color}
            distort={0.28}
            speed={1.1}
            roughness={0.25}
            metalness={0.2}
            transparent
            opacity={0.4}
          />
        ) : (
          <meshStandardMaterial color={color} roughness={0.3} transparent opacity={0.45} />
        )}
      </mesh>
      <mesh scale={1.2}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

export type AgentNetworkProps = {
  nodeCount: number;
  pulseCount: number;
  palette: NetworkPalette;
  /** >1 pushes colours past 1.0 so bloom picks them up. */
  glow: number;
  additive: boolean;
  showCore: boolean;
  distortCore: boolean;
  /** Shared pointer position in [-1, 1] (window-wide, so the canvas can ignore pointer events). */
  pointer: React.RefObject<{ x: number; y: number }>;
};

export function AgentNetwork(props: AgentNetworkProps) {
  const { nodeCount, pulseCount, palette, glow, additive, showCore, distortCore, pointer } = props;
  const graph = useMemo(() => buildGraph(nodeCount), [nodeCount]);
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const { camera, size } = useThree();

  useFrame((_, delta) => {
    const g = group.current;
    const s = spin.current;
    if (!g || !s) return;
    const dt = Math.min(delta, 0.05);
    s.rotation.y += dt * 0.06;
    s.rotation.x += dt * 0.015;

    // Soft parallax towards the cursor.
    const p = pointer.current ?? { x: 0, y: 0 };
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, p.x * 0.35, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -p.y * 0.25, 3, dt);

    // Wide screens: sit to the right of the headline. Narrow: centred behind it.
    const wide = size.width / size.height > 1.15;
    g.position.x = THREE.MathUtils.damp(g.position.x, wide ? 3.1 : 0, 4, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, wide ? 0 : 0.6, 4, dt);

    // Camera dolly as the hero scrolls away.
    const progress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 9 + progress * 5, 6, dt);
  });

  return (
    <group ref={group} scale={0.88}>
      <group ref={spin}>
        <Edges graph={graph} color={palette.line} additive={additive} />
        <Nodes graph={graph} palette={palette} glow={glow} />
        {pulseCount > 0 && (
          <Pulses graph={graph} count={pulseCount} color={palette.warm} glow={glow} />
        )}
      </group>
      {showCore && <Core color={palette.primary} distort={distortCore} />}
    </group>
  );
}
