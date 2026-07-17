import type { PaymentMethod } from "@/models/order.model";

interface PaymentMethodPickerProps {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

export function PaymentMethodPicker({ value, onChange }: PaymentMethodPickerProps) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {(["apple_pay", "card"] as const).map((method) => {
          const selected = value === method;
          return (
            <button
              key={method}
              onClick={() => onChange(method)}
              className="rounded-2xl border py-3.5 text-sm font-semibold"
              style={{
                background: selected ? "var(--ink)" : "var(--surface)",
                color: selected ? "var(--bg)" : "var(--ink)",
                borderColor: selected ? "var(--ink)" : "var(--ink-08)",
                fontFamily: "var(--font-ui)",
              }}
            >
              {method === "apple_pay" ? "Apple Pay" : "Card"}
            </button>
          );
        })}
      </div>
      {value === "card" && (
        <div
          className="mt-2 rounded-2xl border px-4 py-3.5 text-sm"
          style={{ background: "var(--surface)", borderColor: "var(--ink-08)", color: "var(--ink-50)", fontFamily: "var(--font-mono)", letterSpacing: 1 }}
        >
          •••• •••• •••• 4242
        </div>
      )}
    </div>
  );
}
