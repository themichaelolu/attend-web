import type { User } from "@/models/user.model";
import { getCurrentUser } from "@/services/users.service";

/**
 * DATA SOURCE: the signed-in viewer's own profile
 * OUTPUT: viewer's profile with stats (upcoming, hosted, friends)
 * SIDE EFFECTS: none
 */
export async function getProfile(): Promise<User> {
  return getCurrentUser();
}
