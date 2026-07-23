import Link from "next/link";
import { PhotoSlot } from "./PhotoSlot";

const ctaBase = {
  fontFamily: "var(--font-ui)",
  fontSize: 17,
  fontWeight: 700,
  textDecoration: "none",
  padding: "18px 30px",
  borderRadius: 999,
  display: "inline-block",
} as const;

export function LandingHero({ liveCount }: { liveCount: number }) {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "92vh",
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0 }}>
        <PhotoSlot label="Drop a photo of a party crowd having fun" hue={22} />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(23,16,12,0.15) 0%, rgba(23,16,12,0.55) 65%, rgba(23,16,12,0.92) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          padding: "0 5vw 7vw",
          display: "flex",
          flexDirection: "column",
          gap: 26,
          zIndex: 2,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            alignSelf: "flex-start",
            background: "rgba(255,255,255,0.14)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 999,
            padding: "8px 16px",
          }}
        >
          <span
            style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--primary)" }}
          />
          <span
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: 13.5,
              fontWeight: 600,
              color: "#fff",
            }}
          >
            {liveCount.toLocaleString()}+ events happening this week
          </span>
        </div>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(48px, 8vw, 112px)",
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: -3,
            color: "#fff",
            maxWidth: 900,
            textWrap: "pretty",
            margin: 0,
          }}
        >
          Good things,
          <br />
          <span style={{ color: "var(--primary)" }}>gathered.</span>
        </h1>

        <p
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: 19,
            color: "rgba(255,255,255,0.85)",
            maxWidth: 520,
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          Invites, RSVPs, tickets, and the whole guest list — for the people you actually want
          there.
        </p>

        <div style={{ display: "flex", gap: 14, marginTop: 6, flexWrap: "wrap" }}>
          <Link
            href="/welcome"
            style={{
              ...ctaBase,
              color: "var(--on-primary)",
              background: "var(--primary)",
              boxShadow: "0 12px 32px rgba(168,213,162,0.55)",
            }}
          >
            Get started free
          </Link>
          <Link
            href="/welcome?invite=e1"
            style={{
              ...ctaBase,
              color: "#fff",
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.3)",
              backdropFilter: "blur(10px)",
            }}
          >
            I have an invite
          </Link>
        </div>
      </div>
    </section>
  );
}
