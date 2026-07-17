"use client";

import { useDiscoverController } from "@/controllers/discover/useDiscoverController";
import type { FeedItem } from "@/use-cases/feed/get-feed.use-case";
import { DiscoverView } from "./DiscoverView";

export function DiscoverContainer({ initialItems }: { initialItems: FeedItem[] }) {
  const controller = useDiscoverController({ initialItems });

  return (
    <DiscoverView
      filter={controller.filter}
      onFilterChange={controller.setFilter}
      items={controller.items}
      thisWeekEvents={controller.thisWeekEvents}
      todayLabel={controller.todayLabel}
      isLoading={controller.isLoading}
      isError={controller.isError}
      isEmpty={controller.isEmpty}
      onRetry={controller.retry}
      onSelectEvent={controller.goToEvent}
    />
  );
}
