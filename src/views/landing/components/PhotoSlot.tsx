import type { CSSProperties } from "react";

interface PhotoSlotProps {
  /** The design's `image-slot` placeholder copy — says what belongs here. */
  label: string;
  hue?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Stands in for the design's `<image-slot>` custom element. Renders intentional
 * placeholder art (warm duotone + grain) with the art-direction note, so layout
 * is final and real photography can be dropped in later without touching it.
 */
export function PhotoSlot({ label, hue = 22, className, style }: PhotoSlotProps) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: `linear-gradient(145deg,
          oklch(72% 0.15 ${hue}) 0%,
          oklch(58% 0.16 ${(hue + 24) % 360}) 45%,
          oklch(42% 0.12 ${(hue + 300) % 360}) 100%)`,
        ...style,
      }}
    >
      {/* Film grain so the placeholder reads as art direction, not a missing asset */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.5) 0.6px, transparent 0.6px)",
          backgroundSize: "5px 5px",
          opacity: 0.16,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            lineHeight: 1.5,
            letterSpacing: 0.4,
            textAlign: "center",
            color: "rgba(255,255,255,0.82)",
            textTransform: "uppercase",
            maxWidth: 260,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
