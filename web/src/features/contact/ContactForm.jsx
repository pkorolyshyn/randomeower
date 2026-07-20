"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCat } from "@fortawesome/free-solid-svg-icons";
import { PrimaryButton } from "@/shared/components/ui";
import ContactBackgroundPattern from "./ContactBackgroundPattern";
import { sendContactMessage } from "./contact.api";

const EMPTY_FORM = Object.freeze({ name: "", email: "", message: "" });
const EMPTY_TOUCHED = Object.freeze({
  name: false,
  email: false,
  message: false,
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getFieldLabel(name) {
  if (name === "name") {
    return "Name";
  }

  if (name === "email") {
    return "Email";
  }

  return "Message";
}

function validateField(name, value) {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return `${getFieldLabel(name)} is required.`;
  }

  if (name === "email" && !isValidEmail(trimmedValue)) {
    return "Please enter a valid email address.";
  }

  return "";
}

function validateForm(formData) {
  const errors = {
    name: validateField("name", formData.name),
    email: validateField("email", formData.email),
    message: validateField("message", formData.message),
  };

  return Object.fromEntries(
    Object.entries(errors).filter(([, error]) => Boolean(error)),
  );
}

function ContactUsDescription() {
  return (
    <div className="order-first flex flex-1 flex-col items-center justify-center text-center md:order-last md:items-start md:text-left">
      <div className="relative">
        <h1 className="text-5xl font-bold leading-[0.98] tracking-tight text-white md:text-6xl xl:text-7xl">
          <span className="block">Contact</span>

          <span className="mt-4 flex items-center justify-center md:justify-start">
            <span className="mr-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white shadow-2xl md:h-16 md:w-16 xl:h-20 xl:w-20">
              <FontAwesomeIcon icon={faCat} className="text-4xl xl:text-5xl" />
            </span>

            <span>Us</span>
          </span>
        </h1>

        <div
          className="mt-7 h-px w-full max-w-[420px] bg-gradient-to-r from-orange-300 via-orange-400 to-transparent"
          aria-hidden="true"
        />

        <p className="mt-7 max-w-md text-sm font-medium leading-7 text-white/75 md:text-base">
          Got a purrfect question? Whether you&apos;re curious about our random
          generators or just want to say hello, feel free to reach out.
          We&apos;ll get back to you faster than a cat spotting an open box!
        </p>
      </div>
    </div>
  );
}

function ContactField({
  id,
  label,
  name,
  type = "text",
  value,
  error,
  touched,
  autoComplete,
  rows,
  onChange,
  onBlur,
}) {
  const hasError = Boolean(error && touched);

  const inputClassName =
    "w-full rounded-2xl border bg-white/[0.06] px-4 py-3 text-base font-semibold text-white shadow-inner outline-none transition placeholder:text-white/25 hover:border-white/20 hover:bg-white/[0.08] focus:border-orange-300/80 focus:bg-white/[0.09] focus:ring-4 focus:ring-orange-300/15";

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-white">
        * {label}
      </label>

      {rows ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`${inputClassName} min-h-32 resize-none lg:min-h-36 ${
            hasError ? "border-red-400/70" : "border-white/10"
          }`}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          className={`${inputClassName} ${
            hasError ? "border-red-400/70" : "border-white/10"
          }`}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
        />
      )}

      <div className="mt-2 min-h-[20px]">
        {hasError ? (
          <p id={`${id}-error`} className="text-sm font-semibold text-red-300">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default function ContactForm() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState(EMPTY_FORM);
  const [touchedFields, setTouchedFields] = useState(EMPTY_TOUCHED);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (touchedFields[name] || formErrors[name]) {
      setFormErrors((current) => ({
        ...current,
        [name]: validateField(name, value),
      }));
    }
  };

  const handleInputBlur = (event) => {
    const { name, value } = event.target;

    setTouchedFields((current) => ({
      ...current,
      [name]: true,
    }));

    setFormErrors((current) => ({
      ...current,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const errors = validateForm(formData);

    setTouchedFields({
      name: true,
      email: true,
      message: true,
    });

    setFormErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    try {
      await sendContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });

      setFormData(EMPTY_FORM);
      setFormErrors(EMPTY_FORM);
      setTouchedFields(EMPTY_TOUCHED);
      setShowPopup(true);
    } catch {
      setSubmitError(
        "Your message could not be sent. Please try again in a moment.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!showPopup) {
      return undefined;
    }

    const timer = window.setTimeout(() => setShowPopup(false), 2200);

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowPopup(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showPopup]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      <div className="absolute inset-0 opacity-80" aria-hidden="true">
        <ContactBackgroundPattern />
      </div>

      <div
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-orange-300/10 blur-3xl"
        aria-hidden="true"
      />

      <section className="relative z-10 flex min-h-screen items-center px-4 py-10 md:px-8 lg:px-32 xl:px-52">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 rounded-[32px] border border-white/10 bg-white/[0.035] p-5 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-md md:grid-cols-[1.08fr_0.92fr] md:items-center md:gap-8 md:p-7 lg:gap-12 lg:p-10">
          <div className="order-last rounded-[28px] border border-white/10 bg-black/35 p-5 shadow-2xl md:order-first md:p-6 lg:p-7">
            <form className="space-y-1" onSubmit={handleSubmit} noValidate>
              <ContactField
                id="contact-name"
                label="Your Name"
                name="name"
                value={formData.name}
                error={formErrors.name}
                touched={touchedFields.name}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                autoComplete="name"
              />

              <ContactField
                id="contact-email"
                label="Your Email"
                name="email"
                type="email"
                value={formData.email}
                error={formErrors.email}
                touched={touchedFields.email}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                autoComplete="email"
              />

              <ContactField
                id="contact-message"
                label="Message"
                name="message"
                value={formData.message}
                error={formErrors.message}
                touched={touchedFields.message}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                rows={4}
              />

              {submitError ? (
                <p
                  className="rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-center text-sm font-semibold text-red-200"
                  role="alert"
                >
                  {submitError}
                </p>
              ) : null}

              <div className="flex justify-center pt-3">
                <PrimaryButton type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "SENDING..." : "Share Your Feedback"}
                </PrimaryButton>
              </div>
            </form>
          </div>

          <ContactUsDescription />
        </div>
      </section>

      {showPopup ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-6 backdrop-blur-sm"
          onClick={() => setShowPopup(false)}
          role="status"
          aria-live="polite"
        >
          <div
            className="max-w-md rounded-[28px] border border-white/10 bg-white px-6 py-6 text-center text-black shadow-[0_24px_80px_rgba(0,0,0,0.35)] md:px-10 md:py-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-orange-500">
              <FontAwesomeIcon icon={faCat} className="fa-bounce text-2xl" />
            </div>

            <p className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thank you for sharing your pawsome feedback!
            </p>
          </div>
        </div>
      ) : null}
    </main>
  );
}
