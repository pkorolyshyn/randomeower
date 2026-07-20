export const TWITCH_TOKEN_URL = "https://id.twitch.tv/oauth2/token";
export const IGDB_GAMES_URL = "https://api.igdb.com/v4/games";

export function discoverPayload(ids) {
  return {
    data: {
      total_results: ids.length,
      total_pages: 1,
      results: ids.map((id) => ({ id })),
    },
  };
}

export function twitchTokenResponse(accessToken, expiresIn = 3_600) {
  return {
    data: {
      access_token: accessToken,
      expires_in: expiresIn,
      token_type: "bearer",
    },
  };
}
