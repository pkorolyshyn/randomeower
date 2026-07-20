import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  ApiRequestError,
  apiUrl,
  createJsonRequest,
  isNoResultsError,
  requestApi,
  requestApiJson,
} from "./apiClient";

function jsonResponse(body, { ok = true, status = 200 } = {}) {
  return {
    ok,
    status,
    json: () => Promise.resolve(body),
    clone() {
      return this;
    },
  };
}

beforeEach(() => {
  globalThis.fetch = vi.fn();
});

describe("apiUrl", () => {
  it("joins the base URL and path without duplicate slashes", () => {
    expect(apiUrl("/searchGame")).toMatch(/^https?:\/\/.+\/api\/searchGame$/);
    expect(apiUrl("searchGame")).toBe(apiUrl("/searchGame"));
  });
});

describe("requestApi", () => {
  it("returns the response when it is ok", async () => {
    const response = jsonResponse({ fine: true });
    fetch.mockResolvedValue(response);

    await expect(requestApi("/thing")).resolves.toBe(response);
    expect(fetch).toHaveBeenCalledWith(
      apiUrl("/thing"),
      expect.objectContaining({ signal: expect.any(Object) }),
    );
  });

  it("throws ApiRequestError with the backend error code", async () => {
    fetch.mockResolvedValue(
      jsonResponse(
        { error: "none", code: "NO_RESULTS" },
        { ok: false, status: 400 },
      ),
    );

    const failure = requestApi("/thing", undefined, "Test API");

    await expect(failure).rejects.toBeInstanceOf(ApiRequestError);
    await expect(
      requestApi("/thing", undefined, "Test API"),
    ).rejects.toMatchObject({
      service: "Test API",
      path: "/thing",
      status: 400,
      code: "NO_RESULTS",
    });
  });

  it("tolerates error bodies that are not JSON", async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 502,
      clone() {
        return this;
      },
      json: () => Promise.reject(new Error("not json")),
    });

    await expect(requestApi("/thing")).rejects.toMatchObject({
      status: 502,
      code: undefined,
    });
  });

  it("respects a caller-provided abort signal", async () => {
    const controller = new AbortController();
    fetch.mockResolvedValue(jsonResponse({}));

    await requestApi("/thing", { signal: controller.signal });

    expect(fetch.mock.calls[0][1].signal).toBe(controller.signal);
  });
});

describe("requestApiJson", () => {
  it("parses the JSON body", async () => {
    fetch.mockResolvedValue(jsonResponse({ value: 7 }));

    await expect(requestApiJson("/thing")).resolves.toEqual({ value: 7 });
  });
});

describe("createJsonRequest", () => {
  it("builds a POST request with a JSON body", () => {
    const request = createJsonRequest({ a: 1 });

    expect(request.method).toBe("POST");
    expect(request.headers["Content-Type"]).toBe("application/json");
    expect(request.body).toBe(JSON.stringify({ a: 1 }));
  });

  it("lets callers override method and add headers", () => {
    const request = createJsonRequest(
      { a: 1 },
      {
        method: "PUT",
        headers: { "X-Custom": "yes" },
      },
    );

    expect(request.method).toBe("PUT");
    expect(request.headers["X-Custom"]).toBe("yes");
    expect(request.headers["Content-Type"]).toBe("application/json");
  });
});

describe("isNoResultsError", () => {
  it("is true only for ApiRequestError with the NO_RESULTS code", () => {
    expect(
      isNoResultsError(new ApiRequestError("API", "/x", 400, "NO_RESULTS")),
    ).toBe(true);
    expect(
      isNoResultsError(new ApiRequestError("API", "/x", 400, "OTHER")),
    ).toBe(false);
    expect(isNoResultsError(new Error("NO_RESULTS"))).toBe(false);
  });
});
