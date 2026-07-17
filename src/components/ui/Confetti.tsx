"use client";

import { useMemo, type CSSProperties } from "react";

interface Piece {
  id: string;
  x: number;
  dx: number;
  dy: number;
  dr: number;
  hue: number;
  w: number;
  shape: number;
  delay: number;
}

function generatePieces(seed: number): Piece[] {
  const hues = [142, 80, 60, 28, 320, 200];
  return Array.from({ length: 32 }, (_, i) => ({
    id: `${seed}_${i}`,
    x: 50 + (Math.random() - 0.5) * 30,
    dx: (Math.random() - 0.5) * 80,
    dy: -(Math.random() * 60 + 40),
    dr: (Math.random() - 0.5) * 720,
    hue: hues[i % hues.length],
    w: Math.random() * 6 + 6,
    shape: i % 3,
    delay: Math.random() * 60,
  }));
}

/**
 * One-shot confetti burst — the single moment of delight, fired on RSVP
 * "going". Pieces are re-derived (not stored) whenever `trigger` changes; the
 * CSS animation holds them at opacity 0 afterward, so nothing needs clearing.
 */
export function Confetti({ trigger }: { trigger: number }) {
  const pieces = useMemo(() => (trigger ? generatePieces(trigger) : []), [trigger]);

  return (
    <div className="pointer-events-none absolute inset-0 z-200 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={
            {
              top: "60%",
              left: `${p.x}%`,
              width: p.w,
              height: p.shape === 1 ? p.w * 0.5 : p.w,
              background: `oklch(75% 0.18 ${p.hue})`,
              borderRadius: p.shape === 2 ? "50%" : 2,
              animation: `confettiFly 1300ms cubic-bezier(0.2, 0.7, 0.3, 1) ${p.delay}ms forwards`,
              "--dx": `${p.dx}vw`,
              "--dy": `${p.dy}vh`,
              "--dr": `${p.dr}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
