import { getFromStrapi, toImage } from "@/lib/strapi";
import { toLeaderCards } from "@/lib/leadershipPage";
import { toAwardCards } from "@/lib/awardPage";
import { prepareCustomCode, withFastMainImage } from "@/lib/customCode";

// Home page content from Strapi (GET /api/homepage), reshaped into the props of the home page sections.
// Every value is optional: a section, heading or list that is missing or empty comes back as undefined,
// and the component then shows its built-in content instead.

// Country pages live at the root of the site: /study-in-australia.
// Strapi sends the slug as "study-in-australia"; older entries may only have "australia".
export const countryHref = (slug) => `/${slug.startsWith("study-in-") ? slug : `study-in-${slug}`}`;

// The most study areas the home page shows in "Explore Popular courses"
const HOME_STUDY_AREAS = 10;

const text = (value) => (typeof value === "string" && value.trim() ? value.trim() : undefined);
// An empty list counts as "not sent", so the built-in list is used
const list = (items, map) => (Array.isArray(items) && items.length > 0 ? items.map(map) : undefined);

// Strapi slug of a service -> the page it links to. A service that is not listed links to the services page.
const serviceHrefs = {
  "university-admission-assistance": "/admission-support",
  "scholarship-guidance": "/scholarships",
  "student-visa-assistance": "/visa-services",
  "health-insurance-assistance": "/health-insurance",
  "student-accommodation-assistance": "/student-accommodations",
};

// One service card. Its small picture is the service's icon, or its cardImage when no icon is uploaded.
// Also used by the home page service cards (src/components/Services.js).
export const serviceCard = (service) => ({
  title: service.name.trim(),
  href: serviceHrefs[service.slug] ?? "/service-archive-page",
  icon: toImage(service.icon) ?? toImage(service.cardImage),
});

// One testimonial card. Also used by the contact page (src/lib/contactPage.js).
export const testimonialCard = (item, i) => ({
  id: item.id ?? i,
  text: item.message ?? "",
  name: item.studentName,
  course: item.course ?? "",
  university: item.university ?? "",
  photo: toImage(item.image, item.studentName)?.src,
});

// "2026-11-24T10:00:00.000Z" -> "24 Nov" (Indian time)
const eventDate = (value) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return undefined;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(date);
};

// "2026-11-24T10:00:00.000Z" -> "2026" (Indian time)
const eventYear = (value) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return undefined;
  return new Intl.DateTimeFormat("en-GB", { year: "numeric", timeZone: "Asia/Kolkata" }).format(date);
};

// One event card. Also used by the events page (src/lib/events.js).
export const eventCard = (event) => ({
  id: event.slug,
  documentId: event.documentId,
  date: eventDate(event.startDateTime) ?? "",
  year: eventYear(event.startDateTime) ?? "",
  startsAt: event.startDateTime ?? "",
  location: [event.venueName, event.city].filter(Boolean).join(", "),
  type: event.eventType === "online" ? "Online Event" : "In-person Event",
  title: event.title,
  description: event.shortDescription ?? "",
  image: toImage(event.bannerImage, event.title),
  // Registration form link from Strapi (registrationUrl). When it is empty, "Register Now" goes to the contact form instead.
  registerLink: text(event.registrationUrl),
});

// One function per Strapi section (__component: "sections.<name>")
const mappers = {
  // What the hero shows, in this order:
  // 1. eventBanner: when this field has code (HTML, CSS, JS), it is shown as it is, whatever heroType says
  // 2. heroType "customCode": the code of the customCode field, shown as it is
  // 3. heroType "slider" (or nothing), or an empty customCode: the slides -> { slides, autoplay, autoplaySpeed }
  // 1 and 2 -> { customCode: { html, scripts } }
  hero: (section) => {
    const code =
      text(section.eventBanner) ?? (section.heroType === "customCode" ? text(section.customCode) : undefined);
    // Its CSS is limited to the hero (.hero-custom-code, the box drawn by src/components/HeroCustomCode.js)
    // isEventBanner: the home page makes the banner open the next event's page when clicked (src/app/page.js)
    if (code) return { customCode: prepareCustomCode(code, ".hero-custom-code"), isEventBanner: Boolean(text(section.eventBanner)) };

    // Every slide of the slider. Each part of a slide is optional: a slide is only dropped when it has nothing to show.
    const slides = (section.slides ?? [])
      .map((slide) => ({
        id: slide.id,
        heading: text(slide.heading),
        subheading: text(slide.subheading),
        link: text(slide.link),
        desktopImage: toImage(slide.desktopImage, text(slide.heading)),
        mobileImage: toImage(slide.mobileImage, text(slide.heading)),
        buttons: (slide.buttons ?? [])
          .filter((button) => text(button.label))
          .map((button) => ({
            label: button.label.trim(),
            href: text(button.url) ?? "#",
            newTab: Boolean(button.openNewTab),
            style: button.style === "secondary" ? "secondary" : "primary",
          })),
      }))
      .filter((slide) => slide.heading || slide.subheading || slide.desktopImage || slide.mobileImage || slide.buttons.length);
    return {
      slides: slides.length > 0 ? slides : undefined,
      autoplay: section.autoplay !== false,
      // seconds per slide
      autoplaySpeed: section.autoplaySpeed > 0 ? section.autoplaySpeed : 5,
    };
  },

  countries: (section) => ({
    heading: text(section.heading),
    subheading: text(section.subheading),
    items: list(section.countries, (country) => ({
      name: country.name.trim(),
      href: countryHref(country.slug),
      image: toImage(country.cardImage, `Study in ${country.name}`),
    })),
  }),

  events: (section) => ({
    heading: text(section.heading),
    subheading: text(section.subheading),
    items: list(section.events, eventCard),
  }),

  services: (section) => ({
    heading: text(section.heading),
    subheading: text(section.subheading),
    items: list(section.services, serviceCard),
  }),

  // "Explore Popular courses": at most HOME_STUDY_AREAS study areas, sorted by their "order" field.
  // icon is null when Strapi has no icon for the area - the button then shows its name only.
  // Course pages are turned off for now (see src/app/_courses/page.js): the buttons link nowhere.
  // When they come back, each button opens the course's page (/courses/<slug>/) again.
  "study-areas": (section) => ({
    heading: text(section.heading),
    items: list(
      (Array.isArray(section.studyAreas) ? section.studyAreas : [])
        .filter((area) => text(area?.name))
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .slice(0, HOME_STUDY_AREAS),
      (area) => ({
        name: area.name.trim(),
        // href: area.slug ? `/courses/${area.slug.trim()}` : "#",
        icon: toImage(area.icon),
      }),
    ),
  }),

  testimonials: (section) => ({
    heading: text(section.heading),
    subheading: text(section.subheading),
    items: list(section.testimonials, testimonialCard),
  }),

  // Frequently Asked Questions: the heading and the questions. A question without an answer is left out.
  faq: (section) => ({
    title: text(section.heading),
    faqs: list(
      (section.items ?? []).filter((item) => text(item?.question) && text(item?.answer)),
      (item) => ({ question: item.question.trim(), answer: item.answer.trim() }),
    ),
  }),

  partnerships: (section) => ({
    heading: text(section.heading),
    subheading: text(section.subheading),
    items: list(
      [...(section.partnerships ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).filter((item) => item.image?.url),
      (item) => ({ name: item.image.alternativeText || "Partner logo", src: toImage(item.image).src }),
    ),
  }),

  // Leader cards, as on the leadership page
  leadership: (section) => ({
    heading: text(section.heading),
    subheading: text(section.subheading),
    leaders: toLeaderCards(section.leaders),
  }),

  // Award pictures, as on the awards page; "limit" (when set) is the most that are shown
  awards: (section) => {
    const awards = toAwardCards(section.awards);
    return {
      heading: text(section.heading),
      subheading: text(section.subheading),
      awards: section.limit > 0 ? awards?.slice(0, section.limit) : awards,
    };
  },
};

// The "seo" block of the home page (meta title, description...), or undefined if Strapi did not send one
export async function getHomeSeo() {
  const response = await getFromStrapi("homepage", "homepage");
  return (response?.data ?? response)?.seo ?? undefined;
}

// Returns { hero, countries, events, services, "study-areas", testimonials, partnerships, faq, leadership, awards },
// each the first section of that kind, plus all: { <kind>: [every section of that kind, in Strapi order] }
// for a kind the page uses more than once (the home page has two partnerships sections).
// A section that Strapi did not send (or the whole object, if Strapi is down) is simply missing.
export async function getHomeSections() {
  const response = await getFromStrapi("homepage", "homepage");
  const page = response?.data ?? response ?? {};
  // The sections are the list on the page whose entries carry a __component name
  const sections = Object.values(page).find((value) => Array.isArray(value) && value.some((item) => item?.__component)) ?? [];

  const result = { all: {} };
  for (const section of sections) {
    const name = section.__component?.replace("sections.", "");
    if (!mappers[name]) continue;
    const data = mappers[name](section);
    result.all[name] = [...(result.all[name] ?? []), data];
    if (!result[name]) result[name] = data;
  }
  // The hero banner's main picture: space kept, served smaller and downloaded first (see withFastMainImage)
  if (result.hero?.customCode) {
    result.hero = { ...result.hero, customCode: await withFastMainImage(result.hero.customCode) };
  }
  return result;
}
