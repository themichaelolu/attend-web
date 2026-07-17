import { describe, expect, it } from "vitest";
import { relDay, relativeTime } from "./format";

describe("relDay", () => {
  const now = new Date("2026-06-01T12:00:00");

  it("labels the same calendar day as today", () => {
    expect(relDay(new Date("2026-06-01T20:00:00"), now)).toBe("today");
  });

  it("labels the next calendar day as tomorrow", () => {
    expect(relDay(new Date("2026-06-02T09:00:00"), now)).toBe("tomorrow");
  });

  it("counts days for the next two weeks", () => {
    expect(relDay(new Date("2026-06-08T09:00:00"), now)).toBe("in 7 days");
  });

  it("switches to weeks beyond two weeks out", () => {
    expect(relDay(new Date("2026-06-20T09:00:00"), now)).toBe("in 3 weeks");
  });
});

describe("relativeTime", () => {
  const now = new Date("2026-06-01T12:00:00");

  it("shows minutes for sub-hour gaps", () => {
    expect(relativeTime(new Date("2026-06-01T11:45:00"), now)).toBe("15m");
  });

  it("shows hours for sub-day gaps", () => {
    expect(relativeTime(new Date("2026-06-01T08:00:00"), now)).toBe("4h");
  });

  it("shows days beyond 24 hours", () => {
    expect(relativeTime(new Date("2026-05-30T12:00:00"), now)).toBe("2d");
  });
});
