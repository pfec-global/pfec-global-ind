// The lead form of the site: "Lead Scoring Form - India Website" in Zoho Forms.
// Both forms that collect leads send their answers to it:
//   src/components/AdmissionForm.js           contact, service pages and the "Book a FREE Consultation" popup
//   src/components/branch/ConsultationForm.js branch pages
// The fields, their names and their options are all here, so a change in the Zoho form is made once, in this file.
//
// The names below (SingleLine, Dropdown1, ...) are the ones Zoho gave the fields in the form's HTML embed code.
// They must stay exactly as Zoho has them, and each option must be written exactly as in Zoho (same spelling,
// apostrophes and dashes), or Zoho saves the answer empty.

import { useSyncExternalStore } from "react";
import { builtInFlag } from "@/data/flags";

// Where the answers are posted: the form's "htmlRecords/submit" address, from Zoho Forms > Share > Embed > HTML.
// Set in .env (NEXT_PUBLIC_, because the form runs in the browser).
export const LEAD_FORM_URL = process.env.NEXT_PUBLIC_ZOHO_LEAD_FORM_URL;

// Page Zoho sends the visitor to after the form is sent. Empty -> this site's own thank-you page (/thank-you/).
const REDIRECT_URL = process.env.NEXT_PUBLIC_ZOHO_LEAD_FORM_REDIRECT_URL ?? "";
export const THANK_YOU_PATH = "/thank-you/";

// The thank-you page only opens right after the form was sent: just before sending, a mark is saved in this tab
// (sessionStorage), and the thank-you page takes it away when it opens. Opened any other way (typed address,
// bookmark, reload) it sends the visitor to the home page. The mark is valid for 30 minutes.
const SENT_KEY = "pfec-lead-sent";
const SENT_VALID_MS = 30 * 60 * 1000;

function markLeadSent() {
  try {
    sessionStorage.setItem(SENT_KEY, String(Date.now()));
  } catch {
    // Storage blocked (private mode on some browsers): the thank-you page then sends the visitor home
  }
}

// True once per sent form, on the thank-you page
export function takeLeadSent() {
  try {
    const sentAt = Number(sessionStorage.getItem(SENT_KEY));
    sessionStorage.removeItem(SENT_KEY);
    return sentAt > 0 && Date.now() - sentAt < SENT_VALID_MS;
  } catch {
    return false;
  }
}

// Text fields
export const leadFields = {
  name: "SingleLine", // the only field Zoho itself requires
  email: "Email",
  mobile: "SingleLine1", // sent with the country code in front, e.g. +919876543210
};

// Mobile numbers: Indian only. The form shows +91 in front; the visitor types the 10 digits, which start with 6-9.
export const INDIA_CODE = "+91";
export const INDIAN_MOBILE = /^[6-9]\d{9}$/;

// Keeps only the 10 digits of what was typed or pasted: "+91 98765-43210", "098765 43210" and "919876543210"
// all become "9876543210". Typing never gets past 10 digits.
export function cleanIndianMobile(raw) {
  let digits = raw.replace(/\D/g, "");
  if (raw.trim().startsWith("+91") || (digits.length === 12 && digits.startsWith("91"))) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits.slice(0, 10);
}

// Error message for a mobile number, or "" when it is a valid Indian mobile number
export function indianMobileError(digits) {
  if (!digits) return "Please enter your mobile number";
  if (digits.length !== 10) return "Mobile number must be 10 digits";
  if (!INDIAN_MOBILE.test(digits)) return "Enter a valid Indian mobile number (starts with 6, 7, 8 or 9)";
  return "";
}

// Dropdowns, in the order of the Zoho form.
// icon (optional): picture shown beside each option and the chosen one, by option.
// label: shown above the field (branch form) or as the empty choice (AdmissionForm); placeholder: empty choice
// of the branch form.
export const leadSelects = {
  office: {
    name: "Dropdown",
    label: "Your Nearest PFEC Office",
    placeholder: "Select an Office",
    options: ["Ahmedabad", "Kolkata", "Pune"],
  },
  studyYear: {
    name: "Dropdown8",
    label: "Preferred Study Year",
    placeholder: "Pick a Year",
    options: ["2027", "2028", "2029", "2030"],
  },
  destination: {
    name: "Dropdown1",
    label: "Preferred Destination",
    placeholder: "Select Country",
    options: ["Australia", "UK", "USA", "Canada", "Germany", "Europe", "Ireland", "Dubai", "Malaysia", "New Zealand"],
    // Round flag beside each country, from public/images/flags (src/data/flags.js): "New Zealand" -> new-zealand.png
    icon: (option) => builtInFlag(option.toLowerCase().replace(/\s+/g, "-")),
  },
  studyLevel: {
    name: "Dropdown2",
    label: "Preferred Study Level",
    placeholder: "Select Study Level",
    options: [
      "Undergraduate",
      "Postgraduate",
      "PhD",
      "Doctorate",
      "English",
      "School",
      "Vocational Studies",
      "Professional Year",
      "Diploma",
      "Foundation",
      "International Year 1",
    ],
  },
  testStatus: {
    name: "Dropdown3",
    label: "English Language Test Status",
    placeholder: "Select Test Status",
    options: [
      "I have the score available",
      "My exams are scheduled or waiting for result",
      "I have not appeared for any exams",
      "I am planning to reappear soon",
    ],
  },
  intake: {
    name: "Dropdown4",
    label: "Preferred Study Intake",
    placeholder: "Select an Intake",
    options: ["Not Yet Decided", "Q1 (Jan - Mar)", "Q2 (Apr - Jun)", "Q3 (Jul - Sep)", "Q4 (Oct - Dec)"],
  },
  funding: {
    name: "Dropdown5",
    label: "Education Funding",
    placeholder: "Pick your Fund Source",
    options: [
      "I have my own funds",
      "I am looking for Education Loans",
      "I am looking for Scholarships",
      "I don't have Source of funds",
      "My parents will fund my studies",
      "My siblings will fund my studies",
      "I don't have any fund",
    ],
  },
  qualification: {
    name: "Dropdown6",
    label: "Highest Completed Qualification",
    placeholder: "Your last completed degree",
    options: [
      "High School / 10th",
      "Higher Secondary / 12th",
      "Diploma",
      "Bachelor’s Degree",
      "Master’s Degree",
      "Doctorate (PhD)",
      "Professional Certification",
      "Other",
    ],
  },
};

// Attributes of the <form> tag that Zoho's embed code uses
export const leadFormProps = {
  action: LEAD_FORM_URL,
  method: "POST",
  acceptCharset: "UTF-8",
  encType: "multipart/form-data",
};

// Hidden fields of Zoho's embed code
const UTM_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const HIDDEN_FIELDS = ["zf_referrer_name", "zf_redirect_url", "zc_gad", ...UTM_FIELDS];

const readCookie = (name) => {
  const pair = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${name}=`));
  if (!pair) return "";
  try {
    return decodeURIComponent(pair.slice(name.length + 1));
  } catch {
    return "";
  }
};

// The values of the hidden tracking fields for this visit: { zf_referrer_name, zf_redirect_url, zc_gad, utm_* }.
// Browser only.
//   zf_referrer_name: the page the form is on, e.g. https://pfecglobal.in/contact-us/
//   zc_gad: empty
//   utm_*: from the page address when it has UTM tags; otherwise from the cookies saved by the Zoho UTM tracking script
//     (public/zoho-forms-utm-tracking.js), so a lead keeps its source even when the visitor arrived on another page.
//     Without UTM tags the Zoho script saves this site's own address as the source (e.g. "pfecglobal.in", medium
//     "referral"): that is not a real source, so the lead is then recorded as website / organic, with the page as
//     the campaign.
//   zf_redirect_url: the thank-you page (NEXT_PUBLIC_ZOHO_LEAD_FORM_REDIRECT_URL, or /thank-you/), with the same UTM
//     values in its address except utm_campaign (empty ones left out), e.g. /thank-you/?utm_source=facebook&utm_medium=cpc
export function leadTrackingValues() {
  const pageUrl = `${window.location.origin}${window.location.pathname}`;
  const params = new URLSearchParams(window.location.search);
  const savedSource = readCookie("utm_source");
  let utm;
  if (UTM_FIELDS.some((name) => params.get(name))) {
    utm = Object.fromEntries(UTM_FIELDS.map((name) => [name, params.get(name) ?? ""]));
  } else if (savedSource && savedSource !== window.location.host) {
    utm = Object.fromEntries(UTM_FIELDS.map((name) => [name, readCookie(name)]));
  } else {
    utm = { utm_source: "website", utm_medium: "organic", utm_campaign: pageUrl, utm_term: "", utm_content: "" };
  }
  const thankYou = new URL(REDIRECT_URL || THANK_YOU_PATH, window.location.origin);
  // utm_campaign is sent to Zoho with the lead, but left out of the thank-you page's address
  UTM_FIELDS.forEach((name) => name !== "utm_campaign" && utm[name] && thankYou.searchParams.set(name, utm[name]));
  return { zf_referrer_name: pageUrl, zf_redirect_url: thankYou.href, zc_gad: "", ...utm };
}

// The tracking values for LeadFormHiddenFields. useSyncExternalStore needs the same object back while nothing
// changed, so they are worked out again only when the page address or the cookies change.
let trackingCache = { key: null, values: null };
function trackingSnapshot() {
  const key = `${window.location.href}|${document.cookie}`;
  if (trackingCache.key !== key) trackingCache = { key, values: leadTrackingValues() };
  return trackingCache.values;
}
const noTracking = {};
const emptyTracking = () => noTracking;
const noSubscribe = () => () => {};

// The hidden fields of the form, filled in as soon as the form is on the page (so they can be seen in the browser's
// developer tools) and again just before sending (prepareLeadForm).
//   mobile: the full mobile number with its country code, or "" while it is not typed yet
export function LeadFormHiddenFields({ mobile = "" }) {
  // Empty on the server (the values need the page address and cookies), then the real values in the browser
  const tracking = useSyncExternalStore(noSubscribe, trackingSnapshot, emptyTracking);
  return (
    <>
      {HIDDEN_FIELDS.map((name) => (
        <input key={name} type="hidden" name={name} value={tracking[name] ?? ""} />
      ))}
      <input type="hidden" name={leadFields.mobile} value={mobile} />
    </>
  );
}

// The visitor's answers, kept in this tab (sessionStorage) for the thank-you page to show them:
// { name, email, mobile, answers: [{ label, value }] } - answers are the dropdowns, in the form's order.
// Nothing is kept once the tab is closed.
const DETAILS_KEY = "pfec-lead-details";

function saveLeadDetails(form, mobile) {
  const get = (name) => form.elements[name]?.value?.trim() ?? "";
  const details = {
    name: get(leadFields.name),
    email: get(leadFields.email),
    mobile,
    answers: Object.values(leadSelects)
      .map(({ name, label }) => ({ label, value: get(name) }))
      .filter((answer) => answer.value),
  };
  try {
    sessionStorage.setItem(DETAILS_KEY, JSON.stringify(details));
  } catch {
    // Storage blocked: the thank-you page then shows its general message
  }
}

// The answers saved by saveLeadDetails, or null (the page was opened without sending the form in this tab)
export function readLeadDetails() {
  try {
    return JSON.parse(sessionStorage.getItem(DETAILS_KEY)) ?? null;
  } catch {
    return null;
  }
}

// Call from the form's onSubmit once the answers are valid. Fills the hidden fields once more, with the latest
// values, and returns true if the form can be sent; false (and logs why) when the Zoho address is missing from .env.
//   mobile: the full mobile number with its country code
export function prepareLeadForm(form, { mobile }) {
  if (!LEAD_FORM_URL) {
    console.error("Lead form: NEXT_PUBLIC_ZOHO_LEAD_FORM_URL is not set in .env, so the form cannot be sent.");
    return false;
  }
  const set = (name, value) => {
    if (form.elements[name]) form.elements[name].value = value;
  };
  set(leadFields.mobile, mobile);
  Object.entries(leadTrackingValues()).forEach(([name, value]) => set(name, value));
  saveLeadDetails(form, mobile);
  markLeadSent();
  return true;
}
