import names from "./data/names.json";
import { getRandomArrayItem } from "@/shared/utils/randomSelection";

export const DEFAULT_NAME_COUNTRY = "unitedStates";
export const DEFAULT_NAME_GENDER = "both";
export const DEFAULT_HAS_SURNAME = true;

export const nameCountries = [
  { value: "unitedStates", label: "United States" },
  { value: "unitedKingdom", label: "United Kingdom" },
  { value: "canada", label: "Canada" },
];

export const nameGenders = [
  { value: "both", label: "Both" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];

export function generateRandomName({
  country = DEFAULT_NAME_COUNTRY,
  gender = DEFAULT_NAME_GENDER,
  hasSurname = DEFAULT_HAS_SURNAME,
} = {}) {
  const countryBasedNames = names[country];
  const finalGender =
    gender === "both" ? (Math.random() < 0.5 ? "male" : "female") : gender;

  const randomName = getRandomArrayItem(countryBasedNames[finalGender]);
  const randomSurname = hasSurname
    ? ` ${getRandomArrayItem(countryBasedNames.surnames)}`
    : "";

  return randomName + randomSurname;
}
