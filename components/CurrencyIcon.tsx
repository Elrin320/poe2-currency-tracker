"use client";

import { useState } from "react";

// poe.ninja's PoE2 currency-exchange endpoint currently returns `icon: null`
// for every single entry (verified against live responses) -- there is no
// real artwork to load. Rather than show a bare placeholder, we generate a
// small, deterministic, good-looking badge per currency: a gradient colored
// by its category plus the id's hash, with its initials on top. Two
// currencies always get the same badge, and it never depends on the network.

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

const PALETTES: Record<string, [string, string]> = {
  "Basic Currency": ["#b08d57", "#6b5027"],
  Shards: ["#9ca3af", "#4b5563"],
  // Crafting-Assistant-specific buckets (see components/craft/MethodIcon.tsx)
  // -- distinct hues per mechanic so a row of generated badges (most craft
  // methods have no real hotlinked art yet) still reads at a glance instead
  // of all looking like the same dull circle.
  Essence: ["#9b7fd4", "#4a3878"],
  Omen: ["#5fa8d4", "#255272"],
  Alloy: ["#d6904a", "#7a4418"],
  Flux: ["#4fbfae", "#1f6459"],
  Fracturing: ["#d9c257", "#746519"],
  Other: ["#9c4330", "#4a1f16"],
};

function paletteFor(category: string, seed: number): [string, string] {
  const base = PALETTES[category] ?? PALETTES.Other;
  // Rotate the hue slightly per-id so currencies in the same category are
  // still visually distinguishable from one another, not identical discs.
  const hueShift = (seed % 40) - 20;
  return [shiftHue(base[0], hueShift), shiftHue(base[1], hueShift)];
}

function shiftHue(hex: string, degrees: number): string {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  let h = 0;
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  h = (h + degrees + 360) % 360;
  return `hsl(${h.toFixed(0)}, ${(s * 100).toFixed(0)}%, ${(l * 100).toFixed(0)}%)`;
}

function initialsFor(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export default function CurrencyIcon({
  src,
  alt,
  category = "Other",
  size = 32,
}: {
  src: string | null;
  alt: string;
  category?: string;
  size?: number;
}) {
  const [externalFailed, setExternalFailed] = useState(false);

  // Prefer a real icon if poe.ninja ever supplies one (future-proofing);
  // fall back to our generated badge otherwise.
  if (src && !externalFailed) {
    return (
      // Arbitrary external host, chosen at runtime from poe.ninja's own data.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        onError={() => setExternalFailed(true)}
        className="bg-[var(--bg-panel-raised)] object-contain"
        style={{ width: size, height: size, clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)" }}
      />
    );
  }

  const seed = hashString(alt);
  const [c1, c2] = paletteFor(category, seed);
  const gradId = `g${seed}`;

  // A socketed hexagon rather than a plain disc — it reads as an item slot,
  // not a generic avatar badge, and gives the angular motif used elsewhere
  // on the site (panels, buttons) a counterpart at icon scale.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      style={{ flex: "none" }}
      aria-label={alt}
      role="img"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <polygon
        points="16,1 30,8.5 30,23.5 16,31 2,23.5 2,8.5"
        fill={`url(#${gradId})`}
        stroke="#36332c"
        strokeWidth="1"
      />
      <polygon
        points="16,1 30,8.5 30,23.5 16,31 2,23.5 2,8.5"
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1"
      />
      <text
        x="16"
        y="16.5"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="10.5"
        fontWeight="700"
        fill="#0a0b0d"
        style={{ fontFamily: "system-ui, sans-serif" }}
      >
        {initialsFor(alt)}
      </text>
    </svg>
  );
}
