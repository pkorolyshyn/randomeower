import { createRequire } from "node:module";
import { describe, expect, it, vi } from "vitest";

const nativeRequire = createRequire(import.meta.url);
const createRateLimit = nativeRequire("./rateLimit");

function createResponse() {
  return {
    setHeader: vi.fn(),
    status: vi.fn(function setStatus(statusCode) {
      this.statusCode = statusCode;
      return this;
    }),
    json: vi.fn(function sendJson(body) {
      this.body = body;
      return this;
    }),
  };
}

describe("rate limit middleware", () => {
  it("supports a route-specific request limit", () => {
    const rateLimit = createRateLimit({ max: 2, windowMs: 60_000 });
    const request = { ip: "203.0.113.10", socket: {} };
    const next = vi.fn();

    rateLimit(request, createResponse(), next);
    rateLimit(request, createResponse(), next);

    const limitedResponse = createResponse();
    rateLimit(request, limitedResponse, next);

    expect(next).toHaveBeenCalledTimes(2);
    expect(limitedResponse.statusCode).toBe(429);
    expect(limitedResponse.body).toEqual({
      error: "Too many requests",
      code: "RATE_LIMITED",
    });
    expect(limitedResponse.setHeader).toHaveBeenCalledWith(
      "RateLimit-Limit",
      2,
    );
    expect(limitedResponse.setHeader).toHaveBeenCalledWith("Retry-After", 60);
  });
});
