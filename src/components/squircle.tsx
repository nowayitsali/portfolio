"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// Rectangle with iOS-style superellipse ("squircle") corners.
// CSS `corner-shape: squircle` isn't supported in Safari, so the shape is
// drawn as a clip-path that is rebuilt whenever the element resizes.
function squirclePath(w: number, h: number, radius: number, n = 5, steps = 16) {
  const r = Math.min(radius, w / 2, h / 2);
  const e = 2 / n;
  const pts: string[] = [];
  const corner = (cx: number, cy: number, sx: number, sy: number, from: number, to: number) => {
    for (let i = 0; i <= steps; i++) {
      const t = from + ((to - from) * i) / steps;
      const x = cx + sx * r * Math.pow(Math.abs(Math.cos(t)), e);
      const y = cy + sy * r * Math.pow(Math.abs(Math.sin(t)), e);
      pts.push(`${x.toFixed(2)} ${y.toFixed(2)}`);
    }
  };
  const q = Math.PI / 2;
  corner(w - r, r, 1, -1, q, 0); // top right
  corner(w - r, h - r, 1, 1, 0, q); // bottom right
  corner(r, h - r, -1, 1, q, 0); // bottom left
  corner(r, r, -1, -1, 0, q); // top left
  return `M ${pts.join(" L ")} Z`;
}

export function Squircle({
  radius = 48,
  className,
  children,
}: {
  radius?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [clip, setClip] = React.useState<string>();

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w && h) setClip(`path("${squirclePath(w, h, radius)}")`);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [radius]);

  return (
    <div
      ref={ref}
      // rounded corners are the fallback until the clip-path is measured
      className={cn("overflow-hidden rounded-[1.75rem]", className)}
      style={clip ? { clipPath: clip, WebkitClipPath: clip } : undefined}
    >
      {children}
    </div>
  );
}
