import teamNames from "./data/teamNames.json";
import { getRandomArrayItem } from "@/shared/utils/randomSelection";

export function generateRandomTeamName() {
  return getRandomArrayItem(teamNames);
}
