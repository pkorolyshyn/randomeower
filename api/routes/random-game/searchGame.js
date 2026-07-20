const express = require("express");
const asyncHandler = require("../../lib/asyncHandler");
const {
  requireGenreIds,
  requireNumberRange,
  requireObject,
} = require("../../lib/validation");
const { findRandomGame } = require("../../services/igdb");

const router = express.Router();

router.post(
  "/",
  asyncHandler(async (request, response) => {
    const body = requireObject(request.body);
    const filters = {
      genres: requireGenreIds(body.genres),
      releaseDate: requireNumberRange(body.releaseDate, "releaseDate", {
        min: 0,
        max: 4_102_444_800,
        allowEmpty: true,
      }),
      userScore: requireNumberRange(body.userScore, "userScore", {
        min: 0,
        max: 100,
      }),
      criticsScore: requireNumberRange(body.criticsScore, "criticsScore", {
        min: 0,
        max: 100,
      }),
    };

    response.json(await findRandomGame(filters));
  }),
);

module.exports = router;
