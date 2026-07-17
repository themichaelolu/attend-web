# Skill: Checkout / Transactional Flow Pattern

## Context
Used for any focused, single-purpose transactional screen that sits outside the main navigation shell (no Sidebar).

---

## Route isolation
Place checkout pages **outside** the `(app)` route group to avoid inheriting the Sidebar layout.

```
src/app/events/[id]/checkout/
  layout.tsx   ← minimal: OfflineBanner + flex column, no Sidebar
  page.tsx     ← Server Component; fetches data, passes as initialData
```

The checkout layout only mounts `<OfflineBanner />` and a `flex min-h-dvh flex-col` wrapper — nothing else.

---

## Multi-state view rendering order

The view discriminates states top-to-bottom with early returns:

```tsx
if (isLoading) return <Skeleton />;
if (isError)   return <ErrorFallback onRetry={...} />;
if (!event)    return <EmptyState title="Event not found" />;
if (freeEvent) return <EmptyState title="This event is free" action={<BackButton />} />;
if (order)     return <TicketConfirmation />;
return <CheckoutForm />;
```

This ordering ensures:
- Loading and error states always take priority
- Free-event guard prevents showing payment UI for $0 events
- Completed order immediately shows confirmation (idempotent: refreshing stays on confirmation)

---

## Controller shape (`useCheckoutController`)

```ts
export interface CheckoutController {
  event: Event | null;
  isLoading: boolean;
  isError: boolean;
  online: boolean;
  onRetry: () => void;
  tiers: TicketTier[];          // restricted tiers filtered out
  hasTiers: boolean;
  tierId: string;
  onSelectTier: (id: string) => void;
  quantity: number;
  onChangeQuantity: (n: number) => void;  // clamped 1–6 internally
  paymentMethod: PaymentMethod;
  onChangePaymentMethod: (m: PaymentMethod) => void;
  receipt: Receipt;             // live-computed from unitPrice × quantity
  order: Order | null;          // non-null = purchase complete
  isPurchasing: boolean;
  purchaseError: string | null;
  onPurchase: () => void;
  onBack: () => void;
  onGoToDiscover: () => void;
}
```

Key decisions:
- `quantity` is clamped in the controller (`Math.max(1, Math.min(6, q))`), not the view
- `receipt` is derived via `useMemo([unitPrice, quantity])` — always in sync
- `tierId` defaults to first non-restricted tier on mount
- `unitPrice` is resolved from selected tier or flat `event.price`

---

## Receipt arithmetic

```
fee = round2(subtotal × 0.029 + 0.30 × quantity)
```

Always verify test assertions with actual arithmetic — the fee accumulates per-ticket ($0.30 × qty), not once.

---

## Pay button guard

```tsx
<Button disabled={!online || isPurchasing} onClick={onPurchase}>
  {isPurchasing ? "Processing…" : <>Pay ${receipt.total.toFixed(2)}</>}
</Button>
```

The Pay button uses `Pay $XX.XX` as its accessible name (via text content). Tests should match `/pay \$/i` — NOT `/pay/i` — because "Apple Pay" in the PaymentMethodPicker also matches `/pay/i`.

---

## TicketConfirmation curly-apostrophe gotcha

`TicketConfirmation` renders `You&rsquo;re in.` — the `&rsquo;` becomes U+2019 (`'`), not a straight apostrophe U+0027. Regex `/you're/i` with a straight apostrophe will **not** match. Use a different assertion:

```tsx
// BAD  — apostrophe mismatch
expect(screen.getByText(/you're/i)).toBeInTheDocument();

// GOOD — unambiguous alternatives
expect(screen.getByText(/order confirmed/i)).toBeInTheDocument();
expect(screen.getByText("TKT-ABC123")).toBeInTheDocument();
```

---

## Test matrix for checkout views

| Scenario | Assertion |
|---|---|
| Loading | `data-testid="checkout-skeleton"` present |
| Error | Error message + "Try again" button fires `onRetry` |
| Event null (no error) | "Event not found" empty state |
| Free event | "This event is free" + "Back to event" fires `onBack` |
| Completed order | Ticket code + "Order confirmed" text |
| Done button | Fires `onGoToDiscover` |
| Tier picker | Each tier name visible; click fires `onSelectTier(id)` |
| Quantity stepper | Decrease/increase buttons fire `onChangeQuantity(n±1)` |
| Pay button (happy) | Fires `onPurchase`; use `name: /pay \$/i` |
| Pay button offline | `disabled` when `online: false` |
| Pay button purchasing | `disabled`; label changes to "Processing…" |
| Purchase error | Error string rendered |
| Offline footer | "You're offline" text in footer |
| Back to event | Back button fires `onBack` |
