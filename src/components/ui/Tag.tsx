import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  primary?: boolean;
  className?: string;
}

export function Tag({ children, primary = false, className }: TagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${className ?? ""}`}
      style={{
        background: primary ? "var(--primary-20)" : "var(--ink-06)",
        color: primary ? "var(--primary-ink)" : "var(--ink-70)",
        fontFamily: "var(--font-ui)",
      }}
    >
      {children}
    </span>
  );
}
