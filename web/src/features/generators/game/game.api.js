import { createJsonRequest, requestApiJson } from "@/shared/http/apiClient";

export async function searchGame(genres, releaseDate, userScore, criticsScore) {
  return requestApiJson(
    "/searchGame",
    createJsonRequest({ genres, releaseDate, userScore, criticsScore }),
    "IGDB API",
  );
}
