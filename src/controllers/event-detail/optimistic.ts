import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import type { RsvpStatus } from "@/models/event.model";
import type { Comment } from "@/models/comment.model";
import type { User } from "@/models/user.model";

/** Pure state transition so it can be unit-tested without mounting a query client. */
export function applyOptimisticRsvp(detail: EventDetail, status: RsvpStatus, me: User): EventDetail {
  const { event } = detail;
  const wasSet = event[status].includes(me.id);

  const going = event.going.filter((id) => id !== me.id);
  const maybe = event.maybe.filter((id) => id !== me.id);
  const declined = event.declined.filter((id) => id !== me.id);
  const buckets = { going, maybe, declined };
  if (!wasSet) buckets[status] = [...buckets[status], me.id];

  return {
    event: { ...event, ...buckets },
    goingUsers: buckets.going.includes(me.id)
      ? [...detail.goingUsers.filter((u) => u.id !== me.id), me]
      : detail.goingUsers.filter((u) => u.id !== me.id),
    maybeUsers: buckets.maybe.includes(me.id)
      ? [...detail.maybeUsers.filter((u) => u.id !== me.id), me]
      : detail.maybeUsers.filter((u) => u.id !== me.id),
  };
}

export function applyOptimisticComment(detail: EventDetail, comment: Comment): EventDetail {
  return {
    ...detail,
    event: { ...detail.event, comments: [...detail.event.comments, comment] },
  };
}
