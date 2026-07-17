"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getFeed, type FeedFilter, type FeedItem } from "@/use-cases/feed/get-feed.use-case";
import { rsvpStatusFor } from "@/models/event.model";
import { CURRENT_USER_ID } from "@/models/user.model";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

interface UseDiscoverControllerArgs {
  initialFilter?: FeedFilter;
  initialItems?: FeedItem[];
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function useDiscoverController({
  initialFilter = "all",
  initialItems,
}: UseDiscoverControllerArgs = {}) {
  const [filter, setFilter] = useState<FeedFilter>(initialFilter);
  // Captured once per mount rather than read live during render, so the
  // "this week" window stays stable for the life of the page view.
  const [now] = useState(() => Date.now());
  const router = useRouter();
  const online = useOnlineStatus();

  const query = useQuery({
    queryKey: ["feed", filter],
    queryFn: () => getFeed(filter),
    initialData: filter === initialFilter ? initialItems : undefined,
  });

  const items = useMemo(() => query.data ?? [], [query.data]);

  const thisWeekEvents = useMemo(
    () =>
      items
        .filter((item) => {
          const isMine = rsvpStatusFor(item.event, CURRENT_USER_ID) === "going" || item.event.host.id === CURRENT_USER_ID;
          const t = new Date(item.event.date).getTime();
          return isMine && t >= now && t - now <= WEEK_MS;
        })
        .map((item) => item.event),
    [items, now],
  );

  const todayLabel = useMemo(
    () => new Date(now).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
    [now],
  );

  return {
    filter,
    setFilter,
    items,
    thisWeekEvents,
    todayLabel,
    isLoading: query.isLoading,
    isError: query.isError,
    isEmpty: !query.isLoading && !query.isError && items.length === 0,
    online,
    retry: () => query.refetch(),
    goToEvent: (eventId: string) => router.push(`/events/${eventId}`),
  };
}
