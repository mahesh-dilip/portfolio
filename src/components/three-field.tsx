"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function makePositions(count: number, spread: number, flatten: number) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = spread * (0.45 + Math.random() * 0.55);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * flatten;
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
}

function Layer({
  count,
  spread,
  flatten,
  color,
  size,
  opacity,
  speed,
}: {
  count: number;
  spread: number;
  flatten: number;
  color: string;
  size: number;
  opacity: number;
  speed: number;
}) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(
    () => makePositions(count, spread, flatten),
    [count, spread, flatten]
  );

  useFrame((state, delta) => {
    const p = ref.current;
    if (!p) return;
    p.rotation.y += delta * speed;
    const t = state.clock.elapsedTime;
    p.rotation.x = Math.sin(t * 0.08) * 0.12;
    // gentle mouse parallax
    p.rotation.y += state.pointer.x * delta * 0.4;
    p.rotation.x += state.pointer.y * delta * 0.2;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ThreeField() {
  return (
    <Canvas
      camera={{ position: [0, 0, 13], fov: 58 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Layer
        count={2400}
        spread={11}
        flatten={0.55}
        color="#c9f24e"
        size={0.028}
        opacity={0.85}
        speed={0.05}
      />
      <Layer
        count={1600}
        spread={16}
        flatten={0.7}
        color="#cfc7b2"
        size={0.022}
        opacity={0.4}
        speed={0.03}
      />
    </Canvas>
  );
}
