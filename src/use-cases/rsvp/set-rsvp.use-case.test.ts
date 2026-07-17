import { describe, expect, it } from "vitest";
import { setRsvp } from "./set-rsvp.use-case";
import { getEventById } from "@/services/events.service";

describe("setRsvp", () => {
  it("adds the viewer to a bucket they weren't previously in", async () => {
    const result = await setRsvp("e4", "going");
    expect(result).toBe("going");
    const event = await getEventById("e4");
    expect(event!.going).toContain("me");
  });

  it("clears the viewer's RSVP when re-selecting their current status", async () => {
    // e1's seed data already has the viewer going.
    const result = await setRsvp("e1", "going");
    expect(result).toBeNull();
    const event = await getEventById("e1");
    expect(event!.going).not.toContain("me");
  });

  it("moves the viewer between buckets", async () => {
    // e3's seed data has the viewer as 'maybe'.
    const result = await setRsvp("e3", "declined");
    expect(result).toBe("declined");
    const event = await getEventById("e3");
    expect(event!.maybe).not.toContain("me");
    expect(event!.declined).toContain("me");
  });

  it("throws for an unknown event", async () => {
    await expect(setRsvp("does-not-exist", "going")).rejects.toThrow();
  });
});
