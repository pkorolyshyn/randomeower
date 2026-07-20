const express = require("express");
const asyncHandler = require("../../lib/asyncHandler");
const { requireInteger } = require("../../lib/validation");
const { getRestaurantPhotos } = require("../../services/tripadvisor");

const router = express.Router();

router.get(
  "/:locationId",
  asyncHandler(async (request, response) => {
    const locationId = requireInteger(request.params.locationId, "locationId");
    response.json(await getRestaurantPhotos(locationId));
  }),
);

module.exports = router;
