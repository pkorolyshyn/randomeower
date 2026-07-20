import { createRequire } from "node:module";
import { describe, expect, it, vi } from "vitest";

const nativeRequire = createRequire(import.meta.url);
const {
  buildContactMailOptions,
  createContactEmailSender,
} = nativeRequire("./contactEmail");

const CONTACT = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "I love the generators.",
};

const CONFIGURATION = {
  host: "smtp.zoho.eu",
  port: 465,
  secure: true,
  user: "contact@randomeower.com",
  password: "smtp-password",
  recipient: "contact@randomeower.com",
  timeoutMs: 10_000,
};

describe("contact email service", () => {
  it("builds a replyable plain-text message", () => {
    expect(buildContactMailOptions(CONTACT, CONFIGURATION)).toEqual({
      from: {
        name: "Randomeower contact form",
        address: "contact@randomeower.com",
      },
      to: "contact@randomeower.com",
      replyTo: "ada@example.com",
      subject: "New Contact Form Submission",
      text:
        "Name: Ada Lovelace\nEmail: ada@example.com\nMessage: I love the generators.",
    });
  });

  it("uses Zoho SMTP and reuses the transporter", async () => {
    const sendMail = vi.fn().mockResolvedValue({ messageId: "message-id" });
    const createTransport = vi.fn(() => ({ sendMail }));
    const sendContactEmail = createContactEmailSender({
      getConfiguration: () => CONFIGURATION,
      createTransport,
    });

    await sendContactEmail(CONTACT);
    await sendContactEmail(CONTACT);

    expect(createTransport).toHaveBeenCalledTimes(1);
    expect(createTransport).toHaveBeenCalledWith({
      host: "smtp.zoho.eu",
      port: 465,
      secure: true,
      auth: {
        user: "contact@randomeower.com",
        pass: "smtp-password",
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
    });
    expect(sendMail).toHaveBeenCalledTimes(2);
  });

  it("maps SMTP failures to the public API error contract", async () => {
    const sendMail = vi.fn().mockRejectedValue({
      code: "EAUTH",
      command: "AUTH PLAIN",
      responseCode: 535,
    });
    const sendContactEmail = createContactEmailSender({
      getConfiguration: () => CONFIGURATION,
      createTransport: () => ({ sendMail }),
    });
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await expect(sendContactEmail(CONTACT)).rejects.toMatchObject({
      status: 502,
      code: "EMAIL_DELIVERY_FAILED",
      message: "The contact message could not be delivered",
    });
    expect(consoleError).toHaveBeenCalledWith(
      "Contact email delivery failed",
      {
        code: "EAUTH",
        command: "AUTH PLAIN",
        responseCode: 535,
      },
    );
  });
});
