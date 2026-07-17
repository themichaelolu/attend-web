"use client";

import { useCheckoutController } from "@/controllers/checkout/useCheckoutController";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import { CheckoutView } from "./CheckoutView";

export function CheckoutContainer({
  eventId,
  initialDetail,
}: {
  eventId: string;
  initialDetail: EventDetail | null;
}) {
  const controller = useCheckoutController({ eventId, initialDetail });

  return (
    <CheckoutView
      event={controller.event}
      isLoading={controller.isLoading}
      isError={controller.isError}
      online={controller.online}
      onRetry={controller.retry}
      tiers={controller.tiers}
      hasTiers={controller.hasTiers}
      tierId={controller.tierId}
      onSelectTier={controller.setTierId}
      quantity={controller.quantity}
      onChangeQuantity={controller.setQuantity}
      paymentMethod={controller.paymentMethod}
      onChangePaymentMethod={controller.setPaymentMethod}
      receipt={controller.receipt}
      order={controller.order}
      isPurchasing={controller.isPurchasing}
      purchaseError={controller.purchaseError}
      onPurchase={controller.purchase}
      onBack={controller.goBack}
      onGoToDiscover={controller.goToDiscover}
    />
  );
}
