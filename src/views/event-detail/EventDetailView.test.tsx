import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EventDetailView, type EventDetailViewProps } from "./EventDetailView";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import type { User } from "@/models/user.model";

const ME: User = { id: "me", name: "Maya Reyes", handle: "@mayareyes", avatar: { hue: 142, initial: "M" } };
const HOST: User = { id: "u1", name: "Ines Castro", handle: "@ines", avatar: { hue: 320, initial: "I" } };

function makeDetail(overrides: Partial<EventDetail["event"]> = {}): EventDetail {
  return {
    event: {
      id: "e1",
      title: "Saturn Returns",
      subtitle: "a backyard birthday",
      description: "Turning 29 with my favorite humans.",
      host: HOST,
      cohosts: [],
      date: new Date(Date.now() + 5 * 86_400_000).toISOString(),
      location: { name: "Ines's place", address: "221 Folsom St" },
      cover: { kind: "gradient", hues: [1, 2, 3] },
      visibility: "private",
      price: 0,
      capacity: 40,
      going: ["u2"],
      maybe: [],
      declined: [],
      tags: ["birthday"],
      comments: [],
      ...overrides,
    },
    goingUsers: [{ id: "u2", name: "Theo Park", handle: "@theo", avatar: { hue: 28, initial: "T" } }],
    maybeUsers: [],
  };
}

function baseProps(overrides: Partial<EventDetailViewProps> = {}): EventDetailViewProps {
  return {
    detail: makeDetail(),
    me: ME,
    myRsvp: null,
    isHost: false,
    isLoading: false,
    isError: false,
    isNotFound: false,
    online: true,
    confettiTrigger: 0,
    onRetry: vi.fn(),
    onSetRsvp: vi.fn(),
    isRsvpPending: false,
    onPostComment: vi.fn(),
    isCommentPending: false,
    onBack: vi.fn(),
    onGoToDashboard: vi.fn(),
    onGoToCheckout: vi.fn(),
    ...overrides,
  };
}

describe("EventDetailView", () => {
  it("renders a skeleton while loading", () => {
    render(<EventDetailView {...baseProps({ isLoading: true })} />);
    expect(screen.getByTestId("event-detail-skeleton")).toBeInTheDocument();
  });

  it("renders an error fallback and retries on click", async () => {
    const onRetry = vi.fn();
    render(<EventDetailView {...baseProps({ isError: true, onRetry })} />);
    await userEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("renders a not-found state", () => {
    render(<EventDetailView {...baseProps({ isNotFound: true, detail: null })} />);
    expect(screen.getByText("Event not found")).toBeInTheDocument();
  });

  it("renders event content once loaded", () => {
    render(<EventDetailView {...baseProps()} />);
    expect(screen.getByText("Saturn Returns")).toBeInTheDocument();
    expect(screen.getByText("Ines Castro")).toBeInTheDocument();
  });

  it("calls onSetRsvp with the chosen status for a free event", async () => {
    const onSetRsvp = vi.fn();
    render(<EventDetailView {...baseProps({ onSetRsvp })} />);
    await userEvent.click(screen.getByRole("button", { name: "Going" }));
    expect(onSetRsvp).toHaveBeenCalledWith("going");
  });

  it("shows a checkout CTA instead of RSVP buttons for a paid event", () => {
    render(<EventDetailView {...baseProps({ detail: makeDetail({ price: 25 }) })} />);
    expect(screen.getByRole("button", { name: /get ticket/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Going" })).not.toBeInTheDocument();
  });

  it("navigates to checkout when the ticket CTA is clicked", async () => {
    const onGoToCheckout = vi.fn();
    render(<EventDetailView {...baseProps({ detail: makeDetail({ price: 25 }), onGoToCheckout })} />);
    await userEvent.click(screen.getByRole("button", { name: /get ticket/i }));
    expect(onGoToCheckout).toHaveBeenCalledOnce();
  });

  it("shows a dashboard link instead of RSVP controls when the viewer is the host", () => {
    render(<EventDetailView {...baseProps({ isHost: true })} />);
    expect(screen.getByRole("button", { name: /open dashboard/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Going" })).not.toBeInTheDocument();
  });

  it("disables RSVP buttons when offline", () => {
    render(<EventDetailView {...baseProps({ online: false })} />);
    expect(screen.getByRole("button", { name: "Going" })).toBeDisabled();
  });

  it("submits a comment and clears the input", async () => {
    const onPostComment = vi.fn();
    render(<EventDetailView {...baseProps({ onPostComment })} />);
    const input = screen.getByPlaceholderText("Say something nice…");
    await userEvent.type(input, "excited!");
    await userEvent.keyboard("{Enter}");
    expect(onPostComment).toHaveBeenCalledWith("excited!");
    expect(input).toHaveValue("");
  });

  it("opens the share sheet when Share is clicked", async () => {
    render(<EventDetailView {...baseProps()} />);
    await userEvent.click(screen.getByRole("button", { name: /share/i }));
    expect(screen.getByText("Invite people")).toBeInTheDocument();
  });
});
