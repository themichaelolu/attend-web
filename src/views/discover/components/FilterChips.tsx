import type { FeedFilter } from "@/use-cases/feed/get-feed.use-case";

const FILTERS: { id: FeedFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "friends", label: "Friends" },
  { id: "public", label: "Nearby" },
  { id: "hosting", label: "Hosting" },
];

interface FilterChipsProps {
  active: FeedFilter;
  onChange: (filter: FeedFilter) => void;
}

export function FilterChips({ active, onChange }: FilterChipsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Feed filter">
      {FILTERS.map((f) => {
        const selected = active === f.id;
        return (
          <button
            key={f.id}
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(f.id)}
            className="rounded-full px-3.5 py-1.5 text-[13px] font-medium"
            style={{
              background: selected ? "var(--ink)" : "var(--surface)",
              color: selected ? "var(--bg)" : "var(--ink)",
              border: `1px solid ${selected ? "var(--ink)" : "var(--ink-08)"}`,
              fontFamily: "var(--font-ui)",
            }}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
