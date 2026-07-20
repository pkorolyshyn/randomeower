const express = require("express");
const asyncHandler = require("../../lib/asyncHandler");
const { requireObject, requireString } = require("../../lib/validation");
const { findRandomRestaurant } = require("../../services/tripadvisor");

const router = express.Router();

router.post(
  "/",
  asyncHandler(async (request, response) => {
    const body = requireObject(request.body);
    const location = {
      city: requireString(body.city, "city", { maxLength: 100 }),
      country: requireString(body.country, "country", { maxLength: 100 }),
    };

    response.json(await findRandomRestaurant(location));
  }),
);

module.exports = router;
