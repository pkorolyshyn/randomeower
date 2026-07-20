const axios = require("axios");
const HttpError = require("../lib/httpError");

function notFoundHandler(request, response) {
  response.status(404).json({
    error: "Route not found",
    code: "NOT_FOUND",
  });
}

function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof HttpError) {
    response.status(error.status).json({
      error: error.message,
      code: error.code,
    });
    return;
  }

  if (error?.type === "entity.parse.failed") {
    response.status(400).json({
      error: "Request body contains invalid JSON",
      code: "INVALID_JSON",
    });
    return;
  }

  if (error?.type === "entity.too.large") {
    response.status(413).json({
      error: "Request body is too large",
      code: "PAYLOAD_TOO_LARGE",
    });
    return;
  }

  if (axios.isAxiosError(error)) {
    const isTimeout =
      error.code === "ECONNABORTED" || error.code === "ETIMEDOUT";

    console.error("Upstream API request failed", {
      code: error.code,
      method: error.config?.method,
      status: error.response?.status,
      url: error.config?.url,
    });

    response.status(isTimeout ? 504 : 502).json({
      error: isTimeout
        ? "The upstream service timed out"
        : "The upstream service request failed",
      code: isTimeout ? "UPSTREAM_TIMEOUT" : "UPSTREAM_REQUEST_FAILED",
    });
    return;
  }

  console.error("Unhandled API error", error);
  response.status(500).json({
    error: "An unexpected error occurred",
    code: "INTERNAL_ERROR",
  });
}

module.exports = { errorHandler, notFoundHandler };
