"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getNotifications } from "@/use-cases/inbox/get-notifications.use-case";

export function useInboxController() {
  const router = useRouter();
  const query = useQuery({
    queryKey: ["notifications"],
    queryFn: getNotifications,
  });

  return {
    notifications: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    retry: () => query.refetch(),
    goToEvent: (id: string) => router.push(`/events/${id}`),
  };
}
