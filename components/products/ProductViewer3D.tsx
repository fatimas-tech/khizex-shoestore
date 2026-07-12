"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const ProductViewer3DScene = dynamic(
  () => import("@/components/products/ProductViewer3DScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <span className="text-sm text-zinc-500">Loading 3D view…</span>
      </div>
    ),
  },
);

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl");
    return context !== null;
  } catch {
    return false;
  }
}

interface ProductViewer3DProps {
  fallbackImageUrl: string;
  fallbackImageAlt: string;
  colorName?: string;
  className?: string;
}

export default function ProductViewer3D({
  fallbackImageUrl,
  fallbackImageAlt,
  colorName,
  className,
}: ProductViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  // WebGL support only exists client-side, so it's checked after mount
  // rather than assumed during SSR.
  useEffect(() => {
    setHasWebGL(isWebGLAvailable());
  }, []);

  // Pause/resume the 3D canvas based on visibility so it doesn't keep
  // rendering (and draining battery) when scrolled out of view.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const showFallback = hasWebGL === false;

  return (
    <div
      ref={containerRef}
      className={
        className ??
        "relative aspect-square overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900"
      }
    >
      {showFallback || hasWebGL === null ? (
        <Image
          src={fallbackImageUrl}
          alt={fallbackImageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      ) : isInView ? (
        <ProductViewer3DScene colorName={colorName} />
      ) : (
        // Offscreen: render the lightweight static image instead of an
        // idle WebGL canvas, and let the IntersectionObserver above swap
        // back to the 3D scene once it re-enters the viewport.
        <Image
          src={fallbackImageUrl}
          alt={fallbackImageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      )}
    </div>
  );
}