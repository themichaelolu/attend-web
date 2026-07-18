"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import {
  completeOnboarding,
  isEmailValid,
  usernameStatus,
  type UsernameStatus,
} from "@/use-cases/onboarding/complete-onboarding.use-case";
import { getEvent, type EventDetail } from "@/use-cases/events/get-event.use-case";
import { markOnboarded } from "@/lib/onboarding-storage";

export type OnboardingStep = "account" | "verify" | "profile" | "interests";
export const ONBOARDING_STEPS: OnboardingStep[] = ["account", "verify", "profile", "interests"];
export const ONBOARDING_LABELS: Record<OnboardingStep, string> = {
  account: "Account",
  verify: "Verify",
  profile: "Profile",
  interests: "Interests",
};

const MIN_INTERESTS = 3;

export interface OnboardingProfileState {
  name: string;
  username: string;
  avatarHue: number;
  avatarPhoto: string | null;
}

export function useOnboardingController({ inviteEventId }: { inviteEventId?: string | null }) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const invited = Boolean(inviteEventId);
  const invitedQuery = useQuery({
    queryKey: ["event", inviteEventId],
    queryFn: () => getEvent(inviteEventId as string),
    enabled: invited,
  });

  const [step, setStep] = useState<OnboardingStep>("account");
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState<OnboardingProfileState>({
    name: "",
    username: "",
    avatarHue: 142,
    avatarPhoto: null,
  });
  const [interests, setInterests] = useState<Set<string>>(() => new Set());

  const status: UsernameStatus = usernameStatus(profile.username);
  const emailValid = isEmailValid(email);
  const profileValid = profile.name.trim().length >= 2 && status === "open";
  const interestsEnough = interests.size >= MIN_INTERESTS;

  const mutation = useMutation({
    mutationFn: () =>
      completeOnboarding({
        email,
        name: profile.name,
        username: profile.username,
        avatarHue: profile.avatarHue,
        avatarPhoto: profile.avatarPhoto,
        interests: [...interests],
      }),
    onSuccess: () => {
      markOnboarded();
      queryClient.invalidateQueries({ queryKey: ["me"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      router.replace(invited ? `/events/${inviteEventId}` : "/");
    },
  });

  const stepIdx = ONBOARDING_STEPS.indexOf(step);

  const patchProfile = (partial: Partial<OnboardingProfileState>) =>
    setProfile((p) => ({ ...p, ...partial }));

  const toggleInterest = (tag: string) =>
    setInterests((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });

  const goToVerify = () => setStep("verify");
  const goToProfile = () => setStep("profile");
  const goToInterests = () => setStep("interests");
  const finish = () => mutation.mutate();

  return {
    // navigation
    step,
    stepIdx,
    steps: ONBOARDING_STEPS,
    labels: ONBOARDING_LABELS,
    // invited context
    invited,
    invitedEvent: (invitedQuery.data ?? null) as EventDetail | null,
    // form state
    email,
    setEmail,
    emailValid,
    profile,
    patchProfile,
    usernameStatus: status,
    profileValid,
    interests,
    toggleInterest,
    interestsEnough,
    minInterests: MIN_INTERESTS,
    // step transitions
    goToVerify,
    goToProfile,
    goToInterests,
    finish,
    // completion state
    isCompleting: mutation.isPending,
    completeError: mutation.isError ? "Something went wrong. Please try again." : null,
  };
}

export type OnboardingController = ReturnType<typeof useOnboardingController>;
