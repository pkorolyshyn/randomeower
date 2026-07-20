const HttpError = require("../lib/httpError");
const { getRequiredEnvironmentVariable } = require("../config/env");
const httpClient = require("./httpClient");

const TWITCH_TOKEN_URL = "https://id.twitch.tv/oauth2/token";
const TOKEN_EXPIRY_SKEW_MS = 5 * 60 * 1000;

function createTwitchAppTokenProvider({
  client = httpClient,
  now = Date.now,
} = {}) {
  let cachedToken = null;
  let tokenRequest = null;

  function hasUsableToken() {
    return cachedToken && now() < cachedToken.usableUntil;
  }

  async function requestToken() {
    const body = new URLSearchParams({
      client_id: getRequiredEnvironmentVariable("GAMES_CLIENT_ID"),
      client_secret: getRequiredEnvironmentVariable("GAMES_CLIENT_SECRET"),
      grant_type: "client_credentials",
    });

    const response = await client.post(TWITCH_TOKEN_URL, body.toString(), {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    const accessToken = response.data?.access_token;
    const expiresInSeconds = Number(response.data?.expires_in);

    if (
      typeof accessToken !== "string" ||
      !accessToken ||
      !Number.isFinite(expiresInSeconds) ||
      expiresInSeconds <= 0
    ) {
      console.error(
        "Twitch token response was missing a usable access_token or expires_in",
      );
      throw new HttpError(
        502,
        "UPSTREAM_REQUEST_FAILED",
        "The authentication service returned an invalid response",
      );
    }

    const lifetimeMs = expiresInSeconds * 1000;
    const expirySkewMs = Math.min(
      TOKEN_EXPIRY_SKEW_MS,
      Math.floor(lifetimeMs / 10),
    );

    cachedToken = {
      value: accessToken,
      usableUntil: now() + lifetimeMs - expirySkewMs,
    };

    return accessToken;
  }

  function getToken() {
    if (hasUsableToken()) {
      return Promise.resolve(cachedToken.value);
    }

    if (!tokenRequest) {
      tokenRequest = requestToken().finally(() => {
        tokenRequest = null;
      });
    }

    return tokenRequest;
  }

  // Only drop the cache while it still holds the token that failed, so a 401
  // retry never discards a newer token fetched by a concurrent request.
  // Calling with no argument clears unconditionally (used to reset in tests).
  function invalidateToken(token) {
    if (!token || cachedToken?.value === token) {
      cachedToken = null;
    }
  }

  return { getToken, invalidateToken };
}

const twitchAppTokenProvider = createTwitchAppTokenProvider();

module.exports = {
  createTwitchAppTokenProvider,
  getTwitchAppAccessToken: twitchAppTokenProvider.getToken,
  invalidateTwitchAppAccessToken: twitchAppTokenProvider.invalidateToken,
};
