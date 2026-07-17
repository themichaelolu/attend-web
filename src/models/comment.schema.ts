import { z } from "zod";
import { UserSchema } from "./user.schema";

export const CommentSchema = z.object({
  id: z.string(),
  user: UserSchema,
  text: z.string(),
  // ISO timestamp — relative labels ("2d ago") are derived at render time,
  // not stored, so they stay correct no matter when the page is viewed.
  createdAt: z.iso.datetime({ offset: true }).or(z.date()),
  // Highlighted with a "Host" badge on the event wall.
  host: z.boolean().optional(),
});
