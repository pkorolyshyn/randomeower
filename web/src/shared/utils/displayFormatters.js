export function formatRuntime(minutes, { fallback = "Unknown" } = {}) {
  if (!minutes) {
    return fallback;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (!hours) {
    return `${remainingMinutes}m`;
  }

  if (!remainingMinutes) {
    return `${hours}h`;
  }

  return `${hours}h ${remainingMinutes}m`;
}

export function formatDate(
  value,
  {
    fallback = "Unknown",
    locale = "en-US",
    format = { year: "numeric", month: "short", day: "numeric" },
  } = {},
) {
  if (!value) {
    return fallback;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return fallback;
  }

  return date.toLocaleDateString(locale, format || undefined);
}

export function formatCurrency(
  value,
  {
    currency = "USD",
    fallback = "Unknown",
    zeroIsMissing = false,
    minimumFractionDigits = 0,
    maximumFractionDigits = 0,
  } = {},
) {
  const numericValue = Number(value);

  if (
    (!value && value !== 0) ||
    !Number.isFinite(numericValue) ||
    (zeroIsMissing && numericValue === 0)
  ) {
    return fallback;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(numericValue);
}

export function formatNumber(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "";
  }

  return new Intl.NumberFormat("en-US").format(Number(value));
}
