import { describe, expect, it } from "vitest";
import { feeTokens, isPositiveFee, isZeroFee } from "./fee";

describe("isPositiveFee", () => {
  it("is true for the locked 7-token product", () => {
    // 10000 * 30 * 100 / (10000 * 400) = 7
    expect(feeTokens(10_000, 30, 100, 400)).toEqual({ tokens: 7 });
    expect(isPositiveFee(10_000, 30, 100, 400)).toBe(true);
    expect(isZeroFee(10_000, 30, 0, 400)).toBe(true);
    expect(isPositiveFee(10_000, 30, 0, 400)).toBe(false);
  });
});
