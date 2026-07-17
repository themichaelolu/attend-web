import { z } from "zod";
import { UserSchema } from "./user.schema";
import { CommentSchema } from "./comment.schema";

export const RsvpStatusSchema = z.enum(["going", "maybe", "declined"]);

export const EventVisibilitySchema = z.enum(["private", "unlisted", "public"]);

export const EventCoverSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("gradient"), hues: z.tuple([z.number(), z.number(), z.number()]) }),
  z.object({ kind: z.literal("stripes"), hue: z.number() }),
]);

export const EventLocationSchema = z.object({
  name: z.string(),
  address: z.string().optional(),
  // Address is withheld from non-confirmed guests until RSVP.
  private: z.boolean().optional(),
});

export const TicketTierSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().min(0),
  total: z.number().min(0),
  left: z.number().min(0),
  // Restricted tiers (e.g. "Friends of Otto") aren't purchasable at checkout.
  restricted: z.boolean().optional(),
});

export const EventSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  description: z.string(),
  host: UserSchema,
  cohosts: z.array(UserSchema),
  date: z.iso.datetime({ offset: true }).or(z.date()),
  location: EventLocationSchema,
  cover: EventCoverSchema,
  visibility: EventVisibilitySchema,
  price: z.number().min(0),
  capacity: z.number().min(0),
  tiers: z.array(TicketTierSchema).optional(),
  sold: z.number().min(0).optional(),
  // Guest ids referencing User.id (or CURRENT_USER_ID) per RSVP bucket.
  going: z.array(z.string()),
  maybe: z.array(z.string()),
  declined: z.array(z.string()),
  tags: z.array(z.string()),
  comments: z.array(CommentSchema),
  dress: z.string().optional(),
});
