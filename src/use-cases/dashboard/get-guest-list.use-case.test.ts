import { describe, expect, it } from "vitest";
import { getGuestList } from "./get-guest-list.use-case";

// e2: going: ["u2","u3","u5","u7","u8","u10"], maybe: ["u1"], declined: []
// total guests: 7

describe("getGuestList", () => {
  it("returns one Guest per person across going/maybe/declined for e2", async () => {
    const guests = await getGuestList("e2");

    expect(guests).toHaveLength(7); // 6 going + 1 maybe

    const goingGuests = guests.filter((g) => g.status === "going");
    const maybeGuests = guests.filter((g) => g.status === "maybe");

    expect(goingGuests).toHaveLength(6);
    expect(maybeGuests).toHaveLength(1);
  });

  it("each Guest has the required fields with correct types", async () => {
    const guests = await getGuestList("e2");

    for (const guest of guests) {
      expect(guest.user).toBeDefined();
      expect(typeof guest.user.id).toBe("string");
      expect(typeof guest.user.name).toBe("string");

      expect(["going", "maybe", "declined"]).toContain(guest.status);

      expect(typeof guest.rsvpAt).toBe("string");
      expect(new Date(guest.rsvpAt).getTime()).not.toBeNaN();

      expect(typeof guest.source).toBe("string");
      expect(guest.source.length).toBeGreaterThan(0);

      expect(typeof guest.plusOnes).toBe("number");
      expect(guest.plusOnes).toBeGreaterThanOrEqual(0);

      expect(typeof guest.checkedIn).toBe("boolean");
    }
  });
});
