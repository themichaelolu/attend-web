import { z } from "zod";

// Avatars are procedurally generated (hue gradient + initial) — there is no
// photo upload in the product yet, so this is the full visual identity.
export const AvatarSchema = z.object({
  hue: z.number().min(0).max(360),
  initial: z.string().length(1),
});

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  handle: z.string(),
  avatar: AvatarSchema,
  // Present only on the signed-in user's own profile.
  bio: z.string().optional(),
  stats: z
    .object({
      attending: z.number(),
      hosted: z.number(),
      friends: z.number(),
    })
    .optional(),
});
