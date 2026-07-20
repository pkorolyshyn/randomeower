const HttpError = require("../lib/httpError");
const { getRequiredEnvironmentVariable } = require("../config/env");
const httpClient = require("./httpClient");

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

function tmdbHeaders() {
  return {
    accept: "application/json",
    Authorization: `Bearer ${getRequiredEnvironmentVariable("MOVIES_API_KEY")}`,
  };
}

function chooseRandomResult(results) {
  if (!Array.isArray(results) || results.length === 0) {
    throw new HttpError(
      400,
      "NO_RESULTS",
      "No data available for the given criteria",
    );
  }

  return results[Math.floor(Math.random() * results.length)];
}

async function discover(mediaType, params) {
  const response = await httpClient.get(
    `${TMDB_BASE_URL}/discover/${mediaType}`,
    {
      headers: tmdbHeaders(),
      params,
    },
  );

  return response.data;
}

async function findRandomMediaId(mediaType, filters) {
  const [userScoreMin, userScoreMax] = filters.userScore;
  const params = {
    include_adult: false,
    language: "en-US",
    page: filters.pageNumber,
    sort_by: "popularity.desc",
    "vote_average.gte": userScoreMin === 0 ? 0.1 : userScoreMin,
    "vote_average.lte": userScoreMax === 10 ? 9.9 : userScoreMax,
  };

  if (filters.genres) {
    params.with_genres = filters.genres;
  }

  if (mediaType === "movie") {
    const [releaseDateMin, releaseDateMax] = filters.releaseDate;
    const [runtimeMin, runtimeMax] = filters.runtime;

    Object.assign(params, {
      include_video: false,
      region: "US",
      "primary_release_date.lte": releaseDateMax,
      "with_runtime.gte": runtimeMin,
      "with_runtime.lte": runtimeMax,
    });

    if (releaseDateMin) {
      params["primary_release_date.gte"] = releaseDateMin;
    }

    if (!filters.genres) {
      params.without_genres = 27;
    }
  } else {
    Object.assign(params, {
      include_null_first_air_dates: false,
      watch_region: "US",
    });
  }

  const initialData = await discover(mediaType, params);
  if (initialData.total_results === 0) {
    throw new HttpError(
      400,
      "NO_RESULTS",
      "No data available for the given criteria",
    );
  }

  if (initialData.total_pages > 20) {
    return chooseRandomResult(initialData.results).id;
  }

  const randomPage = Math.floor(Math.random() * initialData.total_pages) + 1;
  const finalData = await discover(mediaType, { ...params, page: randomPage });
  return chooseRandomResult(finalData.results).id;
}

async function getMediaDetails(mediaType, mediaId) {
  const response = await httpClient.get(
    `${TMDB_BASE_URL}/${mediaType}/${mediaId}`,
    {
      headers: tmdbHeaders(),
      params: {
        append_to_response: "videos,reviews",
        language: "en-US",
      },
    },
  );

  return response.data;
}

module.exports = { findRandomMediaId, getMediaDetails };
