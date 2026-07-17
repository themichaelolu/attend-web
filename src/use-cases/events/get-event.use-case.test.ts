import { describe, expect, it } from "vitest";
import { getEvent } from "./get-event.use-case";

describe("getEvent", () => {
  it("returns null for an unknown id", async () => {
    expect(await getEvent("does-not-exist")).toBeNull();
  });

  it("returns the event with going/maybe guest ids resolved to full users", async () => {
    const detail = await getEvent("e1");
    expect(detail).not.toBeNull();
    expect(detail!.event.title).toBe("Saturn Returns");
    // e1's seed data includes 'me' in going — resolution must include the viewer.
    expect(detail!.goingUsers.some((u) => u.id === "me")).toBe(true);
    expect(detail!.goingUsers.every((u) => u.name && u.avatar)).toBe(true);
    expect(detail!.maybeUsers.length).toBe(detail!.event.maybe.length);
  });
});
