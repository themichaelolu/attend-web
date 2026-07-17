"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getMyEvents, type MyEventsTab } from "@/use-cases/my-events/get-my-events.use-case";

export function useMyEventsController() {
  const router = useRouter();
  const [tab, setTab] = useState<MyEventsTab>("upcoming");

  const query = useQuery({
    queryKey: ["my-events", tab],
    queryFn: () => getMyEvents(tab),
  });

  return {
    tab,
    setTab,
    events: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    retry: () => query.refetch(),
    goToEvent: (id: string) => router.push(`/events/${id}`),
  };
}
