"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import type { Group } from "three";

const MODEL_URL = "/models/shoe-placeholder.glb";

/**
 * Maps the product's named colors (as already used by ColorSelector) to a
 * hex tint applied to the model's "Upper" material. Falls back to the
 * site's orange accent for unrecognized names, so this never throws for
 * new color names added later.
 */
const COLOR_NAME_TO_HEX: Record<string, string> = {
  red: "#ef4444",
  black: "#18181b",
  white: "#f4f4f5",
  navy: "#1e3a8a",
  grey: "#71717a",
  gray: "#71717a",
  gold: "#d4af37",
  blue: "#2563eb",
  olive: "#556b2f",
  "neon green": "#39ff14",
};

function resolveTint(colorName: string | undefined): string {
  if (!colorName) {
    return "#ea580c";
  }

  return COLOR_NAME_TO_HEX[colorName.toLowerCase()] ?? "#ea580c";
}

interface ShoeModelProps {
  tint: string;
}

function ShoeModel({ tint }: ShoeModelProps) {
  const { scene } = useGLTF(MODEL_URL);
  const groupRef = useRef<Group>(null);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useMemo(() => {
    clonedScene.traverse((child) => {
      if (
        "isMesh" in child &&
        child.isMesh &&
        "material" in child &&
        child.material &&
        typeof child.material === "object" &&
        "name" in child.material &&
        child.material.name === "Upper" &&
        "color" in child.material
      ) {
        (child.material as { color: { set: (value: string) => void } }).color.set(tint);
      }
    });
  }, [clonedScene, tint]);

  useFrame((_state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return <primitive ref={groupRef} object={clonedScene} />;
}

useGLTF.preload(MODEL_URL);

interface ProductViewer3DSceneProps {
  colorName?: string;
}

export default function ProductViewer3DScene({ colorName }: ProductViewer3DSceneProps) {
  const tint = resolveTint(colorName);

  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: "low-power" }}
      camera={{ position: [1.8, 1.2, 2.4], fov: 40 }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 2]} intensity={1.2} />

      <Suspense fallback={null}>
        <ShoeModel tint={tint} />
        <Environment preset="city" />
      </Suspense>

      <OrbitControls
        enablePan={false}
        minDistance={1.5}
        maxDistance={4}
        autoRotate={false}
      />
    </Canvas>
  );
}