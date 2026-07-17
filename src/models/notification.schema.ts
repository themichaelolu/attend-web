import { z } from "zod";
import { UserSchema } from "./user.schema";

export const NotificationKindSchema = z.enum(["rsvp", "comment", "reminder", "payment"]);

export const NotificationSchema = z.object({
  id: z.string(),
  kind: NotificationKindSchema,
  // Absent for system notifications (reminders, payouts) that aren't
  // attributed to another person.
  user: UserSchema.optional(),
  eventId: z.string(),
  text: z.string(),
  createdAt: z.iso.datetime({ offset: true }).or(z.date()),
});
