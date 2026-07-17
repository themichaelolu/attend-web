"use client";

import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { Icon } from "./Icon";

export function OfflineBanner() {
  const online = useOnlineStatus();
  if (online) return null;

  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium"
      style={{ background: "var(--ink)", color: "var(--bg)", fontFamily: "var(--font-ui)" }}
    >
      <Icon.Wifi />
      You&rsquo;re offline — some actions are paused until you reconnect.
    </div>
  );
}
