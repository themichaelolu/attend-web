"use client";

import { useOnboardingController } from "@/controllers/onboarding/useOnboardingController";
import { OnboardingView } from "./OnboardingView";

export function OnboardingContainer({ inviteEventId }: { inviteEventId?: string | null }) {
  const ctrl = useOnboardingController({ inviteEventId });
  return <OnboardingView ctrl={ctrl} />;
}
