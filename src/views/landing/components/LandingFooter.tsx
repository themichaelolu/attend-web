export function LandingFooter() {
  return (
    <footer
      style={{
        padding: "32px 5vw 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 12,
        borderTop: "1px solid var(--ink-08)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 18,
          fontWeight: 800,
          color: "var(--ink)",
        }}
      >
        attend
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: "var(--ink-50)",
          letterSpacing: 0.5,
        }}
      >
        © 2026 Attend, Inc. · Good things, gathered.
      </div>
    </footer>
  );
}
