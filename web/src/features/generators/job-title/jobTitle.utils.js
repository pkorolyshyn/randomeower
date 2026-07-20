import jobTitles from "./data/jobTitles.json";
import { getRandomArrayItem } from "@/shared/utils/randomSelection";

export function generateRandomJobTitle() {
  return getRandomArrayItem(jobTitles);
}
