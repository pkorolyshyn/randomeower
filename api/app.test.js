import { describe, expect, it } from "vitest";
import { api } from "./tests/apiTestHarness";

describe("application error contract", () => {
  it("returns a JSON 404 for unknown routes", async () => {
    const response = await api.get("/api/nope");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: "Route not found",
      code: "NOT_FOUND",
    });
  });

  it("rejects malformed JSON bodies", async () => {
    const response = await api
      .post("/api/getWebsite")
      .set("Content-Type", "application/json")
      .send("{not json");

    expect(response.status).toBe(400);
    expect(response.body.code).toBe("INVALID_JSON");
  });
});
