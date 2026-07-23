import type { FeedItem } from "@/use-cases/feed/get-feed.use-case";
import { AvatarStack } from "@/components/ui/Avatar";
import { Cover } from "@/components/ui/Cover";
import { Icon } from "@/components/ui/Icon";

function EventChip({ item }: { item: FeedItem }) {
  const { event, goingFriends } = item;
  return (
    <div
      style={{
        width: 260,
        flexShrink: 0,
        background: "var(--surface)",
        borderRadius: 24,
        border: "1px solid var(--ink-08)",
        overflow: "hidden",
      }}
    >
      <Cover cover={event.cover} height={150} rounded={0} title={event.title} />
      <div style={{ padding: "14px 16px 16px" }}>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 20,
            fontWeight: 800,
            color: "var(--ink)",
            letterSpacing: -0.4,
          }}
        >
          {event.title}
        </div>
        <div
          style={{
            marginTop: 4,
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontFamily: "var(--font-ui)",
            fontSize: 12.5,
            color: "var(--ink-50)",
          }}
        >
          <Icon.Pin style={{ width: 13, height: 13 }} />
          {event.location.name}
        </div>
        <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}>
          <AvatarStack users={goingFriends.slice(0, 3)} size={20} max={3} />
          <span style={{ fontFamily: "var(--font-ui)", fontSize: 12, color: "var(--ink-70)" }}>
            {event.going.length} going
          </span>
        </div>
      </div>
    </div>
  );
}

export function EventMarquee({ items }: { items: FeedItem[] }) {
  // Doubled so the -50% translate loops seamlessly.
  const track = [...items, ...items];

  return (
    <section id="explore" style={{ padding: "90px 0 0" }}>
      <div
        style={{
          padding: "0 5vw",
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 44,
            fontWeight: 800,
            color: "var(--ink)",
            letterSpacing: -1.5,
            margin: 0,
          }}
        >
          Happening now
        </h2>
        <p style={{ fontFamily: "var(--font-ui)", fontSize: 15, color: "var(--ink-50)", margin: 0 }}>
          Live from the app — real events, real people.
        </p>
      </div>

      <div className="marquee-mask" style={{ marginTop: 32, overflow: "hidden" }}>
        <div
          className="marquee-track"
          style={{ display: "flex", gap: 20, width: "max-content", padding: "4px 5vw" }}
        >
          {track.map((item, i) => (
            <EventChip key={`${item.event.id}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
