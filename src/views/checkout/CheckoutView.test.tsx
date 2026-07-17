import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CheckoutView, type CheckoutViewProps } from "./CheckoutView";
import type { Event, TicketTier } from "@/models/event.model";
import type { Order } from "@/models/order.model";
import type { Receipt } from "@/lib/pricing";

const ISO_DATE = new Date(Date.now() + 86_400_000).toISOString();

function makeEvent(overrides: Partial<Event> = {}): Event {
  return {
    id: "e1",
    title: "Saturn Returns",
    subtitle: "a backyard birthday",
    description: "desc",
    host: { id: "u1", name: "Host Person", handle: "@host", avatar: { hue: 1, initial: "H" } },
    cohosts: [],
    date: ISO_DATE,
    location: { name: "Brooklyn, NY" },
    cover: { kind: "gradient", hues: [1, 2, 3] },
    visibility: "public",
    price: 25,
    capacity: 100,
    going: [],
    maybe: [],
    declined: [],
    tags: [],
    comments: [],
    ...overrides,
  };
}

function makeTier(overrides: Partial<TicketTier> = {}): TicketTier {
  return {
    id: "t1",
    name: "General",
    price: 25,
    total: 100,
    left: 50,
    restricted: false,
    ...overrides,
  };
}

function makeOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: "ord1",
    eventId: "e1",
    tierId: "t1",
    tierName: "General",
    quantity: 2,
    unitPrice: 25,
    fee: 1.75,
    total: 51.75,
    paymentMethod: "card",
    status: "paid",
    holderName: "Maya Reyes",
    ticketCode: "TKT-ABC123",
    purchasedAt: ISO_DATE,
    ...overrides,
  };
}

const baseReceipt: Receipt = { subtotal: 25, fee: 1.03, total: 26.03 };

function baseProps(overrides: Partial<CheckoutViewProps> = {}): CheckoutViewProps {
  return {
    event: makeEvent(),
    isLoading: false,
    isError: false,
    online: true,
    onRetry: vi.fn(),
    tiers: [],
    hasTiers: false,
    tierId: "",
    onSelectTier: vi.fn(),
    quantity: 1,
    onChangeQuantity: vi.fn(),
    paymentMethod: "card",
    onChangePaymentMethod: vi.fn(),
    receipt: baseReceipt,
    order: null,
    isPurchasing: false,
    purchaseError: null,
    onPurchase: vi.fn(),
    onBack: vi.fn(),
    onGoToDiscover: vi.fn(),
    ...overrides,
  };
}

describe("CheckoutView", () => {
  it("renders a skeleton while loading", () => {
    render(<CheckoutView {...baseProps({ isLoading: true, event: null })} />);
    expect(screen.getByTestId("checkout-skeleton")).toBeInTheDocument();
  });

  it("renders error fallback when isError", async () => {
    const onRetry = vi.fn();
    render(<CheckoutView {...baseProps({ isError: true, event: null, onRetry })} />);
    expect(screen.getByText(/couldn't load/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("renders not-found state when event is null (no error)", () => {
    render(<CheckoutView {...baseProps({ event: null })} />);
    expect(screen.getByText(/event not found/i)).toBeInTheDocument();
  });

  it("renders free-event state with back button when price is 0 and no tiers", async () => {
    const onBack = vi.fn();
    render(<CheckoutView {...baseProps({ event: makeEvent({ price: 0, tiers: [] }), onBack })} />);
    expect(screen.getByText(/this event is free/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /back to event/i }));
    expect(onBack).toHaveBeenCalledOnce();
  });

  it("renders ticket confirmation after a completed order", () => {
    const order = makeOrder();
    render(<CheckoutView {...baseProps({ order })} />);
    // "You're in." uses curly apostrophe — match by ticket code instead
    expect(screen.getByText("TKT-ABC123")).toBeInTheDocument();
    expect(screen.getByText(/order confirmed/i)).toBeInTheDocument();
  });

  it("calls onGoToDiscover when Done is clicked on confirmation", async () => {
    const onGoToDiscover = vi.fn();
    render(<CheckoutView {...baseProps({ order: makeOrder(), onGoToDiscover })} />);
    await userEvent.click(screen.getByRole("button", { name: /done/i }));
    expect(onGoToDiscover).toHaveBeenCalledOnce();
  });

  it("renders the event title and checkout form", () => {
    render(<CheckoutView {...baseProps()} />);
    expect(screen.getByText("Saturn Returns")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /pay \$/i })).toBeInTheDocument();
  });

  it("renders tier picker when hasTiers is true", () => {
    const tiers = [
      makeTier({ id: "t1", name: "General", price: 25 }),
      makeTier({ id: "t2", name: "VIP", price: 75 }),
    ];
    render(<CheckoutView {...baseProps({ hasTiers: true, tiers, tierId: "t1" })} />);
    expect(screen.getByText("General")).toBeInTheDocument();
    expect(screen.getByText("VIP")).toBeInTheDocument();
  });

  it("calls onSelectTier when a tier is clicked", async () => {
    const onSelectTier = vi.fn();
    const tiers = [
      makeTier({ id: "t1", name: "General", price: 25 }),
      makeTier({ id: "t2", name: "VIP", price: 75 }),
    ];
    render(<CheckoutView {...baseProps({ hasTiers: true, tiers, tierId: "t1", onSelectTier })} />);
    await userEvent.click(screen.getByText("VIP"));
    expect(onSelectTier).toHaveBeenCalledWith("t2");
  });

  it("calls onChangeQuantity when stepper buttons are clicked", async () => {
    const onChangeQuantity = vi.fn();
    render(<CheckoutView {...baseProps({ quantity: 2, onChangeQuantity })} />);
    await userEvent.click(screen.getByRole("button", { name: /decrease quantity/i }));
    expect(onChangeQuantity).toHaveBeenCalledWith(1);
    await userEvent.click(screen.getByRole("button", { name: /increase quantity/i }));
    expect(onChangeQuantity).toHaveBeenCalledWith(3);
  });

  it("calls onPurchase when Pay button is clicked", async () => {
    const onPurchase = vi.fn();
    render(<CheckoutView {...baseProps({ onPurchase })} />);
    // Use exact dollar-sign pattern to distinguish from "Apple Pay" button
    await userEvent.click(screen.getByRole("button", { name: /pay \$/i }));
    expect(onPurchase).toHaveBeenCalledOnce();
  });

  it("disables the Pay button when offline", () => {
    render(<CheckoutView {...baseProps({ online: false })} />);
    expect(screen.getByRole("button", { name: /pay \$/i })).toBeDisabled();
  });

  it("disables the Pay button while purchasing", () => {
    render(<CheckoutView {...baseProps({ isPurchasing: true })} />);
    expect(screen.getByRole("button", { name: /processing/i })).toBeDisabled();
  });

  it("shows purchaseError message when set", () => {
    render(<CheckoutView {...baseProps({ purchaseError: "That didn't go through. Please try again." })} />);
    expect(screen.getByText(/didn't go through/i)).toBeInTheDocument();
  });

  it("shows offline message in footer when offline", () => {
    render(<CheckoutView {...baseProps({ online: false })} />);
    expect(screen.getByText(/you're offline/i)).toBeInTheDocument();
  });

  it("calls onBack when Back to event button is clicked", async () => {
    const onBack = vi.fn();
    render(<CheckoutView {...baseProps({ onBack })} />);
    await userEvent.click(screen.getByRole("button", { name: /back to event/i }));
    expect(onBack).toHaveBeenCalledOnce();
  });
});
