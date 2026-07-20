const { getRequiredEnvironmentVariable } = require("../config/env");
const httpClient = require("./httpClient");
const {
  getTwitchAppAccessToken,
  invalidateTwitchAppAccessToken,
} = require("./twitchAppToken");

const IGDB_URL = "https://api.igdb.com/v4/games";
const GAME_FIELDS =
  "name,cover.image_id,screenshots.*,first_release_date,platforms.name,summary,genres.name,websites.url,websites.type,rating,rating_count,aggregated_rating,aggregated_rating_count";

function createQuery({
  criticsScore,
  genres,
  limit,
  offset,
  releaseDate,
  userScore,
}) {
  const [userScoreMin, userScoreMax] = userScore;
  const filters = [
    `(rating >= ${userScoreMin} & rating <= ${userScoreMax} & rating_count >= 1)`,
  ];
  const [criticsScoreMin, criticsScoreMax] = criticsScore;

  if (criticsScoreMin !== 0 || criticsScoreMax !== 100) {
    filters.push(
      `(aggregated_rating >= ${criticsScoreMin} & aggregated_rating <= ${criticsScoreMax} & aggregated_rating_count >= 1)`,
    );
  }

  if (releaseDate.length === 2) {
    filters.push(
      `(first_release_date >= ${releaseDate[0]} & first_release_date <= ${releaseDate[1]})`,
    );
  }

  if (genres.length > 0) {
    filters.push(
      `(${genres.map((genre) => `genres = (${genre})`).join(" | ")})`,
    );
  }

  return `fields ${GAME_FIELDS}; limit ${limit}; offset ${offset}; where (${filters.join(
    " & ",
  )}); sort rating_count desc;`;
}

async function requestGames(data, canRetryAuthentication = true) {
  const accessToken = await getTwitchAppAccessToken();

  try {
    const response = await httpClient.post(IGDB_URL, data, {
      headers: {
        "Content-Type": "text/plain",
        Authorization: `Bearer ${accessToken}`,
        "Client-ID": getRequiredEnvironmentVariable("GAMES_CLIENT_ID"),
      },
    });

    return response.data;
  } catch (error) {
    if (canRetryAuthentication && error?.response?.status === 401) {
      invalidateTwitchAppAccessToken(accessToken);
      return requestGames(data, false);
    }

    throw error;
  }
}

async function findRandomGame(filters) {
  const games = await requestGames(
    createQuery({
      ...filters,
      limit: 1,
      offset: Math.floor(Math.random() * 1000),
    }),
  );

  if (games.length > 0) {
    return games;
  }

  const fallbackGames = await requestGames(
    createQuery({ ...filters, limit: 50, offset: 1 }),
  );

  if (fallbackGames.length === 0) {
    return [];
  }

  return [fallbackGames[Math.floor(Math.random() * fallbackGames.length)]];
}

module.exports = { findRandomGame };
