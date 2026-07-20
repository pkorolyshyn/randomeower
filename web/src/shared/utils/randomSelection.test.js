import { describe, expect, it, vi } from "vitest";
import { getRandomArrayItem, getRandomInteger } from "./randomSelection";

describe("getRandomInteger", () => {
  it("returns integers within the inclusive range", () => {
    for (let run = 0; run < 50; run += 1) {
      const value = getRandomInteger(1, 5);
      expect(value).toBeGreaterThanOrEqual(1);
      expect(value).toBeLessThanOrEqual(5);
      expect(Number.isInteger(value)).toBe(true);
    }
  });

  it("can hit both boundaries", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    expect(getRandomInteger(2, 9)).toBe(2);

    Math.random.mockReturnValue(0.999999);
    expect(getRandomInteger(2, 9)).toBe(9);
  });

  it("normalizes fractional bounds inward", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    expect(getRandomInteger(1.2, 3.8)).toBe(2);
  });

  it("throws for invalid ranges", () => {
    expect(() => getRandomInteger(5, 1)).toThrow(RangeError);
    expect(() => getRandomInteger(Number.NaN, 3)).toThrow(RangeError);
  });
});

describe("getRandomArrayItem", () => {
  it("returns an element of the array", () => {
    const items = ["a", "b", "c"];
    expect(items).toContain(getRandomArrayItem(items));
  });

  it("returns undefined for empty or non-array input", () => {
    expect(getRandomArrayItem([])).toBeUndefined();
    expect(getRandomArrayItem(null)).toBeUndefined();
    expect(getRandomArrayItem("abc")).toBeUndefined();
  });
});
