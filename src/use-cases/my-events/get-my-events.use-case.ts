import type { Event } from "@/models/event.model";
import { listEvents } from "@/services/events.service";
import { CURRENT_USER_ID } from "@/models/user.model";

export type MyEventsTab = "upcoming" | "hosting" | "past";

/**
 * DATA SOURCE: events where the viewer is going/maybe or is the host, filtered by date
 * OUTPUT: events for the requested tab
 * SIDE EFFECTS: none
 */
export async function getMyEvents(tab: MyEventsTab): Promise<Event[]> {
  const events = await listEvents();
  const now = Date.now();

  switch (tab) {
    case "upcoming":
      return events.filter(
        (e) =>
          new Date(e.date).getTime() >= now &&
          (e.going.includes(CURRENT_USER_ID) || e.maybe.includes(CURRENT_USER_ID)),
      );
    case "hosting":
      return events
        .filter((e) => e.host.id === CURRENT_USER_ID)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    case "past":
      return events
        .filter(
          (e) =>
            new Date(e.date).getTime() < now &&
            (e.going.includes(CURRENT_USER_ID) ||
              e.maybe.includes(CURRENT_USER_ID) ||
              e.host.id === CURRENT_USER_ID),
        )
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
}
