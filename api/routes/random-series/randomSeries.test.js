import { describe, expect, it } from "vitest";
import { api, useHttpClientMock } from "../../tests/apiTestHarness";
import { discoverPayload } from "../../tests/fixtures";

const httpClient = useHttpClientMock();

describe("random series routes", () => {
  it("POST /api/searchSeries returns a series id", async () => {
    httpClient.get.mockResolvedValue(discoverPayload([7]));

    const response = await api
      .post("/api/searchSeries")
      .send({ pageNumber: 2, genres: "16", userScore: [0, 10] });

    expect(response.status).toBe(200);
    expect(response.body).toBe(7);
  });

  it("GET /api/getSeriesDetails/:seriesId returns details", async () => {
    httpClient.get.mockResolvedValue({ data: { id: 9, name: "Series" } });

    const response = await api.get("/api/getSeriesDetails/9");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ id: 9, name: "Series" });
  });
});
