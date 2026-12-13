"use client";

import HeroCustomCode from "@/components/HeroCustomCode";
import { INDIA_CODE, cleanIndianMobile, leadFields, prepareLeadForm } from "@/lib/leadForm";

// The registration form of an event page, written in the CMS (the event's "formCode"), drawn by HeroCustomCode.
// When it is the Zoho lead form (it has Zoho's hidden "zf_redirect_url" field), sending it works like the site's
// other lead forms (src/lib/leadForm.js): the hidden UTM, referrer and redirect fields are filled in, the mobile
// number gets +91 in front, and the details are kept for the thank-you page. Other forms are sent as they are.
export default function EventForm({ html, scripts, className }) {
  const onSubmit = (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.elements.zf_redirect_url) return;
    const field = form.elements[leadFields.mobile];
    const digits = field ? cleanIndianMobile(field.value) : "";
    prepareLeadForm(form, { mobile: digits ? `${INDIA_CODE}${digits}` : field?.value ?? "" });
  };

  return (
    // onSubmitCapture: runs before the form is sent, whatever code inside the form does with the event
    <div onSubmitCapture={onSubmit}>
      <HeroCustomCode html={html} scripts={scripts} className={className} label="Registration form" />
    </div>
  );
}
