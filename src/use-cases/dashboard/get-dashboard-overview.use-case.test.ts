import { describe, expect, it } from "vitest";
import { getDashboardOverview } from "./get-dashboard-overview.use-case";

// e2: Slow Sunday — natural wine tasting
// going: ["u2", "u3", "u5", "u7", "u8", "u10"]  → 6
// maybe: ["u1"]                                   → 1
// declined: []                                    → 0
// tiers: t1 (total:50, left:19, price:38) → 31 sold × 38 = 1178
//         t2 (total:10, left:4,  price:28) →  6 sold × 28 =  168
//         total revenue = 1346

describe("getDashboardOverview", () => {
  it("returns going and maybe counts for event e2", async () => {
    const overview = await getDashboardOverview("e2");

    expect(overview.going).toBe(6);
    expect(overview.maybe).toBe(1);
    expect(overview.invited).toBe(7); // 6 going + 1 maybe + 0 declined
  });

  it("calculates revenue from tiers correctly for e2", async () => {
    const overview = await getDashboardOverview("e2");

    // t1: (50 - 19) * 38 = 31 * 38 = 1178
    // t2: (10 -  4) * 28 =  6 * 28 =  168
    // total: 1346
    expect(overview.revenue).toBe(1346);
    expect(overview.ticketsSold).toBe(37); // 31 + 6
  });
});
