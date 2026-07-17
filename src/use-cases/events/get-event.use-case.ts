import type { Event } from "@/models/event.model";
import type { User } from "@/models/user.model";
import { getEventById } from "@/services/events.service";
import { getUsersByIds } from "@/services/users.service";

export interface EventDetail {
  event: Event;
  goingUsers: User[];
  maybeUsers: User[];
}

/**
 * DATA SOURCE: events service, looked up by route param `id`, with going/maybe
 * guest ids resolved to full User records via the users service
 * OUTPUT: the event detail view-model, or null if it doesn't exist
 * SIDE EFFECTS: none
 */
export async function getEvent(id: string): Promise<EventDetail | null> {
  const event = await getEventById(id);
  if (!event) return null;

  const [goingUsers, maybeUsers] = await Promise.all([
    getUsersByIds(event.going),
    getUsersByIds(event.maybe),
  ]);

  return { event, goingUsers, maybeUsers };
}
