import type { User } from "@/models/user.model";
import { ME, findUser } from "./mock-db";

// Simulated network latency so loading states are real, not instant.
const LATENCY_MS = 120;
function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY_MS));
}

export async function getCurrentUser(): Promise<User> {
  return delay(ME);
}

export async function getUserById(id: string): Promise<User | null> {
  return delay(findUser(id) ?? null);
}

export async function getUsersByIds(ids: string[]): Promise<User[]> {
  return delay(ids.map((id) => findUser(id)).filter((u): u is User => !!u));
}
