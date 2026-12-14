// Where an event card leads: the event's registration page (registrationUrl in Strapi) when it has one,
// otherwise the event's details page (/events/<slug>/).
export function eventHref(event) {
  return event.registerLink || (event.id ? `/events/${event.id}/` : "/events/");
}

// A registration page is on another site: a plain <a> (not next/link) goes there.
export const isExternal = (href) => /^https?:\/\//i.test(href);
