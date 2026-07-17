"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getDashboardOverview } from "@/use-cases/dashboard/get-dashboard-overview.use-case";
import { getGuestList } from "@/use-cases/dashboard/get-guest-list.use-case";
import { checkInGuest } from "@/use-cases/dashboard/check-in-guest.use-case";
import { nudgeGuest } from "@/use-cases/dashboard/nudge-guest.use-case";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import { getEvent } from "@/use-cases/events/get-event.use-case";

const overviewKey = (id: string) => ["dashboard-overview", id];
const guestListKey = (id: string) => ["dashboard-guests", id];
const eventKey = (id: string) => ["event", id];

export function useDashboardController({
  eventId,
  initialDetail,
}: {
  eventId: string;
  initialDetail: EventDetail | null;
}) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const eventQuery = useQuery({
    queryKey: eventKey(eventId),
    queryFn: () => getEvent(eventId),
    initialData: initialDetail,
  });

  const overviewQuery = useQuery({
    queryKey: overviewKey(eventId),
    queryFn: () => getDashboardOverview(eventId),
  });

  const guestQuery = useQuery({
    queryKey: guestListKey(eventId),
    queryFn: () => getGuestList(eventId),
  });

  const checkInMutation = useMutation({
    mutationFn: ({ userId }: { userId: string }) => checkInGuest(eventId, userId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: guestListKey(eventId) }),
  });

  const nudgeMutation = useMutation({
    mutationFn: ({ userId }: { userId: string }) => nudgeGuest(eventId, userId),
  });

  return {
    event: eventQuery.data?.event ?? null,
    isLoading: overviewQuery.isLoading || guestQuery.isLoading,
    isError: overviewQuery.isError || guestQuery.isError,
    overview: overviewQuery.data ?? null,
    guests: guestQuery.data ?? [],
    checkIn: (userId: string) => checkInMutation.mutate({ userId }),
    nudge: (userId: string) => nudgeMutation.mutate({ userId }),
    goBack: () => router.push(`/events/${eventId}`),
  };
}
