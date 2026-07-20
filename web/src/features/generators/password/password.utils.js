export const DEFAULT_PASSWORD_CONFIG = {
  length: 15,
  lower: true,
  upper: true,
  numbers: true,
  special: true,
};

export const PASSWORD_LENGTH_MARKS = {
  1: "1",
  15: "15",
  50: "50",
};

const characterSets = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  special: "!@#$%^&*()_+~`|}{[]:;?><,./-=",
};

const UINT32_RANGE = 0x1_0000_0000;

function getSecureRandomInteger(maxExclusive) {
  if (!Number.isSafeInteger(maxExclusive) || maxExclusive <= 0) {
    throw new RangeError("maxExclusive must be a positive safe integer");
  }

  const rejectionLimit = UINT32_RANGE - (UINT32_RANGE % maxExclusive);
  const randomValue = new Uint32Array(1);

  do {
    crypto.getRandomValues(randomValue);
  } while (randomValue[0] >= rejectionLimit);

  return randomValue[0] % maxExclusive;
}

export function generateRandomPassword(config = DEFAULT_PASSWORD_CONFIG) {
  const pool =
    (config.lower ? characterSets.lower : "") +
    (config.upper ? characterSets.upper : "") +
    (config.numbers ? characterSets.numbers : "") +
    (config.special ? characterSets.special : "");

  if (!pool) {
    return "";
  }

  return Array.from(
    { length: config.length },
    () => pool[getSecureRandomInteger(pool.length)],
  ).join("");
}

export function countEnabledCharacterTypes(config) {
  return [config.lower, config.upper, config.numbers, config.special].filter(
    Boolean,
  ).length;
}
