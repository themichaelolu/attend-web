"use client";

import { useEventDetailController } from "@/controllers/event-detail/useEventDetailController";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import { EventDetailView } from "./EventDetailView";

export function EventDetailContainer({
  eventId,
  initialDetail,
}: {
  eventId: string;
  initialDetail: EventDetail | null;
}) {
  const controller = useEventDetailController({ eventId, initialDetail });

  return (
    <EventDetailView
      detail={controller.detail}
      me={controller.me}
      myRsvp={controller.myRsvp}
      isHost={controller.isHost}
      isLoading={controller.isLoading}
      isError={controller.isError}
      isNotFound={controller.isNotFound}
      online={controller.online}
      confettiTrigger={controller.confettiTrigger}
      onRetry={controller.retry}
      onSetRsvp={controller.setMyRsvp}
      isRsvpPending={controller.isRsvpPending}
      onPostComment={controller.postComment}
      isCommentPending={controller.isCommentPending}
      onBack={controller.goBack}
      onGoToDashboard={controller.goToDashboard}
      onGoToCheckout={controller.goToCheckout}
    />
  );
}
