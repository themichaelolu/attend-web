import { notFound } from "next/navigation";
import { getEvent } from "@/use-cases/events/get-event.use-case";
import { EventDetailContainer } from "@/views/event-detail/EventDetailContainer";

export default async function EventDetailPage({ params }: PageProps<"/events/[id]">) {
  const { id } = await params;
  const detail = await getEvent(id);

  if (!detail) notFound();

  return <EventDetailContainer eventId={id} initialDetail={detail} />;
}
