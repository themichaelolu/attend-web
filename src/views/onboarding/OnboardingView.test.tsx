import { describe, expect, it, vi, afterEach } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { OnboardingView } from "./OnboardingView";
import type { OnboardingController } from "@/controllers/onboarding/useOnboardingController";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";

function makeCtrl(overrides: Partial<OnboardingController> = {}): OnboardingController {
  return {
    step: "account",
    stepIdx: 0,
    steps: ["account", "verify", "profile", "interests"],
    labels: { account: "Account", verify: "Verify", profile: "Profile", interests: "Interests" },
    invited: false,
    invitedEvent: null,
    email: "",
    setEmail: vi.fn(),
    emailValid: false,
    profile: { name: "", username: "", avatarHue: 142, avatarPhoto: null },
    patchProfile: vi.fn(),
    usernameStatus: "empty",
    profileValid: false,
    interests: new Set<string>(),
    toggleInterest: vi.fn(),
    interestsEnough: false,
    minInterests: 3,
    goToVerify: vi.fn(),
    goToProfile: vi.fn(),
    goToInterests: vi.fn(),
    finish: vi.fn(),
    isCompleting: false,
    completeError: null,
    ...overrides,
  } as unknown as OnboardingController;
}

const invitedEvent = {
  event: {
    id: "e1",
    title: "Saturn Returns",
    date: new Date("2026-09-01T19:30:00").toISOString(),
    location: { name: "Ines's place" },
    cover: { kind: "gradient", hues: [142, 80, 40] },
    host: { id: "u2", name: "Ines Castro", avatar: { hue: 320, initial: "I" } },
  },
  goingUsers: [
    { id: "u1", name: "Theo Park", avatar: { hue: 28, initial: "T" } },
    { id: "me", name: "Me", avatar: { hue: 142, initial: "M" } },
  ],
  maybeUsers: [],
} as unknown as EventDetail;

afterEach(() => {
  vi.useRealTimers();
});

describe("OnboardingView — aside", () => {
  it("renders the brand and the four-step rail", () => {
    render(<OnboardingView ctrl={makeCtrl()} />);
    expect(screen.getByText("attend")).toBeInTheDocument();
    expect(screen.getByText("Account")).toBeInTheDocument();
    // "Verify" / "Profile" / "Interests" also appear elsewhere; the rail label
    // for the last step is unambiguous here on the account step.
    expect(screen.getByText("Interests")).toBeInTheDocument();
  });

  it("shows the marketing headline when not invited", () => {
    render(<OnboardingView ctrl={makeCtrl()} />);
    expect(screen.getByText("gathered.")).toBeInTheDocument();
  });

  it("shows the invited event and inviter when invited", () => {
    render(<OnboardingView ctrl={makeCtrl({ invited: true, invitedEvent })} />);
    expect(screen.getByText("Saturn Returns")).toBeInTheDocument();
    expect(screen.getByText(/invited you/)).toBeInTheDocument();
    // one going friend after filtering out "me"
    expect(screen.getByText("1 friends going")).toBeInTheDocument();
  });
});

describe("OnboardingView — account step", () => {
  it("renders the email field and disabled Continue when email is invalid", () => {
    render(<OnboardingView ctrl={makeCtrl({ emailValid: false })} />);
    expect(screen.getByText("Step 1 · Create account")).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue with email" })).toBeDisabled();
  });

  it("enables Continue and advances when email is valid", async () => {
    const ctrl = makeCtrl({ emailValid: true });
    render(<OnboardingView ctrl={ctrl} />);
    const btn = screen.getByRole("button", { name: "Continue with email" });
    expect(btn).not.toBeDisabled();
    await userEvent.click(btn);
    expect(ctrl.goToVerify).toHaveBeenCalledOnce();
  });

  it("calls setEmail on input and advances via a social button", async () => {
    const ctrl = makeCtrl();
    render(<OnboardingView ctrl={ctrl} />);
    await userEvent.type(screen.getByLabelText("Email address"), "a");
    expect(ctrl.setEmail).toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: /Apple/ }));
    expect(ctrl.goToVerify).toHaveBeenCalledOnce();
  });
});

describe("OnboardingView — verify step", () => {
  it("shows the destination email and the six code cells", () => {
    render(<OnboardingView ctrl={makeCtrl({ step: "verify", stepIdx: 1, email: "sam@email.com" })} />);
    expect(screen.getByText("Step 2 · Verify")).toBeInTheDocument();
    expect(screen.getByText("sam@email.com")).toBeInTheDocument();
    expect(screen.getByLabelText("Verification code")).toBeInTheDocument();
  });

  it("auto-advances after the code is fully entered", () => {
    vi.useFakeTimers();
    const ctrl = makeCtrl({ step: "verify", stepIdx: 1 });
    render(<OnboardingView ctrl={ctrl} />);
    fireEvent.change(screen.getByLabelText("Verification code"), { target: { value: "481920" } });
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(ctrl.goToProfile).toHaveBeenCalled();
  });
});

describe("OnboardingView — profile step", () => {
  it("renders name/username fields and disables Continue until valid", () => {
    render(<OnboardingView ctrl={makeCtrl({ step: "profile", stepIdx: 2, profileValid: false })} />);
    expect(screen.getByText("Step 3 · Profile")).toBeInTheDocument();
    expect(screen.getByLabelText("Display name")).toBeInTheDocument();
    expect(screen.getByLabelText("Username")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
  });

  it("shows 'free' for an open username and 'taken' for a claimed one", () => {
    const { rerender } = render(
      <OnboardingView ctrl={makeCtrl({ step: "profile", stepIdx: 2, usernameStatus: "open" })} />,
    );
    expect(screen.getByText("free")).toBeInTheDocument();
    rerender(
      <OnboardingView ctrl={makeCtrl({ step: "profile", stepIdx: 2, usernameStatus: "taken" })} />,
    );
    expect(screen.getByText("taken")).toBeInTheDocument();
  });

  it("patches the profile when the name is typed and a hue is picked", async () => {
    const ctrl = makeCtrl({ step: "profile", stepIdx: 2 });
    render(<OnboardingView ctrl={ctrl} />);
    await userEvent.type(screen.getByLabelText("Display name"), "X");
    await userEvent.click(screen.getByLabelText("Avatar color 200"));
    expect(ctrl.patchProfile).toHaveBeenCalled();
  });

  it("reads a chosen photo file and patches avatarPhoto with a data URL", async () => {
    const ctrl = makeCtrl({ step: "profile", stepIdx: 2 });
    render(<OnboardingView ctrl={ctrl} />);
    const file = new File(["binary"], "me.png", { type: "image/png" });
    await userEvent.upload(screen.getByLabelText("Profile photo upload"), file);
    await waitFor(() =>
      expect(ctrl.patchProfile).toHaveBeenCalledWith(
        expect.objectContaining({ avatarPhoto: expect.stringMatching(/^data:image\/png/) }),
      ),
    );
  });

  it("offers removing the photo once one is set", async () => {
    const ctrl = makeCtrl({
      step: "profile",
      stepIdx: 2,
      profile: {
        name: "Ada",
        username: "ada",
        avatarHue: 142,
        avatarPhoto: "data:image/png;base64,AAAA",
      },
    });
    render(<OnboardingView ctrl={ctrl} />);
    await userEvent.click(screen.getByRole("button", { name: /remove photo/i }));
    expect(ctrl.patchProfile).toHaveBeenCalledWith({ avatarPhoto: null });
  });
});

describe("OnboardingView — interests step", () => {
  it("prompts for more picks until the minimum is met", () => {
    render(<OnboardingView ctrl={makeCtrl({ step: "interests", stepIdx: 3, interestsEnough: false })} />);
    expect(screen.getByText("Step 4 · Interests")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pick 3 more" })).toBeDisabled();
  });

  it("toggles an interest and finishes when enough are picked", async () => {
    const ctrl = makeCtrl({
      step: "interests",
      stepIdx: 3,
      interests: new Set(["Nightlife", "Comedy", "Outdoors"]),
      interestsEnough: true,
    });
    render(<OnboardingView ctrl={ctrl} />);
    await userEvent.click(screen.getByRole("button", { name: /Live music/ }));
    expect(ctrl.toggleInterest).toHaveBeenCalledWith("Live music");
    const enter = screen.getByRole("button", { name: "Enter Attend" });
    await userEvent.click(enter);
    expect(ctrl.finish).toHaveBeenCalledOnce();
  });

  it("shows a completing state and an error message", () => {
    const { rerender } = render(
      <OnboardingView
        ctrl={makeCtrl({ step: "interests", stepIdx: 3, interestsEnough: true, isCompleting: true })}
      />,
    );
    expect(screen.getByRole("button", { name: "Entering…" })).toBeDisabled();
    rerender(
      <OnboardingView
        ctrl={makeCtrl({
          step: "interests",
          stepIdx: 3,
          interestsEnough: true,
          completeError: "Something went wrong. Please try again.",
        })}
      />,
    );
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
  });
});
