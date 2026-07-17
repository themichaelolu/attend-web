"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getEvent, type EventDetail } from "@/use-cases/events/get-event.use-case";
import { purchaseTicket } from "@/use-cases/checkout/purchase-ticket.use-case";
import { cheapestTierPrice } from "@/models/event.model";
import type { Order, PaymentMethod } from "@/models/order.model";
import { computeReceipt } from "@/lib/pricing";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";

interface UseCheckoutControllerArgs {
  eventId: string;
  initialDetail?: EventDetail | null;
}

export function useCheckoutController({ eventId, initialDetail }: UseCheckoutControllerArgs) {
  const router = useRouter();
  const online = useOnlineStatus();

  const query = useQuery({
    queryKey: ["event", eventId],
    queryFn: () => getEvent(eventId),
    initialData: initialDetail,
  });

  const event = query.data?.event ?? null;
  const tiers = event?.tiers?.filter((t) => !t.restricted) ?? [];
  const hasTiers = tiers.length > 0;

  const [tierId, setTierId] = useState<string>("general");
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");

  const effectiveTierId = hasTiers ? (tiers.find((t) => t.id === tierId) ? tierId : tiers[0].id) : "general";
  const unitPrice = event ? (hasTiers ? (tiers.find((t) => t.id === effectiveTierId)?.price ?? 0) : event.price) : 0;
  const receipt = useMemo(() => computeReceipt(unitPrice, quantity), [unitPrice, quantity]);

  const purchaseMutation = useMutation({
    mutationFn: () => purchaseTicket({ eventId, tierId: effectiveTierId, quantity, paymentMethod }),
  });

  return {
    event,
    isLoading: query.isLoading,
    isError: query.isError,
    online,
    retry: () => query.refetch(),

    tiers,
    hasTiers,
    tierId: effectiveTierId,
    setTierId,
    cheapestPrice: event ? cheapestTierPrice(event) : 0,

    quantity,
    setQuantity: (q: number) => setQuantity(Math.max(1, Math.min(6, q))),

    paymentMethod,
    setPaymentMethod,

    receipt,

    order: (purchaseMutation.data as Order | undefined) ?? null,
    isPurchasing: purchaseMutation.isPending,
    purchaseError: purchaseMutation.isError ? "That didn't go through. Please try again." : null,
    purchase: () => purchaseMutation.mutate(),

    goBack: () => router.push(`/events/${eventId}`),
    goToDiscover: () => router.push("/"),
  };
}
