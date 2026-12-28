"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/lib/validation";

type SubmitState = "idle" | "submitting" | "success" | "error";

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  useEffect(() => {
    const requestedService = searchParams.get("service");
    if (!requestedService) return;
    const match = services.find((item) => item.slug === requestedService);
    if (match) {
      setValues((prev) =>
        prev.service ? prev : { ...prev, service: match.title }
      );
    }
  }, [searchParams]);

  const handleChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitState === "error" || submitState === "success") {
      setSubmitState("idle");
      setFeedbackMessage("");
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState("error");
      setFeedbackMessage(
        "Please review the highlighted fields before submitting."
      );
      return;
    }

    setErrors({});
    setSubmitState("submitting");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.errors && typeof data.errors === "object") {
          setErrors(data.errors as ContactFormErrors);
        }
        setSubmitState("error");
        setFeedbackMessage(
          data?.message ||
            "We could not submit your inquiry right now. Please try again shortly."
        );
        return;
      }

      setSubmitState("success");
      setFeedbackMessage(
        data?.message ||
          "Thank you. Your inquiry has been validated in demo mode (no email was sent yet—connect an email provider in src/app/api/contact/route.ts)."
      );
      setValues(initialValues);
    } catch {
      setSubmitState("error");
      setFeedbackMessage(
        "Network error while submitting your request. Please check your connection and try again."
      );
    }
  };

  const inputBase =
    "mt-2 block w-full rounded-lg border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-accent focus:outline-none";

  const fieldClass = (field: keyof ContactFormValues) =>
    `${inputBase} ${
      errors[field]
        ? "border-red-600 dark:border-red-400"
        : "border-line hover:border-line-strong"
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
      aria-label="Project inquiry form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-ink"
          >
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your full name"
            className={fieldClass("name")}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 text-xs text-red-700 dark:text-red-400"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-ink"
          >
            Work email <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@company.com"
            className={fieldClass("email")}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 text-xs text-red-700 dark:text-red-400"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-ink"
          >
            Phone <span className="text-xs font-normal text-ink-faint">(Optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            placeholder="+00 000 000 0000"
            className={fieldClass("phone")}
          />
          {errors.phone && (
            <p
              id="contact-phone-error"
              className="mt-1.5 text-xs text-red-700 dark:text-red-400"
            >
              {errors.phone}
            </p>
          )}
        </div>

        {/* Company */}
        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-ink"
          >
            Company / organization <span className="text-accent">*</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            value={values.company}
            onChange={(e) => handleChange("company", e.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={
              errors.company ? "contact-company-error" : undefined
            }
            placeholder="Company name"
            className={fieldClass("company")}
          />
          {errors.company && (
            <p
              id="contact-company-error"
              className="mt-1.5 text-xs text-red-700 dark:text-red-400"
            >
              {errors.company}
            </p>
          )}
        </div>

        {/* Service needed */}
        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium text-ink"
          >
            Service needed <span className="text-accent">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={values.service}
            onChange={(e) => handleChange("service", e.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={
              errors.service ? "contact-service-error" : undefined
            }
            className={fieldClass("service")}
          >
            <option value="">Select a service…</option>
            <optgroup label="Software Solutions">
              {services
                .filter((item) => item.category === "software")
                .map((item) => (
                  <option key={item.slug} value={item.title}>
                    {item.title}
                  </option>
                ))}
            </optgroup>
            <optgroup label="IT Solutions">
              {services
                .filter((item) => item.category === "it")
                .map((item) => (
                  <option key={item.slug} value={item.title}>
                    {item.title}
                  </option>
                ))}
            </optgroup>
            <option value="Combined Software & IT Engagement">
              Combined Software &amp; IT Engagement
            </option>
          </select>
          {errors.service && (
            <p
              id="contact-service-error"
              className="mt-1.5 text-xs text-red-700 dark:text-red-400"
            >
              {errors.service}
            </p>
          )}
        </div>

        {/* Budget range */}
        <div>
          <label
            htmlFor="contact-budget"
            className="block text-sm font-medium text-ink"
          >
            Budget range <span className="text-accent">*</span>
          </label>
          <select
            id="contact-budget"
            name="budget"
            required
            value={values.budget}
            onChange={(e) => handleChange("budget", e.target.value)}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={
              errors.budget ? "contact-budget-error" : undefined
            }
            className={fieldClass("budget")}
          >
            <option value="">Select a range…</option>
            {siteConfig.budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errors.budget && (
            <p
              id="contact-budget-error"
              className="mt-1.5 text-xs text-red-700 dark:text-red-400"
            >
              {errors.budget}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-ink"
        >
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : "contact-message-hint"
          }
          placeholder="Briefly describe the problem you want to solve, your current setup, or your target timeline."
          className={fieldClass("message")}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="mt-1.5 text-xs text-red-700 dark:text-red-400"
          >
            {errors.message}
          </p>
        ) : (
          <p id="contact-message-hint" className="mt-1.5 text-xs text-ink-faint">
            Do not include sensitive passwords or confidential credentials here.
          </p>
        )}
      </div>

      {/* Status Alert */}
      {submitState === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex items-start gap-3 rounded-xl border border-accent/40 bg-accent-soft p-4 text-sm text-ink"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-accent"
            aria-hidden="true"
          />
          <p>{feedbackMessage}</p>
        </div>
      )}

      {submitState === "error" && feedbackMessage && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-red-600/30 bg-red-50 p-4 text-sm text-red-900 dark:border-red-400/30 dark:bg-red-950/40 dark:text-red-200"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400"
            aria-hidden="true"
          />
          <p>{feedbackMessage}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-faint">
          Demo endpoint ready — connect SMTP or Resend before going live.
        </p>
        <button
          type="submit"
          disabled={submitState === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-navy-contrast transition-colors hover:bg-accent hover:text-accent-contrast disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitState === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send inquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
