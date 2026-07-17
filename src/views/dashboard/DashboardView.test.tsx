import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DashboardView, type DashboardViewProps } from "./DashboardView";
import type { Event } from "@/models/event.model";
import type { DashboardOverview } from "@/use-cases/dashboard/get-dashboard-overview.use-case";
import type { Guest } from "@/use-cases/dashboard/get-guest-list.use-case";
import type { User } from "@/models/user.model";

const ISO_DATE = new Date(Date.now() + 86_400_000).toISOString();

function makeEvent(overrides: Partial<Event> = {}): Event {
  return {
    id: "e1",
    title: "Saturn Returns",
    subtitle: "a backyard birthday",
    description: "desc",
    host: { id: "me", name: "Maya Reyes", handle: "@maya", avatar: { hue: 142, initial: "M" } },
    cohosts: [],
    date: ISO_DATE,
    location: { name: "Brooklyn, NY" },
    cover: { kind: "gradient", hues: [1, 2, 3] },
    visibility: "public",
    price: 0,
    capacity: 100,
    going: [],
    maybe: [],
    declined: [],
    tags: [],
    comments: [],
    ...overrides,
  };
}

function makeUser(id: string, name: string): User {
  return { id, name, handle: `@${id}`, avatar: { hue: 100, initial: name[0] } };
}

function makeGuest(userId: string, name: string, status: Guest["status"] = "going"): Guest {
  return {
    user: makeUser(userId, name),
    status,
    rsvpAt: ISO_DATE,
    source: "Direct link",
    plusOnes: 0,
    checkedIn: false,
  };
}

const baseOverview: DashboardOverview = {
  invited: 5,
  going: 3,
  maybe: 2,
  revenue: 150,
  ticketsSold: 6,
  timeline: [
    { label: "Mon", count: 2 },
    { label: "Tue", count: 3 },
    { label: "today", count: 5 },
  ],
  funnel: { invited: 5, viewed: 10, going: 3, checkedIn: 1 },
  sources: [
    { label: "Direct link", count: 3 },
    { label: "Instagram", count: 2 },
  ],
  recentActivity: [{ userId: "u1", action: "going", at: ISO_DATE }],
};

function baseProps(overrides: Partial<DashboardViewProps> = {}): DashboardViewProps {
  return {
    event: makeEvent(),
    isLoading: false,
    isError: false,
    overview: baseOverview,
    guests: [],
    onCheckIn: vi.fn(),
    onNudge: vi.fn(),
    onBack: vi.fn(),
    ...overrides,
  };
}

describe("DashboardView", () => {
  it("renders a skeleton while loading", () => {
    render(<DashboardView {...baseProps({ isLoading: true })} />);
    expect(screen.getByTestId("dashboard-skeleton")).toBeInTheDocument();
  });

  it("renders error fallback when isError", () => {
    render(<DashboardView {...baseProps({ isError: true })} />);
    expect(screen.getByText(/couldn't load dashboard/i)).toBeInTheDocument();
  });

  it("renders the event title in the top bar", () => {
    render(<DashboardView {...baseProps()} />);
    expect(screen.getByText("Saturn Returns")).toBeInTheDocument();
  });

  it("renders all four tab buttons", () => {
    render(<DashboardView {...baseProps()} />);
    expect(screen.getByRole("tab", { name: "Overview" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Guests" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Tickets" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Tools" })).toBeInTheDocument();
  });

  it("shows overview tab by default with stat cards", () => {
    render(<DashboardView {...baseProps()} />);
    expect(screen.getByTestId("overview-tab")).toBeInTheDocument();
    // "Going" and "Maybe" appear in both stat cards and funnel rows — use getAllBy
    expect(screen.getAllByText("Going").length).toBeGreaterThan(0);
    expect(screen.getByText("RSVPs over time")).toBeInTheDocument();
    expect(screen.getByText("Invite funnel")).toBeInTheDocument();
  });

  it("switches to Guests tab when clicked", async () => {
    const guests = [makeGuest("u1", "Theo", "going"), makeGuest("u2", "Ines", "maybe")];
    render(<DashboardView {...baseProps({ guests })} />);
    await userEvent.click(screen.getByRole("tab", { name: "Guests" }));
    expect(screen.getByTestId("guests-tab")).toBeInTheDocument();
    expect(screen.getByText("Theo")).toBeInTheDocument();
    expect(screen.getByText("Ines")).toBeInTheDocument();
  });

  it("calls onCheckIn when Check in button is clicked", async () => {
    const onCheckIn = vi.fn();
    const guests = [makeGuest("u1", "Theo", "going")];
    render(<DashboardView {...baseProps({ guests, onCheckIn })} />);
    await userEvent.click(screen.getByRole("tab", { name: "Guests" }));
    await userEvent.click(screen.getByRole("button", { name: /check in Theo/i }));
    expect(onCheckIn).toHaveBeenCalledWith("u1");
  });

  it("calls onNudge when Nudge button is clicked for a maybe guest", async () => {
    const onNudge = vi.fn();
    const guests = [makeGuest("u2", "Ines", "maybe")];
    render(<DashboardView {...baseProps({ guests, onNudge })} />);
    await userEvent.click(screen.getByRole("tab", { name: "Guests" }));
    await userEvent.click(screen.getByRole("button", { name: /nudge Ines/i }));
    expect(onNudge).toHaveBeenCalledWith("u2");
  });

  it("does not show Check in button for an already checked-in guest", async () => {
    const guests = [{ ...makeGuest("u1", "Theo", "going"), checkedIn: true }];
    render(<DashboardView {...baseProps({ guests })} />);
    await userEvent.click(screen.getByRole("tab", { name: "Guests" }));
    expect(screen.queryByRole("button", { name: /check in Theo/i })).not.toBeInTheDocument();
  });

  it("switches to Tickets tab and shows revenue", async () => {
    render(<DashboardView {...baseProps()} />);
    await userEvent.click(screen.getByRole("tab", { name: "Tickets" }));
    expect(screen.getByTestId("tickets-tab")).toBeInTheDocument();
    expect(screen.getByText("Tickets sold")).toBeInTheDocument();
  });

  it("switches to Tools tab and shows tool cards", async () => {
    render(<DashboardView {...baseProps()} />);
    await userEvent.click(screen.getByRole("tab", { name: "Tools" }));
    expect(screen.getByTestId("tools-tab")).toBeInTheDocument();
    expect(screen.getByText("Share event")).toBeInTheDocument();
    expect(screen.getByText("Send update")).toBeInTheDocument();
    expect(screen.getByText("Cancel event")).toBeInTheDocument();
  });

  it("calls onBack when ← Event is clicked", async () => {
    const onBack = vi.fn();
    render(<DashboardView {...baseProps({ onBack })} />);
    await userEvent.click(screen.getByText(/← Event/));
    expect(onBack).toHaveBeenCalledOnce();
  });
});
