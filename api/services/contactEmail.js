const nodemailer = require("nodemailer");
const { getContactEmailConfiguration } = require("../config/env");
const HttpError = require("../lib/httpError");

function buildContactMailOptions(contact, configuration) {
  return {
    from: {
      name: "Randomeower contact form",
      address: configuration.user,
    },
    to: configuration.recipient,
    replyTo: contact.email,
    subject: "New Contact Form Submission",
    text: `Name: ${contact.name}\nEmail: ${contact.email}\nMessage: ${contact.message}`,
  };
}

function createContactEmailSender({
  getConfiguration = getContactEmailConfiguration,
  createTransport = nodemailer.createTransport,
} = {}) {
  let transporter;

  return async function sendContactEmail(contact) {
    const configuration = getConfiguration();

    try {
      transporter ||= createTransport({
        host: configuration.host,
        port: configuration.port,
        secure: configuration.secure,
        auth: {
          user: configuration.user,
          pass: configuration.password,
        },
        connectionTimeout: configuration.timeoutMs,
        greetingTimeout: configuration.timeoutMs,
        socketTimeout: configuration.timeoutMs,
      });

      await transporter.sendMail(
        buildContactMailOptions(contact, configuration),
      );
    } catch (error) {
      console.error("Contact email delivery failed", {
        code: error?.code,
        command: error?.command,
        responseCode: error?.responseCode,
      });

      throw new HttpError(
        502,
        "EMAIL_DELIVERY_FAILED",
        "The contact message could not be delivered",
      );
    }
  };
}

module.exports = {
  buildContactMailOptions,
  createContactEmailSender,
  sendContactEmail: createContactEmailSender(),
};
