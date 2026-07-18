import type { User } from "@/models/user.model";
import { ME, USER_INTERESTS, findUser } from "./mock-db";

// Simulated network latency so loading states are real, not instant.
const LATENCY_MS = 120;
function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY_MS));
}

export async function getCurrentUser(): Promise<User> {
  return delay(ME);
}

export interface OnboardingProfile {
  name: string;
  username: string;
  avatarHue: number;
  avatarPhoto?: string | null;
  interests: string[];
}

/**
 * Persists the account created during onboarding onto the signed-in user. In
 * the mock this rewrites the in-memory `ME` record in place (name, handle,
 * avatar) and stores the chosen interests, so Discover/Profile reflect the
 * new identity for the rest of the session. Swap for a real POST once auth
 * lands.
 */
export async function saveOnboarding(profile: OnboardingProfile): Promise<User> {
  const name = profile.name.trim();
  ME.name = name;
  ME.handle = `@${profile.username.toLowerCase()}`;
  ME.avatar = {
    hue: profile.avatarHue,
    initial: (name[0] || "A").toUpperCase(),
    ...(profile.avatarPhoto ? { photo: profile.avatarPhoto } : {}),
  };

  USER_INTERESTS.clear();
  profile.interests.forEach((i) => USER_INTERESTS.add(i));

  return delay(ME);
}

export function getInterests(): string[] {
  return [...USER_INTERESTS];
}

export async function getUserById(id: string): Promise<User | null> {
  return delay(findUser(id) ?? null);
}

export async function getUsersByIds(ids: string[]): Promise<User[]> {
  return delay(ids.map((id) => findUser(id)).filter((u): u is User => !!u));
}
