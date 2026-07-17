import type { Event } from "@/models/event.model";
import type { User } from "@/models/user.model";
import { Avatar, AvatarStack } from "@/components/ui/Avatar";
import { Cover } from "@/components/ui/Cover";
import { Icon } from "@/components/ui/Icon";
import { fmtDate, fmtTime } from "@/lib/format";

interface EventCardProps {
  event: Event;
  goingFriends: User[];
  onClick: () => void;
  size?: "md" | "lg";
}

export function EventCard({ event, goingFriends, onClick, size = "md" }: EventCardProps) {
  const tall = size === "lg";

  return (
    <button
      onClick={onClick}
      className="group overflow-hidden rounded-[18px] border text-left transition-transform hover:-translate-y-0.5"
      style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}
    >
      <div className="p-2.5">
        <Cover cover={event.cover} height={tall ? 220 : 150} rounded={12} title={event.title}>
          <div
            className="absolute top-3 left-3 rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase"
            style={{ background: "rgba(255,255,255,0.95)", color: "var(--ink)", fontFamily: "var(--font-mono)", letterSpacing: 1.2 }}
          >
            {fmtDate(event.date).toUpperCase()} · {fmtTime(event.date)}
          </div>
          {event.price > 0 && (
            <div
              className="absolute top-3 right-3 rounded-lg px-2.5 py-1 text-[11px] font-bold"
              style={{ background: "var(--ink)", color: "var(--bg)", fontFamily: "var(--font-ui)" }}
            >
              ${event.price}
            </div>
          )}
        </Cover>
      </div>
      <div className="px-4 pt-0.5 pb-4">
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: tall ? 28 : 20,
            lineHeight: 1.1,
            color: "var(--ink)",
            letterSpacing: -0.5,
          }}
        >
          {event.title}
        </div>
        {event.subtitle && (
          <div className="mt-0.5 text-xs" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
            {event.subtitle}
          </div>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <Avatar user={event.host} size={18} />
            <span className="text-xs" style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)" }}>
              {event.host.id === "me" ? "You" : event.host.name.split(" ")[0]}
            </span>
          </div>
          <span style={{ color: "var(--ink-30)" }}>·</span>
          <div className="inline-flex items-center gap-1 text-xs" style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)" }}>
            <Icon.Pin className="h-3.5 w-3.5" />
            {event.location.name}
          </div>
        </div>
        {goingFriends.length > 0 && (
          <div
            className="mt-3 flex items-center gap-2.5 border-t border-dashed pt-3"
            style={{ borderColor: "var(--ink-08)" }}
          >
            <AvatarStack users={goingFriends} size={20} max={4} />
            <span className="text-xs" style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)" }}>
              <b style={{ color: "var(--ink)" }}>{goingFriends.length}</b> friend{goingFriends.length === 1 ? "" : "s"} going
            </span>
          </div>
        )}
      </div>
    </button>
  );
}
