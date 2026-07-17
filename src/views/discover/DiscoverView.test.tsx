import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DiscoverView, type DiscoverViewProps } from "./DiscoverView";
import type { Event } from "@/models/event.model";
import type { FeedItem } from "@/use-cases/feed/get-feed.use-case";

function makeEvent(overrides: Partial<Event> = {}): Event {
  return {
    id: "e1",
    title: "Saturn Returns",
    subtitle: "a backyard birthday",
    description: "desc",
    host: { id: "u1", name: "Host Person", handle: "@host", avatar: { hue: 1, initial: "H" } },
    cohosts: [],
    date: new Date(Date.now() + 86_400_000).toISOString(),
    location: { name: "Somewhere" },
    cover: { kind: "gradient", hues: [1, 2, 3] },
    visibility: "public",
    price: 0,
    capacity: 10,
    going: [],
    maybe: [],
    declined: [],
    tags: [],
    comments: [],
    ...overrides,
  };
}

function baseProps(overrides: Partial<DiscoverViewProps> = {}): DiscoverViewProps {
  return {
    filter: "all",
    onFilterChange: vi.fn(),
    items: [],
    thisWeekEvents: [],
    todayLabel: "Mon · Jun 1",
    isLoading: false,
    isError: false,
    isEmpty: false,
    onRetry: vi.fn(),
    onSelectEvent: vi.fn(),
    ...overrides,
  };
}

describe("DiscoverView", () => {
  it("renders a skeleton while loading", () => {
    render(<DiscoverView {...baseProps({ isLoading: true })} />);
    expect(screen.getByTestId("discover-skeleton")).toBeInTheDocument();
  });

  it("renders event content once loaded", () => {
    const items: FeedItem[] = [
      { event: makeEvent({ id: "e1", title: "Saturn Returns" }), goingFriends: [] },
      { event: makeEvent({ id: "e2", title: "Slow Sunday" }), goingFriends: [] },
    ];
    render(<DiscoverView {...baseProps({ items })} />);
    expect(screen.getByText("Saturn Returns")).toBeInTheDocument();
    expect(screen.getByText("Slow Sunday")).toBeInTheDocument();
  });

  it("renders an error fallback and retries on click", async () => {
    const onRetry = vi.fn();
    render(<DiscoverView {...baseProps({ isError: true, onRetry })} />);
    const retryButton = screen.getByRole("button", { name: /try again/i });
    await userEvent.click(retryButton);
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("renders an empty state when there are no items", () => {
    render(<DiscoverView {...baseProps({ isEmpty: true })} />);
    expect(screen.getByText("Nothing here yet")).toBeInTheDocument();
  });

  it("calls onFilterChange when a filter chip is clicked", async () => {
    const onFilterChange = vi.fn();
    const items: FeedItem[] = [{ event: makeEvent(), goingFriends: [] }];
    render(<DiscoverView {...baseProps({ items, onFilterChange })} />);
    await userEvent.click(screen.getByRole("tab", { name: "Hosting" }));
    expect(onFilterChange).toHaveBeenCalledWith("hosting");
  });

  it("calls onSelectEvent when the featured card is clicked", async () => {
    const onSelectEvent = vi.fn();
    const items: FeedItem[] = [{ event: makeEvent({ id: "e42" }), goingFriends: [] }];
    render(<DiscoverView {...baseProps({ items, onSelectEvent })} />);
    await userEvent.click(screen.getByText("Saturn Returns"));
    expect(onSelectEvent).toHaveBeenCalledWith("e42");
  });
});
