"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import type { User } from "@/models/user.model";

interface NavItemDef {
  href: string;
  label: string;
  icon: ReactNode;
  badge?: number;
}

interface SidebarProps {
  me: User;
  onCreate: () => void;
  hostingHint?: { title: string; daysAway: number; goingCount: number };
}

export function Sidebar({ me, onCreate, hostingHint }: SidebarProps) {
  const pathname = usePathname();

  const items: NavItemDef[] = [
    { href: "/", label: "Discover", icon: <Icon.Home />, badge: 4 },
    { href: "/my", label: "My events", icon: <Icon.Calendar /> },
    { href: "/inbox", label: "Inbox", icon: <Icon.Inbox />, badge: 2 },
    { href: "/profile", label: "Profile", icon: <Icon.User /> },
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav
      aria-label="Main"
      className="flex h-full w-58 shrink-0 flex-col p-3.5"
      style={{ background: "var(--bg)", borderRight: "1px solid var(--ink-08)" }}
    >
      <div className="flex items-center gap-2.5 px-2 pb-4.5">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-[10px] italic"
          style={{ background: "var(--primary)", color: "var(--on-primary)", fontFamily: "var(--font-display)", fontSize: 22 }}
        >
          a
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 24, letterSpacing: -0.4, color: "var(--ink)" }}>
          attend<span style={{ color: "var(--primary-ink)", fontStyle: "italic" }}>.</span>
        </div>
      </div>

      <button
        onClick={onCreate}
        className="mb-3.5 flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold cursor-pointer"
        style={{ background: "var(--ink)", color: "var(--bg)", fontFamily: "var(--font-ui)" }}
      >
        <Icon.Plus className="h-4.5 w-4.5" />
        New event
      </button>

      <div className="flex flex-col gap-0.5">
        {items.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium"
              style={{
                background: active ? "var(--surface)" : "transparent",
                border: active ? "1px solid var(--ink-08)" : "1px solid transparent",
                color: active ? "var(--ink)" : "var(--ink-70)",
                fontFamily: "var(--font-ui)",
              }}
            >
              {item.icon}
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span
                  className="min-w-[18px] rounded-full px-1.5 text-center text-[11px] font-bold"
                  style={{
                    background: active ? "var(--primary)" : "var(--ink-06)",
                    color: active ? "var(--on-primary)" : "var(--ink-70)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>

      <div className="flex-1" />

      {hostingHint && (
        <div className="rounded-2xl p-3.5" style={{ background: "var(--primary-10)" }}>
          <div
            className="text-[10px] font-bold uppercase"
            style={{ color: "var(--primary-ink)", fontFamily: "var(--font-mono)", letterSpacing: 1.4 }}
          >
            Hosting
          </div>
          <div className="mt-1.5 text-[13px] leading-snug" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
            {hostingHint.title} in <b>{hostingHint.daysAway} days</b> · {hostingHint.goingCount} going so far.
          </div>
        </div>
      )}

      <Link
        href="/profile"
        className="mt-3 flex items-center gap-2.5 rounded-xl p-2"
        style={{ background: "var(--surface)", border: "1px solid var(--ink-06)" }}
      >
        <Avatar user={me} size={32} />
        <div className="min-w-0 flex-1">
          <div
            className="truncate text-[13px] font-semibold"
            style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}
          >
            {me.name}
          </div>
          <div className="text-[10px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)" }}>
            {me.handle}
          </div>
        </div>
      </Link>
    </nav>
  );
}
