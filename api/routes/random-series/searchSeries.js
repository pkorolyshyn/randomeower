const express = require("express");
const asyncHandler = require("../../lib/asyncHandler");
const {
  normalizeTmdbGenres,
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
    const seriesId = await findRandomMediaId("tv", {
      pageNumber: requireInteger(body.pageNumber, "pageNumber", {
        min: 1,
        max: 20,
      }),
      genres: normalizeTmdbGenres(body.genres),
      userScore: requireNumberRange(body.userScore, "userScore", {
        min: 0,
        max: 10,
      }),
    });

    response.json(seriesId);
  }),
);

module.exports = router;
