import { describe, expect, it } from "vitest";
import { applyOptimisticComment, applyOptimisticRsvp } from "./optimistic";
import type { EventDetail } from "@/use-cases/events/get-event.use-case";
import type { User } from "@/models/user.model";

const me: User = { id: "me", name: "Maya Reyes", handle: "@mayareyes", avatar: { hue: 142, initial: "M" } };
const host: User = { id: "u1", name: "Host", handle: "@host", avatar: { hue: 1, initial: "H" } };

function baseDetail(overrides: Partial<EventDetail["event"]> = {}): EventDetail {
  return {
    event: {
      id: "e1",
      title: "Test",
      description: "desc",
      host,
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

describe("applyOptimisticRsvp", () => {
  it("adds the viewer to the going bucket and goingUsers", () => {
    const result = applyOptimisticRsvp(baseDetail(), "going", me);
    expect(result.event.going).toEqual(["me"]);
    expect(result.goingUsers.map((u) => u.id)).toEqual(["me"]);
  });

  it("clears the viewer's RSVP when re-selecting the same status", () => {
    const detail = baseDetail({ going: ["me"] });
    detail.goingUsers = [me];
    const result = applyOptimisticRsvp(detail, "going", me);
    expect(result.event.going).toEqual([]);
    expect(result.goingUsers).toEqual([]);
  });

  it("moves the viewer from maybe to declined", () => {
    const detail = baseDetail({ maybe: ["me"] });
    detail.maybeUsers = [me];
    const result = applyOptimisticRsvp(detail, "declined", me);
    expect(result.event.maybe).toEqual([]);
    expect(result.event.declined).toEqual(["me"]);
    expect(result.maybeUsers).toEqual([]);
  });

  it("leaves other guests untouched", () => {
    const other: User = { id: "u2", name: "Other", handle: "@other", avatar: { hue: 5, initial: "O" } };
    const detail = baseDetail({ going: ["u2"] });
    detail.goingUsers = [other];
    const result = applyOptimisticRsvp(detail, "going", me);
    expect(result.event.going).toEqual(["u2", "me"]);
    expect(result.goingUsers.map((u) => u.id).sort()).toEqual(["me", "u2"]);
  });
});

describe("applyOptimisticComment", () => {
  it("appends the comment to the event", () => {
    const detail = baseDetail();
    const result = applyOptimisticComment(detail, {
      id: "temp-1",
      user: me,
      text: "hi",
      createdAt: new Date().toISOString(),
    });
    expect(result.event.comments).toHaveLength(1);
    expect(result.event.comments[0].text).toBe("hi");
  });
});
