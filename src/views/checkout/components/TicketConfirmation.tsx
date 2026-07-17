import type { Event } from "@/models/event.model";
import type { Order } from "@/models/order.model";
import { Cover } from "@/components/ui/Cover";
import { QRBlock } from "@/components/ui/QRBlock";
import { Button } from "@/components/ui/Button";
import { fmtDateLong, fmtTime } from "@/lib/format";

export function TicketConfirmation({ event, order, onDone }: { event: Event; order: Order; onDone: () => void }) {
  return (
    <div className="mx-auto max-w-md px-6 py-10">
      <div style={{ fontFamily: "var(--font-display)", fontSize: 32, letterSpacing: -0.8, color: "var(--ink)" }}>
        You&rsquo;re <span style={{ fontStyle: "italic" }}>in.</span>
      </div>
      <div className="mt-1.5 text-sm" style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)" }}>
        Order confirmed for {order.holderName}.
      </div>

      <div className="mt-5 rounded-[20px] border p-4.5" style={{ background: "var(--surface)", borderColor: "var(--ink-08)" }}>
        <Cover cover={event.cover} height={120} rounded={14} title={event.title} />
        <div className="mt-3.5">
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, letterSpacing: -0.4, color: "var(--ink)" }}>
            {event.title}
          </div>
          <div className="mt-0.5 text-[13px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
            {fmtDateLong(event.date)} · {fmtTime(event.date)}
          </div>
          <div className="text-[13px]" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
            {event.location.name}
          </div>
        </div>
        <div className="mt-3.5 flex justify-between">
          <Stat label="Type" value={order.tierName} />
          <Stat label="Qty" value={String(order.quantity)} />
          <Stat label="Holder" value={order.holderName.split(" ")[0]} />
        </div>
      </div>

      <div className="my-2 flex items-center justify-center gap-2 py-1">
        <div className="h-px flex-1 border-t border-dashed" style={{ borderColor: "var(--ink-15)" }} />
      </div>

      <div
        className="flex flex-col items-center rounded-[20px] border p-5.5"
        style={{ background: "var(--surface)", borderColor: "var(--ink-08)" }}
      >
        <QRBlock seed={order.ticketCode} />
        <div
          className="mt-3 text-[11px] uppercase"
          style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.5 }}
        >
          {order.ticketCode}
        </div>
      </div>

      <Button variant="primary" size="lg" fullWidth className="mt-6" onClick={onDone}>
        Done
      </Button>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[9px] font-bold uppercase" style={{ color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1.2 }}>
        {label}
      </div>
      <div className="mt-0.5 text-sm font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
        {value}
      </div>
    </div>
  );
}
