import { getFromStrapi, toImage } from "@/lib/strapi";
import { getHomeSections } from "@/lib/homepage";
import { faqToMarkdown, prepareBlogMarkdown, stripMarkdown } from "@/lib/blogMarkdown";
import { prepareCustomCode } from "@/lib/customCode";

// Event details page content from Strapi. Takes two calls:
//   GET /api/events?filters[slug][$eq]=<slug>   -> the event's documentId
//   GET /api/events/<documentId>?populate=*      -> everything (description, FAQs, banner, SEO...)
// The events list only returns upcoming events, so for an event that has already started the first call
// finds nothing. The events picked for the home page are then searched for the slug as well.
// Returns the page, null if there is no event with this slug, or undefined if Strapi cannot be reached.
export async function getEventDetail(slug) {
  const found = await getFromStrapi(`events?filters[slug][$eq]=${encodeURIComponent(slug)}`, "events");
  if (!found) return undefined;

  let documentId = found.data?.[0]?.documentId;
  if (!documentId) {
    const home = await getHomeSections();
    documentId = home.events?.items?.find((item) => item.id === slug)?.documentId;
  }
  if (!documentId) return null;

  const response = await getFromStrapi(`events/${documentId}?populate=*`, "events");
  const event = response?.data;
  if (!event) return undefined;
  return toEventDetail(event);
}

// Event details pages: the slug of every upcoming event and of the events on the home page,
// or undefined if Strapi cannot be reached
export async function getEventSlugs() {
  const response = await getFromStrapi("events?fields[0]=slug&pagination[pageSize]=100", "events");
  if (!response) return undefined;
  const home = await getHomeSections();
  const slugs = [...(response.data ?? []).map((item) => item.slug), ...(home.events?.items ?? []).map((item) => item.id)];
  return [...new Set(slugs.filter(Boolean))];
}

const clean = (value) => (typeof value === "string" && value.trim() ? value.trim() : undefined);

// Event times are shown in Indian time, the same as the event cards (src/lib/homepage.js)
const TIME_ZONE = "Asia/Kolkata";
const format = (value, options) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return undefined;
  return new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, ...options }).format(date);
};

// The description can arrive as markdown (text) or as Strapi "blocks" (rich text). Blocks are turned into markdown.
const inline = (children = []) =>
  children
    .map((child) => {
      if (child.type === "link") return `[${inline(child.children)}](${child.url})`;
      let value = child.text ?? "";
      if (!value.trim()) return value;
      if (child.bold) value = `**${value}**`;
      if (child.italic) value = `*${value}*`;
      return value;
    })
    .join("");

function blocksToMarkdown(blocks) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "heading":
          return `${"#".repeat(Math.min(Math.max(block.level ?? 2, 2), 6))} ${inline(block.children)}`;
        case "list":
          return (block.children ?? [])
            .map((item, i) => `${block.format === "ordered" ? `${i + 1}.` : "-"} ${inline(item.children)}`)
            .join("\n");
        case "quote":
          return `> ${inline(block.children)}`;
        default:
          return inline(block.children);
      }
    })
    .filter((text) => text.trim())
    .join("\n\n");
}

const descriptionMarkdown = (description) =>
  Array.isArray(description) ? blocksToMarkdown(description) : prepareBlogMarkdown(description);

// HTML + CSS + JS written in the CMS, drawn as it is (see src/lib/customCode.js). Its CSS only reaches inside
// the element with this class, so it cannot change the rest of the page.
const CUSTOM_CODE_CLASS = "event-custom-code";
const CUSTOM_HERO_CLASS = "event-custom-hero";
// The "formCode" field: the registration form written in the CMS (HTML, CSS, JS), shown in the sidebar.
// Plain form fields get the site's look from FORM_CSS in src/components/EventDetail.js; the form's own CSS wins.
const FORM_CLASS = "event-form-code";
// Form code copied from a form builder (such as Zoho) puts each <label> and its field side by side in the <form>,
// with nothing around the pair. Each pair is wrapped in <div class="ef-field">, so the fields can be laid out two
// to a row (see FORM_CSS in src/components/EventDetail.js). A field without a label is left as it is.
const LABEL_AND_FIELD =
  /(<label\b[\s\S]*?<\/label>)(\s*)(<select\b[\s\S]*?<\/select>|<textarea\b[\s\S]*?<\/textarea>|<input\b[^>]*>)/gi;
const pairFields = (code) =>
  code.replace(LABEL_AND_FIELD, (_, label, space, field) => `<div class="ef-field">${label}${space}${field}</div>`);

// Where the form sits on the page: "Register" buttons and #register links scroll to it
export const EVENT_FORM_ID = "event-form";

// A ``` block of the description that holds a <style> or <script> tag is a piece of custom code (a designed
// section copied in), not code to show: it is drawn as HTML, with its CSS and JS working.
const CODE_FENCE = /```[\w-]*[ \t]*\n([\s\S]*?)```/g;
const isCustomCode = (code) => /<(style|script)\b/i.test(code);

// A link to "#register" in the custom code is the "Register" button, the same as "Register Now": it scrolls to the
// form of the page (formCode), or opens the registration form (registrationUrl), or the consultation popup when the
// event has neither or is over. registerLink is "#event-form", the form's address, or undefined.
function linkRegister(code, registerLink) {
  return code.replace(/<a\b([^>]*?)\shref=(["'])#register\2([^>]*)>/gi, (_, before, quote, after) => {
    if (!registerLink) return `<a${before} href="#contact" data-consultation${after}>`;
    if (registerLink.startsWith("#")) return `<a${before} href="${registerLink}"${after}>`;
    return `<a${before} href="${registerLink.replace(/"/g, "&quot;")}" target="_blank" rel="noopener noreferrer"${after}>`;
  });
}

const customCode = (code, scope, registerLink) => prepareCustomCode(linkRegister(code, registerLink), `.${scope}`);

// The description as a list of parts, in order: { markdown } for text and { code: { html, scripts } } for custom code
function descriptionParts(description, registerLink) {
  if (typeof description !== "string") return [{ markdown: descriptionMarkdown(description) }];
  const parts = [];
  let last = 0;
  for (const match of description.matchAll(CODE_FENCE)) {
    if (!isCustomCode(match[1])) continue;
    parts.push({ markdown: prepareBlogMarkdown(description.slice(last, match.index)) });
    parts.push({ code: customCode(match[1], CUSTOM_CODE_CLASS, registerLink) });
    last = match.index + match[0].length;
  }
  parts.push({ markdown: prepareBlogMarkdown(description.slice(last)) });
  return parts.filter((part) => part.code?.html || part.code?.scripts || part.markdown);
}

// Strapi event -> what the details page shows
function toEventDetail(event) {
  const online = event.eventType === "online";
  const registerLink = clean(event.registrationUrl);
  const isPast = new Date(event.endDateTime || event.startDateTime).getTime() < Date.now();
  const formCode = clean(event.formCode);
  // Where "Register" leads while the event is still to come: the form on the page first, then the form's address
  const registerTarget = isPast ? undefined : formCode ? `#${EVENT_FORM_ID}` : registerLink;
  const parts = descriptionParts(event.description, registerTarget);
  const description = parts
    .map((part) => part.markdown)
    .filter(Boolean)
    .join("\n\n");
  const faq = faqToMarkdown(event.faqs);
  const heroCode = clean(event.customCode);
  const start = event.startDateTime;
  const end = event.endDateTime;
  const startTime = format(start, { hour: "numeric", minute: "2-digit", hour12: true });
  const endTime = format(end, { hour: "numeric", minute: "2-digit", hour12: true });
  const sameDay = format(start, { dateStyle: "medium" }) === format(end, { dateStyle: "medium" });
  const address = clean(event.address);

  return {
    slug: event.slug,
    title: clean(event.title) ?? "Event",
    online,
    type: online ? "Online Event" : "In-person Event",
    shortDescription: clean(event.shortDescription) ?? stripMarkdown(description).slice(0, 200),
    // "Tuesday, 20 October 2026"
    date: format(start, { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
    // Date badge in the hero: "20" / "Oct" / "2026"
    day: format(start, { day: "numeric" }),
    month: format(start, { month: "short" }),
    year: format(start, { year: "numeric" }),
    // "1:00 pm - 3:00 pm", or the end date too when the event runs over several days
    time: startTime
      ? endTime
        ? `${startTime} - ${sameDay ? endTime : `${format(end, { day: "numeric", month: "short" })}, ${endTime}`}`
        : startTime
      : undefined,
    startsAt: start,
    endsAt: end,
    // Over once its end time (or its start time, when it has no end) has passed
    isPast,
    venue: clean(event.venueName),
    city: clean(event.city),
    address,
    // The map link from Strapi, or a Google Maps search for the address
    mapUrl:
      clean(event.mapUrl) ??
      (address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}` : undefined),
    onlineLink: online ? clean(event.onlineLink) : undefined,
    // The registration form. Without one, "Register Now" opens the consultation popup instead.
    registerLink,
    image: toImage(event.bannerImage, clean(event.title) ?? ""),
    // The courses (Strapi "study areas") linked to the event, for "Popular Courses": { name, icon }
    courses: (event.studyAreas ?? [])
      .filter((area) => clean(area?.name))
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .map((area) => ({ name: area.name.trim(), icon: toImage(area.icon, "") })),
    countries: (event.countries ?? []).filter((country) => clean(country.name)).map((country) => ({
      name: country.name.trim(),
      href: country.slug ? `/${country.slug}` : undefined,
    })),
    // The description (markdown), followed by the FAQs as the last section - drawn as an accordion by BlogContent
    content: [description, faq].filter(Boolean).join("\n\n"),
    // The same, in order, with the custom code pieces of the description between the text
    parts: [...parts, ...(faq ? [{ markdown: faq }] : [])],
    // The "customCode" field: a banner designed in the CMS, shown instead of the usual hero
    customHero: heroCode ? customCode(heroCode, CUSTOM_HERO_CLASS, registerTarget) : undefined,
    // The "formCode" field: the registration form from the CMS, shown above the "Event Details" card
    form: formCode ? prepareCustomCode(pairFields(formCode), `.${FORM_CLASS}`) : undefined,
    customCodeClass: CUSTOM_CODE_CLASS,
    customHeroClass: CUSTOM_HERO_CLASS,
    formClass: FORM_CLASS,
    seo: event.seo ?? undefined,
  };
}
