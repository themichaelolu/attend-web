"use client";

import { useDashboardController } from "@/controllers/dashboard/useDashboardController";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import { DashboardView } from "./DashboardView";

export function DashboardContainer({
  eventId,
  initialDetail,
}: {
  eventId: string;
  initialDetail: EventDetail | null;
}) {
  const controller = useDashboardController({ eventId, initialDetail });

  return (
    <DashboardView
      event={controller.event}
      isLoading={controller.isLoading}
      isError={controller.isError}
      overview={controller.overview}
      guests={controller.guests}
      onCheckIn={controller.checkIn}
      onNudge={controller.nudge}
      onBack={controller.goBack}
    />
  );
}
