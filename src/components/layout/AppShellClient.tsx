"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { OfflineBanner } from "@/components/ui/OfflineBanner";
import { CreateEventModal } from "@/views/create-event/CreateEventModal";
import { useIsOnboarded } from "@/hooks/useIsOnboarded";
import type { User } from "@/models/user.model";

interface AppShellClientProps {
  me: User;
  hostingHint?: { title: string; daysAway: number; goingCount: number };
  children: ReactNode;
}

export function AppShellClient({ me, hostingHint, children }: AppShellClientProps) {
  const router = useRouter();
  const [createOpen, setCreateOpen] = useState(false);

  // First-visit gate: send anyone who hasn't finished onboarding to the
  // marketing landing page, which is the front of the funnel (/landing →
  // /welcome → app). The status reads `false` during SSR and the first client
  // paint, so the app shell renders a blank surface (never a flash of content)
  // until either the status resolves to onboarded or the redirect fires.
  const onboarded = useIsOnboarded();
  useEffect(() => {
    if (!onboarded) router.replace("/landing");
  }, [onboarded, router]);

  if (!onboarded) {
    return <div style={{ minHeight: "100dvh", background: "var(--bg)" }} />;
  }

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
