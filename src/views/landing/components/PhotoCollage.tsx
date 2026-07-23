import { PhotoSlot } from "./PhotoSlot";

const ITEMS = [
  { id: "c1", span: "span 2 / span 3", rot: -1.5, hue: 18, label: "Crowd dancing at a rooftop party" },
  { id: "c2", span: "span 2 / span 2", rot: 1.2, hue: 40, label: "Friends laughing over dinner" },
  { id: "c3", span: "span 1 / span 2", rot: -1, hue: 300, label: "DJ set at night" },
  { id: "c4", span: "span 1 / span 2", rot: 2, hue: 60, label: "Backyard birthday celebration" },
  { id: "c5", span: "span 2 / span 3", rot: -1, hue: 8, label: "Friends toasting drinks" },
];

export function PhotoCollage() {
  return (
    <section style={{ padding: "110px 5vw", background: "var(--surface-2)" }}>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 44,
          fontWeight: 800,
          color: "var(--ink)",
          letterSpacing: -1.5,
          textAlign: "center",
          margin: 0,
        }}
      >
        Made for showing up.
      </h2>
      <p
        style={{
          fontFamily: "var(--font-ui)",
          fontSize: 17,
          color: "var(--ink-70)",
          textAlign: "center",
          marginTop: 10,
        }}
      >
        Every party, dinner, show and pop-up your people are already going to.
      </p>

      <div
        className="collage-grid"
        style={{
          marginTop: 48,
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gridAutoRows: 90,
          gap: 16,
        }}
      >
        {ITEMS.map((it) => (
          <div
            key={it.id}
            style={{
              gridColumn: it.span,
              borderRadius: 26,
              overflow: "hidden",
              transform: `rotate(${it.rot}deg)`,
              boxShadow: "0 20px 44px rgba(23,16,12,0.16)",
            }}
          >
            <PhotoSlot label={it.label} hue={it.hue} />
          </div>
        ))}
      </div>
    </section>
  );
}
