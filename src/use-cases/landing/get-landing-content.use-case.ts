import type { User } from "@/models/user.model";
import { getFeed, type FeedItem } from "@/use-cases/feed/get-feed.use-case";
import { getUsersByIds } from "@/services/users.service";

export interface LandingContent {
  /** Events shown in the "Happening now" marquee, soonest-first. */
  marquee: FeedItem[];
  /** Hosts quoted in the testimonials section, in quote order. */
  voices: User[];
}

// Whose words appear in the testimonials. Copy lives in the view; the people
// are real records so avatars and handles stay consistent with the app.
const VOICE_IDS = ["u2", "u5", "u7"];

/**
 * DATA SOURCE: feed use-case for live events + users service for the quoted hosts
 * OUTPUT: everything the marketing landing page renders
 * SIDE EFFECTS: none
 */
export async function getLandingContent(): Promise<LandingContent> {
  const [marquee, voices] = await Promise.all([getFeed("all"), getUsersByIds(VOICE_IDS)]);
  return { marquee, voices };
}
