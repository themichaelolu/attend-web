import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Em, Kicker, StepBody, Title } from "./primitives";

const INTERESTS = [
  "Nightlife",
  "Live music",
  "Supper clubs",
  "Run clubs",
  "Art & galleries",
  "Workshops",
  "Markets",
  "Wellness",
  "Comedy",
  "Film nights",
  "Book clubs",
  "Outdoors",
  "Tech & founders",
  "Natural wine",
  "Dance floors",
  "Pop-ups",
  "Sports",
  "Queer events",
];

interface InterestsStepProps {
  interests: Set<string>;
  toggleInterest: (tag: string) => void;
  interestsEnough: boolean;
  minInterests: number;
  isCompleting: boolean;
  completeError: string | null;
  onFinish: () => void;
}

export function InterestsStep({
  interests,
  toggleInterest,
  interestsEnough,
  minInterests,
  isCompleting,
  completeError,
  onFinish,
}: InterestsStepProps) {
  const remaining = minInterests - interests.size;
  const label = isCompleting
    ? "Entering…"
    : interestsEnough
      ? "Enter Attend"
      : `Pick ${remaining} more`;

  return (
    <StepBody wide>
      <Kicker>Step 4 · Interests</Kicker>
      <Title style={{ marginTop: 12 }}>
        What are you <Em>into?</Em>
      </Title>
      <div
        style={{
          marginTop: 10,
          fontFamily: "var(--font-ui)",
          fontSize: 15,
          color: "var(--ink-70)",
        }}
      >
        Pick a few and we&rsquo;ll tune your Discover feed. Change these anytime.
      </div>

      <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: 10 }}>
        {INTERESTS.map((t) => {
          const on = interests.has(t);
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() => toggleInterest(t)}
              style={{
                padding: "10px 16px",
                borderRadius: 999,
                background: on ? "var(--primary)" : "var(--surface)",
                color: on ? "var(--on-primary)" : "var(--ink)",
                border: `1px solid ${on ? "var(--primary)" : "var(--ink-15)"}`,
                cursor: "pointer",
                fontFamily: "var(--font-ui)",
                fontSize: 14,
                fontWeight: 500,
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
              }}
            >
              {on && <Icon.Check style={{ width: 13, height: 13 }} />}
              {t}
            </button>
          );
        })}
      </div>

      {completeError && (
        <div
          style={{
            marginTop: 16,
            fontFamily: "var(--font-ui)",
            fontSize: 13,
            color: "var(--danger)",
          }}
        >
          {completeError}
        </div>
      )}

      <div style={{ marginTop: 26, alignSelf: "flex-start", minWidth: 200 }}>
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!interestsEnough || isCompleting}
          onClick={onFinish}
        >
          {label}
        </Button>
      </div>
    </StepBody>
  );
}
