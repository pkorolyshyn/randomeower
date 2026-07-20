import { createJsonRequest, requestApiJson } from "@/shared/http/apiClient";

export async function getWebsite(searchQuery) {
  return requestApiJson(
    "/getWebsite",
    createJsonRequest({ searchQuery }),
    "Website Search API",
  );
}
