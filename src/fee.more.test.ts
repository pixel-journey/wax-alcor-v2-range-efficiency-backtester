import { describe, expect, it } from "vitest";
import { feeTokens } from "./fee";

describe("doubling the truncated result is not the doubled window", () => {
  it("100 seconds is 7, and 200 seconds is 15, not 14", () => {
    expect(feeTokens(10_000, 30, 100, 400)).toEqual({ tokens: 7 });
    expect(feeTokens(10_000, 30, 200, 400)).toEqual({ tokens: 15 });
    expect(feeTokens(10_000, 30, 200, 400).tokens).not.toBe(7 * 2);
  });

  it("the first 13 seconds of that window pay nothing, and second 14 pays 1", () => {
    expect(feeTokens(10_000, 30, 13, 400)).toEqual({ tokens: 0 });
    expect(feeTokens(10_000, 30, 14, 400)).toEqual({ tokens: 1 });
  });
});
