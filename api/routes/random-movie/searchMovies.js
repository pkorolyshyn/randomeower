const express = require("express");
const asyncHandler = require("../../lib/asyncHandler");
const {
  normalizeTmdbGenres,
  requireDateRange,
  requireInteger,
  requireNumberRange,
  requireObject,
} = require("../../lib/validation");
const { findRandomMediaId } = require("../../services/tmdb");

const router = express.Router();

router.post(
  "/",
  asyncHandler(async (request, response) => {
    const body = requireObject(request.body);
    const movieId = await findRandomMediaId("movie", {
      pageNumber: requireInteger(body.pageNumber, "pageNumber", {
        min: 1,
        max: 20,
      }),
      genres: normalizeTmdbGenres(body.genres),
      releaseDate: requireDateRange(body.releaseDate, "releaseDate"),
      userScore: requireNumberRange(body.userScore, "userScore", {
        min: 0,
        max: 10,
      }),
      runtime: requireNumberRange(body.runtime, "runtime", {
        min: 0,
        max: 1_000,
      }),
    });

    response.json(movieId);
  }),
);

module.exports = router;
