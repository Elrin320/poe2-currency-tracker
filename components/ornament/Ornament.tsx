/**
 * Shared decorative primitives for the site's "worked metal, old parchment"
 * visual identity. Used sparingly -- one or two prominent panels per page --
 * rather than on every panel, so the ornament stays a signal of what matters
 * instead of becoming wallpaper.
 */
import type { ReactNode, CSSProperties } from "react";

const CORNER_PATH = (
  <>
    <path d="M2 20 L2 6 Q2 2 6 2 L20 2" stroke="#c9a35a" strokeWidth="1.4" fill="none" />
    <circle cx="2" cy="20" r="2" fill="#f0cf8a" />
    <circle cx="20" cy="2" r="2" fill="#f0cf8a" />
  </>
);

/** Four engraved corner brackets, absolutely positioned inside a `relative` parent. */
export function OrnateCorners({ size = 36, inset = 10 }: { size?: number; inset?: number }) {
  const style = { position: "absolute" as const, width: size, height: size, opacity: 0.85 };
  return (
    <>
      <svg viewBox="0 0 44 44" style={{ ...style, top: inset, left: inset }}>
        {CORNER_PATH}
      </svg>
      <svg viewBox="0 0 44 44" style={{ ...style, top: inset, right: inset, transform: "scaleX(-1)" }}>
        {CORNER_PATH}
      </svg>
      <svg viewBox="0 0 44 44" style={{ ...style, bottom: inset, left: inset, transform: "scaleY(-1)" }}>
        {CORNER_PATH}
      </svg>
      <svg viewBox="0 0 44 44" style={{ ...style, bottom: inset, right: inset, transform: "scale(-1,-1)" }}>
        {CORNER_PATH}
      </svg>
    </>
  );
}

/** Four small metal rivets at the corners of a `relative` parent, for the most prominent frame on a page. */
export function Rivets({ gap = 6 }: { gap?: number }) {
  const dot = {
    position: "absolute" as const,
    width: 9,
    height: 9,
    borderRadius: "50%",
    background: "radial-gradient(circle at 35% 30%, #f0cf8a, #8a713f 60%, #4a3a1c 100%)",
    boxShadow: "0 1px 2px rgba(0,0,0,0.6)",
  };
  return (
    <>
      <span style={{ ...dot, top: gap, left: gap }} />
      <span style={{ ...dot, top: gap, right: gap }} />
      <span style={{ ...dot, bottom: gap, left: gap }} />
      <span style={{ ...dot, bottom: gap, right: gap }} />
    </>
  );
}

/** Small crimson wax seal, for the one moment per page that deserves a flourish. */
export function SealBadge({
  title,
  className,
  style,
}: {
  title?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={className}
      title={title}
      style={{ width: 52, height: 52, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.55))", ...style }}
    >
      <svg viewBox="0 0 60 60" width="100%" height="100%">
        <defs>
          <radialGradient id="ornament-wax" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#b8372f" />
            <stop offset="55%" stopColor="#7a1f1f" />
            <stop offset="100%" stopColor="#4a1212" />
          </radialGradient>
        </defs>
        <path
          d="M30 2 C40 2 46 6 50 12 C56 16 58 24 56 32 C58 40 54 48 46 52 C40 58 32 58 24 54 C16 58 8 54 5 46 C-1 40 1 30 4 24 C1 16 6 8 14 5 C20 0 26 1 30 2 Z"
          fill="url(#ornament-wax)"
        />
        <path
          d="M30 14 L34 26 L46 26 L36 33 L40 45 L30 37 L20 45 L24 33 L14 26 L26 26 Z"
          fill="#e8c88a"
          opacity={0.85}
        />
      </svg>
    </div>
  );
}

/** Thin gradient rule with a single drip, used once under a hero headline -- not a motif to repeat per-section. */
export function BloodRule({ width = 120 }: { width?: number }) {
  return (
    <svg viewBox="0 0 120 6" width={width} height={6} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ornament-blood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7a1f1f" stopOpacity="0" />
          <stop offset="50%" stopColor="#a8342f" />
          <stop offset="100%" stopColor="#7a1f1f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="0" y="2" width="120" height="1.4" fill="url(#ornament-blood)" />
      <path d="M58 3 q2 5 4 6 q2 -1 0 -6 Z" fill="#8a2420" />
    </svg>
  );
}

const FLEURON = (
  <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">
    <path d="M6.5 0 L8 5 L13 6.5 L8 8 L6.5 13 L5 8 L0 6.5 L5 5 Z" fill="#c9a35a" />
  </svg>
);

/** A hairline rule flanked by a gold fleuron and a centered label, used in place of a plain eyebrow/heading above a dense list or table. */
export function PlaqueDivider({ label }: { label: string }) {
  return (
    <div className="plaque-divider">
      <div className="plaque-line" />
      {FLEURON}
      <span className="plaque-label">{label}</span>
      {FLEURON}
      <div className="plaque-line right" />
    </div>
  );
}

/** Aged-parchment callout for the project's honesty notes (confidence caveats, verification notes) -- a deliberately different material so these never blend into ordinary UI chrome. */
export function ParchmentNote({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="parchment-note px-6 py-5">
      <p className="parchment-label mb-2">{label}</p>
      <p className="font-body italic text-[14.5px] leading-relaxed" style={{ color: "#42331c" }}>
        {children}
      </p>
    </div>
  );
}
