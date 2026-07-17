import { describe, expect, it } from "vitest";
import { computeReceipt } from "./pricing";

describe("computeReceipt", () => {
  it("computes subtotal, fee, and total for a single ticket", () => {
    const receipt = computeReceipt(38, 1);
    expect(receipt.subtotal).toBe(38);
    expect(receipt.fee).toBe(1.4);
    expect(receipt.total).toBe(39.4);
  });

  it("scales with quantity", () => {
    const receipt = computeReceipt(38, 3);
    expect(receipt.subtotal).toBe(114);
    expect(receipt.fee).toBe(4.21);
    expect(receipt.total).toBe(118.21);
  });

  it("returns zero for a free ticket", () => {
    expect(computeReceipt(0, 2)).toEqual({ subtotal: 0, fee: 0.6, total: 0.6 });
  });
});
