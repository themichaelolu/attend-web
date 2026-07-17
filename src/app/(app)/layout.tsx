import { AppShellClient } from "@/components/layout/AppShellClient";
import { getCurrentUser } from "@/services/users.service";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const me = await getCurrentUser();

  return <AppShellClient me={me}>{children}</AppShellClient>;
}
