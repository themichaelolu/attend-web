"use client";

import { useSyncExternalStore } from "react";
import { isOnboarded } from "@/lib/onboarding-storage";

// The flag only ever flips once per session (on completing onboarding), and the
// component that sets it navigates away immediately, so there is nothing live to
// subscribe to — a no-op subscription is enough.
function subscribe() {
  return () => {};
}

function getSnapshot() {
  return isOnboarded();
}

// Server can't read localStorage; assume not-yet-onboarded so SSR markup matches
// the pre-hydration client render, then useSyncExternalStore corrects it.
function getServerSnapshot() {
  return false;
}

export function useIsOnboarded(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
