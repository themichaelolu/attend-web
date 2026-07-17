import type { Event } from "@/models/event.model";
import type { MyEventsTab } from "@/use-cases/my-events/get-my-events.use-case";
import { TopBar } from "@/components/layout/TopBar";
import { Cover } from "@/components/ui/Cover";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { EmptyState } from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { fmtDateLong, fmtTime } from "@/lib/format";

const TABS: { id: MyEventsTab; label: string }[] = [
  { id: "upcoming", label: "Upcoming" },
  { id: "hosting", label: "Hosting" },
  { id: "past", label: "Past" },
];

export interface MyEventsViewProps {
  tab: MyEventsTab;
  onTabChange: (tab: MyEventsTab) => void;
  events: Event[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onSelectEvent: (id: string) => void;
}

export function MyEventsView({
  tab,
  onTabChange,
  events,
  isLoading,
  isError,
  onRetry,
  onSelectEvent,
}: MyEventsViewProps) {
  return (
    <div className="flex flex-1 flex-col">
      <TopBar title="My Events" />

      {/* Tab strip */}
      <div
        className="flex shrink-0 gap-1 border-b px-6 pt-1"
        style={{ borderColor: "var(--ink-06)", background: "var(--bg)" }}
        role="tablist"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => onTabChange(t.id)}
            className="px-3 pb-3 pt-2 text-[13px] font-medium"
            style={{
              color: tab === t.id ? "var(--ink)" : "var(--ink-50)",
              borderBottom: tab === t.id ? "2px solid var(--ink)" : "2px solid transparent",
              fontFamily: "var(--font-ui)",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <MyEventsSkeleton />
        ) : isError ? (
          <div className="p-8">
            <ErrorFallback message="Couldn't load your events." onRetry={onRetry} />
          </div>
        ) : events.length === 0 ? (
          <EmptyState
            title={
              tab === "upcoming" ? "Nothing coming up" :
              tab === "hosting" ? "You haven't hosted anything yet" :
              "No past events"
            }
            description={
              tab === "upcoming" ? "RSVP to events to see them here." :
              tab === "hosting" ? "Create an event to get started." :
              "Events you've attended will appear here."
            }
          />
        ) : (
          <div className="mx-auto max-w-2xl px-6 py-6 space-y-3" data-testid="my-events-list">
            {events.map((event) => (
              <MyEventRow key={event.id} event={event} onClick={() => onSelectEvent(event.id)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MyEventRow({ event, onClick }: { event: Event; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-transform hover:-translate-y-0.5"
      style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}
    >
      <Cover cover={event.cover} height={60} rounded={10} title={event.title} />
      <div className="min-w-0 flex-1">
        <div
          className="truncate text-[15px] font-semibold"
          style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}
        >
          {event.title}
        </div>
        {event.subtitle && (
          <div className="truncate text-xs" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
            {event.subtitle}
          </div>
        )}
        <div className="mt-0.5 text-xs" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
          {fmtDateLong(event.date)} · {fmtTime(event.date)}
        </div>
      </div>
      <div className="shrink-0 text-xs" style={{ color: "var(--ink-30)", fontFamily: "var(--font-ui)" }}>
        {event.going.length} going
      </div>
    </button>
  );
}

function MyEventsSkeleton() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-6 space-y-3" data-testid="my-events-skeleton">
      {[1, 2, 3].map((i) => (
        <Skeleton key={i} height={80} rounded={16} />
      ))}
    </div>
  );
}
