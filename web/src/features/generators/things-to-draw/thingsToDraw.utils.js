import { getRandomInteger } from "@/shared/utils/randomSelection";

export const DRAWING_IMAGE_COUNT = 190;

export function getRandomDrawingImageNumber() {
  return getRandomInteger(1, DRAWING_IMAGE_COUNT);
}
