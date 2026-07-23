import type { User } from "@/models/user.model";
import { Avatar } from "@/components/ui/Avatar";

const QUOTES = [
  "I stopped using a spreadsheet to track RSVPs the week I found this. My guest list finally looks like my group chat.",
  "Sold out my first ticketed show in two days. The whole thing — invite, payout, check-in — just worked.",
  "Half my friends already had the app before I sent my first invite. That never happens.",
];

export function Testimonials({ voices }: { voices: User[] }) {
  const quotes = QUOTES.map((text, i) => ({ text, user: voices[i] })).filter((q) => q.user);

  return (
    <section style={{ padding: "110px 5vw" }}>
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
        Hosts are talking.
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 22,
          maxWidth: 1200,
          margin: "48px auto 0",
        }}
      >
        {quotes.map((q) => (
          <figure
            key={q.user.id}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--ink-08)",
              borderRadius: 28,
              padding: 30,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <div
              aria-hidden="true"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 40,
                // Sage on white is ~1.9:1 and reads as washed out — use the
                // deep-green accent the app pairs with it for light surfaces.
                color: "var(--primary-ink)",
                lineHeight: 0.5,
                fontWeight: 800,
              }}
            >
              &ldquo;
            </div>
            <blockquote
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: 16.5,
                color: "var(--ink)",
                lineHeight: 1.55,
                flex: 1,
                margin: 0,
              }}
            >
              {q.text}
            </blockquote>
            <figcaption style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar user={q.user} size={38} />
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: 14,
                    fontWeight: 700,
                    color: "var(--ink)",
                  }}
                >
                  {q.user.name}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    color: "var(--ink-50)",
                  }}
                >
                  {q.user.handle}
                </div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
