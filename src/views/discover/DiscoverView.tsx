import type { Event } from "@/models/event.model";
import type { FeedFilter, FeedItem } from "@/use-cases/feed/get-feed.use-case";
import { TopBar } from "@/components/layout/TopBar";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { FilterChips } from "./components/FilterChips";
import { EventCard } from "./components/EventCard";
import { UpcomingWeekCard } from "./components/UpcomingWeekCard";
import { DiscoverSkeleton } from "./components/DiscoverSkeleton";

export interface DiscoverViewProps {
  filter: FeedFilter;
  onFilterChange: (filter: FeedFilter) => void;
  items: FeedItem[];
  thisWeekEvents: Event[];
  todayLabel: string;
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
  onRetry: () => void;
  onSelectEvent: (eventId: string) => void;
}

export function DiscoverView({
  filter,
  onFilterChange,
  items,
  thisWeekEvents,
  todayLabel,
  isLoading,
  isError,
  onRetry,
  isEmpty,
  onSelectEvent,
}: DiscoverViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar />
        <DiscoverSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar />
        <div className="p-8">
          <ErrorFallback message="Couldn't load the feed. Check your connection and try again." onRetry={onRetry} />
        </div>
      </div>
    );
  }

  const [featured, ...rest] = items;

  return (
    <div className="flex flex-1 flex-col">
      <TopBar />
      <div className="px-8 pt-7 pb-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div
              className="text-[11px] font-semibold uppercase"
              style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.4 }}
            >
              {todayLabel} · San Francisco
            </div>
            <div
              className="mt-2"
              style={{ fontFamily: "var(--font-display)", fontSize: 56, letterSpacing: -1.8, color: "var(--ink)", lineHeight: 1 }}
            >
              What&rsquo;s <span style={{ fontStyle: "italic", color: "var(--primary-ink)" }}>good</span> this week
            </div>
            <div className="mt-3 max-w-120 text-[15px]" style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)" }}>
              {thisWeekEvents.length} thing{thisWeekEvents.length === 1 ? "" : "s"} on your calendar this week.
            </div>
          </div>
        </div>

        <div className="mt-7">
          <FilterChips active={filter} onChange={onFilterChange} />
        </div>

        {isEmpty ? (
          <div className="mt-6">
            <EmptyState
              title="Nothing here yet"
              description="Try a different filter, or check back soon."
              action={
                <Button variant="ghost" size="sm" onClick={() => onFilterChange("all")}>
                  Show all events
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-[1.7fr_1fr] gap-6">
              <EventCard
                event={featured.event}
                goingFriends={featured.goingFriends}
                size="lg"
                onClick={() => onSelectEvent(featured.event.id)}
              />
              <UpcomingWeekCard events={thisWeekEvents} onSelect={onSelectEvent} />
            </div>

            {rest.length > 0 && (
              <>
                <div
                  className="mt-7 mb-3.5 text-[11px] font-semibold uppercase"
                  style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.4 }}
                >
                  More to come · {rest.length} event{rest.length === 1 ? "" : "s"}
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {rest.map((item) => (
                    <EventCard
                      key={item.event.id}
                      event={item.event}
                      goingFriends={item.goingFriends}
                      onClick={() => onSelectEvent(item.event.id)}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
