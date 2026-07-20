import { describe, expect, it } from "vitest";
import {
  api,
  HttpError,
  useContactEmailMock,
} from "../../tests/apiTestHarness";

const contactEmail = useContactEmailMock();

describe("contact email route", () => {
  it("POST /api/sendEmail delivers a validated contact message", async () => {
    contactEmail.sendContactEmail.mockResolvedValue(undefined);

    const response = await api.post("/api/sendEmail").send({
      name: "  Ada Lovelace  ",
      email: "  ada@example.com  ",
      message: "  I love the generators.  ",
    });

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: "Email sent successfully!" });
    expect(contactEmail.sendContactEmail).toHaveBeenCalledWith({
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "I love the generators.",
    });
  });

  it("rejects an invalid contact email address", async () => {
    const response = await api.post("/api/sendEmail").send({
      name: "Ada",
      email: "not-an-email",
      message: "Hello",
    });

    expect(response.status).toBe(400);
    expect(response.body.code).toBe("INVALID_REQUEST");
    expect(contactEmail.sendContactEmail).not.toHaveBeenCalled();
  });

  it("returns EMAIL_DELIVERY_FAILED when SMTP delivery fails", async () => {
    contactEmail.sendContactEmail.mockRejectedValue(
      new HttpError(
        502,
        "EMAIL_DELIVERY_FAILED",
        "The contact message could not be delivered",
      ),
    );

    const response = await api.post("/api/sendEmail").send({
      name: "Ada",
      email: "ada@example.com",
      message: "Hello",
    });

    expect(response.status).toBe(502);
    expect(response.body).toEqual({
      error: "The contact message could not be delivered",
      code: "EMAIL_DELIVERY_FAILED",
    });
  });
});
