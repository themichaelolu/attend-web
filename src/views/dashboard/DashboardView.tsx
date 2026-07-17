import { useState } from "react";
import type { Event } from "@/models/event.model";
import type { DashboardOverview } from "@/use-cases/dashboard/get-dashboard-overview.use-case";
import type { Guest } from "@/use-cases/dashboard/get-guest-list.use-case";
import { TopBar } from "@/components/layout/TopBar";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { fmtDateLong, fmtTime } from "@/lib/format";

type DashboardTab = "overview" | "guests" | "tickets" | "tools";

export interface DashboardViewProps {
  event: Event | null;
  isLoading: boolean;
  isError: boolean;
  overview: DashboardOverview | null;
  guests: Guest[];
  onCheckIn: (userId: string) => void;
  onNudge: (userId: string) => void;
  onBack: () => void;
}

const TABS: { id: DashboardTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "guests", label: "Guests" },
  { id: "tickets", label: "Tickets" },
  { id: "tools", label: "Tools" },
];

export function DashboardView({
  event,
  isLoading,
  isError,
  overview,
  guests,
  onCheckIn,
  onNudge,
  onBack,
}: DashboardViewProps) {
  const [tab, setTab] = useState<DashboardTab>("overview");

  return (
    <div className="flex flex-1 flex-col">
      <TopBar
        title={event?.title ?? "Dashboard"}
        sub={event ? `${fmtDateLong(event.date)} · ${fmtTime(event.date)}` : undefined}
        action={
          <button
            onClick={onBack}
            className="text-[13px] font-medium"
            style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}
          >
            ← Event
          </button>
        }
      />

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
            onClick={() => setTab(t.id)}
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
        {isError ? (
          <div className="p-8">
            <ErrorFallback message="Couldn't load dashboard data. Check your connection and try again." />
          </div>
        ) : isLoading ? (
          <DashboardSkeleton />
        ) : (
          <>
            {tab === "overview" && <OverviewTab overview={overview} />}
            {tab === "guests" && <GuestsTab guests={guests} onCheckIn={onCheckIn} onNudge={onNudge} />}
            {tab === "tickets" && <TicketsTab overview={overview} />}
            {tab === "tools" && <ToolsTab event={event} />}
          </>
        )}
      </div>
    </div>
  );
}

// ─── Overview tab ─────────────────────────────────────────────────────────────

function OverviewTab({ overview }: { overview: DashboardOverview | null }) {
  if (!overview) return null;

  const maxCount = Math.max(...overview.timeline.map((p) => p.count), 1);

  return (
    <div className="mx-auto max-w-2xl px-6 py-7 space-y-6" data-testid="overview-tab">
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Going" value={overview.going} />
        <StatCard label="Maybe" value={overview.maybe} />
        <StatCard label="Invited" value={overview.invited} />
        <StatCard label="Revenue" value={`$${overview.revenue.toLocaleString()}`} />
      </div>

      {/* RSVP timeline bar chart */}
      <Section label="RSVPs over time">
        <div className="flex h-28 items-end gap-1.5">
          {overview.timeline.map((pt) => (
            <div key={pt.label} className="flex flex-1 flex-col items-center gap-1">
              <div
                className="w-full rounded-t-[4px]"
                style={{
                  height: `${Math.round((pt.count / maxCount) * 88)}px`,
                  background: "var(--primary)",
                  opacity: 0.85,
                }}
              />
              <div className="text-[10px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)" }}>
                {pt.label}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Funnel */}
      <Section label="Invite funnel">
        <div className="space-y-2">
          {(
            [
              { label: "Invited", value: overview.funnel.invited },
              { label: "Viewed", value: overview.funnel.viewed },
              { label: "Going", value: overview.funnel.going },
              { label: "Checked in", value: overview.funnel.checkedIn },
            ] as const
          ).map((row) => (
            <FunnelRow key={row.label} label={row.label} value={row.value} max={overview.funnel.invited} />
          ))}
        </div>
      </Section>

      {/* Sources */}
      <Section label="Where they came from">
        {overview.sources.map((src) => (
          <div key={src.label} className="flex items-center justify-between py-1">
            <span className="text-sm" style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)" }}>
              {src.label}
            </span>
            <span className="text-sm font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-mono)" }}>
              {src.count}
            </span>
          </div>
        ))}
      </Section>

      {/* Recent activity */}
      <Section label="Recent activity">
        {overview.recentActivity.length === 0 ? (
          <div className="py-2 text-sm" style={{ color: "var(--ink-50)" }}>No recent activity</div>
        ) : (
          overview.recentActivity.map((item, i) => (
            <div key={i} className="flex items-center gap-2 py-1">
              <div className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--primary)" }} />
              <span className="text-sm" style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)" }}>
                User marked <strong>{item.action}</strong>
              </span>
            </div>
          ))
        )}
      </Section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div
      className="flex flex-col rounded-2xl border p-4"
      style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}
    >
      <div className="text-[11px] uppercase" style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.2 }}>
        {label}
      </div>
      <div className="mt-1" style={{ fontFamily: "var(--font-display)", fontSize: 28, letterSpacing: -0.5, color: "var(--ink)" }}>
        {value}
      </div>
    </div>
  );
}

function FunnelRow({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1" style={{ fontFamily: "var(--font-ui)", color: "var(--ink-70)" }}>
        <span>{label}</span>
        <span className="font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-mono)" }}>{value}</span>
      </div>
      <div className="h-1.5 w-full rounded-full" style={{ background: "var(--ink-06)" }}>
        <div
          className="h-1.5 rounded-full"
          style={{ width: `${pct}%`, background: "var(--primary)", opacity: 0.85 }}
        />
      </div>
    </div>
  );
}

// ─── Guests tab ───────────────────────────────────────────────────────────────

function GuestsTab({
  guests,
  onCheckIn,
  onNudge,
}: {
  guests: Guest[];
  onCheckIn: (id: string) => void;
  onNudge: (id: string) => void;
}) {
  const going = guests.filter((g) => g.status === "going");
  const maybe = guests.filter((g) => g.status === "maybe");
  const declined = guests.filter((g) => g.status === "declined");

  return (
    <div className="mx-auto max-w-2xl px-6 py-7 space-y-6" data-testid="guests-tab">
      {going.length > 0 && (
        <GuestGroup label={`Going · ${going.length}`} guests={going} onCheckIn={onCheckIn} onNudge={onNudge} />
      )}
      {maybe.length > 0 && (
        <GuestGroup label={`Maybe · ${maybe.length}`} guests={maybe} onCheckIn={onCheckIn} onNudge={onNudge} />
      )}
      {declined.length > 0 && (
        <GuestGroup label={`Declined · ${declined.length}`} guests={declined} onCheckIn={onCheckIn} onNudge={onNudge} />
      )}
      {guests.length === 0 && (
        <p className="py-12 text-center text-sm" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
          No guests yet
        </p>
      )}
    </div>
  );
}

function GuestGroup({
  label,
  guests,
  onCheckIn,
  onNudge,
}: {
  label: string;
  guests: Guest[];
  onCheckIn: (id: string) => void;
  onNudge: (id: string) => void;
}) {
  return (
    <div>
      <div
        className="mb-2 px-1 text-[11px] font-semibold uppercase"
        style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)", letterSpacing: 1.4 }}
      >
        {label}
      </div>
      <div className="divide-y rounded-2xl border" style={{ borderColor: "var(--ink-06)" }}>
        {guests.map((g) => (
          <GuestRow key={g.user.id} guest={g} onCheckIn={onCheckIn} onNudge={onNudge} />
        ))}
      </div>
    </div>
  );
}

function GuestRow({
  guest,
  onCheckIn,
  onNudge,
}: {
  guest: Guest;
  onCheckIn: (id: string) => void;
  onNudge: (id: string) => void;
}) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3"
      style={{ background: "var(--surface)" }}
    >
      <Avatar user={guest.user} size={36} />
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
          {guest.user.name}
        </div>
        <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
          <span>{guest.source}</span>
          {guest.plusOnes > 0 && <span>+{guest.plusOnes}</span>}
          {guest.checkedIn && (
            <span className="font-semibold" style={{ color: "var(--primary)" }}>Checked in</span>
          )}
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        {guest.status === "going" && !guest.checkedIn && (
          <button
            aria-label={`Check in ${guest.user.name}`}
            onClick={() => onCheckIn(guest.user.id)}
            className="rounded-[10px] border px-3 py-1.5 text-[12px] font-medium"
            style={{
              background: "var(--primary-10)",
              borderColor: "var(--primary)",
              color: "var(--primary)",
              fontFamily: "var(--font-ui)",
            }}
          >
            Check in
          </button>
        )}
        {(guest.status === "maybe" || guest.status === "declined") && (
          <button
            aria-label={`Nudge ${guest.user.name}`}
            onClick={() => onNudge(guest.user.id)}
            className="rounded-[10px] border px-3 py-1.5 text-[12px] font-medium"
            style={{
              background: "var(--surface)",
              borderColor: "var(--ink-08)",
              color: "var(--ink-70)",
              fontFamily: "var(--font-ui)",
            }}
          >
            Nudge
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Tickets tab ──────────────────────────────────────────────────────────────

function TicketsTab({ overview }: { overview: DashboardOverview | null }) {
  if (!overview) return null;
  return (
    <div className="mx-auto max-w-2xl px-6 py-7 space-y-6" data-testid="tickets-tab">
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Tickets sold" value={overview.ticketsSold} />
        <StatCard label="Revenue" value={`$${overview.revenue.toLocaleString()}`} />
      </div>
      <Section label="Ticket breakdown">
        <div className="rounded-2xl border" style={{ borderColor: "var(--ink-06)" }}>
          <div
            className="flex justify-between px-4 py-2.5 text-[11px] font-semibold uppercase"
            style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.2, background: "var(--surface)", borderRadius: "16px 16px 0 0" }}
          >
            <span>Tier</span>
            <span>Sold / Total</span>
          </div>
          <div
            className="px-4 py-3 text-sm"
            style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)", background: "var(--surface)", borderRadius: "0 0 16px 16px" }}
          >
            {overview.ticketsSold > 0 ? (
              <p>{overview.ticketsSold} tickets sold, generating ${overview.revenue.toLocaleString()} in revenue.</p>
            ) : (
              <p>No tickets sold yet.</p>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}

// ─── Tools tab ────────────────────────────────────────────────────────────────

function ToolsTab({ event }: { event: Event | null }) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-7 space-y-3" data-testid="tools-tab">
      <ToolCard
        label="Share event"
        description="Copy the invite link or share to social"
        action={<Button variant="ghost" size="sm" onClick={() => navigator.clipboard?.writeText(event ? `/events/${event.id}` : "")}>Copy link</Button>}
      />
      <ToolCard
        label="Send update"
        description="Notify all confirmed guests of a change"
        action={<Button variant="ghost" size="sm">Send</Button>}
      />
      <ToolCard
        label="Cancel event"
        description="Notify guests and disable ticket purchases"
        action={<Button variant="ghost" size="sm" style={{ color: "var(--danger)" }}>Cancel</Button>}
      />
    </div>
  );
}

function ToolCard({
  label,
  description,
  action,
}: {
  label: string;
  description: string;
  action: React.ReactNode;
}) {
  return (
    <div
      className="flex items-center justify-between rounded-2xl border p-4"
      style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}
    >
      <div>
        <div className="text-[15px] font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
          {label}
        </div>
        <div className="mt-0.5 text-[13px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
          {description}
        </div>
      </div>
      {action}
    </div>
  );
}

// ─── Shared ───────────────────────────────────────────────────────────────────

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div
        className="mb-2 px-1 text-[11px] font-semibold uppercase"
        style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)", letterSpacing: 1.4 }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 px-6 py-7" data-testid="dashboard-skeleton">
      <div className="grid grid-cols-4 gap-3">
        <Skeleton height={72} rounded={16} />
        <Skeleton height={72} rounded={16} />
        <Skeleton height={72} rounded={16} />
        <Skeleton height={72} rounded={16} />
      </div>
      <Skeleton height={120} rounded={16} />
      <Skeleton height={140} rounded={16} />
    </div>
  );
}
