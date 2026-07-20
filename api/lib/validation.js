const HttpError = require("./httpError");

function invalid(message) {
  throw new HttpError(400, "INVALID_REQUEST", message);
}

function requireObject(value, name = "Request body") {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    invalid(`${name} must be an object`);
  }

  return value;
}

function requireString(value, name, { maxLength = 200 } = {}) {
  if (typeof value !== "string" || !value.trim()) {
    invalid(`${name} is required`);
  }

  const normalizedValue = value.trim();
  if (normalizedValue.length > maxLength) {
    invalid(`${name} is too long`);
  }

  return normalizedValue;
}

function requireEmail(value, name = "email") {
  const email = requireString(value, name, { maxLength: 254 });

  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    invalid(`${name} must be a valid email address`);
  }

  return email;
}

function requireInteger(
  value,
  name,
  { min = 1, max = Number.MAX_SAFE_INTEGER } = {},
) {
  const normalizedValue = Number(value);

  if (
    !Number.isInteger(normalizedValue) ||
    normalizedValue < min ||
    normalizedValue > max
  ) {
    invalid(`${name} must be an integer between ${min} and ${max}`);
  }

  return normalizedValue;
}

function requireNumberRange(
  value,
  name,
  { min, max, allowEmpty = false } = {},
) {
  if (allowEmpty && Array.isArray(value) && value.length === 0) {
    return [];
  }

  if (!Array.isArray(value) || value.length !== 2) {
    invalid(`${name} must contain two values`);
  }

  const normalizedRange = value.map(Number);
  if (
    normalizedRange.some((item) => !Number.isFinite(item)) ||
    normalizedRange[0] < min ||
    normalizedRange[1] > max ||
    normalizedRange[0] > normalizedRange[1]
  ) {
    invalid(`${name} contains an invalid range`);
  }

  return normalizedRange;
}

function requireDateRange(value, name) {
  if (!Array.isArray(value) || value.length !== 2) {
    invalid(`${name} must contain two values`);
  }

  const [startDate, endDate] = value;

  if (startDate !== null && !isValidIsoDate(startDate)) {
    invalid(`${name} contains an invalid start date`);
  }

  if (!isValidIsoDate(endDate)) {
    invalid(`${name} contains an invalid end date`);
  }

  if (startDate !== null && startDate > endDate) {
    invalid(`${name} contains an invalid range`);
  }

  return [startDate, endDate];
}

function isValidIsoDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value
  );
}

function requireGenreIds(value, name = "genres") {
  if (!Array.isArray(value)) {
    invalid(`${name} must be an array`);
  }

  return value.map((genre) =>
    requireInteger(genre, name, { min: 1, max: 100_000 }),
  );
}

function normalizeTmdbGenres(value) {
  if (Array.isArray(value)) {
    return requireGenreIds(value).join("|");
  }

  if (typeof value === "string" && /^(\d+)(\|\d+)*$/.test(value)) {
    return value;
  }

  invalid("genres must contain numeric genre identifiers");
}

module.exports = {
  normalizeTmdbGenres,
  requireDateRange,
  requireEmail,
  requireGenreIds,
  requireInteger,
  requireNumberRange,
  requireObject,
  requireString,
};
