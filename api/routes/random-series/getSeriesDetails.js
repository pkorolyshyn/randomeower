const express = require("express");
const asyncHandler = require("../../lib/asyncHandler");
const { requireInteger } = require("../../lib/validation");
const { getMediaDetails } = require("../../services/tmdb");

const router = express.Router();

router.get(
  "/:seriesId",
  asyncHandler(async (request, response) => {
    const seriesId = requireInteger(request.params.seriesId, "seriesId");
    response.json(await getMediaDetails("tv", seriesId));
  }),
);

module.exports = router;
