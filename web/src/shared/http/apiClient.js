const API_BASE_URL =
  process.env.NEXT_PUBLIC_RANDOMEOWER_API_URL ||
  "https://randomewer-backend.vercel.app/api";
const API_TIMEOUT_MS = 15_000;

export function apiUrl(path) {
  return `${API_BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

export class ApiRequestError extends Error {
  constructor(service, path, status, code) {
    super(`${service} request failed: ${path} (${status})`);
    this.name = "ApiRequestError";
    this.service = service;
    this.path = path;
    this.status = status;
    this.code = code;
  }
}

async function getApiErrorCode(response) {
  try {
    const body = await response.clone().json();
    return typeof body?.code === "string" ? body.code : undefined;
  } catch {
    return undefined;
  }
}

export async function requestApi(path, options, service = "API") {
  const requestOptions = options || {};
  const response = await fetch(apiUrl(path), {
    ...requestOptions,
    signal: requestOptions.signal || AbortSignal.timeout(API_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new ApiRequestError(
      service,
      path,
      response.status,
      await getApiErrorCode(response),
    );
  }

  return response;
}

export async function requestApiJson(path, options, service = "API") {
  const response = await requestApi(path, options, service);
  return response.json();
}

export function createJsonRequest(body, options = {}) {
  return {
    method: "POST",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    body: JSON.stringify(body),
  };
}

export function isNoResultsError(error) {
  return error instanceof ApiRequestError && error.code === "NO_RESULTS";
}
