import { describe, expect, it } from "vitest";
import { purchaseTicket } from "./purchase-ticket.use-case";
import { getEventById } from "@/services/events.service";

describe("purchaseTicket", () => {
  it("completes a purchase against a real tier and decrements inventory", async () => {
    const before = await getEventById("e2");
    const tier = before!.tiers!.find((t) => t.id === "t1")!;

    const order = await purchaseTicket({ eventId: "e2", tierId: "t1", quantity: 2, paymentMethod: "card" });

    expect(order.tierName).toBe("General");
    expect(order.quantity).toBe(2);
    expect(order.unitPrice).toBe(tier.price);
    expect(order.total).toBeGreaterThan(order.unitPrice * 2);
    expect(order.status).toBe("paid");
    expect(order.ticketCode).toMatch(/^ATD-E2-\d{4}$/);

    const after = await getEventById("e2");
    expect(after!.tiers!.find((t) => t.id === "t1")!.left).toBe(tier.left - 2);
    expect(after!.going).toContain("me");
  });

  it("rejects a restricted tier", async () => {
    await expect(
      purchaseTicket({ eventId: "e2", tierId: "t2", quantity: 1, paymentMethod: "card" }),
    ).rejects.toThrow(/invite-only/);
  });

  it("rejects purchasing more than what's left", async () => {
    await expect(
      purchaseTicket({ eventId: "e2", tierId: "t1", quantity: 999, paymentMethod: "card" }),
    ).rejects.toThrow(/not enough/i);
  });

  it("supports a single-tier (un-tiered) paid event", async () => {
    const order = await purchaseTicket({ eventId: "e3", tierId: "general", quantity: 1, paymentMethod: "apple_pay" });
    expect(order.tierName).toBe("General");
    expect(order.unitPrice).toBe(12);
  });
});
