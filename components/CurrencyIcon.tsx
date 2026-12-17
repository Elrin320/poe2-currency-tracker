"use client";

import { useState } from "react";

export default function CurrencyIcon({
  src,
  alt,
  size = 32,
}: {
  src: string | null;
  alt: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className="flex items-center justify-center rounded-full bg-[var(--bg-panel-raised)] border border-[var(--border)] text-[10px] text-[var(--text-muted)] font-display"
      >
        {alt.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  // Official in-game icons, served directly from poe.ninja's CDN reference
  // (arbitrary external hosts, so next/image would need a wildcard remote
  // pattern anyway -- a plain <img> keeps this dependency-free).
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      onError={() => setFailed(true)}
      className="rounded-full bg-[var(--bg-panel-raised)] object-contain"
      style={{ width: size, height: size }}
    />
  );
}
