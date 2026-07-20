const express = require("express");
const asyncHandler = require("../../lib/asyncHandler");
const { requireInteger } = require("../../lib/validation");
const { getMediaDetails } = require("../../services/tmdb");

const router = express.Router();

router.get(
  "/:movieId",
  asyncHandler(async (request, response) => {
    const movieId = requireInteger(request.params.movieId, "movieId");
    response.json(await getMediaDetails("movie", movieId));
  }),
);

module.exports = router;
