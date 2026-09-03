import { describe, expect, it } from "vitest";
import { api, useHttpClientMock } from "../../tests/apiTestHarness";

const httpClient = useHttpClientMock();

// Temporarily disabled while Tripadvisor moves access to its new API.
describe.skip("random restaurant routes", () => {
  it("POST /api/findRandomRestaurant returns a location id", async () => {
    httpClient.get.mockResolvedValue({
      data: { data: [{ location_id: "321" }] },
    });

    const response = await api
      .post("/api/findRandomRestaurant")
      .send({ city: "Lisbon", country: "Portugal" });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ locationId: "321" });
  });

  it("GET /api/getRestaurantDetails/:locationId returns details", async () => {
    httpClient.get.mockResolvedValue({ data: { name: "Cafe" } });

    const response = await api.get("/api/getRestaurantDetails/11");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ name: "Cafe" });
  });

  it("GET /api/searchPhotos/:locationId returns photos", async () => {
    httpClient.get.mockResolvedValue({ data: { data: [{ id: 1 }] } });

    const response = await api.get("/api/searchPhotos/12");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: [{ id: 1 }] });
  });

  it("rejects invalid input with INVALID_REQUEST", async () => {
    const response = await api
      .post("/api/findRandomRestaurant")
      .send({ country: "Portugal" });

    expect(response.status).toBe(400);
    expect(response.body.code).toBe("INVALID_REQUEST");
    expect(httpClient.get).not.toHaveBeenCalled();
  });

  it("maps empty upstream results to NO_RESULTS", async () => {
    httpClient.get.mockResolvedValue({ data: { data: [] } });

    const response = await api
      .post("/api/findRandomRestaurant")
      .send({ city: "Nowhere", country: "Atlantis" });

    expect(response.status).toBe(400);
    expect(response.body.code).toBe("NO_RESULTS");
  });
});
