import { describe, expect, it } from "vitest";
import { api, useHttpClientMock } from "../../tests/apiTestHarness";
import {
  IGDB_GAMES_URL,
  TWITCH_TOKEN_URL,
  twitchTokenResponse,
} from "../../tests/fixtures";

const httpClient = useHttpClientMock({ resetTwitchToken: true });

describe("random game routes", () => {
  it("POST /api/searchGame returns matching games", async () => {
    const games = [
      {
        id: 1,
        name: "Game",
        websites: [{ id: 11, type: 5, url: "https://twitter.com/game" }],
      },
    ];
    httpClient.post.mockImplementation((url) => {
      if (url === TWITCH_TOKEN_URL) {
        return Promise.resolve(twitchTokenResponse("generated-test-token"));
      }

      if (url === IGDB_GAMES_URL) {
        return Promise.resolve({ data: games });
      }

      return Promise.reject(new Error(`unexpected POST to ${url}`));
    });

    const response = await api.post("/api/searchGame").send({
      genres: [],
      releaseDate: [],
      userScore: [0, 100],
      criticsScore: [0, 100],
    });

    expect(response.status).toBe(200);
    expect(response.body).toEqual(games);
    const igdbCall = httpClient.post.mock.calls.find(
      ([url]) => url === IGDB_GAMES_URL,
    );
    expect(igdbCall[1]).toContain("websites.url,websites.type,");
    expect(igdbCall[2].headers.Authorization).toBe(
      "Bearer generated-test-token",
    );
  });

  it("refreshes the app token and retries IGDB once after a 401", async () => {
    const games = [{ id: 2, name: "Recovered Game" }];
    let tokenRequests = 0;
    let igdbRequests = 0;

    httpClient.post.mockImplementation((url) => {
      if (url === TWITCH_TOKEN_URL) {
        tokenRequests += 1;
        return Promise.resolve(
          twitchTokenResponse(`generated-test-token-${tokenRequests}`),
        );
      }

      if (url === IGDB_GAMES_URL) {
        igdbRequests += 1;

        if (igdbRequests === 1) {
          return Promise.reject({ response: { status: 401 } });
        }

        return Promise.resolve({ data: games });
      }

      return Promise.reject(new Error(`unexpected POST to ${url}`));
    });

    const response = await api.post("/api/searchGame").send({
      genres: [],
      releaseDate: [],
      userScore: [0, 100],
      criticsScore: [0, 100],
    });

    expect(response.status).toBe(200);
    expect(response.body).toEqual(games);
    expect(tokenRequests).toBe(2);
    expect(igdbRequests).toBe(2);

    const igdbCalls = httpClient.post.mock.calls.filter(
      ([url]) => url === IGDB_GAMES_URL,
    );
    expect(igdbCalls[0][2].headers.Authorization).toBe(
      "Bearer generated-test-token-1",
    );
    expect(igdbCalls[1][2].headers.Authorization).toBe(
      "Bearer generated-test-token-2",
    );
  });

  it("keeps the array response contract when the random offset is empty", async () => {
    const fallbackGames = [
      { id: 3, name: "Fallback Game" },
      { id: 4, name: "Another Game" },
    ];
    let igdbRequests = 0;

    httpClient.post.mockImplementation((url) => {
      if (url === TWITCH_TOKEN_URL) {
        return Promise.resolve(twitchTokenResponse("generated-test-token"));
      }

      if (url === IGDB_GAMES_URL) {
        igdbRequests += 1;
        return Promise.resolve({
          data: igdbRequests === 1 ? [] : fallbackGames,
        });
      }

      return Promise.reject(new Error(`unexpected POST to ${url}`));
    });

    const response = await api.post("/api/searchGame").send({
      genres: [],
      releaseDate: [],
      userScore: [0, 100],
      criticsScore: [0, 100],
    });

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(fallbackGames).toContainEqual(response.body[0]);
    expect(igdbRequests).toBe(2);
  });
});
