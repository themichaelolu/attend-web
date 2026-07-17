import type { Event, RsvpStatus } from "@/models/event.model";
import { cheapestTierPrice, isPaidEvent } from "@/models/event.model";
import { Button } from "@/components/ui/Button";
import { DateBlock } from "@/components/ui/DateBlock";
import { MapBlock } from "@/components/ui/MapBlock";
import { Icon } from "@/components/ui/Icon";
import { fmtDateLong, fmtTime } from "@/lib/format";

interface RsvpCardProps {
  event: Event;
  myRsvp: RsvpStatus | null;
  isHost: boolean;
  online: boolean;
  isRsvpPending: boolean;
  onSetRsvp: (status: RsvpStatus) => void;
  onGoToDashboard: () => void;
  onGoToCheckout: () => void;
}

const OPTIONS: { id: RsvpStatus; label: string; icon: React.ReactNode; primary?: boolean }[] = [
  { id: "going", label: "Going", icon: <Icon.Check />, primary: true },
  { id: "maybe", label: "Maybe", icon: <Icon.Question /> },
  { id: "declined", label: "Can't", icon: <Icon.X /> },
];

export function RsvpCard({
  event,
  myRsvp,
  isHost,
  online,
  isRsvpPending,
  onSetRsvp,
  onGoToDashboard,
  onGoToCheckout,
}: RsvpCardProps) {
  return (
    <div
      className="rounded-[20px] border p-5.5"
      style={{ background: "var(--surface)", borderColor: "var(--ink-06)", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}
    >
      <div className="flex items-center gap-3.5">
        <DateBlock date={event.date} />
        <div>
          <div className="text-[15px] font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
            {fmtDateLong(event.date)}
          </div>
          <div className="mt-0.5 text-[13px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
            {fmtTime(event.date)}
          </div>
        </div>
      </div>

      <div className="my-4 h-px" style={{ background: "var(--ink-06)" }} />

      <div className="flex items-center gap-3.5">
        <MapBlock />
        <div className="min-w-0">
          <div className="text-[15px] font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
            {event.location.name}
          </div>
          <div
            className="mt-0.5 truncate text-[13px]"
            style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}
          >
            {event.location.address || (event.location.private ? "Shared with guests" : "")}
          </div>
        </div>
      </div>

      <div className="my-4 h-px" style={{ background: "var(--ink-06)" }} />

      {isHost ? (
        <>
          <div
            className="mb-2.5 text-[10px] font-bold uppercase"
            style={{ color: "var(--primary-ink)", fontFamily: "var(--font-mono)", letterSpacing: 1.4 }}
          >
            You&rsquo;re hosting
          </div>
          <Button variant="primary" size="lg" fullWidth onClick={onGoToDashboard}>
            Open dashboard
          </Button>
        </>
      ) : isPaidEvent(event) ? (
        <>
          <div className="flex items-baseline gap-1.5" style={{ fontFamily: "var(--font-display)" }}>
            <span style={{ fontSize: 14, color: "var(--ink-50)" }}>From</span>
            <span style={{ fontSize: 36, color: "var(--ink)", letterSpacing: -1.2 }}>${cheapestTierPrice(event)}</span>
            <span style={{ fontSize: 13, color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>· per ticket</span>
          </div>
          <Button variant="primary" size="lg" fullWidth className="mt-3.5" onClick={onGoToCheckout} disabled={!online}>
            <Icon.Ticket /> Get ticket
          </Button>
          <div
            className="mt-2 text-center text-[10px] uppercase"
            style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.2 }}
          >
            Secure checkout · Apple Pay supported
          </div>
        </>
      ) : (
        <>
          <div className="mb-2.5 text-[15px]" style={{ fontFamily: "var(--font-display)", color: "var(--ink)" }}>
            {myRsvp ? `You said ${myRsvp === "going" ? "yes" : myRsvp === "maybe" ? "maybe" : "no"}.` : "Can you make it?"}
          </div>
          <div className="flex gap-2">
            {OPTIONS.map((opt) => {
              const active = myRsvp === opt.id;
              return (
                <button
                  key={opt.id}
                  disabled={!online || isRsvpPending}
                  onClick={() => onSetRsvp(opt.id)}
                  className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl text-[13px] font-semibold disabled:opacity-50"
                  style={{
                    background: active ? (opt.primary ? "var(--primary)" : "var(--ink)") : "var(--ink-06)",
                    color: active ? (opt.primary ? "var(--on-primary)" : "var(--bg)") : "var(--ink-70)",
                    fontFamily: "var(--font-ui)",
                  }}
                >
                  {opt.icon}
                  {opt.label}
                </button>
              );
            })}
          </div>
        </>
      )}

      <div className="my-4 h-px" style={{ background: "var(--ink-06)" }} />

      <div
        className="flex items-center justify-between text-[11px] uppercase"
        style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 0.5 }}
      >
        <span>capacity</span>
        <span style={{ color: "var(--ink)", fontWeight: 700 }}>
          {event.going.length}/{event.capacity}
        </span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded" style={{ background: "var(--ink-06)" }}>
        <div
          className="h-full"
          style={{ width: `${Math.min(100, (event.going.length / event.capacity) * 100)}%`, background: "var(--primary)" }}
        />
      </div>
    </div>
  );
}
