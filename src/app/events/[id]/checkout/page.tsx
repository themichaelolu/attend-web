import { notFound } from "next/navigation";
import { getEvent } from "@/use-cases/events/get-event.use-case";
import { CheckoutContainer } from "@/views/checkout/CheckoutContainer";

export default async function CheckoutPage({ params }: PageProps<"/events/[id]/checkout">) {
  const { id } = await params;
  const detail = await getEvent(id);

  if (!detail) notFound();

  return <CheckoutContainer eventId={id} initialDetail={detail} />;
}
