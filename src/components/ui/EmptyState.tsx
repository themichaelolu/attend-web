import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center gap-3 rounded-2xl border px-8 py-12 text-center ${className ?? ""}`}
      style={{ borderColor: "var(--ink-08)", background: "var(--surface)" }}
    >
      <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--ink)" }}>{title}</div>
      {description && (
        <div style={{ fontFamily: "var(--font-ui)", fontSize: 14, color: "var(--ink-50)" }}>{description}</div>
      )}
      {action}
    </div>
  );
}
