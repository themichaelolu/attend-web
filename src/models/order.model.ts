import { z } from "zod";
import { OrderSchema, OrderStatusSchema, PaymentMethodSchema } from "./order.schema";

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>;
export type OrderStatus = z.infer<typeof OrderStatusSchema>;
export type Order = z.infer<typeof OrderSchema>;
