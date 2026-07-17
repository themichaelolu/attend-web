"use client";

import { useMyEventsController } from "@/controllers/my-events/useMyEventsController";
import { MyEventsView } from "./MyEventsView";

export function MyEventsContainer() {
  const ctrl = useMyEventsController();
  return (
    <MyEventsView
      tab={ctrl.tab}
      onTabChange={ctrl.setTab}
      events={ctrl.events}
      isLoading={ctrl.isLoading}
      isError={ctrl.isError}
      onRetry={ctrl.retry}
      onSelectEvent={ctrl.goToEvent}
    />
  );
}
