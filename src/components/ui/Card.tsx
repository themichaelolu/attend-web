import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Card({ title, right, children, className }: CardProps) {
  return (
    <div
      className={`rounded-2xl border p-5 ${className ?? ""}`}
      style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}
    >
      {title && (
        <div className="flex items-baseline justify-between">
          <div
            className="text-[10px] font-bold uppercase"
            style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.4 }}
          >
            {title}
          </div>
          {right}
        </div>
      )}
      <div className={title ? "mt-3.5" : undefined}>{children}</div>
    </div>
  );
}
