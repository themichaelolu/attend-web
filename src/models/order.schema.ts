import { z } from "zod";

export const PaymentMethodSchema = z.enum(["apple_pay", "card"]);
export const OrderStatusSchema = z.enum(["pending", "paid", "refunded"]);

// Not present in the original design's mock dataset — the mockup's checkout
// screen implies this shape (tier, qty, fees, receipt) but stops at a
// client-side "done" flag, so this is authored fresh for the real flow.
export const OrderSchema = z.object({
  id: z.string(),
  eventId: z.string(),
  tierId: z.string(),
  tierName: z.string(),
  quantity: z.number().min(1),
  unitPrice: z.number().min(0),
  fee: z.number().min(0),
  total: z.number().min(0),
  paymentMethod: PaymentMethodSchema,
  status: OrderStatusSchema,
  holderName: z.string(),
  // Payload encoded into the confirmation QR / check-in scan.
  ticketCode: z.string(),
  purchasedAt: z.iso.datetime({ offset: true }).or(z.date()),
});
