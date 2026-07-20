import {
  createJsonRequest,
  isNoResultsError,
  requestApiJson,
} from "@/shared/http/apiClient";

async function requestSearchResult(path, options) {
  try {
    return await requestApiJson(path, options, "TMDB API");
  } catch (error) {
    if (isNoResultsError(error)) {
      return null;
    }

    throw error;
  }
}

export async function searchMovies(
  pageNumber,
  genres,
  releaseDate,
  userScore,
  runtime,
) {
  return requestSearchResult(
    "/searchMovies",
    createJsonRequest({ pageNumber, genres, releaseDate, userScore, runtime }),
  );
}

export async function getMovieDetails(movieId) {
  return requestApiJson(
    `/getMovieDetails/${encodeURIComponent(movieId)}`,
    { method: "GET" },
    "TMDB API",
  );
}

export async function searchSeries(pageNumber, genres, userScore) {
  return requestSearchResult(
    "/searchSeries",
    createJsonRequest({ pageNumber, genres, userScore }),
  );
}

export async function getSeriesDetails(seriesId) {
  return requestApiJson(
    `/getSeriesDetails/${encodeURIComponent(seriesId)}`,
    { method: "GET" },
    "TMDB API",
  );
}
