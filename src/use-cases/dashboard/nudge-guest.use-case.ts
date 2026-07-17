/**
 * DATA SOURCE: organizer action on a maybe/declined guest row (Guests tab)
 * OUTPUT: void
 * SIDE EFFECTS: sends the guest a reminder notification
 */
import { nudgeGuest as nudgeGuestService } from "@/services/dashboard.service";

export async function nudgeGuest(eventId: string, userId: string): Promise<void> {
  return nudgeGuestService(eventId, userId);
}
