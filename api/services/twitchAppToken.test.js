import { createRequire } from "node:module";
import { describe, expect, it, vi } from "vitest";
import {
  TWITCH_TOKEN_URL,
  twitchTokenResponse,
} from "../tests/fixtures";

const nativeRequire = createRequire(import.meta.url);
const { createTwitchAppTokenProvider } = nativeRequire("./twitchAppToken");

describe("Twitch app token provider", () => {
  it("coalesces concurrent requests and reuses the cached token", async () => {
    const client = {
      post: vi.fn().mockResolvedValue(twitchTokenResponse("generated-token")),
    };
    const provider = createTwitchAppTokenProvider({ client });

    const tokens = await Promise.all([
      provider.getToken(),
      provider.getToken(),
      provider.getToken(),
    ]);

    expect(tokens).toEqual([
      "generated-token",
      "generated-token",
      "generated-token",
    ]);
    expect(await provider.getToken()).toBe("generated-token");
    expect(client.post).toHaveBeenCalledTimes(1);
    expect(client.post.mock.calls[0][0]).toBe(TWITCH_TOKEN_URL);
    expect(client.post.mock.calls[0][0]).not.toContain("client_secret");
    expect(client.post.mock.calls[0][1]).toContain(
      "client_secret=test-games-client-secret",
    );
  });

  it("requests a new token inside the expiry safety window", async () => {
    let currentTime = 0;
    const client = {
      post: vi
        .fn()
        .mockResolvedValueOnce(twitchTokenResponse("first-token", 100))
        .mockResolvedValueOnce(twitchTokenResponse("second-token", 100)),
    };
    const provider = createTwitchAppTokenProvider({
      client,
      now: () => currentTime,
    });

    expect(await provider.getToken()).toBe("first-token");

    currentTime = 89_000;
    expect(await provider.getToken()).toBe("first-token");

    currentTime = 90_000;
    expect(await provider.getToken()).toBe("second-token");
    expect(client.post).toHaveBeenCalledTimes(2);
  });

  it("can invalidate the token after an authentication failure", async () => {
    const client = {
      post: vi
        .fn()
        .mockResolvedValueOnce(twitchTokenResponse("first-token"))
        .mockResolvedValueOnce(twitchTokenResponse("second-token")),
    };
    const provider = createTwitchAppTokenProvider({ client });

    expect(await provider.getToken()).toBe("first-token");
    provider.invalidateToken("another-token");
    expect(await provider.getToken()).toBe("first-token");

    provider.invalidateToken("first-token");
    expect(await provider.getToken()).toBe("second-token");
  });

  it("rejects malformed responses and allows a later retry", async () => {
    const client = {
      post: vi
        .fn()
        .mockResolvedValueOnce({ data: { token_type: "bearer" } })
        .mockResolvedValueOnce(twitchTokenResponse("recovered-token")),
    };
    const provider = createTwitchAppTokenProvider({ client });

    await expect(provider.getToken()).rejects.toMatchObject({
      status: 502,
      code: "UPSTREAM_REQUEST_FAILED",
    });
    await expect(provider.getToken()).resolves.toBe("recovered-token");
    expect(client.post).toHaveBeenCalledTimes(2);
  });
});
