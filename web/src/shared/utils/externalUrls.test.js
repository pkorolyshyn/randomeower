import { describe, expect, it } from "vitest";
import { createGoogleMapsSearchUrl, getSafeExternalUrl } from "./externalUrls";

describe("getSafeExternalUrl", () => {
  it("accepts http and https URLs", () => {
    expect(getSafeExternalUrl("https://example.com/path")).toBe(
      "https://example.com/path",
    );
    expect(getSafeExternalUrl("http://example.com")).toBe(
      "http://example.com/",
    );
  });

  it("rejects other protocols", () => {
    expect(getSafeExternalUrl("javascript:alert(1)")).toBeNull();
    expect(getSafeExternalUrl("ftp://example.com")).toBeNull();
  });

  it("rejects malformed or empty values", () => {
    expect(getSafeExternalUrl("not a url")).toBeNull();
    expect(getSafeExternalUrl("")).toBeNull();
    expect(getSafeExternalUrl("   ")).toBeNull();
    expect(getSafeExternalUrl(42)).toBeNull();
  });
});

describe("createGoogleMapsSearchUrl", () => {
  it("joins parts and URL-encodes the query", () => {
    expect(createGoogleMapsSearchUrl("Cafe Central", "Wien 1010")).toBe(
      "https://maps.google.com/maps?q=Cafe%20Central%20Wien%201010",
    );
  });

  it("skips falsy parts", () => {
    expect(createGoogleMapsSearchUrl("Cafe", null, undefined, "")).toBe(
      "https://maps.google.com/maps?q=Cafe",
    );
  });
});
