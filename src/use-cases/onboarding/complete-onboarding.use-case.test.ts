import { describe, expect, it } from "vitest";
import {
  completeOnboarding,
  isEmailValid,
  normalizeUsername,
  usernameStatus,
  type OnboardingDraft,
} from "./complete-onboarding.use-case";
import { getCurrentUser, getInterests } from "@/services/users.service";

function makeDraft(overrides: Partial<OnboardingDraft> = {}): OnboardingDraft {
  return {
    email: "sam@email.com",
    name: "Sam Rivera",
    username: "samr",
    avatarHue: 200,
    interests: ["Nightlife", "Comedy", "Outdoors"],
    ...overrides,
  };
}

describe("normalizeUsername", () => {
  it("strips disallowed characters and lowercases", () => {
    expect(normalizeUsername("Sam.Rivera!")).toBe("samrivera");
    expect(normalizeUsername("cool_Handle_1")).toBe("cool_handle_1");
  });
});

describe("usernameStatus", () => {
  it("returns 'empty' for no input", () => {
    expect(usernameStatus("")).toBe("empty");
    expect(usernameStatus("!!!")).toBe("empty");
  });

  it("returns 'short' for fewer than 3 usable characters", () => {
    expect(usernameStatus("ab")).toBe("short");
  });

  it("returns 'taken' for reserved usernames (case/charset-insensitive)", () => {
    expect(usernameStatus("maya")).toBe("taken");
    expect(usernameStatus("Theo")).toBe("taken");
  });

  it("returns 'open' for an available username", () => {
    expect(usernameStatus("brandnewhandle")).toBe("open");
  });
});

describe("isEmailValid", () => {
  it("accepts a plausible address and rejects junk", () => {
    expect(isEmailValid("a@b.co")).toBe(true);
    expect(isEmailValid("not-an-email")).toBe(false);
  });
});

describe("completeOnboarding", () => {
  it("rejects an invalid email", async () => {
    await expect(completeOnboarding(makeDraft({ email: "nope" }))).rejects.toThrow(/email/i);
  });

  it("rejects a display name shorter than 2 characters", async () => {
    await expect(completeOnboarding(makeDraft({ name: "A" }))).rejects.toThrow(/display name/i);
  });

  it("rejects a taken username", async () => {
    await expect(completeOnboarding(makeDraft({ username: "maya" }))).rejects.toThrow(/username/i);
  });

  it("rejects fewer than 3 interests", async () => {
    await expect(
      completeOnboarding(makeDraft({ interests: ["Nightlife", "Comedy"] })),
    ).rejects.toThrow(/3 interests/i);
  });

  it("persists the profile onto the signed-in user and stores interests", async () => {
    const interests = ["Live music", "Markets", "Wellness", "Film nights"];
    const user = await completeOnboarding(
      makeDraft({ name: "Priya Nair", username: "PriyaN", avatarHue: 320, interests }),
    );

    expect(user.name).toBe("Priya Nair");
    expect(user.handle).toBe("@priyan");
    expect(user.avatar).toEqual({ hue: 320, initial: "P" });

    // Reflected through the service the rest of the app reads from.
    const me = await getCurrentUser();
    expect(me.name).toBe("Priya Nair");
    expect(getInterests()).toEqual(interests);
  });

  it("persists an uploaded photo onto the avatar when provided", async () => {
    const photo = "data:image/png;base64,AAAA";
    const user = await completeOnboarding(makeDraft({ username: "hasphoto", avatarPhoto: photo }));
    expect(user.avatar.photo).toBe(photo);

    const me = await getCurrentUser();
    expect(me.avatar.photo).toBe(photo);
  });

  it("leaves the avatar photo undefined when none is provided", async () => {
    const user = await completeOnboarding(makeDraft({ username: "nophoto", avatarPhoto: null }));
    expect(user.avatar.photo).toBeUndefined();
  });
});
