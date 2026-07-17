import type { Order, PaymentMethod } from "@/models/order.model";
import { CURRENT_USER_ID } from "@/models/user.model";
import { computeReceipt } from "@/lib/pricing";
import { purchaseEventTicket } from "@/services/events.service";
import { getCurrentUser } from "@/services/users.service";

export interface PurchaseTicketInput {
  eventId: string;
  tierId: string;
  quantity: number;
  paymentMethod: PaymentMethod;
}

/**
 * DATA SOURCE: checkout form state (tier, quantity, payment method) + current viewer
 * OUTPUT: the completed order, including its QR ticket code
 * SIDE EFFECTS: decrements ticket-tier inventory, adds viewer to the event's going list
 */
export async function purchaseTicket(input: PurchaseTicketInput): Promise<Order> {
  const { eventId, tierId, quantity, paymentMethod } = input;
  const [me, { tierName, unitPrice }] = await Promise.all([
    getCurrentUser(),
    purchaseEventTicket(eventId, CURRENT_USER_ID, tierId, quantity),
  ]);

  const { fee, total } = computeReceipt(unitPrice, quantity);

  return {
    id: `ord_${Date.now()}`,
    eventId,
    tierId,
    tierName,
    quantity,
    unitPrice,
    fee,
    total,
    paymentMethod,
    status: "paid",
    holderName: me.name,
    ticketCode: `ATD-${eventId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
    purchasedAt: new Date().toISOString(),
  };
}
