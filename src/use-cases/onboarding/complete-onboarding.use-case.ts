import type { User } from "@/models/user.model";
import { TAKEN_USERNAMES } from "@/services/mock-db";
import { saveOnboarding } from "@/services/users.service";

export interface OnboardingDraft {
  email: string;
  name: string;
  username: string;
  avatarHue: number;
  avatarPhoto?: string | null;
  interests: string[];
}

export type UsernameStatus = "empty" | "short" | "taken" | "open";

const EMAIL_RE = /\S+@\S+\.\S+/;
const MIN_USERNAME = 3;
const MIN_INTERESTS = 3;

/** Normalize a raw username input to the allowed charset (a-z0-9_, lowercase). */
export function normalizeUsername(raw: string): string {
  return raw.replace(/[^a-z0-9_]/gi, "").toLowerCase();
}

/**
 * Pure availability check for the profile step. Mirrors the design's inline
 * rule: too short before 3 chars, "taken" against the reserved list, otherwise
 * free. No network — the reserved list is seed data.
 */
export function usernameStatus(raw: string): UsernameStatus {
  const handle = normalizeUsername(raw);
  if (!handle) return "empty";
  if (handle.length < MIN_USERNAME) return "short";
  if (TAKEN_USERNAMES.includes(handle)) return "taken";
  return "open";
}

export function isEmailValid(email: string): boolean {
  return EMAIL_RE.test(email);
}

/**
 * DATA SOURCE: onboarding form draft collected across the 4 steps
 * OUTPUT: the signed-in user, updated with the chosen name/handle/avatar
 * SIDE EFFECTS: persists the profile + interests via the users service
 */
export async function completeOnboarding(draft: OnboardingDraft): Promise<User> {
  if (!isEmailValid(draft.email)) throw new Error("A valid email is required");
  if (draft.name.trim().length < 2) throw new Error("A display name is required");
  if (usernameStatus(draft.username) !== "open") throw new Error("Choose an available username");
  if (draft.interests.length < MIN_INTERESTS) throw new Error("Pick at least 3 interests");

  return saveOnboarding({
    name: draft.name,
    username: normalizeUsername(draft.username),
    avatarHue: draft.avatarHue,
    avatarPhoto: draft.avatarPhoto,
    interests: draft.interests,
  });
}
