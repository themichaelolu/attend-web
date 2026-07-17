import { z } from "zod";
import { AvatarSchema, UserSchema } from "./user.schema";

export type Avatar = z.infer<typeof AvatarSchema>;
export type User = z.infer<typeof UserSchema>;

// Sentinel id for the signed-in user inside RSVP/guest-id arrays, mirroring
// how the mock dataset marks the viewer without a real auth session yet.
// Swap for the session user's real id once auth lands.
export const CURRENT_USER_ID = "me";
