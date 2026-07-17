import type { DashboardOverview } from "@/use-cases/dashboard/get-dashboard-overview.use-case";
import type { Guest } from "@/use-cases/dashboard/get-guest-list.use-case";
import type { RsvpStatus } from "@/models/event.model";
import { findEvent, findUser, FRIENDS } from "./mock-db";

const LATENCY_MS = 120;
function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY_MS));
}

// ---------------------------------------------------------------------------
// Static guest metadata: per (eventId, userId) — rsvpAt, source, plusOnes
// ---------------------------------------------------------------------------
interface GuestMeta {
  rsvpAt: string;
  source: string;
  plusOnes: number;
}

const NOW = new Date();
function daysAgo(n: number): string {
  return new Date(NOW.getTime() - n * 86_400_000).toISOString();
}

const SOURCES = ["Direct link", "Instagram", "SMS", "Text"] as const;

// Build a deterministic map keyed by `${eventId}:${userId}`
const GUEST_META = new Map<string, GuestMeta>();

const EVENT_IDS = ["e1", "e2", "e3", "e4", "e5"];
FRIENDS.forEach((friend, fi) => {
  EVENT_IDS.forEach((eventId, ei) => {
    const key = `${eventId}:${friend.id}`;
    GUEST_META.set(key, {
      rsvpAt: daysAgo(1 + ((fi + ei * 3) % 10)),
      source: SOURCES[(fi + ei) % SOURCES.length],
      plusOnes: (fi + ei) % 3 === 0 ? 1 : 0,
    });
  });
});

// ---------------------------------------------------------------------------
// Mutable check-in state
// ---------------------------------------------------------------------------
export const CHECK_INS = new Set<string>();

// ---------------------------------------------------------------------------
// getDashboardData
// ---------------------------------------------------------------------------
export async function getDashboardData(eventId: string): Promise<{
  overview: DashboardOverview;
  guests: Guest[];
}> {
  const event = findEvent(eventId);
  if (!event) throw new Error(`Event ${eventId} not found`);

  // Resolve guest lists
  const goingIds = event.going;
  const maybeIds = event.maybe;
  const declinedIds = event.declined;
  const allIds = [...goingIds, ...maybeIds, ...declinedIds];

  const guests: Guest[] = allIds.map((userId) => {
    const user = findUser(userId);
    if (!user) throw new Error(`User ${userId} not found`);
    const key = `${eventId}:${userId}`;
    const meta = GUEST_META.get(key) ?? {
      rsvpAt: daysAgo(1),
      source: "Direct link",
      plusOnes: 0,
    };
    let status: RsvpStatus;
    if (goingIds.includes(userId)) status = "going";
    else if (maybeIds.includes(userId)) status = "maybe";
    else status = "declined";

    return {
      user,
      status,
      rsvpAt: meta.rsvpAt,
      source: meta.source,
      plusOnes: meta.plusOnes,
      checkedIn: CHECK_INS.has(key),
    };
  });

  // Overview stats
  const goingCount = goingIds.length;
  const maybeCount = maybeIds.length;
  const declinedCount = declinedIds.length;
  const invitedCount = goingCount + maybeCount + declinedCount;

  // Revenue & ticketsSold
  let revenue: number;
  let ticketsSold: number;
  if (event.tiers && event.tiers.length > 0) {
    revenue = event.tiers.reduce((sum, tier) => sum + (tier.total - tier.left) * tier.price, 0);
    ticketsSold = event.tiers.reduce((sum, tier) => sum + (tier.total - tier.left), 0);
  } else {
    ticketsSold = event.sold ?? 0;
    revenue = ticketsSold * event.price;
  }

  // Timeline: 7 points ramping from 2 to 12
  const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "today"];
  const timeline = DAY_LABELS.map((label, i) => ({
    label,
    count: 2 + Math.round((10 / 6) * i),
  }));

  // Funnel
  const checkedInCount = guests.filter((g) => g.checkedIn).length;
  const funnel = {
    invited: invitedCount,
    viewed: invitedCount * 2,
    going: goingCount,
    checkedIn: checkedInCount,
  };

  // Sources: distribute invitedCount across 3–4 buckets
  const sourceLabels = ["Direct link", "Instagram", "SMS", "Text"];
  const sourceWeights = [0.4, 0.3, 0.2, 0.1];
  let remaining = invitedCount;
  const sources = sourceLabels.map((label, i) => {
    if (i === sourceLabels.length - 1) return { label, count: remaining };
    const count = Math.round(invitedCount * sourceWeights[i]);
    remaining -= count;
    return { label, count };
  });

  // Recent activity: last 3 going/maybe RSVPs
  const rsvpItems = [
    ...goingIds.map((userId) => ({
      userId,
      action: "going" as const,
      at: GUEST_META.get(`${eventId}:${userId}`)?.rsvpAt ?? daysAgo(1),
    })),
    ...maybeIds.map((userId) => ({
      userId,
      action: "maybe" as const,
      at: GUEST_META.get(`${eventId}:${userId}`)?.rsvpAt ?? daysAgo(2),
    })),
  ]
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
    .slice(0, 3);

  const overview: DashboardOverview = {
    invited: invitedCount,
    going: goingCount,
    maybe: maybeCount,
    revenue,
    ticketsSold,
    timeline,
    funnel,
    sources,
    recentActivity: rsvpItems,
  };

  return delay({ overview, guests });
}

// ---------------------------------------------------------------------------
// checkInGuest
// ---------------------------------------------------------------------------
export async function checkInGuest(eventId: string, userId: string): Promise<void> {
  CHECK_INS.add(`${eventId}:${userId}`);
  return delay(undefined as unknown as void);
}

// ---------------------------------------------------------------------------
// nudgeGuest
// ---------------------------------------------------------------------------
export async function nudgeGuest(_eventId: string, _userId: string): Promise<void> {
  return delay(undefined as unknown as void);
}
