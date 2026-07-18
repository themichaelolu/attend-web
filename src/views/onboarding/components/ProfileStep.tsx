import { useRef, type ChangeEvent } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type {
  OnboardingProfileState,
  useOnboardingController,
} from "@/controllers/onboarding/useOnboardingController";
import type { UsernameStatus } from "@/use-cases/onboarding/complete-onboarding.use-case";
import { Em, Field, Kicker, StepBody, Title, inputStyle } from "./primitives";

const HUES = [142, 80, 60, 28, 12, 320, 280, 200];
const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

interface ProfileStepProps {
  profile: OnboardingProfileState;
  patchProfile: ReturnType<typeof useOnboardingController>["patchProfile"];
  usernameStatus: UsernameStatus;
  profileValid: boolean;
  onNext: () => void;
}

export function ProfileStep({
  profile,
  patchProfile,
  usernameStatus,
  profileValid,
  onNext,
}: ProfileStepProps) {
  const initial = (profile.name.trim()[0] || "A").toUpperCase();
  const previewUser = {
    avatar: { hue: profile.avatarHue, initial, photo: profile.avatarPhoto ?? undefined },
  };
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onPickPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset the input so re-picking the same file still fires onChange.
    e.target.value = "";
    if (!file || file.size > MAX_PHOTO_BYTES) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") patchProfile({ avatarPhoto: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const usernameBorder =
    usernameStatus === "taken"
      ? "rgba(197,64,43,0.4)"
      : usernameStatus === "open"
        ? "var(--primary)"
        : "var(--ink-15)";

  return (
    <StepBody>
      <Kicker>Step 3 · Profile</Kicker>
      <Title style={{ marginTop: 12 }}>
        Make it <Em>yours.</Em>
      </Title>

      <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ position: "relative" }}>
          <Avatar user={previewUser} size={76} />
          <button
            type="button"
            aria-label={profile.avatarPhoto ? "Change profile photo" : "Add profile photo"}
            onClick={() => fileInputRef.current?.click()}
            style={{
              position: "absolute",
              bottom: -2,
              right: -2,
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "var(--ink)",
              color: "var(--bg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "3px solid var(--surface)",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <Icon.Camera style={{ width: 14, height: 14 }} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            aria-label="Profile photo upload"
            onChange={onPickPhoto}
            style={{ display: "none" }}
          />
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", flex: 1, alignItems: "center" }}>
          {profile.avatarPhoto && (
            <button
              type="button"
              onClick={() => patchProfile({ avatarPhoto: null })}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "6px 10px",
                borderRadius: 999,
                background: "var(--surface)",
                border: "1px solid var(--ink-15)",
                color: "var(--ink-70)",
                cursor: "pointer",
                fontFamily: "var(--font-ui)",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <Icon.X style={{ width: 12, height: 12 }} /> Remove photo
            </button>
          )}
          {HUES.map((h) => (
            <button
              key={h}
              type="button"
              aria-label={`Avatar color ${h}`}
              onClick={() => patchProfile({ avatarHue: h })}
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                background: `linear-gradient(135deg, oklch(78% 0.12 ${h}), oklch(64% 0.14 ${(h + 30) % 360}))`,
                border:
                  profile.avatarHue === h ? "2.5px solid var(--ink)" : "2.5px solid transparent",
                cursor: "pointer",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      <Field label="Display name">
        <input
          aria-label="Display name"
          value={profile.name}
          onChange={(e) => patchProfile({ name: e.target.value })}
          placeholder="Your name"
          style={inputStyle}
        />
      </Field>

      <Field label="Username">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            background: "var(--surface)",
            border: `1px solid ${usernameBorder}`,
            borderRadius: 11,
            padding: "0 14px",
          }}
        >
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 15, color: "var(--ink-50)" }}>
            @
          </span>
          <input
            aria-label="Username"
            value={profile.username}
            onChange={(e) =>
              patchProfile({ username: e.target.value.replace(/[^a-z0-9_]/gi, "").toLowerCase() })
            }
            placeholder="username"
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              background: "transparent",
              padding: "13px 0",
              fontFamily: "var(--font-mono)",
              fontSize: 15,
              color: "var(--ink)",
            }}
          />
          {usernameStatus === "open" && (
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                color: "var(--primary-ink)",
                fontFamily: "var(--font-ui)",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <Icon.Check style={{ width: 13, height: 13 }} /> free
            </span>
          )}
          {usernameStatus === "taken" && (
            <span
              style={{
                color: "var(--danger)",
                fontFamily: "var(--font-ui)",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              taken
            </span>
          )}
        </div>
      </Field>

      <div style={{ marginTop: 22 }}>
        <Button variant="primary" size="lg" fullWidth disabled={!profileValid} onClick={onNext}>
          Continue
        </Button>
      </div>
    </StepBody>
  );
}
