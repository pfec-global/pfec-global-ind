// Shared link-preview (Open Graph / Twitter card) settings: what WhatsApp, Facebook, LinkedIn, X, Slack, ...
// show when someone shares a link to the site.

// The site's public address, from .env (NEXT_PUBLIC_SITE_URL, e.g. https://pfecglobal.in). Link previews need
// full addresses, so on the live server it must be the real domain - with localhost the image will not show.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

// The picture shown for any page that has no image of its own (1200x630, the size every network expects).
// Replace public/images/og-image.jpg with another 1200x630 picture to change it everywhere.
export const DEFAULT_OG_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "PFEC Global - Study Abroad & Visa Consultants",
};

// Next.js merges metadata one level deep: a page that sets its own openGraph replaces these completely.
// So such a page spreads them first ({ ...siteOpenGraph, title, ... }) to keep the site name and the default picture.
// No title or description here: Next.js then takes them from each page's own title and description.
export const siteOpenGraph = {
  type: "website",
  siteName: "PFEC Global",
  locale: "en_IN",
  images: [DEFAULT_OG_IMAGE],
};
