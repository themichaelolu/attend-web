import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

interface TopBarProps {
  title?: string;
  sub?: string;
  action?: ReactNode;
  showSearch?: boolean;
}

export function TopBar({ title, sub, action, showSearch = !title }: TopBarProps) {
  return (
    <div
      className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 px-7"
      style={{ borderBottom: "1px solid var(--ink-06)", background: "var(--bg)" }}
    >
      {title ? (
        <div className="flex-1">
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, letterSpacing: -0.5, color: "var(--ink)" }}>
            {title}
          </div>
          {sub && (
            <div className="mt-1" style={{ fontFamily: "var(--font-ui)", fontSize: 12, color: "var(--ink-50)" }}>
              {sub}
            </div>
          )}
        </div>
      ) : showSearch ? (
        <div
          className="flex h-9.5 max-w-[380px] flex-1 items-center gap-2.5 rounded-[10px] px-3"
          style={{ background: "var(--surface)", border: "1px solid var(--ink-08)" }}
        >
          <Icon.Search className="h-4 w-4" style={{ color: "var(--ink-50)" }} />
          <input
            placeholder="Search events, people, or paste a link"
            className="flex-1 bg-transparent text-[13px] outline-none"
            style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}
          />
          <span
            className="rounded px-1.5 py-0.5 text-[10px]"
            style={{ color: "var(--ink-50)", background: "var(--ink-06)", fontFamily: "var(--font-mono)" }}
          >
            ⌘K
          </span>
        </div>
      ) : (
        <div className="flex-1" />
      )}

      {action}

      <button
        aria-label="Notifications"
        className="relative flex h-9 w-9 items-center justify-center rounded-[10px]"
        style={{ background: "var(--surface)", border: "1px solid var(--ink-08)", color: "var(--ink)" }}
      >
        <Icon.Bell />
        <span
          className="absolute top-1.5 right-1.5 h-1.75 w-1.75 rounded-full"
          style={{ background: "var(--danger)", border: "1.5px solid var(--surface)" }}
        />
      </button>
    </div>
  );
}
