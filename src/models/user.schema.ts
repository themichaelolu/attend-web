import { z } from "zod";

// Avatars are procedurally generated (hue gradient + initial). A `photo` — set
// when the viewer uploads one during onboarding — takes precedence over the
// generated look when present; it's a data URL in the mock (no upload backend).
export const AvatarSchema = z.object({
  hue: z.number().min(0).max(360),
  initial: z.string().length(1),
  photo: z.string().optional(),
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
