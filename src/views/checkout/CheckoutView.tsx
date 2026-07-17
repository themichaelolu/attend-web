import type { Event, TicketTier } from "@/models/event.model";
import type { Order, PaymentMethod } from "@/models/order.model";
import type { Receipt } from "@/lib/pricing";
import { TopBar } from "@/components/layout/TopBar";
import { Cover } from "@/components/ui/Cover";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ErrorFallback } from "@/components/ui/ErrorFallback";
import { EmptyState } from "@/components/ui/EmptyState";
import { fmtDate, fmtTime } from "@/lib/format";
import { TierPicker } from "./components/TierPicker";
import { QuantityStepper } from "./components/QuantityStepper";
import { PaymentMethodPicker } from "./components/PaymentMethodPicker";
import { ReceiptSummary } from "./components/ReceiptSummary";
import { TicketConfirmation } from "./components/TicketConfirmation";
import { CheckoutSkeleton } from "./components/CheckoutSkeleton";

export interface CheckoutViewProps {
  event: Event | null;
  isLoading: boolean;
  isError: boolean;
  online: boolean;
  onRetry: () => void;
  tiers: TicketTier[];
  hasTiers: boolean;
  tierId: string;
  onSelectTier: (id: string) => void;
  quantity: number;
  onChangeQuantity: (quantity: number) => void;
  paymentMethod: PaymentMethod;
  onChangePaymentMethod: (method: PaymentMethod) => void;
  receipt: Receipt;
  order: Order | null;
  isPurchasing: boolean;
  purchaseError: string | null;
  onPurchase: () => void;
  onBack: () => void;
  onGoToDiscover: () => void;
}

export function CheckoutView({
  event,
  isLoading,
  isError,
  online,
  onRetry,
  tiers,
  hasTiers,
  tierId,
  onSelectTier,
  quantity,
  onChangeQuantity,
  paymentMethod,
  onChangePaymentMethod,
  receipt,
  order,
  isPurchasing,
  purchaseError,
  onPurchase,
  onBack,
  onGoToDiscover,
}: CheckoutViewProps) {
  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar title="Checkout" />
        <CheckoutSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar title="Checkout" />
        <div className="p-8">
          <ErrorFallback message="Couldn't load this event. Check your connection and try again." onRetry={onRetry} />
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar title="Checkout" />
        <div className="p-8">
          <EmptyState title="Event not found" description="This event may have been removed." />
        </div>
      </div>
    );
  }

  if (event.price === 0 && (!event.tiers || event.tiers.length === 0)) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar title="Checkout" />
        <div className="p-8">
          <EmptyState
            title="This event is free"
            description="There's no ticket to buy — just RSVP on the event page."
            action={
              <Button variant="ghost" size="sm" onClick={onBack}>
                Back to event
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  if (order) {
    return (
      <div className="flex flex-1 flex-col">
        <TopBar title="Checkout" />
        <TicketConfirmation event={event} order={order} onDone={onGoToDiscover} />
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <TopBar
        title="Checkout"
        action={
          <button
            onClick={onBack}
            className="flex h-9 items-center gap-2 rounded-[10px] border px-3.5 text-[13px] font-medium"
            style={{ background: "var(--surface)", borderColor: "var(--ink-08)", color: "var(--ink)", fontFamily: "var(--font-ui)" }}
          >
            <Icon.ChevronLeft className="h-4 w-4" /> Back to event
          </button>
        }
      />

      <div className="mx-auto w-full max-w-lg px-6 py-7 pb-28">
        <div
          className="flex items-center gap-3 rounded-2xl border p-3"
          style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}
        >
          <Cover cover={event.cover} height={56} rounded={10} title={event.title} />
          <div className="min-w-0 flex-1">
            <div style={{ fontFamily: "var(--font-display)", fontSize: 18, letterSpacing: -0.3, color: "var(--ink)" }}>
              {event.title}
            </div>
            <div className="mt-0.5 text-xs" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
              {fmtDate(event.date)} · {fmtTime(event.date)}
            </div>
          </div>
        </div>

        {hasTiers && (
          <Section label="Choose a ticket">
            <TierPicker tiers={tiers} selectedId={tierId} onSelect={onSelectTier} />
          </Section>
        )}

        <Section label="Quantity">
          <QuantityStepper quantity={quantity} onChange={onChangeQuantity} />
        </Section>

        <Section label="Pay with">
          <PaymentMethodPicker value={paymentMethod} onChange={onChangePaymentMethod} />
        </Section>

        <div className="mt-5">
          <ReceiptSummary receipt={receipt} tierLabel={`${hasTiers ? tiers.find((t) => t.id === tierId)?.name : "General"} × ${quantity}`} />
        </div>

        {purchaseError && (
          <div className="mt-3 text-center text-sm" style={{ color: "var(--danger)", fontFamily: "var(--font-ui)" }}>
            {purchaseError}
          </div>
        )}

        <Button
          variant="primary"
          size="lg"
          fullWidth
          className="mt-5"
          disabled={!online || isPurchasing}
          onClick={onPurchase}
        >
          {isPurchasing ? "Processing…" : <><Icon.Lock /> Pay ${receipt.total.toFixed(2)}</>}
        </Button>
        <div
          className="mt-2 text-center text-[10px] uppercase"
          style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.2 }}
        >
          {online ? "Secured checkout · Apple Pay supported" : "You're offline — reconnect to pay"}
        </div>
      </div>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <div
        className="mb-2 px-1 text-[11px] font-semibold uppercase"
        style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)", letterSpacing: 1.4 }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}
