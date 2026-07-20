import { createJsonRequest, requestApi } from "@/shared/http/apiClient";

export function sendContactMessage(message) {
  return requestApi(
    "/sendEmail",
    createJsonRequest(message),
    "Contact service",
  );
}
