import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useCheckoutController } from "./useCheckoutController";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import type { Order } from "@/models/order.model";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const getEvent = vi.fn();
vi.mock("@/use-cases/events/get-event.use-case", () => ({
  getEvent: (...args: unknown[]) => getEvent(...args),
}));

const purchaseTicket = vi.fn();
vi.mock("@/use-cases/checkout/purchase-ticket.use-case", () => ({
  purchaseTicket: (...args: unknown[]) => purchaseTicket(...args),
}));

const HOST = { id: "u1", name: "Host", handle: "@host", avatar: { hue: 1, initial: "H" } };

function makeDetail(overrides: Partial<EventDetail["event"]> = {}): EventDetail {
  return {
    event: {
      id: "e2",
      title: "Slow Sunday",
      description: "desc",
      host: HOST,
      cohosts: [],
      date: new Date().toISOString(),
      location: { name: "Otto Vineyards" },
      cover: { kind: "gradient", hues: [1, 2, 3] },
      visibility: "public",
      price: 38,
      capacity: 60,
      going: [],
      maybe: [],
      declined: [],
      tags: [],
      comments: [],
      tiers: [
        { id: "t1", name: "General", price: 38, left: 19, total: 50 },
        { id: "t2", name: "Friends of Otto", price: 28, left: 4, total: 10, restricted: true },
      ],
      ...overrides,
    },
    goingUsers: [],
    maybeUsers: [],
  };
}

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

beforeEach(() => {
  getEvent.mockReset();
  purchaseTicket.mockReset();
  push.mockReset();
});

describe("useCheckoutController", () => {
  it("returns loading:true before data resolves", async () => {
    getEvent.mockResolvedValue(makeDetail());
    const { result } = renderHook(() => useCheckoutController({ eventId: "e2" }), { wrapper });
    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isLoading).toBe(false));
  });

  it("returns an error state on a failed fetch", async () => {
    getEvent.mockRejectedValue(new Error("down"));
    const { result } = renderHook(() => useCheckoutController({ eventId: "e2" }), { wrapper });
    await waitFor(() => expect(result.current.isError).toBe(true));
  });

  it("defaults to the first non-restricted tier and excludes restricted tiers", async () => {
    getEvent.mockResolvedValue(makeDetail());
    const { result } = renderHook(() => useCheckoutController({ eventId: "e2" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.tiers.map((t) => t.id)).toEqual(["t1"]);
    expect(result.current.tierId).toBe("t1");
  });

  it("clamps quantity between 1 and 6", async () => {
    getEvent.mockResolvedValue(makeDetail());
    const { result } = renderHook(() => useCheckoutController({ eventId: "e2" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => result.current.setQuantity(0));
    expect(result.current.quantity).toBe(1);
    act(() => result.current.setQuantity(20));
    expect(result.current.quantity).toBe(6);
  });

  it("computes the receipt from unit price and quantity", async () => {
    getEvent.mockResolvedValue(makeDetail());
    const { result } = renderHook(() => useCheckoutController({ eventId: "e2" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => result.current.setQuantity(2));
    expect(result.current.receipt).toEqual({ subtotal: 76, fee: 2.8, total: 78.8 });
  });

  it("calls purchaseTicket with the selected tier, quantity, and payment method", async () => {
    getEvent.mockResolvedValue(makeDetail());
    const order: Order = {
      id: "ord_1",
      eventId: "e2",
      tierId: "t1",
      tierName: "General",
      quantity: 1,
      unitPrice: 38,
      fee: 1.4,
      total: 39.4,
      paymentMethod: "card",
      status: "paid",
      holderName: "Maya Reyes",
      ticketCode: "ATD-E2-1234",
      purchasedAt: new Date().toISOString(),
    };
    purchaseTicket.mockResolvedValue(order);
    const { result } = renderHook(() => useCheckoutController({ eventId: "e2" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => result.current.purchase());
    await waitFor(() => expect(result.current.order).toEqual(order));
    expect(purchaseTicket).toHaveBeenCalledWith({ eventId: "e2", tierId: "t1", quantity: 1, paymentMethod: "card" });
  });

  it("surfaces a purchase error message when the mutation fails", async () => {
    getEvent.mockResolvedValue(makeDetail());
    purchaseTicket.mockRejectedValue(new Error("card declined"));
    const { result } = renderHook(() => useCheckoutController({ eventId: "e2" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => result.current.purchase());
    await waitFor(() => expect(result.current.purchaseError).not.toBeNull());
  });
});
