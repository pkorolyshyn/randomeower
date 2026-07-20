const dotenv = require("dotenv");

dotenv.config();

const REQUIRED_ENVIRONMENT_VARIABLES = [
  "GAMES_CLIENT_ID",
  "GAMES_CLIENT_SECRET",
  "GOOGLE_API_ID",
  "GOOGLE_API_KEY",
  "MOVIES_API_KEY",
  "TRIPADVISOR_API_KEY",
  "ZOHO_PASS",
  "ZOHO_USER",
];

function parsePositiveInteger(value, fallback) {
  const parsedValue = Number.parseInt(value, 10);
  return Number.isInteger(parsedValue) && parsedValue > 0
    ? parsedValue
    : fallback;
}

function validateEnvironment() {
  const missingVariables = REQUIRED_ENVIRONMENT_VARIABLES.filter(
    (name) => !process.env[name]?.trim(),
  );

  if (missingVariables.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingVariables.join(", ")}`,
    );
  }
}

function getRequiredEnvironmentVariable(name) {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function getApiConfiguration() {
  return {
    allowedOrigins: (process.env.CORS_ALLOWED_ORIGINS || "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
    contactRateLimitMax: parsePositiveInteger(
      process.env.CONTACT_RATE_LIMIT_MAX,
      5,
    ),
    contactRateLimitWindowMs: parsePositiveInteger(
      process.env.CONTACT_RATE_LIMIT_WINDOW_MS,
      600_000,
    ),
    port: parsePositiveInteger(process.env.PORT, 8080),
    rateLimitMax: parsePositiveInteger(process.env.RATE_LIMIT_MAX, 120),
    rateLimitWindowMs: parsePositiveInteger(
      process.env.RATE_LIMIT_WINDOW_MS,
      60_000,
    ),
    upstreamTimeoutMs: parsePositiveInteger(
      process.env.UPSTREAM_TIMEOUT_MS,
      10_000,
    ),
  };
}

function getContactEmailConfiguration() {
  return {
    host: "smtp.zoho.eu",
    port: 465,
    secure: true,
    user: getRequiredEnvironmentVariable("ZOHO_USER"),
    password: getRequiredEnvironmentVariable("ZOHO_PASS"),
    recipient:
      process.env.CONTACT_EMAIL_TO?.trim() || "contact@randomeower.com",
    timeoutMs: parsePositiveInteger(process.env.EMAIL_TIMEOUT_MS, 10_000),
  };
}

module.exports = {
  getApiConfiguration,
  getContactEmailConfiguration,
  getRequiredEnvironmentVariable,
  validateEnvironment,
};
