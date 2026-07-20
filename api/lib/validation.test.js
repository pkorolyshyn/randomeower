import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const nativeRequire = createRequire(import.meta.url);
const { requireDateRange } = nativeRequire("./validation");

describe("requireDateRange", () => {
  it("accepts valid dates and an open start date", () => {
    expect(
      requireDateRange(["2024-02-29", "2025-01-31"], "releaseDate"),
    ).toEqual(["2024-02-29", "2025-01-31"]);
    expect(requireDateRange([null, "2025-01-31"], "releaseDate")).toEqual([
      null,
      "2025-01-31",
    ]);
  });

  it.each([
    ["2025-02-29", "2025-03-01"],
    ["2025-13-01", "2026-01-01"],
    ["2025-01-01", "2025-04-31"],
  ])("rejects impossible dates", (startDate, endDate) => {
    expect(() => requireDateRange([startDate, endDate], "releaseDate")).toThrow(
      "releaseDate contains an invalid",
    );
  });

  it("rejects a start date after the end date", () => {
    expect(() =>
      requireDateRange(["2026-01-01", "2025-12-31"], "releaseDate"),
    ).toThrow("releaseDate contains an invalid range");
  });
});
