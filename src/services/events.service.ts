import type { Comment } from "@/models/comment.model";
import type { Event, RsvpStatus } from "@/models/event.model";
import type { User } from "@/models/user.model";
import type { EventDraft } from "@/use-cases/create-event/publish-event.use-case";
import { EVENTS, ME, findEvent } from "./mock-db";

const LATENCY_MS = 120;
function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY_MS));
}

// A real API always hands back a fresh snapshot, never a live reference into
// its own datastore — return copies so a caller holding an earlier read
// can't watch it mutate out from under them as later writes land.
function cloneEvent(event: Event): Event {
  return {
    ...event,
    cohosts: [...event.cohosts],
    tiers: event.tiers?.map((t) => ({ ...t })),
    going: [...event.going],
    maybe: [...event.maybe],
    declined: [...event.declined],
    tags: [...event.tags],
    comments: [...event.comments],
  };
}

export async function listEvents(): Promise<Event[]> {
  return delay(EVENTS.map(cloneEvent));
}

export async function getEventById(id: string): Promise<Event | null> {
  const event = findEvent(id);
  return delay(event ? cloneEvent(event) : null);
}

/** Moves `userId` between going/maybe/declined buckets; re-selecting the current status clears it. */
export async function setEventRsvp(
  eventId: string,
  userId: string,
  status: RsvpStatus,
): Promise<RsvpStatus | null> {
  const event = findEvent(eventId);
  if (!event) throw new Error(`Event ${eventId} not found`);

  const wasSet = event[status].includes(userId);
  event.going = event.going.filter((id) => id !== userId);
  event.maybe = event.maybe.filter((id) => id !== userId);
  event.declined = event.declined.filter((id) => id !== userId);

  if (wasSet) {
    return delay(null);
  }
  event[status] = [...event[status], userId];
  return delay(status);
}

export interface PurchaseResult {
  tierName: string;
  unitPrice: number;
}

/** Decrements tier inventory (or checks capacity for un-tiered events) and adds the buyer to "going". */
export async function purchaseEventTicket(
  eventId: string,
  userId: string,
  tierId: string,
  quantity: number,
): Promise<PurchaseResult> {
  const event = findEvent(eventId);
  if (!event) throw new Error(`Event ${eventId} not found`);

  let tierName: string;
  let unitPrice: number;

  if (event.tiers && event.tiers.length > 0) {
    const tier = event.tiers.find((t) => t.id === tierId);
    if (!tier) throw new Error(`Ticket tier ${tierId} not found`);
    if (tier.restricted) throw new Error(`Ticket tier ${tierId} is invite-only`);
    if (tier.left < quantity) throw new Error("Not enough tickets left at this tier");
    tier.left -= quantity;
    tierName = tier.name;
    unitPrice = tier.price;
  } else {
    if (event.going.length + quantity > event.capacity) throw new Error("Event is at capacity");
    tierName = "General";
    unitPrice = event.price;
  }

  event.sold = (event.sold ?? 0) + quantity;
  if (!event.going.includes(userId)) {
    event.going = [...event.going, userId];
  }

  return delay({ tierName, unitPrice });
}

let nextEventId = 100;

export async function createEvent(draft: EventDraft): Promise<Event> {
  const id = `e${nextEventId++}`;
  const newEvent: Event = {
    id,
    title: draft.title,
    subtitle: draft.subtitle || undefined,
    description: draft.description,
    host: ME,
    cohosts: [],
    date: draft.date.toISOString(),
    location: { name: draft.location },
    cover: { kind: "stripes", hue: draft.coverHue },
    visibility: draft.visibility,
    price: draft.price,
    capacity: draft.capacity,
    going: [ME.id],
    maybe: [],
    declined: [],
    tags: [],
    comments: [],
  };
  EVENTS.push(newEvent);
  return delay(cloneEvent(newEvent));
}

export async function addEventComment(eventId: string, user: User, text: string): Promise<Comment> {
  const event = findEvent(eventId);
  if (!event) throw new Error(`Event ${eventId} not found`);

  const comment: Comment = {
    id: `c${Date.now()}`,
    user,
    text,
    createdAt: new Date().toISOString(),
    host: user.id === event.host.id,
  };
  event.comments = [...event.comments, comment];
  return delay(comment);
}
