import type { OnboardingController } from "@/controllers/onboarding/useOnboardingController";
import { OnboardingAside } from "./components/OnboardingAside";
import { AccountStep } from "./components/AccountStep";
import { VerifyStep } from "./components/VerifyStep";
import { ProfileStep } from "./components/ProfileStep";
import { InterestsStep } from "./components/InterestsStep";

export interface OnboardingViewProps {
  ctrl: OnboardingController;
}

export function OnboardingView({ ctrl }: OnboardingViewProps) {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100dvh",
        display: "flex",
        background: "var(--bg)",
        color: "var(--ink)",
        fontFamily: "var(--font-ui)",
      }}
    >
      <OnboardingAside
        steps={ctrl.steps}
        labels={ctrl.labels}
        stepIdx={ctrl.stepIdx}
        invited={ctrl.invited}
        invitedEvent={ctrl.invitedEvent}
      />

      {ctrl.step === "account" && (
        <AccountStep
          email={ctrl.email}
          setEmail={ctrl.setEmail}
          emailValid={ctrl.emailValid}
          onNext={ctrl.goToVerify}
        />
      )}
      {ctrl.step === "verify" && <VerifyStep email={ctrl.email} onNext={ctrl.goToProfile} />}
      {ctrl.step === "profile" && (
        <ProfileStep
          profile={ctrl.profile}
          patchProfile={ctrl.patchProfile}
          usernameStatus={ctrl.usernameStatus}
          profileValid={ctrl.profileValid}
          onNext={ctrl.goToInterests}
        />
      )}
      {ctrl.step === "interests" && (
        <InterestsStep
          interests={ctrl.interests}
          toggleInterest={ctrl.toggleInterest}
          interestsEnough={ctrl.interestsEnough}
          minInterests={ctrl.minInterests}
          isCompleting={ctrl.isCompleting}
          completeError={ctrl.completeError}
          onFinish={ctrl.finish}
        />
      )}
    </div>
  );
}
