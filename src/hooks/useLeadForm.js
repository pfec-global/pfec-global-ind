import { useEffect, useId, useState } from "react";
import {
  INDIA_CODE,
  cleanIndianMobile,
  indianMobileError,
  leadFields,
  leadSelects,
  prepareLeadForm,
} from "@/lib/leadForm";

// Answers, checks and sending of the Zoho lead form, shared by its two looks:
// src/components/AdmissionForm.js and src/components/branch/ConsultationForm.js. Fields are in src/lib/leadForm.js.
//
// Every field is required. A field shows its error once the visitor has left it, or after pressing Submit,
// and the error goes away as soon as it is corrected. The mobile number is Indian only: +91 and 10 digits.

const { name: NAME, email: EMAIL } = leadFields;
export const PHONE = "phone"; // the 10 digits; sent as the Zoho mobile field with +91 in front
export const AGREE = "agree"; // privacy checkbox; not sent

// In the order the fields are shown (= the Zoho form's order), so Submit goes to the first wrong one
const fieldOrder = [NAME, EMAIL, PHONE, ...Object.values(leadSelects).map(({ name }) => name), AGREE];

function errorFor(key, value) {
  switch (key) {
    case NAME:
      if (!value.trim()) return "Please enter the full name";
      if (value.trim().length < 2) return "Name is too short";
      if (!/^[\p{L} .'-]+$/u.test(value.trim())) return "Name can only contain letters";
      return "";
    case EMAIL:
      if (!value.trim()) return "Please enter your email";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? "" : "Please enter a valid email address";
    case PHONE:
      return indianMobileError(value);
    case AGREE:
      return value ? "" : "Please accept the Privacy Policy to continue";
    default: // dropdowns
      return value ? "" : "Please select an option";
  }
}

export default function useLeadForm() {
  const uid = useId();
  const idOf = (key) => `${uid}-${key}`;

  const [values, setValues] = useState(() => ({
    ...Object.fromEntries(fieldOrder.map((key) => [key, ""])),
    [AGREE]: true,
  }));
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState("");
  const [sending, setSending] = useState(false);

  // Coming back with the browser's Back button after sending can show the page as it was left ("Sending...")
  useEffect(() => {
    const reset = () => setSending(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  // The error to show for a field: "" until the visitor has left it or pressed Submit
  const errorOf = (key) => (submitted || touched[key] ? errorFor(key, values[key]) : "");

  const setValue = (key, value) => setValues((prev) => ({ ...prev, [key]: value }));

  // Props for a field: <input {...bind(key)} />. Gives it its id, value, handlers and the accessibility links
  // to its error. The mobile number keeps only its 10 digits, even when pasted with +91 or a leading 0.
  const bind = (key) => ({
    id: idOf(key),
    value: values[key],
    onChange: (e) => setValue(key, key === PHONE ? cleanIndianMobile(e.target.value) : e.target.value),
    onBlur: () => setTouched((prev) => ({ ...prev, [key]: true })),
    "aria-invalid": Boolean(errorOf(key)),
    "aria-describedby": errorOf(key) ? `${idOf(key)}-error` : undefined,
  });

  // Props for the privacy checkbox
  const bindCheckbox = (key) => ({
    id: idOf(key),
    type: "checkbox",
    checked: values[key],
    onChange: (e) => {
      setValue(key, e.target.checked);
      setTouched((prev) => ({ ...prev, [key]: true }));
    },
    "aria-invalid": Boolean(errorOf(key)),
    "aria-describedby": errorOf(key) ? `${idOf(key)}-error` : undefined,
  });

  // The form's onSubmit (with noValidate on the form). Not prevented when everything is valid: the browser
  // then posts the form to Zoho. Otherwise shows every error and moves to the first wrong field.
  const onSubmit = (e) => {
    setSubmitted(true);
    const firstError = fieldOrder.find((key) => errorFor(key, values[key]));
    if (sending || firstError) {
      e.preventDefault();
      if (firstError) document.getElementById(idOf(firstError))?.focus();
      return;
    }

    if (!prepareLeadForm(e.currentTarget, { mobile: `${INDIA_CODE}${values[PHONE]}` })) {
      e.preventDefault();
      setSendError("Sorry, the form can't be sent right now. Please try again later.");
      return;
    }

    setSendError("");
    setSending(true);
  };

  // The mobile number as it is sent to Zoho, for the form's hidden mobile field
  const mobile = values[PHONE] ? `${INDIA_CODE}${values[PHONE]}` : "";

  return { idOf, values, mobile, errorOf, bind, bindCheckbox, onSubmit, sending, sendError };
}
