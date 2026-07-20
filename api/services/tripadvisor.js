const HttpError = require("../lib/httpError");
const { getRequiredEnvironmentVariable } = require("../config/env");
const httpClient = require("./httpClient");

const TRIPADVISOR_BASE_URL =
  "https://api.content.tripadvisor.com/api/v1/location";
const DEFAULT_REQUEST_ORIGIN = "https://randomewer-backend.vercel.app";

function tripadvisorHeaders() {
  const requestOrigin =
    process.env.TRIPADVISOR_REQUEST_ORIGIN?.trim() || DEFAULT_REQUEST_ORIGIN;

  return {
    accept: "application/json",
    origin: requestOrigin,
    referer: requestOrigin,
  };
}

function tripadvisorParams(extraParams = {}) {
  return {
    key: getRequiredEnvironmentVariable("TRIPADVISOR_API_KEY"),
    language: "en",
    ...extraParams,
  };
}

async function findRandomRestaurant({ city, country }) {
  const response = await httpClient.get(`${TRIPADVISOR_BASE_URL}/search`, {
    headers: tripadvisorHeaders(),
    params: tripadvisorParams({
      searchQuery: `${country}, city - ${city}`,
      address: city,
      category: "restaurants",
    }),
  });
  const locations = response.data?.data;

  if (!Array.isArray(locations) || locations.length === 0) {
    throw new HttpError(
      400,
      "NO_RESULTS",
      "No data available for the given criteria",
    );
  }

  const location = locations[Math.floor(Math.random() * locations.length)];
  return { locationId: location.location_id };
}

async function getRestaurantDetails(locationId) {
  const response = await httpClient.get(
    `${TRIPADVISOR_BASE_URL}/${locationId}/details`,
    {
      headers: tripadvisorHeaders(),
      params: tripadvisorParams({ currency: "USD" }),
    },
  );

  return response.data;
}

async function getRestaurantPhotos(locationId) {
  const response = await httpClient.get(
    `${TRIPADVISOR_BASE_URL}/${locationId}/photos`,
    {
      headers: tripadvisorHeaders(),
      params: tripadvisorParams(),
    },
  );

  return response.data;
}

module.exports = {
  findRandomRestaurant,
  getRestaurantDetails,
  getRestaurantPhotos,
};
