"use client";

import { LeadFormHiddenFields, leadFields, leadFormProps, leadSelects } from "@/lib/leadForm";
import useLeadForm, { AGREE, PHONE } from "@/hooks/useLeadForm";
import { ErrorText, IndiaPrefix, LeadSelect } from "@/components/LeadFormParts";

// Registration form of the contact and service pages and of the "Book a FREE Consultation" popup.
// It sends the answers to the Zoho Forms lead form: fields and options are in src/lib/leadForm.js, the checks
// and sending in src/hooks/useLeadForm.js (shared with the branch pages' ConsultationForm).
// Two columns when the form is at least 24rem wide (container query: contact page, popup, sidebars), one on phones.
// Text is 16px on phones: smaller makes iPhones zoom into the field when it is tapped.

const { name: NAME, email: EMAIL, score: SCORE } = leadFields;

const baseField =
  "h-10 w-full rounded-lg border bg-white px-3 text-[16px] text-ink sm:text-[14px] outline-none transition duration-200 placeholder:text-neutral-400";
const okBorder = "border-neutral-300 hover:border-neutral-400";
const badBorder = "border-red-500 bg-red-50/40";
const fieldClass = (error) =>
  `${baseField} focus:ring-4 ${
    error ? `${badBorder} focus:border-red-500 focus:ring-red-500/15` : `${okBorder} focus:border-accent focus:ring-accent/15`
  }`;

// Label, the field itself (children) and its error underneath
function Field({ id, label, error, className = "", children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-[12.5px] font-semibold text-ink">
        {label} <span className="text-accent">*</span>
      </label>
      {children}
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

export default function AdmissionForm() {
  const { idOf, errorOf, bind, bindCheckbox, onSubmit, sending, sendError } = useLeadForm();

  const textField = (key, label, props, className) => (
    <Field id={idOf(key)} label={label} error={errorOf(key)} className={className}>
      <input name={key} {...bind(key)} maxLength={255} className={fieldClass(errorOf(key))} {...props} />
    </Field>
  );

  const selectField = ({ name, label, options, icon }) => (
    <Field key={name} id={idOf(name)} label={label} error={errorOf(name)}>
      <LeadSelect
        name={name}
        field={bind(name)}
        placeholder="Select an option"
        options={options}
        iconFor={icon}
        className={fieldClass(errorOf(name))}
      />
    </Field>
  );

  const phoneError = errorOf(PHONE);

  return (
    <div className="@container w-full min-w-0 rounded-2xl bg-white p-4 shadow-[0_3px_18px_rgba(0,0,0,0.12)] sm:p-5 md:p-6">
      <h2 className="text-balance text-center font-jakarta text-[17px] font-semibold text-ink md:text-[18px]">
        Register with Us to Take the Next Step
      </h2>
      <p className="mb-4 mt-1 text-balance text-center text-[12.5px] text-neutral-500">
        Fill in your details and our counsellor will get in touch.
      </p>

      <form {...leadFormProps} onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-x-4 gap-y-3 @sm:grid-cols-2">
        <LeadFormHiddenFields />

        {textField(NAME, "Full Name", { placeholder: "Enter your full name", autoComplete: "name" }, "@sm:col-span-2")}
        {textField(EMAIL, "Email", { type: "email", placeholder: "you@example.com", autoComplete: "email" })}

        <Field id={idOf(PHONE)} label="Mobile Number" error={phoneError}>
          {/* +91 and the number look like one field. The number has no name: it goes to Zoho through the
              hidden mobile field, with +91 in front. */}
          <div
            className={`flex h-10 overflow-hidden rounded-lg border bg-white transition duration-200 focus-within:ring-4 ${
              phoneError
                ? `${badBorder} focus-within:ring-red-500/15`
                : `${okBorder} focus-within:border-accent focus-within:ring-accent/15`
            }`}
          >
            <IndiaPrefix className="text-[14px]" />
            <input
              type="tel"
              {...bind(PHONE)}
              placeholder="98765 43210"
              inputMode="numeric"
              autoComplete="tel-national"
              className="min-w-0 flex-1 bg-transparent px-3 text-[16px] tracking-wide sm:text-[14px] text-ink outline-none placeholder:tracking-normal placeholder:text-neutral-400"
            />
          </div>
        </Field>

        {/* Same order as the Zoho form: the score comes just before the budget */}
        {Object.values(leadSelects).slice(0, -1).map(selectField)}
        {textField(SCORE, "Latest Education Score", { placeholder: "e.g. 75% or 8.2 CGPA" })}
        {selectField(leadSelects.budget)}

        <div className="@sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 pt-1">
            {/* No name: only the Zoho fields are sent */}
            <input {...bindCheckbox(AGREE)} className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-accent" />
            <span className="font-jakarta text-[12px] leading-[1.5] text-neutral-600">
              I agree to PFEC&apos;s{" "}
              <a href="/privacy-policy/" target="_blank" className="font-medium text-accent underline">
                Privacy Policy
              </a>{" "}
              and consent to receive marketing and transactional updates via RCS, SMS, WhatsApp, and Email.
            </span>
          </label>
          <ErrorText id={`${idOf(AGREE)}-error`}>{errorOf(AGREE)}</ErrorText>
        </div>

        {sendError && (
          <p role="alert" className="text-center text-[13px] text-red-600 @sm:col-span-2">
            {sendError}
          </p>
        )}

        <div className="flex justify-center pt-1 @sm:col-span-2">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex min-w-[160px] cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-8 py-2.5 font-jakarta text-[16px] font-bold text-white shadow-[0_6px_16px_rgba(233,75,60,0.3)] transition hover:-translate-y-0.5 hover:bg-[#d93f2d] focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 disabled:translate-y-0 disabled:cursor-wait disabled:opacity-75"
          >
            {sending && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            )}
            {sending ? "Sending..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
