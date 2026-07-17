import type { ReactNode } from "react";
import type { EventCover } from "@/models/event.model";

interface CoverProps {
  cover: EventCover | null | undefined;
  height?: number;
  rounded?: number;
  title?: string;
  children?: ReactNode;
  className?: string;
}

export function Cover({ cover, height = 200, rounded = 24, title, children, className }: CoverProps) {
  let background: string;
  if (!cover) {
    background = "linear-gradient(135deg, var(--primary-50), var(--primary-20))";
  } else if (cover.kind === "gradient") {
    const [a, b, c] = cover.hues;
    background = `radial-gradient(120% 100% at 0% 0%, oklch(85% 0.13 ${a}) 0%, transparent 60%),
      radial-gradient(110% 90% at 100% 100%, oklch(80% 0.14 ${b}) 0%, transparent 55%),
      radial-gradient(100% 100% at 50% 50%, oklch(88% 0.10 ${c}) 0%, oklch(75% 0.10 ${a}) 100%)`;
  } else {
    const h = cover.hue;
    background = `repeating-linear-gradient(135deg, oklch(85% 0.10 ${h}) 0 12px, oklch(80% 0.12 ${h}) 12px 24px)`;
  }

  return (
    <div
      className={`relative overflow-hidden ${className ?? ""}`}
      style={{ height, borderRadius: rounded, background }}
    >
      {cover?.kind === "stripes" && (
        <div
          className="absolute inset-0 flex items-center justify-center uppercase"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "rgba(0,0,0,0.5)",
            letterSpacing: 1.5,
          }}
        >
          {title || "cover"}
        </div>
      )}
      {children}
    </div>
  );
}
