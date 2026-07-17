"use client";

import { useQuery } from "@tanstack/react-query";
import { getProfile } from "@/use-cases/profile/get-profile.use-case";
import { ProfileView } from "./ProfileView";

export function ProfileContainer() {
  const query = useQuery({ queryKey: ["me"], queryFn: getProfile });
  return <ProfileView me={query.data ?? null} isLoading={query.isLoading} />;
}
