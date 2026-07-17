import type { Notification } from "@/models/notification.model";
import { NOTIFICATIONS } from "@/services/mock-db";

const LATENCY_MS = 120;
function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), LATENCY_MS));
}

/**
 * DATA SOURCE: notifications addressed to the current viewer
 * OUTPUT: notifications, newest-first
 * SIDE EFFECTS: none
 */
export async function getNotifications(): Promise<Notification[]> {
  const sorted = [...NOTIFICATIONS].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  return delay(sorted);
}
