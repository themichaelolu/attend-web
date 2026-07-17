import type { TicketTier } from "@/models/event.model";

interface TierPickerProps {
  tiers: TicketTier[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function TierPicker({ tiers, selectedId, onSelect }: TierPickerProps) {
  return (
    <div className="flex flex-col gap-2">
      {tiers.map((tier) => {
        const selected = tier.id === selectedId;
        return (
          <button
            key={tier.id}
            onClick={() => onSelect(tier.id)}
            className="flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left"
            style={{
              background: selected ? "var(--primary-10)" : "var(--surface)",
              borderColor: selected ? "var(--primary)" : "var(--ink-08)",
            }}
          >
            <div className="flex-1">
              <div className="text-[15px] font-semibold" style={{ color: "var(--ink)", fontFamily: "var(--font-ui)" }}>
                {tier.name}
              </div>
              <div className="mt-0.5 text-xs" style={{ color: "var(--ink-50)", fontFamily: "var(--font-ui)" }}>
                {tier.left < 10 ? `Only ${tier.left} left` : `${tier.left} left of ${tier.total}`}
              </div>
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--ink)" }}>${tier.price}</div>
          </button>
        );
      })}
    </div>
  );
}
