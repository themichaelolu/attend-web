import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { AppleGlyph, Em, Field, GoogleGlyph, inputStyle, Kicker, StepBody, Title } from "./primitives";

interface AccountStepProps {
  email: string;
  setEmail: (v: string) => void;
  emailValid: boolean;
  onNext: () => void;
}

const socialButton: CSSProperties = {
  flex: 1,
  height: 52,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  background: "var(--surface)",
  border: "1px solid var(--ink-15)",
  borderRadius: 14,
  cursor: "pointer",
  fontFamily: "var(--font-ui)",
  fontSize: 15,
  fontWeight: 600,
  color: "var(--ink)",
};

export function AccountStep({ email, setEmail, emailValid, onNext }: AccountStepProps) {
  return (
    <StepBody>
      <Kicker>Step 1 · Create account</Kicker>
      <Title style={{ marginTop: 12 }}>
        Let&rsquo;s get you <Em>in.</Em>
      </Title>
      <div
        style={{
          marginTop: 10,
          fontFamily: "var(--font-ui)",
          fontSize: 15,
          color: "var(--ink-70)",
        }}
      >
        Use your email — we&rsquo;ll send a one-time code. No passwords.
      </div>

      <Field label="Email address">
        <input
          type="email"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          style={inputStyle}
          onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--ink-15)")}
        />
      </Field>

      <div style={{ marginTop: 18 }}>
        <Button variant="primary" size="lg" fullWidth disabled={!emailValid} onClick={onNext}>
          Continue with email
        </Button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
        <div style={{ flex: 1, height: 1, background: "var(--ink-08)" }} />
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: 1,
            color: "var(--ink-50)",
            textTransform: "uppercase",
          }}
        >
          or
        </span>
        <div style={{ flex: 1, height: 1, background: "var(--ink-08)" }} />
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button type="button" style={socialButton} onClick={onNext}>
          <AppleGlyph />
          Apple
        </button>
        <button type="button" style={socialButton} onClick={onNext}>
          <GoogleGlyph />
          Google
        </button>
      </div>

      <div
        style={{
          marginTop: 20,
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          letterSpacing: 0.4,
          color: "var(--ink-50)",
          lineHeight: 1.6,
        }}
      >
        By continuing you agree to our Terms & Privacy Policy.
      </div>
    </StepBody>
  );
}
