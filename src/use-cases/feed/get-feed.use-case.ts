import type { Event } from "@/models/event.model";
import type { User } from "@/models/user.model";
import { CURRENT_USER_ID } from "@/models/user.model";
import { listEvents } from "@/services/events.service";
import { getUsersByIds } from "@/services/users.service";

export type FeedFilter = "all" | "friends" | "public" | "hosting";

export interface FeedItem {
  event: Event;
  goingFriends: User[];
}

function matchesFilter(event: Event, filter: FeedFilter): boolean {
  switch (filter) {
    case "friends":
      return event.going.length > 3;
    case "public":
      return event.visibility === "public";
    case "hosting":
      return event.host.id === CURRENT_USER_ID;
    default:
      return true;
  }
}

/**
 * DATA SOURCE: events service (mock dataset for now, real API later) +
 * users service, to resolve "going" guest ids into displayable avatars
 * OUTPUT: events matching the filter, soonest-first, with the viewer's
 * friends-going list resolved to full User records
 * SIDE EFFECTS: none
 */
export async function getFeed(filter: FeedFilter = "all"): Promise<FeedItem[]> {
  const events = await listEvents();
  const matching = events
    .filter((e) => matchesFilter(e, filter))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return Promise.all(
    matching.map(async (event) => ({
      event,
      goingFriends: await getUsersByIds(event.going.filter((id) => id !== CURRENT_USER_ID)),
    })),
  );
}
