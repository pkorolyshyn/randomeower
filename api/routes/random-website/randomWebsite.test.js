import { describe, expect, it } from "vitest";
import { api, useHttpClientMock } from "../../tests/apiTestHarness";

const httpClient = useHttpClientMock();

describe("random website route", () => {
  it("POST /api/getWebsite returns a search result", async () => {
    httpClient.get.mockResolvedValue({
      data: { items: [{ link: "https://example.com" }] },
    });

    const response = await api
      .post("/api/getWebsite")
      .send({ searchQuery: "tech websites" });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ items: [{ link: "https://example.com" }] });
  });

  it("maps upstream failures to UPSTREAM_REQUEST_FAILED", async () => {
    httpClient.get.mockRejectedValue({
      isAxiosError: true,
      code: "ERR_BAD_RESPONSE",
      config: {},
      response: { status: 500 },
    });

    const response = await api
      .post("/api/getWebsite")
      .send({ searchQuery: "tech" });

    expect(response.status).toBe(502);
    expect(response.body.code).toBe("UPSTREAM_REQUEST_FAILED");
  });
});
