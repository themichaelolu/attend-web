import { describe, expect, it } from "vitest";
import { getFeed } from "./get-feed.use-case";

describe("getFeed", () => {
  it("returns every event for the 'all' filter", async () => {
    const all = await getFeed("all");
    expect(all.length).toBeGreaterThan(0);
  });

  it("sorts events soonest-first", async () => {
    const all = await getFeed("all");
    const times = all.map((item) => new Date(item.event.date).getTime());
    expect(times).toEqual([...times].sort((a, b) => a - b));
  });

  it("filters to public events only", async () => {
    const items = await getFeed("public");
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.event.visibility === "public")).toBe(true);
  });

  it("filters to events the viewer is hosting", async () => {
    const items = await getFeed("hosting");
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.event.host.id === "me")).toBe(true);
  });

  it("filters to events with more than 3 people going", async () => {
    const items = await getFeed("friends");
    expect(items.every((item) => item.event.going.length > 3)).toBe(true);
  });

  it("resolves 'going' guest ids to full user records, excluding the viewer", async () => {
    const items = await getFeed("all");
    const saturnReturns = items.find((item) => item.event.id === "e1")!;
    expect(saturnReturns.goingFriends.length).toBe(saturnReturns.event.going.length - 1);
    expect(saturnReturns.goingFriends.every((u) => u.id !== "me")).toBe(true);
    expect(saturnReturns.goingFriends.every((u) => u.name && u.avatar)).toBe(true);
  });
});
