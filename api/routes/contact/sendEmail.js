const express = require("express");
const asyncHandler = require("../../lib/asyncHandler");
const {
  requireEmail,
  requireObject,
  requireString,
} = require("../../lib/validation");
const contactEmail = require("../../services/contactEmail");

const router = express.Router();

router.post(
  "/",
  asyncHandler(async (request, response) => {
    const body = requireObject(request.body);
    const contact = {
      name: requireString(body.name, "name", { maxLength: 100 }),
      email: requireEmail(body.email),
      message: requireString(body.message, "message", { maxLength: 5_000 }),
    };

    await contactEmail.sendContactEmail(contact);

    response.json({ message: "Email sent successfully!" });
  }),
);

module.exports = router;
