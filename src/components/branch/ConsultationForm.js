"use client";

import { LeadFormHiddenFields, leadFields, leadFormProps, leadSelects } from "@/lib/leadForm";
import useLeadForm, { AGREE, PHONE } from "@/hooks/useLeadForm";
import { ErrorText, IndiaPrefix, LeadSelect } from "@/components/LeadFormParts";

// "Book a Free Consultation" form of the branch pages. It sends the answers to the Zoho Forms lead form:
// fields and options are in src/lib/leadForm.js, the checks and sending in src/hooks/useLeadForm.js
// (shared with AdmissionForm). On submit the browser posts the form to Zoho.

const { name: NAME, email: EMAIL, score: SCORE } = leadFields;

const labelClass = "mb-1.5 block text-xs font-semibold text-neutral-900 xl:text-[length:calc(0.85*var(--bu))]";
const sizeClass = "h-10 text-[16px] sm:h-11 sm:text-sm xl:h-[calc(2.95*var(--bu))] xl:text-[length:calc(0.95*var(--bu))]";
const okBorder = "border-[#cfd3ee] hover:border-[#aab0dc]";
const badBorder = "border-red-500 bg-red-50/40";
const fieldClass = (error) =>
  `${sizeClass} w-full rounded-lg border bg-white px-3.5 text-neutral-900 outline-none transition duration-200 placeholder:text-neutral-400 focus:ring-4 ${
    error ? `${badBorder} focus:border-red-500 focus:ring-red-500/15` : `${okBorder} focus:border-brand focus:ring-brand/15`
  }`;

// Label, the field itself (children) and its error underneath
function Field({ id, label, error, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label} <span className="text-accent">*</span>
      </label>
      {children}
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

export default function ConsultationForm() {
  const { idOf, errorOf, bind, bindCheckbox, onSubmit, sending, sendError } = useLeadForm();

  const textField = (key, label, props, className) => (
    <Field id={idOf(key)} label={label} error={errorOf(key)} className={className}>
      <input name={key} {...bind(key)} maxLength={255} className={fieldClass(errorOf(key))} {...props} />
    </Field>
  );

  const selectField = ({ name, label, placeholder, options, icon }) => (
    <Field key={name} id={idOf(name)} label={label} error={errorOf(name)}>
      <LeadSelect
        name={name}
        field={bind(name)}
        placeholder={placeholder}
        options={options}
        iconFor={icon}
        className={fieldClass(errorOf(name))}
        optionClassName="text-sm xl:text-[length:calc(0.95*var(--bu))]"
        tone="brand"
      />
    </Field>
  );

  const phoneError = errorOf(PHONE);

  return (
    <form
      {...leadFormProps}
      onSubmit={onSubmit}
      noValidate
      className="w-full min-w-0 rounded-2xl bg-white p-4 shadow-[0_10px_40px_rgba(0,0,0,0.25)] sm:p-7 xl:rounded-[calc(1.25*var(--bu))] xl:p-[calc(1.75*var(--bu))]"
    >
      <LeadFormHiddenFields />

      <h2 className="text-lg font-bold text-accent sm:text-xl xl:text-[length:calc(1.35*var(--bu))]">
        Book a Free Consultation with PFEC Global
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-x-[calc(1.75*var(--bu))] gap-y-3 sm:mt-5 sm:grid-cols-2 sm:gap-y-4 xl:mt-[calc(1.5*var(--bu))] xl:gap-y-[calc(1.1*var(--bu))]">
        {textField(NAME, "Student Name", { placeholder: "Enter Student’s Name", autoComplete: "name" }, "sm:col-span-2")}
        {textField(EMAIL, "Email", { type: "email", placeholder: "you@email.com", autoComplete: "email" })}

        <Field id={idOf(PHONE)} label="Mobile Number" error={phoneError}>
          {/* +91 and the number look like one field. The number has no name: it goes to Zoho through the
              hidden mobile field, with +91 in front. */}
          <div
            className={`${sizeClass} flex overflow-hidden rounded-lg border bg-white transition duration-200 focus-within:ring-4 ${
              phoneError
                ? `${badBorder} focus-within:ring-red-500/15`
                : `${okBorder} focus-within:border-brand focus-within:ring-brand/15`
            }`}
          >
            <IndiaPrefix />
            <input
              type="tel"
              {...bind(PHONE)}
              placeholder="98765 43210"
              inputMode="numeric"
              autoComplete="tel-national"
              className="min-w-0 flex-1 bg-transparent px-3 tracking-wide text-neutral-900 outline-none placeholder:tracking-normal placeholder:text-neutral-400"
            />
          </div>
        </Field>

        {/* Same order as the Zoho form: the score comes just before the budget */}
        {Object.values(leadSelects).slice(0, -1).map(selectField)}
        {textField(SCORE, "Latest Education Score", { placeholder: "e.g. 75% or 8.2 CGPA" })}
        {selectField(leadSelects.budget)}
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-3 text-xs text-neutral-700 xl:text-[length:calc(0.8*var(--bu))]">
        {/* No name: only the Zoho fields are sent */}
        <input {...bindCheckbox(AGREE)} className="h-5 w-5 shrink-0 cursor-pointer rounded accent-accent" />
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
      <ErrorText id={`${idOf(AGREE)}-error`}>{errorOf(AGREE)}</ErrorText>

      {sendError && (
        <p role="alert" className="mt-4 text-center text-xs text-red-600">
          {sendError}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-5 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent font-bold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 disabled:cursor-wait disabled:opacity-70 xl:h-[calc(3.5*var(--bu))] xl:text-[length:calc(1.05*var(--bu))]"
      >
        {sending && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
        )}
        {sending ? "Sending..." : "Book Appointment"}
      </button>
    </form>
  );
}
