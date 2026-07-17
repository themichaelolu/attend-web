import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useEventDetailController } from "./useEventDetailController";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import type { User } from "@/models/user.model";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const getEvent = vi.fn();
vi.mock("@/use-cases/events/get-event.use-case", () => ({
  getEvent: (...args: unknown[]) => getEvent(...args),
}));

const setRsvp = vi.fn();
vi.mock("@/use-cases/rsvp/set-rsvp.use-case", () => ({
  setRsvp: (...args: unknown[]) => setRsvp(...args),
}));

const postComment = vi.fn();
vi.mock("@/use-cases/comments/post-comment.use-case", () => ({
  postComment: (...args: unknown[]) => postComment(...args),
}));

const getCurrentUser = vi.fn();
vi.mock("@/services/users.service", () => ({
  getCurrentUser: () => getCurrentUser(),
}));

let online = true;
vi.mock("@/hooks/useOnlineStatus", () => ({ useOnlineStatus: () => online }));

const ME: User = { id: "me", name: "Maya Reyes", handle: "@mayareyes", avatar: { hue: 142, initial: "M" } };
const HOST: User = { id: "u1", name: "Host Person", handle: "@host", avatar: { hue: 1, initial: "H" } };

function makeDetail(overrides: Partial<EventDetail["event"]> = {}): EventDetail {
  return {
    event: {
      id: "e1",
      title: "Saturn Returns",
      description: "desc",
      host: HOST,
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
    },
    goingUsers: [],
    maybeUsers: [],
  };
}

function wrapper({ children }: { children: ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

beforeEach(() => {
  getEvent.mockReset();
  setRsvp.mockReset();
  postComment.mockReset();
  getCurrentUser.mockReset().mockResolvedValue(ME);
  push.mockReset();
  online = true;
});

describe("useEventDetailController", () => {
  it("returns loading:true before data resolves", async () => {
    getEvent.mockResolvedValue(makeDetail());
    const { result } = renderHook(() => useEventDetailController({ eventId: "e1" }), { wrapper });
    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isLoading).toBe(false));
  });

  it("returns data correctly after a successful fetch", async () => {
    const detail = makeDetail();
    getEvent.mockResolvedValue(detail);
    const { result } = renderHook(() => useEventDetailController({ eventId: "e1" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.detail).toEqual(detail);
    expect(result.current.isHost).toBe(false);
  });

  it("returns an error state after a failed fetch", async () => {
    getEvent.mockRejectedValue(new Error("network down"));
    const { result } = renderHook(() => useEventDetailController({ eventId: "e1" }), { wrapper });
    await waitFor(() => expect(result.current.isError).toBe(true));
  });

  it("reports not-found when the event doesn't exist", async () => {
    getEvent.mockResolvedValue(null);
    const { result } = renderHook(() => useEventDetailController({ eventId: "missing" }), { wrapper });
    await waitFor(() => expect(result.current.isNotFound).toBe(true));
  });

  it("calls the setRsvp use-case with the event id and chosen status", async () => {
    getEvent.mockResolvedValue(makeDetail());
    setRsvp.mockResolvedValue("going");
    const { result } = renderHook(() => useEventDetailController({ eventId: "e1" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => result.current.setMyRsvp("going"));
    await waitFor(() => expect(setRsvp).toHaveBeenCalledWith("e1", "going"));
  });

  it("optimistically reflects the RSVP change before the mutation resolves", async () => {
    getEvent.mockResolvedValue(makeDetail());
    let resolveMutation!: (v: string | null) => void;
    setRsvp.mockReturnValue(new Promise((resolve) => (resolveMutation = resolve)));
    const { result } = renderHook(() => useEventDetailController({ eventId: "e1" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    await waitFor(() => expect(getCurrentUser).toHaveBeenCalled());

    act(() => result.current.setMyRsvp("going"));
    await waitFor(() => expect(result.current.myRsvp).toBe("going"));

    resolveMutation("going");
  });

  it("rolls back the optimistic RSVP update if the mutation fails", async () => {
    getEvent.mockResolvedValue(makeDetail());
    let rejectMutation!: (err: Error) => void;
    setRsvp.mockReturnValue(new Promise((_resolve, reject) => (rejectMutation = reject)));
    const { result } = renderHook(() => useEventDetailController({ eventId: "e1" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    await waitFor(() => expect(getCurrentUser).toHaveBeenCalled());

    act(() => result.current.setMyRsvp("going"));
    await waitFor(() => expect(result.current.myRsvp).toBe("going"));

    act(() => rejectMutation(new Error("boom")));
    await waitFor(() => expect(result.current.myRsvp).toBeNull());
  });

  it("exposes the current online/offline status", async () => {
    online = false;
    getEvent.mockResolvedValue(makeDetail());
    const { result } = renderHook(() => useEventDetailController({ eventId: "e1" }), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.online).toBe(false);
  });
});
