import type { Receipt } from "@/lib/pricing";

export function ReceiptSummary({ receipt, tierLabel }: { receipt: Receipt; tierLabel: string }) {
  return (
    <div className="rounded-2xl border p-4.5" style={{ background: "var(--surface)", borderColor: "var(--ink-06)" }}>
      <Row label={tierLabel} value={`$${receipt.subtotal.toFixed(2)}`} />
      <Row label="Service fee" value={`$${receipt.fee.toFixed(2)}`} />
      <div className="my-2.5 h-px" style={{ background: "var(--ink-06)" }} />
      <div className="flex items-center justify-between font-semibold" style={{ color: "var(--ink)" }}>
        <span style={{ fontFamily: "var(--font-ui)" }}>Total</span>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>${receipt.total.toFixed(2)}</span>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1 text-sm" style={{ color: "var(--ink-70)", fontFamily: "var(--font-ui)" }}>
      <span>{label}</span>
      <span style={{ fontFamily: "var(--font-mono)" }}>{value}</span>
    </div>
  );
}
