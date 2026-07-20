import { OnboardingContainer } from "@/views/onboarding/OnboardingContainer";

export default async function WelcomePage({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string }>;
}) {
  const { invite } = await searchParams;
  return <OnboardingContainer inviteEventId={invite ?? null} />;
}
