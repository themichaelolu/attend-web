import { notFound, redirect } from "next/navigation";
import { getEvent } from "@/use-cases/events/get-event.use-case";
import { getCurrentUser } from "@/services/users.service";
import { DashboardContainer } from "@/views/dashboard/DashboardContainer";

type Params = { params: Promise<{ id: string }> };

export default async function DashboardPage({ params }: Params) {
  const { id } = await params;
  const [detail, me] = await Promise.all([getEvent(id), getCurrentUser()]);

  if (!detail) notFound();

  // Only the host can access the dashboard
  if (detail.event.host.id !== me.id) redirect(`/events/${id}`);

  return <DashboardContainer eventId={id} initialDetail={detail} />;
}
