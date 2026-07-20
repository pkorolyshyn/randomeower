import { describe, expect, it } from "vitest";
import { api, useHttpClientMock } from "../../tests/apiTestHarness";
import { discoverPayload } from "../../tests/fixtures";

const httpClient = useHttpClientMock();

describe("random movie routes", () => {
  it("POST /api/searchMovies returns a movie id", async () => {
    httpClient.get.mockResolvedValue(discoverPayload([42]));

    const response = await api.post("/api/searchMovies").send({
      pageNumber: 1,
      genres: [35],
      releaseDate: [null, "2024-01-31"],
      userScore: [0, 10],
      runtime: [0, 1000],
    });

    expect(response.status).toBe(200);
    expect(response.body).toBe(42);
  });

  it("GET /api/getMovieDetails/:movieId returns details", async () => {
    httpClient.get.mockResolvedValue({ data: { id: 55, title: "Movie" } });

    const response = await api.get("/api/getMovieDetails/55");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ id: 55, title: "Movie" });
  });
});
