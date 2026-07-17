import { describe, expect, it } from "vitest";
import { checkInGuest } from "./check-in-guest.use-case";
import { getGuestList } from "./get-guest-list.use-case";

// e3: Sketchbook Club
// going: ["u3", "u5", "u7", "u8"]
// maybe: ["me", "u1"]
// declined: ["u4"]

describe("checkInGuest", () => {
  it("marks a guest as checkedIn after calling checkInGuest", async () => {
    // Confirm not checked in initially
    const before = await getGuestList("e3");
    const guestBefore = before.find((g) => g.user.id === "u3");
    expect(guestBefore).toBeDefined();
    expect(guestBefore!.checkedIn).toBe(false);

    // Perform check-in
    await checkInGuest("e3", "u3");

    // Confirm now checked in
    const after = await getGuestList("e3");
    const guestAfter = after.find((g) => g.user.id === "u3");
    expect(guestAfter).toBeDefined();
    expect(guestAfter!.checkedIn).toBe(true);
  });

  it("only affects the checked-in guest, not others", async () => {
    await checkInGuest("e3", "u5");

    const guests = await getGuestList("e3");
    const u5 = guests.find((g) => g.user.id === "u5");
    const u7 = guests.find((g) => g.user.id === "u7");

    expect(u5!.checkedIn).toBe(true);
    expect(u7!.checkedIn).toBe(false);
  });
});
