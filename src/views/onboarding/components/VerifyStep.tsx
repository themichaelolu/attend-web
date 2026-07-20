import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Em, Kicker, StepBody, Title } from "./primitives";

interface VerifyStepProps {
  email: string;
  onNext: () => void;
}

const RESEND_SECONDS = 26;
const DEMO_CODE = "481920";
const CODE_LENGTH = 6;

export function VerifyStep({ email, onNext }: VerifyStepProps) {
  const [code, setCode] = useState("");
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const inputRef = useRef<HTMLInputElement>(null);
  const valid = code.length === CODE_LENGTH;

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  // Auto-advance the moment the code is complete, mirroring a real OTP field.
  useEffect(() => {
    if (!valid) return;
    const t = setTimeout(onNext, 450);
    return () => clearTimeout(t);
  }, [valid, onNext]);

  return (
    <StepBody>
      <Kicker>Step 2 · Verify</Kicker>
      <Title style={{ marginTop: 12 }}>
        Check your <Em>inbox.</Em>
      </Title>
      <div
        style={{
          marginTop: 10,
          fontFamily: "var(--font-ui)",
          fontSize: 15,
          color: "var(--ink-70)",
        }}
      >
        We sent a 6-digit code to{" "}
        <b style={{ color: "var(--ink)" }}>{email || "you@email.com"}</b>.
      </div>

      <div
        onClick={() => inputRef.current?.focus()}
        style={{ marginTop: 26, display: "flex", gap: 10, cursor: "text" }}
      >
        {Array.from({ length: CODE_LENGTH }).map((_, i) => {
          const filled = i < code.length;
          const active = i === code.length;
          return (
            <div
              key={i}
              style={{
                width: 52,
                height: 62,
                borderRadius: 12,
                background: filled ? "var(--primary-10)" : "var(--surface)",
                border: `2px solid ${
                  active ? "var(--primary)" : filled ? "var(--primary-30)" : "var(--ink-08)"
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontSize: 28,
                color: "var(--ink)",
              }}
            >
              {code[i] || ""}
            </div>
          );
        })}
      </div>
      <input
        ref={inputRef}
        value={code}
        inputMode="numeric"
        aria-label="Verification code"
        autoFocus
        onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH))}
        style={{ position: "absolute", opacity: 0, pointerEvents: "none", width: 1, height: 1 }}
      />

      <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 16 }}>
        {seconds > 0 ? (
          <span style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--ink-50)" }}>
            Resend in{" "}
            <span style={{ fontFamily: "var(--font-mono)", color: "var(--ink-70)" }}>
              0:{String(seconds).padStart(2, "0")}
            </span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setSeconds(RESEND_SECONDS)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              fontFamily: "var(--font-ui)",
              fontSize: 13,
              fontWeight: 600,
              color: "var(--primary-ink)",
            }}
          >
            Resend code
          </button>
        )}
        <button
          type="button"
          onClick={() => setCode(DEMO_CODE)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            letterSpacing: 0.5,
            color: "var(--ink-50)",
            textTransform: "uppercase",
          }}
        >
          ↓ autofill demo
        </button>
      </div>

      <div style={{ marginTop: 28 }}>
        <Button variant="primary" size="lg" fullWidth disabled={!valid} onClick={onNext}>
          {valid ? "Verified — continue" : "Verify"}
        </Button>
      </div>
    </StepBody>
  );
}
