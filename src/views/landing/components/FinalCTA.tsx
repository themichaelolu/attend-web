import Link from "next/link";

const ctaBase = {
  fontFamily: "var(--font-ui)",
  fontSize: 17,
  fontWeight: 700,
  textDecoration: "none",
  padding: "18px 32px",
  borderRadius: 999,
  display: "inline-block",
} as const;

export function FinalCTA() {
  return (
    <section
      id="host"
      style={{
        margin: "0 5vw 5vw",
        borderRadius: 40,
        background: "var(--ink)",
        padding: "90px 6vw",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "var(--primary)",
          opacity: 0.35,
          filter: "blur(90px)",
          top: -180,
          left: -100,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          // Warm sand rather than the source design's purple, so the panel glows
          // in the cream + sage family instead of introducing a third hue.
          background: "#E8C79A",
          opacity: 0.3,
          filter: "blur(90px)",
          bottom: -160,
          right: -80,
        }}
      />

      <h2
        style={{
          position: "relative",
          fontFamily: "var(--font-display)",
          fontSize: "clamp(36px, 5vw, 60px)",
          fontWeight: 800,
          color: "#fff",
          letterSpacing: -2,
          lineHeight: 1.05,
          maxWidth: 720,
          margin: "0 auto",
        }}
      >
        Your next favorite night starts here.
      </h2>

      <div
        style={{
          position: "relative",
          marginTop: 34,
          display: "flex",
          gap: 14,
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Link
          href="/welcome"
          style={{ ...ctaBase, color: "var(--on-primary)", background: "var(--primary)" }}
        >
          Sign up free
        </Link>
        <Link
          href="/welcome?invite=e1"
          style={{
            ...ctaBase,
            color: "#fff",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.25)",
          }}
        >
          I have an invite
        </Link>
      </div>
    </section>
  );
}
