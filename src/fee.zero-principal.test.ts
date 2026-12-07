import { describe, expect, it } from "vitest";
import { isPositiveFee, isZeroFee, isZeroPrincipal } from "./fee";

describe("isZeroPrincipal", () => {
  it("is true when principal is 0", () => {
    expect(isZeroPrincipal(0, 30, 100, 100)).toBe(true);
    expect(isZeroFee(0, 30, 100, 100)).toBe(true);
    expect(isPositiveFee(0, 30, 100, 100)).toBe(false);
  });
});
