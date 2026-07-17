import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useDiscoverController } from "./useDiscoverController";
import type { Event } from "@/models/event.model";
import type { FeedItem } from "@/use-cases/feed/get-feed.use-case";

const push = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const getFeed = vi.fn();
vi.mock("@/use-cases/feed/get-feed.use-case", () => ({
  getFeed: (...args: unknown[]) => getFeed(...args),
}));

function makeEvent(overrides: Partial<Event> = {}): Event {
  return {
    id: "e1",
    title: "Test Event",
    description: "desc",
    host: { id: "u1", name: "Host", handle: "@host", avatar: { hue: 1, initial: "H" } },
    cohosts: [],
    date: new Date().toISOString(),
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

function makeItem(overrides: Partial<Event> = {}): FeedItem {
  return { event: makeEvent(overrides), goingFriends: [] };
}

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

beforeEach(() => {
  getFeed.mockReset();
  push.mockReset();
});

describe("useDiscoverController", () => {
  it("starts loading, then returns fetched items", async () => {
    const items = [makeItem()];
    getFeed.mockResolvedValue(items);

    const { result } = renderHook(() => useDiscoverController(), { wrapper });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.items).toEqual(items);
    expect(result.current.isEmpty).toBe(false);
  });

  it("reports an error state when the use-case rejects", async () => {
    getFeed.mockRejectedValue(new Error("network down"));

    const { result } = renderHook(() => useDiscoverController(), { wrapper });

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.items).toEqual([]);
  });

  it("reports empty when the feed resolves with no items", async () => {
    getFeed.mockResolvedValue([]);

    const { result } = renderHook(() => useDiscoverController(), { wrapper });

    await waitFor(() => expect(result.current.isEmpty).toBe(true));
  });

  it("refetches with the new filter when setFilter is called", async () => {
    getFeed.mockResolvedValue([]);
    const { result } = renderHook(() => useDiscoverController(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => result.current.setFilter("hosting"));

    await waitFor(() => expect(getFeed).toHaveBeenCalledWith("hosting"));
  });

  it("includes events happening within a week that the viewer is going to or hosting", async () => {
    const soon = new Date(Date.now() + 2 * 86_400_000).toISOString();
    const farOut = new Date(Date.now() + 30 * 86_400_000).toISOString();
    const going = makeItem({ id: "e-going", date: soon, going: ["me"] });
    const hosting = makeItem({ id: "e-hosting", date: soon, host: { id: "me", name: "Me", handle: "@me", avatar: { hue: 1, initial: "M" } } });
    const notMine = makeItem({ id: "e-not-mine", date: soon });
    const tooFar = makeItem({ id: "e-too-far", date: farOut, going: ["me"] });
    getFeed.mockResolvedValue([going, hosting, notMine, tooFar]);

    const { result } = renderHook(() => useDiscoverController(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.thisWeekEvents.map((e) => e.id).sort()).toEqual(["e-going", "e-hosting"]);
  });

  it("navigates to the event route on goToEvent", async () => {
    getFeed.mockResolvedValue([]);
    const { result } = renderHook(() => useDiscoverController(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => result.current.goToEvent("e1"));
    expect(push).toHaveBeenCalledWith("/events/e1");
  });
});
