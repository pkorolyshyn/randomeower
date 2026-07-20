const express = require("express");
const asyncHandler = require("../../lib/asyncHandler");
const { requireObject, requireString } = require("../../lib/validation");
const { getRandomWebsite } = require("../../services/googleSearch");

const router = express.Router();

router.post(
  "/",
  asyncHandler(async (request, response) => {
    const body = requireObject(request.body);
    const searchQuery = requireString(body.searchQuery, "searchQuery", {
      maxLength: 100,
    });

    response.json(await getRandomWebsite(searchQuery));
  }),
);

module.exports = router;
