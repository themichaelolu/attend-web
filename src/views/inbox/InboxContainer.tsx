"use client";

import { useInboxController } from "@/controllers/inbox/useInboxController";
import { InboxView } from "./InboxView";

export function InboxContainer() {
  const ctrl = useInboxController();
  return (
    <InboxView
      notifications={ctrl.notifications}
      isLoading={ctrl.isLoading}
      isError={ctrl.isError}
      onRetry={ctrl.retry}
      onSelectEvent={ctrl.goToEvent}
    />
  );
}
