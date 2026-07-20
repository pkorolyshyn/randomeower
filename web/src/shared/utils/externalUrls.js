export function getSafeExternalUrl(value) {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

export function createGoogleMapsSearchUrl(...searchParts) {
  const query = searchParts.filter(Boolean).join(" ").trim();

  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}`;
}
