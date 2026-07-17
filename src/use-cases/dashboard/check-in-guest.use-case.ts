/**
 * DATA SOURCE: organizer action on a specific guest row (Guests tab)
 * OUTPUT: void
 * SIDE EFFECTS: marks the guest as checked in at the door
 */
import { checkInGuest as checkInGuestService } from "@/services/dashboard.service";

export async function checkInGuest(eventId: string, userId: string): Promise<void> {
  return checkInGuestService(eventId, userId);
}
