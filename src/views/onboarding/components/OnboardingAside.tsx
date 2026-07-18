import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import type { OnboardingStep } from "@/controllers/onboarding/useOnboardingController";
import { Avatar, AvatarStack } from "@/components/ui/Avatar";
import { Cover } from "@/components/ui/Cover";
import { Icon } from "@/components/ui/Icon";
import { fmtDate } from "@/lib/format";
import { Title, Em } from "./primitives";

interface OnboardingAsideProps {
  steps: OnboardingStep[];
  labels: Record<OnboardingStep, string>;
  stepIdx: number;
  invited: boolean;
  invitedEvent: EventDetail | null;
}

export function OnboardingAside({
  steps,
  labels,
  stepIdx,
  invited,
  invitedEvent,
}: OnboardingAsideProps) {
  const goingFriends = invitedEvent
    ? invitedEvent.goingUsers.filter((u) => u.id !== "me")
    : [];
  const showInvite = invited && invitedEvent !== null;

  return (
    <div
      style={{
        width: 380,
        flexShrink: 0,
        background: "var(--primary-10)",
        borderRight: "1px solid var(--ink-08)",
        padding: "36px 36px 32px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 10,
            background: "var(--primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--on-primary)",
            fontFamily: "var(--font-display)",
            fontSize: 22,
            fontStyle: "italic",
          }}
        >
          a
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 24,
            letterSpacing: -0.4,
            color: "var(--ink)",
          }}
        >
          attend
          <span style={{ color: "var(--primary-ink)", fontStyle: "italic" }}>.</span>
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {showInvite ? (
          <>
            <Cover
              cover={invitedEvent.event.cover}
              height={150}
              rounded={16}
              title={invitedEvent.event.title}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.34), transparent 55%)",
                }}
              />
              <div style={{ position: "absolute", left: 14, bottom: 12, right: 14 }}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 22,
                    color: "#fff",
                    letterSpacing: -0.4,
                  }}
                >
                  {invitedEvent.event.title}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.9)",
                    marginTop: 2,
                  }}
                >
                  {fmtDate(invitedEvent.event.date)} · {invitedEvent.event.location.name}
                </div>
              </div>
            </Cover>
            <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar user={invitedEvent.event.host} size={28} />
              <span style={{ fontFamily: "var(--font-ui)", fontSize: 14, color: "var(--ink)" }}>
                <b>{invitedEvent.event.host.name.split(" ")[0]}</b> invited you
              </span>
            </div>
            {goingFriends.length > 0 && (
              <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8 }}>
                <AvatarStack users={goingFriends} size={22} max={4} />
                <span
                  style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--ink-70)" }}
                >
                  {goingFriends.length} friends going
                </span>
              </div>
            )}
          </>
        ) : (
          <>
            <Title size={38}>
              Good things,
              <br />
              <Em>gathered.</Em>
            </Title>
            <div
              style={{
                marginTop: 14,
                fontFamily: "var(--font-ui)",
                fontSize: 15,
                color: "var(--ink-70)",
                lineHeight: 1.55,
              }}
            >
              Invites, RSVPs, tickets and the whole guest list — set up your account in under a
              minute.
            </div>
          </>
        )}

        {/* Step rail */}
        <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 4 }}>
          {steps.map((s, i) => {
            const done = i < stepIdx;
            const active = i === stepIdx;
            return (
              <div
                key={s}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "9px 0",
                  opacity: done || active ? 1 : 0.45,
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background: done ? "var(--primary)" : active ? "var(--ink)" : "transparent",
                    border: done || active ? "none" : "1.5px solid var(--ink-30)",
                    color: done ? "var(--on-primary)" : active ? "var(--bg)" : "var(--ink-50)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {done ? <Icon.Check style={{ width: 13, height: 13 }} /> : i + 1}
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: 14,
                    fontWeight: active ? 600 : 500,
                    color: "var(--ink)",
                  }}
                >
                  {labels[s]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10.5,
          letterSpacing: 0.4,
          color: "var(--ink-50)",
          lineHeight: 1.6,
        }}
      >
        Trusted by 40,000+ hosts · No password required
      </div>
    </div>
  );
}
