interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  rounded?: number;
  className?: string;
}

/** Matches the exact dimensions of the content it stands in for, to avoid layout shift (CLS). */
export function Skeleton({ width = "100%", height = 16, rounded = 8, className }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse ${className ?? ""}`}
      style={{ width, height, borderRadius: rounded, background: "var(--ink-08)" }}
      aria-hidden="true"
    />
  );
}
