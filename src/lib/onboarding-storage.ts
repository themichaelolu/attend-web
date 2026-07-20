// First-visit gate flag. Set once the viewer finishes onboarding so returning
// sessions skip straight into the app. Client-only (localStorage); every access
// is guarded for SSR and privacy-mode failures.
export const ONBOARDED_KEY = "attend.onboarded";

export function isOnboarded(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ONBOARDED_KEY) === "1";
  } catch {
    return false;
  }
}

export function markOnboarded(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ONBOARDED_KEY, "1");
  } catch {
    // Ignore — a blocked localStorage just means the gate re-shows next visit.
  }
}
