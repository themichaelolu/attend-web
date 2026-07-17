import type { Comment } from "@/models/comment.model";
import { getCurrentUser } from "@/services/users.service";
import { addEventComment } from "@/services/events.service";

/**
 * DATA SOURCE: viewer-typed text + current viewer identity
 * OUTPUT: the newly created comment, appended to the event's wall
 * SIDE EFFECTS: persists the comment against the event
 */
export async function postComment(eventId: string, text: string): Promise<Comment> {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("Comment text cannot be empty");
  const me = await getCurrentUser();
  return addEventComment(eventId, me, trimmed);
}
