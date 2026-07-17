import type { RsvpStatus } from "@/models/event.model";
import type { User } from "@/models/user.model";

export interface Guest {
  user: User;
  status: RsvpStatus;
  rsvpAt: string;
  source: string;
  plusOnes: number;
  checkedIn: boolean;
}

/**
 * DATA SOURCE: organizer-only guest roster for an event, across all RSVP buckets
 * OUTPUT: guests with RSVP metadata (when, via what source, plus-ones, check-in state)
 * SIDE EFFECTS: none
 */
import { getDashboardData } from "@/services/dashboard.service";

export async function getGuestList(eventId: string): Promise<Guest[]> {
  const { guests } = await getDashboardData(eventId);
  return guests;
}
