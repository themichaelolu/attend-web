import type { Event, EventVisibility } from "@/models/event.model";
import { createEvent } from "@/services/events.service";

export interface EventDraft {
  title: string;
  subtitle: string;
  description: string;
  date: Date;
  location: string;
  visibility: EventVisibility;
  price: number;
  capacity: number;
  coverHue: number;
}

/**
 * DATA SOURCE: composer form state (Create Event step 1-3), authored by the viewer as host
 * OUTPUT: the newly published event, owned by the current viewer
 * SIDE EFFECTS: persists a new event; viewer becomes its host
 */
export async function publishEvent(draft: EventDraft): Promise<Event> {
  if (!draft.title.trim()) throw new Error("Event title is required");
  if (!draft.location.trim()) throw new Error("Location is required");
  return createEvent(draft);
}
