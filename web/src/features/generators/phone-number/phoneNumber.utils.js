import { parsePhoneNumber } from "libphonenumber-js";
import numberExamples from "./data/numberExamples.json";

export const DEFAULT_PHONE_COUNTRY = "US";
export const DEFAULT_PHONE_COUNTRY_NAME = "United States (US)";
export const DEFAULT_PHONE_NUMBER_COUNT = 10;

function getPhoneNumberTemplate(country) {
  const parsedPhoneNumber = parsePhoneNumber(numberExamples[country], country);

  const nationalFormat = `+${parsedPhoneNumber.countryCallingCode} ${parsedPhoneNumber.formatNational()}`;
  const internationalFormat = parsedPhoneNumber.formatInternational();
  const firstSpaceIndex = nationalFormat.indexOf(" ") + 1;

  let template = nationalFormat;

  if (
    nationalFormat.replace(/[^\w]/g, "") !==
    internationalFormat.replace(/[^\w]/g, "")
  ) {
    template =
      template.slice(0, firstSpaceIndex) + template.slice(firstSpaceIndex + 1);
  }

  return {
    template,
    firstSpaceIndex,
  };
}

function randomizePhoneNumberTemplate(template, firstSpaceIndex) {
  const result = template.split("");
  const firstChar = ((Math.random() * 9) | 0) + 1;

  for (let i = firstSpaceIndex; i < result.length; i++) {
    if (/\d/.test(result[i])) {
      result[i] = ((Math.random() * 10) | 0).toString();
    }
  }

  if (/[^\w\s]/.test(result[firstSpaceIndex])) {
    result[firstSpaceIndex + 1] = firstChar.toString();
  } else {
    result[firstSpaceIndex] = firstChar.toString();
  }

  return result.join("");
}

export function generateRandomPhoneNumbers({
  country = DEFAULT_PHONE_COUNTRY,
  count = DEFAULT_PHONE_NUMBER_COUNT,
} = {}) {
  const { template, firstSpaceIndex } = getPhoneNumberTemplate(country);

  return Array.from({ length: count }, () =>
    randomizePhoneNumberTemplate(template, firstSpaceIndex),
  );
}
