const { getRequiredEnvironmentVariable } = require("../config/env");
const httpClient = require("./httpClient");

async function getRandomWebsite(searchQuery) {
  // Google Custom Search requires start >= 1 (start + num must stay <= 100).
  const randomWebsiteNumber = Math.floor(Math.random() * 80) + 1;
  const response = await httpClient.get(
    "https://www.googleapis.com/customsearch/v1",
    {
      params: {
        key: getRequiredEnvironmentVariable("GOOGLE_API_KEY"),
        cx: getRequiredEnvironmentVariable("GOOGLE_API_ID"),
        q: searchQuery,
        num: 1,
        fields: "items(link)",
        start: randomWebsiteNumber,
      },
    },
  );

  return response.data;
}

module.exports = { getRandomWebsite };
