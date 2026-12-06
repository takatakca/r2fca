import { describe, expect, it } from "vitest";
import { compareQuoteTotals, formatQuoteCents, parseQuoteTotal } from "./quote-comparison";

describe("private quote comparison", () => {
  it("accepts Canadian decimal comma and spaces without making up a price", () => {
    expect(parseQuoteTotal("12 345,67")).toBe(1_234_567);
    expect(parseQuoteTotal("12\u00a0345.67")).toBe(1_234_567);
    expect(parseQuoteTotal("0,01")).toBe(1);
    expect(parseQuoteTotal("")).toBeNull();
  });

  it("rejects negative, zero, scientific, nonfinite or excessive precision", () => {
    for (const value of ["0", "-25", "1e5", "Infinity", "12.345", "a lot", "999999999", "1,2,3"]) {
      expect(parseQuoteTotal(value)).toBeNull();
    }
  });

  it("does not treat empty or invalid offers as free bids", () => {
    const result = compareQuoteTotals(["", "pas de prix", ""]);
    expect(result.enteredCount).toBe(0);
    expect(result.lowestCents).toBeNull();
    expect(result.spreadCents).toBeNull();
  });

  it("finds the price spread in exact cents without recommending an entrepreneur", () => {
    const result = compareQuoteTotals(["8 000,00", "12 500,50", "9 800,00"]);
    expect(result.enteredCount).toBe(3);
    expect(result.lowestCents).toBe(800_000);
    expect(result.highestCents).toBe(1_250_050);
    expect(result.spreadCents).toBe(450_050);
    expect(result.lowestPositions).toEqual([0]);
    expect(Object.keys(result)).not.toContain("recommendedContractor");
  });

  it("handles ties and only one entered offer", () => {
    expect(compareQuoteTotals(["1,00", "", "1,00"]).lowestPositions).toEqual([0, 2]);
    expect(compareQuoteTotals(["", "245,50", ""]).spreadCents).toBeNull();
    expect(formatQuoteCents(123456)).toContain("1");
  });
});
