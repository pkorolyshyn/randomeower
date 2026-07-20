import { describe, expect, it } from "vitest";
import { filterSelectByLabel, sortSelectByLabel } from "./selectOptionHelpers";

describe("filterSelectByLabel", () => {
  it("matches case-insensitively on the label", () => {
    expect(filterSelectByLabel("act", { label: "Action" })).toBe(true);
    expect(filterSelectByLabel("ACT", { label: "action" })).toBe(true);
    expect(filterSelectByLabel("xyz", { label: "Action" })).toBe(false);
  });

  it("handles missing labels", () => {
    expect(filterSelectByLabel("a", {})).toBe(false);
    expect(filterSelectByLabel("a", null)).toBe(false);
  });
});

describe("sortSelectByLabel", () => {
  it("orders options alphabetically, ignoring case", () => {
    const options = [
      { label: "zebra" },
      { label: "Apple" },
      { label: "mango" },
    ];

    const sorted = [...options].sort(sortSelectByLabel);

    expect(sorted.map((option) => option.label)).toEqual([
      "Apple",
      "mango",
      "zebra",
    ]);
  });

  it("tolerates missing labels", () => {
    expect(sortSelectByLabel({}, { label: "a" })).toBeLessThanOrEqual(0);
  });
});
