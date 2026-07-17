/** Stylized placeholder map — no real geocoding/maps provider is wired up yet. */
export function MapBlock({ size = 48 }: { size?: number }) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-xl"
      style={{ width: size, height: size, background: "var(--ink-06)" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0" width={size} height={size}>
        <path d="M0 30 L20 18 L48 24 L48 48 L0 48 Z" fill="oklch(80% 0.12 142 / 0.5)" />
        <path d="M0 14 L18 8 L36 14 L48 10 L48 18 L36 22 L18 16 L0 22 Z" fill="oklch(75% 0.08 80 / 0.4)" />
        <path d="M10 0 L14 14 L8 30 L18 48" stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" fill="none" />
        <circle cx="28" cy="26" r="3" fill="var(--primary-ink)" />
        <circle cx="28" cy="26" r="6" fill="none" stroke="var(--primary-ink)" strokeWidth="0.8" opacity="0.4" />
      </svg>
    </div>
  );
}
