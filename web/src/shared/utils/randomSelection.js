export function getRandomInteger(min, max) {
  const normalizedMin = Math.ceil(min);
  const normalizedMax = Math.floor(max);

  if (
    !Number.isFinite(normalizedMin) ||
    !Number.isFinite(normalizedMax) ||
    normalizedMin > normalizedMax
  ) {
    throw new RangeError("A valid minimum and maximum are required");
  }

  return (
    Math.floor(Math.random() * (normalizedMax - normalizedMin + 1)) +
    normalizedMin
  );
}

export function getRandomArrayItem(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return undefined;
  }

  return items[getRandomInteger(0, items.length - 1)];
}
