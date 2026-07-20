import { describe, expect, it } from "vitest";
import {
  formatCurrency,
  formatDate,
  formatNumber,
  formatRuntime,
} from "./displayFormatters";

describe("formatRuntime", () => {
  it("formats minutes, hours, and mixed durations", () => {
    expect(formatRuntime(45)).toBe("45m");
    expect(formatRuntime(120)).toBe("2h");
    expect(formatRuntime(150)).toBe("2h 30m");
  });

  it("falls back for missing values", () => {
    expect(formatRuntime(0)).toBe("Unknown");
    expect(formatRuntime(null, { fallback: "-" })).toBe("-");
  });
});

describe("formatDate", () => {
  it("formats valid dates", () => {
    expect(formatDate("2024-05-01")).toBe("May 1, 2024");
  });

  it("supports a custom format and locale", () => {
    expect(
      formatDate("2024-05-01", {
        format: { year: "numeric", month: "long", day: "numeric" },
      }),
    ).toBe("May 1, 2024");
  });

  it("uses the locale default format when format is null", () => {
    expect(formatDate("2024-05-01", { format: null })).toBe("5/1/2024");
  });

  it("falls back for missing or invalid values", () => {
    expect(formatDate(null)).toBe("Unknown");
    expect(formatDate("not a date", { fallback: "-" })).toBe("-");
  });
});

describe("formatCurrency", () => {
  it("formats numbers as USD without decimals by default", () => {
    expect(formatCurrency(1500000)).toBe("$1,500,000");
  });

  it("honors fraction digit options", () => {
    expect(
      formatCurrency(12.5, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    ).toBe("$12.50");
  });

  it("treats zero as missing when configured", () => {
    expect(formatCurrency(0)).toBe("$0");
    expect(formatCurrency(0, { zeroIsMissing: true, fallback: "-" })).toBe("-");
  });

  it("falls back for missing or non-numeric values", () => {
    expect(formatCurrency(null)).toBe("Unknown");
    expect(formatCurrency("abc", { fallback: "-" })).toBe("-");
  });
});

describe("formatNumber", () => {
  it("adds thousands separators", () => {
    expect(formatNumber(1234567)).toBe("1,234,567");
    expect(formatNumber("890")).toBe("890");
  });

  it("returns an empty string for missing values", () => {
    expect(formatNumber(null)).toBe("");
    expect(formatNumber(undefined)).toBe("");
    expect(formatNumber("abc")).toBe("");
  });
});
