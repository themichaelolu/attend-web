"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { OfflineBanner } from "@/components/ui/OfflineBanner";
import { CreateEventModal } from "@/views/create-event/CreateEventModal";
import type { User } from "@/models/user.model";

interface AppShellClientProps {
  me: User;
  hostingHint?: { title: string; daysAway: number; goingCount: number };
  children: ReactNode;
}

export function AppShellClient({ me, hostingHint, children }: AppShellClientProps) {
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <div className="flex h-dvh">
      <Sidebar me={me} hostingHint={hostingHint} onCreate={() => setCreateOpen(true)} />
      <div className="flex flex-1 flex-col overflow-y-auto" style={{ background: "var(--bg)" }}>
        <OfflineBanner />
        {children}
      </div>
      {createOpen && <CreateEventModal onClose={() => setCreateOpen(false)} />}
    </div>
  );
}
