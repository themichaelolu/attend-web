"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getEvent, type EventDetail } from "@/use-cases/events/get-event.use-case";
import { setRsvp } from "@/use-cases/rsvp/set-rsvp.use-case";
import { postComment } from "@/use-cases/comments/post-comment.use-case";
import { getCurrentUser } from "@/services/users.service";
import { rsvpStatusFor, type RsvpStatus } from "@/models/event.model";
import { CURRENT_USER_ID } from "@/models/user.model";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { applyOptimisticComment, applyOptimisticRsvp } from "./optimistic";

interface UseEventDetailControllerArgs {
  eventId: string;
  initialDetail?: EventDetail | null;
}

const eventQueryKey = (eventId: string) => ["event", eventId];

export function useEventDetailController({ eventId, initialDetail }: UseEventDetailControllerArgs) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const online = useOnlineStatus();
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const meQuery = useQuery({ queryKey: ["me"], queryFn: getCurrentUser });

  const query = useQuery({
    queryKey: eventQueryKey(eventId),
    queryFn: () => getEvent(eventId),
    initialData: initialDetail,
  });

  const detail = query.data ?? null;
  const myRsvp = detail ? rsvpStatusFor(detail.event, CURRENT_USER_ID) : null;
  const isHost = detail?.event.host.id === CURRENT_USER_ID;

  const rsvpMutation = useMutation({
    mutationFn: (status: RsvpStatus) => setRsvp(eventId, status),
    onMutate: async (status) => {
      await queryClient.cancelQueries({ queryKey: eventQueryKey(eventId) });
      const previous = queryClient.getQueryData<EventDetail | null>(eventQueryKey(eventId));
      if (previous && meQuery.data) {
        queryClient.setQueryData(eventQueryKey(eventId), applyOptimisticRsvp(previous, status, meQuery.data));
        if (rsvpStatusFor(previous.event, CURRENT_USER_ID) !== status && status === "going") {
          setConfettiTrigger((k) => k + 1);
        }
      }
      return { previous };
    },
    onError: (_err, _status, context) => {
      if (context?.previous !== undefined) {
        queryClient.setQueryData(eventQueryKey(eventId), context.previous);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: eventQueryKey(eventId) }),
  });

  const commentMutation = useMutation({
    mutationFn: (text: string) => postComment(eventId, text),
    onMutate: async (text) => {
      await queryClient.cancelQueries({ queryKey: eventQueryKey(eventId) });
      const previous = queryClient.getQueryData<EventDetail | null>(eventQueryKey(eventId));
      if (previous && meQuery.data) {
        queryClient.setQueryData(
          eventQueryKey(eventId),
          applyOptimisticComment(previous, {
            id: `temp-${Date.now()}`,
            user: meQuery.data,
            text,
            createdAt: new Date().toISOString(),
          }),
        );
      }
      return { previous };
    },
    onError: (_err, _text, context) => {
      if (context?.previous !== undefined) {
        queryClient.setQueryData(eventQueryKey(eventId), context.previous);
      }
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: eventQueryKey(eventId) }),
  });

  return {
    detail,
    me: meQuery.data ?? null,
    myRsvp,
    isHost,
    isLoading: query.isLoading,
    isError: query.isError,
    isNotFound: !query.isLoading && !query.isError && detail === null,
    online,
    confettiTrigger,
    retry: () => query.refetch(),
    setMyRsvp: (status: RsvpStatus) => rsvpMutation.mutate(status),
    isRsvpPending: rsvpMutation.isPending,
    postComment: (text: string) => commentMutation.mutate(text),
    isCommentPending: commentMutation.isPending,
    goBack: () => router.push("/"),
    goToDashboard: () => router.push(`/events/${eventId}/dashboard`),
    goToCheckout: () => router.push(`/events/${eventId}/checkout`),
  };
}
