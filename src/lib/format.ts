function asDate(d: Date | string): Date {
  return typeof d === "string" ? new Date(d) : d;
}

export function fmtDate(d: Date | string): string {
  return asDate(d).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function fmtTime(d: Date | string): string {
  return asDate(d)
    .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    .toLowerCase()
    .replace(" ", "");
}

export function fmtDateLong(d: Date | string): string {
  return asDate(d).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

/** "today" / "tomorrow" / "in N days" relative to now. */
export function relDay(d: Date | string, now: Date = new Date()): string {
  const date = asDate(d);
  const diff = Math.round(
    (date.setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86_400_000,
  );
  if (diff === 0) return "today";
  if (diff === 1) return "tomorrow";
  if (diff < 0) return "past";
  if (diff < 14) return `in ${diff} days`;
  return `in ${Math.round(diff / 7)} weeks`;
}

/** "2h ago" / "3d ago" style label for comments and notifications. */
export function relativeTime(d: Date | string, now: Date = new Date()): string {
  const date = asDate(d);
  const diffMs = new Date(now).getTime() - date.getTime();
  const minutes = Math.round(diffMs / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(hours / 24);
  return `${days}d`;
}
