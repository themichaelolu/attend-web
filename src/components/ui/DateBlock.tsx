interface DateBlockProps {
  date: Date | string;
  size?: number;
}

export function DateBlock({ date, size = 48 }: DateBlockProps) {
  const d = typeof date === "string" ? new Date(date) : date;
  const month = d.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const day = d.getDate();
  return (
    <div
      className="flex shrink-0 flex-col items-center justify-center rounded-xl leading-none"
      style={{ width: size, height: size, background: "var(--primary-20)", color: "var(--primary-ink)" }}
    >
      <div className="text-[9px] font-bold" style={{ fontFamily: "var(--font-mono)", letterSpacing: 1 }}>
        {month}
      </div>
      <div className="mt-0.5" style={{ fontFamily: "var(--font-display)", fontSize: size * 0.46 }}>
        {day}
      </div>
    </div>
  );
}
