import { getFromStrapi } from "@/lib/strapi";
import { eventCard, getHomeSections } from "@/lib/homepage";
import { eventHref } from "@/lib/eventHref";

// Same-day events end up side by side: [{ date: "24 Nov", year: "2026", events }], earliest day first.
export function groupByDate(events) {
  const groups = new Map();
  for (const event of [...events].sort((a, b) => a.startsAt.localeCompare(b.startsAt))) {
    const key = `${event.date} ${event.year}`;
    if (!groups.has(key)) groups.set(key, { date: event.date, year: event.year, events: [] });
    groups.get(key).events.push(event);
  }
  return [...groups.values()];
}

// Strapi's events list (GET /api/events) leaves out the registration link (registrationUrl), and so does the home
// page; only a single event (GET /api/events/<documentId>) has it. So each event is looked up on its own to add it.
// If a lookup fails the event is still shown; its card then opens the details page.
export async function withRegisterLinks(items) {
  if (!items?.length) return items;
  return Promise.all(
    items.map(async (item) => {
      if (item.registerLink || !item.documentId) return item;
      const response = await getFromStrapi(`events/${item.documentId}`, "events");
      const registerLink = response?.data ? eventCard(response.data).registerLink : undefined;
      return registerLink ? { ...item, registerLink } : item;
    }),
  );
}

// All events from Strapi (GET /api/events), grouped by day.
// When that list is empty, the events picked for the home page are used, so the page matches the home page slider.
export async function getEventGroups() {
  const response = await getFromStrapi("events?populate=*&pagination[pageSize]=100", "events");
  const events = Array.isArray(response?.data) ? response.data : [];
  const items = await withRegisterLinks(events.length > 0 ? events.map(eventCard) : ((await getHomeSections()).events?.items ?? []));
  return groupByDate(items);
}

// "2026-11-24T05:30:00.000Z" -> "24 Nov 2026" and "11:00 AM" (Indian time)
const dayOf = (date) =>
  new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(date);
const timeOf = (date) =>
  new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(date);
const validDate = (value) => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
};

// "24 Nov 2026 | 11:00 AM - 1:00 PM" (the end time only when Strapi has one on the same day)
function dateLine(startsAt, endsAt) {
  const start = validDate(startsAt);
  if (!start) return "";
  const end = validDate(endsAt);
  const until = end && dayOf(end) === dayOf(start) ? ` - ${timeOf(end)}` : "";
  return `${dayOf(start)} | ${timeOf(start)}${until}`;
}

// The page of the next event to come (the soonest one starting after now), or the events page when nothing is
// coming up. Used by the home page's event banner (eventBanner in Strapi), which opens it when clicked.
export async function getNextEventHref(now) {
  const response = await getFromStrapi("events?fields[0]=slug&fields[1]=startDateTime&pagination[pageSize]=100", "events");
  const raw = Array.isArray(response?.data) ? response.data : [];
  const next = raw
    .filter((event) => event.slug && validDate(event.startDateTime) >= now)
    .sort((a, b) => a.startDateTime.localeCompare(b.startDateTime))[0];
  return next ? `/events/${next.slug}/` : "/events/";
}

// The next events for a slider (the Ahmedabad branch page): upcoming ones first, soonest first.
// When nothing is coming up, the most recent past events are shown instead, newest first.
// Same source as the events page: GET /api/events, or the events picked for the home page when that list is empty.
// Returns [{ id, title, date, venue, image, href }] - an empty list when Strapi has no events or cannot be reached.
// now is the current time; the caller reads it after connection(), so the list is built on every visit.
export async function getUpcomingEvents(now, limit = 10) {
  const response = await getFromStrapi("events?populate=*&pagination[pageSize]=100", "events");
  const raw = Array.isArray(response?.data) ? response.data : [];
  const items =
    raw.length > 0
      ? raw.map((event) => ({ ...eventCard(event), endsAt: event.endDateTime }))
      : ((await getHomeSections()).events?.items ?? []);

  const byStart = items.filter((item) => validDate(item.startsAt)).sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const upcoming = byStart.filter((item) => validDate(item.startsAt) >= now);
  const chosen = await withRegisterLinks((upcoming.length > 0 ? upcoming : byStart.reverse()).slice(0, limit));

  return chosen.map((item) => ({
    id: item.id ?? item.documentId ?? item.title,
    title: item.title,
    date: dateLine(item.startsAt, item.endsAt),
    venue: item.location || item.type,
    image: item.image ?? null,
    href: eventHref(item),
  }));
}
