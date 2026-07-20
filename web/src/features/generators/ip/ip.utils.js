import { getRandomInteger } from "@/shared/utils/randomSelection";

export function generateRandomIpv4Address() {
  return Array(4)
    .fill(0)
    .map(() => getRandomInteger(0, 255))
    .join(".");
}
