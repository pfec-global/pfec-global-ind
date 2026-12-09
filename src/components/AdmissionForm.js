"use client";

import { useEffect, useState } from "react";
import {
  LeadFormHiddenFields,
  leadFields,
  leadFormProps,
  leadSelects,
  prepareLeadForm,
} from "@/lib/leadForm";

// Registration form of the contact and service pages and of the "Book a FREE Consultation" popup.
// It sends the answers to the Zoho Forms lead form: fields, options and the Zoho address are in src/lib/leadForm.js.
// On submit the browser posts the form to Zoho, which shows its thank-you page (or the redirect page set in .env).

const { name: NAME, email: EMAIL, score: SCORE } = leadFields;
const selects = Object.values(leadSelects);

const emptyForm = {
  [NAME]: "",
  [EMAIL]: "",
  phone: "", // sent as the Zoho mobile field, with +91 in front
  [SCORE]: "",
  ...Object.fromEntries(selects.map(({ name }) => [name, ""])),
  agree: true,
};

export default function AdmissionForm() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  // Coming back with the browser's Back button after sending can show the page as it was left ("Sending...")
  useEffect(() => {
    const reset = () => setSending(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handlePhoneChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      phone: e.target.value.replace(/\D/g, "").slice(0, 15),
    }));

    setErrors((prev) => ({ ...prev, phone: "" }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData[NAME].trim())
      newErrors[NAME] = "Full name is required";

    if (!formData[EMAIL].trim()) {
      newErrors[EMAIL] = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData[EMAIL])) {
      newErrors[EMAIL] = "Please enter a valid email";
    }

    if (!formData.phone.trim())
      newErrors.phone = "Mobile number is required";
    else if (formData.phone.length < 7)
      newErrors.phone = "Please enter a valid mobile number";

    selects.forEach(({ name }) => {
      if (!formData[name]) newErrors[name] = "Please select an option";
    });

    if (!formData[SCORE].trim())
      newErrors[SCORE] = "Latest education score is required";

    if (!formData.agree)
      newErrors.agree = "Please accept the privacy policy";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Not prevented when everything is valid: the browser then posts the form to Zoho
  const handleSubmit = (e) => {
    if (sending || !validate()) {
      e.preventDefault();
      return;
    }

    if (!prepareLeadForm(e.currentTarget, { mobile: `+91${formData.phone}` })) {
      e.preventDefault();
      setErrors({ form: "Sorry, the form can't be sent right now. Please try again later." });
      return;
    }

    setSending(true);
  };

  const inputClass = (name) =>
    `h-10 w-full rounded-xl border bg-white px-3 text-[14px] outline-none placeholder:text-[#222] ${
      errors[name] ? "border-red-500" : "border-[#ef4d39]"
    }`;

  const selectField = ({ name, label, options }) => (
    <div key={name}>
      <select
        name={name}
        value={formData[name]}
        onChange={handleChange}
        aria-label={label}
        className={`${inputClass(name)} h-11 appearance-none`}
      >
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {errors[name] && (
        <p className="mt-1 text-xs text-red-500">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_3px_18px_rgba(0,0,0,0.12)] md:p-5">
      <h2 className="mb-5 text-center font-jakarta text-[16px] font-medium text-[#111] md:text-[17px]">
        Register with Us to Take the Next Step
      </h2>

      <form {...leadFormProps} onSubmit={handleSubmit} noValidate className="space-y-3">
        <LeadFormHiddenFields />

        <div>
          <input
            name={NAME}
            value={formData[NAME]}
            onChange={handleChange}
            placeholder="Full Name"
            autoComplete="name"
            maxLength={255}
            className={inputClass(NAME)}
          />
          {errors[NAME] && <p className="text-xs text-red-500">{errors[NAME]}</p>}
        </div>

        <div>
          <input
            type="email"
            name={EMAIL}
            value={formData[EMAIL]}
            onChange={handleChange}
            placeholder="Email"
            autoComplete="email"
            maxLength={255}
            className={inputClass(EMAIL)}
          />
          {errors[EMAIL] && <p className="text-xs text-red-500">{errors[EMAIL]}</p>}
        </div>

        <div>
          <div className="flex gap-2">
            <input
              value="+91"
              readOnly
              aria-label="Country code"
              className="h-10 w-[64px] rounded-xl border border-[#ef4d39] text-center"
            />
            {/* No name: the number goes to Zoho through the hidden mobile field, with +91 in front */}
            <input
              type="tel"
              value={formData.phone}
              onChange={handlePhoneChange}
              placeholder="Mobile Number"
              aria-label="Mobile Number"
              inputMode="numeric"
              autoComplete="tel-national"
              className={inputClass("phone")}
            />
          </div>
          {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
        </div>

        {/* Same order as the Zoho form: the score comes just before the budget */}
        {selects.slice(0, -1).map(selectField)}

        <div>
          <input
            name={SCORE}
            value={formData[SCORE]}
            onChange={handleChange}
            placeholder="Latest Education Score (e.g. 75% or 8.2 CGPA)"
            maxLength={255}
            className={inputClass(SCORE)}
          />
          {errors[SCORE] && <p className="text-xs text-red-500">{errors[SCORE]}</p>}
        </div>

        {selectField(leadSelects.budget)}

        <div className="flex items-start gap-3 pt-2">
          {/* No name: only the Zoho fields are sent */}
          <input
            type="checkbox"
            checked={formData.agree}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, agree: e.target.checked }));
              setErrors((prev) => ({ ...prev, agree: "" }));
            }}
            aria-label="I agree to the Privacy Policy"
            className="mt-1 h-4 w-4 accent-[#1976d2]"
          />

          <p className="font-jakarta text-[12px] leading-[1.45] text-[#ef4d39]">
            I agree to PFEC&apos;s{" "}
            <a href="/privacy-policy" className="underline">
              Privacy Policy
            </a>{" "}
            and consent to receive marketing and transactional updates via
            RCS, SMS, WhatsApp, and Email.
          </p>
        </div>

        {errors.agree && <p className="text-xs text-red-500">{errors.agree}</p>}
        {errors.form && <p className="text-center text-xs text-red-500">{errors.form}</p>}

        <div className="flex justify-center pt-2">
          <button
            type="submit"
            disabled={sending}
            className="rounded-full bg-[#ef4d39] px-7 py-2 font-jakarta text-[18px] font-bold text-white transition hover:bg-[#d93f2d] disabled:opacity-70"
          >
            {sending ? "Sending..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
