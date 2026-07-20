import {
  createJsonRequest,
  isNoResultsError,
  requestApiJson,
} from "@/shared/http/apiClient";

export async function findRandomRestaurant(city, country) {
  try {
    return await requestApiJson(
      "/findRandomRestaurant",
      createJsonRequest({ city, country }),
      "Tripadvisor API",
    );
  } catch (error) {
    if (isNoResultsError(error)) {
      return null;
    }

    throw error;
  }
}

export function getRestaurantDetails(locationId) {
  return requestApiJson(
    `/getRestaurantDetails/${encodeURIComponent(locationId)}`,
    { method: "GET" },
    "Tripadvisor API",
  );
}

export function searchPhotos(locationId) {
  return requestApiJson(
    `/searchPhotos/${encodeURIComponent(locationId)}`,
    { method: "GET" },
    "Tripadvisor photos API",
  );
}
