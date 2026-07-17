import type { Event } from "@/models/event.model";
import { fmtTime } from "@/lib/format";

interface UpcomingWeekCardProps {
  events: Event[];
  onSelect: (eventId: string) => void;
}

export function UpcomingWeekCard({ events, onSelect }: UpcomingWeekCardProps) {
  return (
    <div className="rounded-[18px] border p-4.5" style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}>
      <div className="flex items-baseline justify-between">
        <div
          className="text-[11px] font-bold uppercase"
          style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.4 }}
        >
          Your week
        </div>
        <span className="text-[11px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)" }}>
          {events.length} on calendar
        </span>
      </div>
      <div className="mt-3 flex flex-col gap-1">
        {events.length === 0 ? (
          <div className="py-3 text-[13px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
            Nothing on the calendar yet.
          </div>
        ) : (
          events.map((event) => (
            <button
              key={event.id}
              onClick={() => onSelect(event.id)}
              className="flex items-center gap-3 rounded-[10px] p-2 text-left hover:bg-[var(--ink-06)]"
            >
              <div className="min-w-0 flex-1">
                <div
                  className="truncate text-[13px] font-semibold"
                  style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}
                >
                  {event.title}
                </div>
                <div className="mt-0.5 text-[11px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
                  {fmtTime(event.date)} · {event.location.name}
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
