import { createRequire } from "node:module";
import request from "supertest";
import { beforeEach, vi } from "vitest";

const nativeRequire = createRequire(import.meta.url);
const app = nativeRequire("../app");
const httpClient = nativeRequire("../services/httpClient");
const contactEmail = nativeRequire("../services/contactEmail");
const { invalidateTwitchAppAccessToken } = nativeRequire(
  "../services/twitchAppToken",
);

export const api = request(app);
export const HttpError = nativeRequire("../lib/httpError");

function suppressExpectedErrors() {
  vi.spyOn(console, "error").mockImplementation(() => {});
}

export function useHttpClientMock({ resetTwitchToken = false } = {}) {
  beforeEach(() => {
    if (resetTwitchToken) {
      invalidateTwitchAppAccessToken();
    }

    suppressExpectedErrors();
    vi.spyOn(httpClient, "get").mockRejectedValue(new Error("unexpected GET"));
    vi.spyOn(httpClient, "post").mockRejectedValue(
      new Error("unexpected POST"),
    );
  });

  return httpClient;
}

export function useContactEmailMock() {
  beforeEach(() => {
    suppressExpectedErrors();
    vi.spyOn(contactEmail, "sendContactEmail").mockRejectedValue(
      new Error("unexpected contact email"),
    );
  });

  return contactEmail;
}
