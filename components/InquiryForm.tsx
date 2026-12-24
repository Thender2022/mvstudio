"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const services = [
  "New website",
  "Website redesign",
  "Business systems & integrations",
  "E-commerce development",
  "Ongoing digital support",
  "Not sure yet",
];

const budgets = [
  "$500–$800",
  "$900–$1,200",
  "$1,200–$1,500",
  "$1,500–$3,000",
  "$3,000+",
  "Not sure yet",
];

const inputClass =
  "w-full rounded-quiet border border-espresso/15 bg-bone px-4 py-3 text-[0.9rem] text-espresso outline-none transition-colors duration-300 placeholder:text-stone/65 focus:border-gold focus:ring-1 focus:ring-gold";

const labelClass =
  "mb-2 block text-[0.8rem] font-medium text-espresso";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function InquiryForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Unable to submit inquiry");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-quiet border border-espresso/10 bg-bone-soft p-6 md:p-9">
      {/* Form introduction */}
      <div
        aria-hidden="true"
        className="mb-5 h-0.5 w-9 bg-gold"
      />

      <h2 className="mb-4 text-[clamp(2rem,3vw,2.75rem)] font-medium leading-tight">
        Tell us about your project.
      </h2>

      <p className="mb-7 max-w-[48ch] text-[0.95rem] leading-relaxed text-stone">
        Share a few details about your business and what
        you&apos;re looking to accomplish.
      </p>

      {/* Inquiry form */}
      <form
        onSubmit={handleSubmit}
        aria-busy={status === "submitting"}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        {/* Full name */}
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name *
          </label>

          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            maxLength={100}
            className={inputClass}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className={labelClass}>
            Email address *
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@business.com"
            required
            maxLength={254}
            className={inputClass}
          />
        </div>

        {/* Business name */}
        <div className="sm:col-span-2">
          <label htmlFor="business" className={labelClass}>
            Business name *
          </label>

          <input
            id="business"
            name="business"
            type="text"
            autoComplete="organization"
            placeholder="Your business or organization"
            required
            maxLength={150}
            className={inputClass}
          />
        </div>

        {/* Existing website */}
        <div className="sm:col-span-2">
          <label htmlFor="website" className={labelClass}>
            Current website (optional)
          </label>

          <input
            id="website"
            name="website"
            type="url"
            autoComplete="url"
            placeholder="https://yourwebsite.com"
            maxLength={500}
            className={inputClass}
          />
        </div>

        {/* Service selection */}
        <div className="sm:col-span-2">
          <label htmlFor="service" className={labelClass}>
            What can we help you with?
          </label>

          <select
            id="service"
            name="service"
            defaultValue=""
            className={inputClass}
          >
            <option value="">Select a service</option>

            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* Estimated budget */}
        <div className="sm:col-span-2">
          <label htmlFor="budget" className={labelClass}>
            Estimated project budget (optional)
          </label>

          <select
            id="budget"
            name="budget"
            defaultValue=""
            className={inputClass}
          >
            <option value="">Select a budget range</option>

            {budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>

        {/* Business goals */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Tell us about your business and goals *
          </label>

          <textarea
            id="message"
            name="message"
            rows={5}
            required
            maxLength={3000}
            placeholder="What does your business do? What are you looking to improve or accomplish?"
            className={`${inputClass} min-h-30 resize-y`}
          />
        </div>

        {/* Hidden spam prevention field */}
        <div
          className="hidden"
          aria-hidden="true"
        >
          <label htmlFor="companyFax">
            Company fax
          </label>

          <input
            id="companyFax"
            name="companyFax"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Submission area */}
        <div className="border-t border-espresso/10 pt-5 sm:col-span-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="group inline-flex w-full items-center justify-center gap-3 rounded-quiet bg-gold px-6 py-4 text-[0.9rem] font-medium tracking-[0.02em] text-espresso transition-all duration-300 ease-quiet hover:bg-espresso hover:text-bone disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting"
              ? "Sending your inquiry..."
              : "Request a Consultation"}

            {status !== "submitting" && (
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            )}
          </button>

          <p className="mt-3 text-center text-[0.75rem] leading-relaxed text-stone">
            Complimentary consultation. No obligation.
            We&apos;ll contact you to arrange a suitable time.
          </p>

          {/* Successful submission */}
          {status === "success" && (
            <div
              role="status"
              className="mt-5 border border-[#62745A]/30 bg-[#62745A]/10 p-4 text-[0.9rem] leading-relaxed text-[#40543A]"
            >
              <p className="mb-1 font-medium">
                Thank you for reaching out.
              </p>

              <p>
                Your inquiry has been submitted. We&apos;ll be
                in touch to arrange your consultation.
              </p>
            </div>
          )}

          {/* Submission error */}
          {status === "error" && (
            <div
              role="alert"
              className="mt-5 border border-red-900/20 bg-red-900/5 p-4 text-[0.9rem] leading-relaxed text-red-900"
            >
              We couldn&apos;t submit your inquiry. Please try
              again or contact us directly at{" "}
              <a
                href="mailto:hello@milav.studio"
                className="underline"
              >
                hello@milav.studio
              </a>
              .
            </div>
          )}
        </div>
      </form>
    </div>
  );
}