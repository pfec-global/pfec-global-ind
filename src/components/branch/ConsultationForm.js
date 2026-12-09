"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  LeadFormHiddenFields,
  leadFields,
  leadFormProps,
  leadSelects,
  prepareLeadForm,
} from "@/lib/leadForm";

// "Book a Free Consultation" form of the branch pages. It sends the answers to the Zoho Forms lead form:
// fields, options and the Zoho address are in src/lib/leadForm.js (shared with AdmissionForm).
// On submit the browser posts the form to Zoho, which shows its thank-you page (or the redirect page set in .env).

const countryCodes = ["+91", "+94", "+62", "+977", "+880", "+971", "+1", "+44", "+61"];

const labelClass = "mb-2 block text-xs font-semibold text-neutral-900 xl:text-[length:calc(0.85*var(--bu))]";
const fieldClass =
  "h-11 w-full rounded-lg border border-[#cfd3ee] bg-white px-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-brand focus:ring-2 focus:ring-brand/15 xl:h-[calc(2.95*var(--bu))] xl:text-[length:calc(0.95*var(--bu))]";

const chevron = (
  <svg
    viewBox="0 0 24 24"
    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-700"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

function Select({ field, className = "" }) {
  const id = useId();
  const { name, label, placeholder, options } = leadSelects[field];
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        {/* The grey placeholder turns dark once a real option is picked */}
        <select
          id={id}
          name={name}
          required
          defaultValue=""
          className={`${fieldClass} cursor-pointer appearance-none truncate pr-9 invalid:text-neutral-400`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} className="text-neutral-900">
              {option}
            </option>
          ))}
        </select>
        {chevron}
      </div>
    </div>
  );
}

export default function ConsultationForm() {
  const id = useId();
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  // Country code and number have no name (only the Zoho fields are sent): they are read from here
  const countryCode = useRef(null);
  const phone = useRef(null);

  // Coming back with the browser's Back button after sending can show the page as it was left ("Sending...")
  useEffect(() => {
    const reset = () => setSending(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  // The browser has already checked that every field is filled (required). Not prevented: the browser then
  // posts the form to Zoho, with the mobile number sent as one field, country code in front.
  const onSubmit = (event) => {
    const form = event.currentTarget;
    const mobile = `${countryCode.current.value}${phone.current.value.replace(/\D/g, "")}`;
    if (sending || !prepareLeadForm(form, { mobile })) {
      event.preventDefault();
      if (!sending) setFailed(true);
      return;
    }
    setSending(true);
  };

  return (
    <form
      {...leadFormProps}
      onSubmit={onSubmit}
      className="rounded-2xl bg-white p-5 shadow-[0_10px_40px_rgba(0,0,0,0.25)] sm:p-7 xl:rounded-[calc(1.25*var(--bu))] xl:p-[calc(1.75*var(--bu))]"
    >
      <LeadFormHiddenFields />

      <h2 className="text-lg font-bold text-accent sm:text-xl xl:text-[length:calc(1.35*var(--bu))]">
        Book a Free Consultation with PFEC Global
      </h2>

      <div className="mt-5 grid gap-x-[calc(1.75*var(--bu))] gap-y-4 sm:grid-cols-2 xl:mt-[calc(1.5*var(--bu))] xl:gap-y-[calc(1.1*var(--bu))]">
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-name`} className={labelClass}>
            Student Name
          </label>
          <input
            id={`${id}-name`}
            name={leadFields.name}
            required
            maxLength={255}
            autoComplete="name"
            placeholder="Enter Student’s Name"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email
          </label>
          <input
            id={`${id}-email`}
            name={leadFields.email}
            type="email"
            required
            maxLength={255}
            autoComplete="email"
            placeholder="you@email.com"
            className={fieldClass}
          />
        </div>

        <div className="flex gap-3 sm:col-span-2">
          <div className="w-[calc(6.5*var(--bu))] shrink-0 xl:w-[calc(8.4*var(--bu))]">
            <label htmlFor={`${id}-code`} className={labelClass}>
              Country Code
            </label>
            <div className="relative">
              <select
                id={`${id}-code`}
                ref={countryCode}
                defaultValue="+91"
                className={`${fieldClass} cursor-pointer appearance-none pr-9`}
              >
                {countryCodes.map((code) => (
                  <option key={code}>{code}</option>
                ))}
              </select>
              {chevron}
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <label htmlFor={`${id}-phone`} className={labelClass}>
              Phone Number
            </label>
            <input
              id={`${id}-phone`}
              ref={phone}
              type="tel"
              required
              pattern="[0-9 ]{7,15}"
              title="Mobile number: 7 to 15 digits"
              autoComplete="tel-national"
              placeholder="98xxx xxxxx"
              className={fieldClass}
            />
          </div>
        </div>

        {/* Same order as the Zoho form */}
        <Select field="office" />
        <Select field="studyYear" />
        <Select field="destination" />
        <Select field="studyLevel" />
        <Select field="testStatus" />
        <Select field="intake" />
        <Select field="funding" />
        <Select field="qualification" />
        <div>
          <label htmlFor={`${id}-score`} className={labelClass}>
            Latest Education Score
          </label>
          <input
            id={`${id}-score`}
            name={leadFields.score}
            required
            maxLength={255}
            placeholder="e.g. 75% or 8.2 CGPA"
            className={fieldClass}
          />
        </div>
        <Select field="budget" />
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-3 text-xs text-neutral-700 xl:text-[length:calc(0.8*var(--bu))]">
        <input
          type="checkbox"
          required
          className="h-5 w-5 shrink-0 cursor-pointer rounded accent-accent"
        />
        <span>
          I agree to the{" "}
          <a href="/privacy-policy/" target="_blank" className="text-brand underline">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a href="/terms-of-use/" target="_blank" className="text-brand underline">
            Terms of Use
          </a>
        </span>
      </label>

      {failed && (
        <p className="mt-4 text-center text-xs text-red-500">
          Sorry, the form can&apos;t be sent right now. Please try again later.
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-5 h-12 w-full cursor-pointer rounded-full bg-accent font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-70 xl:h-[calc(3.5*var(--bu))] xl:text-[length:calc(1.05*var(--bu))]"
      >
        {sending ? "Sending..." : "Book Appointment"}
      </button>
    </form>
  );
}
