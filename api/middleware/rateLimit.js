const { getApiConfiguration } = require("../config/env");

function createRateLimit(options = {}) {
  const configuration = getApiConfiguration();
  const rateLimitMax = options.max ?? configuration.rateLimitMax;
  const rateLimitWindowMs =
    options.windowMs ?? configuration.rateLimitWindowMs;
  const clients = new Map();

  return function rateLimit(request, response, next) {
    const now = Date.now();
    const key = request.ip || request.socket.remoteAddress || "unknown";
    const existing = clients.get(key);
    const current =
      existing && existing.resetAt > now
        ? existing
        : { count: 0, resetAt: now + rateLimitWindowMs };

    current.count += 1;
    clients.set(key, current);

    response.setHeader("RateLimit-Limit", rateLimitMax);
    response.setHeader(
      "RateLimit-Reset",
      Math.max(0, Math.ceil((current.resetAt - now) / 1000)),
    );

    if (current.count > rateLimitMax) {
      response.setHeader("Retry-After", Math.ceil(rateLimitWindowMs / 1000));
      response.status(429).json({
        error: "Too many requests",
        code: "RATE_LIMITED",
      });
      return;
    }

    if (clients.size > 10_000) {
      for (const [clientKey, client] of clients) {
        if (client.resetAt <= now) {
          clients.delete(clientKey);
        }
      }
    }

    next();
  };
}

module.exports = createRateLimit;
