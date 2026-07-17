import { z } from "zod";
import {
  EventCoverSchema,
  EventLocationSchema,
  EventSchema,
  EventVisibilitySchema,
  RsvpStatusSchema,
  TicketTierSchema,
} from "./event.schema";

export type RsvpStatus = z.infer<typeof RsvpStatusSchema>;
export type EventVisibility = z.infer<typeof EventVisibilitySchema>;
export type EventCover = z.infer<typeof EventCoverSchema>;
export type EventLocation = z.infer<typeof EventLocationSchema>;
export type TicketTier = z.infer<typeof TicketTierSchema>;
export type Event = z.infer<typeof EventSchema>;

export function isPaidEvent(event: Pick<Event, "price">): boolean {
  return event.price > 0;
}

export function cheapestTierPrice(event: Pick<Event, "price" | "tiers">): number {
  if (!event.tiers || event.tiers.length === 0) return event.price;
  return Math.min(...event.tiers.map((t) => t.price));
}

export function rsvpStatusFor(
  event: Pick<Event, "going" | "maybe" | "declined">,
  userId: string,
): RsvpStatus | null {
  if (event.going.includes(userId)) return "going";
  if (event.maybe.includes(userId)) return "maybe";
  if (event.declined.includes(userId)) return "declined";
  return null;
}
