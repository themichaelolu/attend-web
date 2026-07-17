interface QuantityStepperProps {
  quantity: number;
  onChange: (quantity: number) => void;
}

export function QuantityStepper({ quantity, onChange }: QuantityStepperProps) {
  return (
    <div
      className="flex items-center rounded-2xl border px-4 py-3.5"
      style={{ background: "var(--surface)", borderColor: "var(--ink-08)" }}
    >
      <div className="flex-1 text-[15px]" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
        {quantity} {quantity === 1 ? "ticket" : "tickets"}
      </div>
      <div className="flex items-center gap-2">
        <button
          aria-label="Decrease quantity"
          onClick={() => onChange(quantity - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full font-semibold"
          style={{ background: "var(--ink-06)", color: "var(--ink)" }}
        >
          −
        </button>
        <div className="w-7 text-center text-base font-semibold" style={{ fontFamily: "var(--font-mono)", color: "var(--ink)" }}>
          {quantity}
        </div>
        <button
          aria-label="Increase quantity"
          onClick={() => onChange(quantity + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full font-semibold"
          style={{ background: "var(--ink-06)", color: "var(--ink)" }}
        >
          +
        </button>
      </div>
    </div>
  );
}
