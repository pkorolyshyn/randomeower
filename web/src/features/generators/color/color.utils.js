import { getRandomInteger } from "@/shared/utils/randomSelection";

export const DEFAULT_MIN_COLOR = "rgb(0, 0, 0)";
export const DEFAULT_MAX_COLOR = "rgb(255, 255, 255)";

export function getColorRgbString(color) {
  if (typeof color === "string") {
    return color;
  }

  return color?.toRgbString?.() || DEFAULT_MIN_COLOR;
}

export function parseRgbaString(rgbaString) {
  const match = rgbaString.match(/(\d+\.?\d*)/g);
  return match ? match.map(Number) : [];
}

function getRandomFloatBetween(firstValue, secondValue) {
  const min = Math.min(firstValue, secondValue);
  const max = Math.max(firstValue, secondValue);

  return Math.random() * (max - min) + min;
}

function rgbToHex(r, g, b) {
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function generateRandomColorBetween(minColor, maxColor) {
  const [minR = 0, minG = 0, minB = 0, minA] = parseRgbaString(minColor);
  const [maxR = 255, maxG = 255, maxB = 255, maxA] = parseRgbaString(maxColor);

  const r = getRandomInteger(Math.min(minR, maxR), Math.max(minR, maxR));
  const g = getRandomInteger(Math.min(minG, maxG), Math.max(minG, maxG));
  const b = getRandomInteger(Math.min(minB, maxB), Math.max(minB, maxB));

  const hasAlpha = minA !== undefined || maxA !== undefined;
  const baseHex = rgbToHex(r, g, b);

  if (!hasAlpha) {
    return {
      rgb: `rgb(${r}, ${g}, ${b})`,
      hex: baseHex,
    };
  }

  const alphaText = getRandomFloatBetween(minA ?? 1, maxA ?? 1).toFixed(2);
  const alphaHex = Math.round(Number(alphaText) * 255)
    .toString(16)
    .padStart(2, "0");

  return {
    rgb: `rgba(${r}, ${g}, ${b}, ${alphaText})`,
    hex: `${baseHex}${alphaHex}`,
  };
}
