import type { RsvpStatus } from "@/models/event.model";
import { CURRENT_USER_ID } from "@/models/user.model";
import { setEventRsvp } from "@/services/events.service";

/**
 * DATA SOURCE: current viewer (mock CURRENT_USER_ID until auth exists) + route event id
 * OUTPUT: the viewer's resulting RSVP status (toggling the same status again clears it)
 * SIDE EFFECTS: moves the viewer's id between the event's going/maybe/declined buckets
 */
export async function setRsvp(eventId: string, status: RsvpStatus): Promise<RsvpStatus | null> {
  return setEventRsvp(eventId, CURRENT_USER_ID, status);
}
