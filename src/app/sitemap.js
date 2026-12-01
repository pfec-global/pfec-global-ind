import { connection } from "next/server";
import { getSitePages } from "@/lib/sitePages";

// /sitemap.xml - every page of the site, built fresh on each request so new content shows up by itself.
// The list of pages comes from src/lib/sitePages.js (also used by the /sitemap/ page for visitors).
// The full address of each page starts with NEXT_PUBLIC_SITE_URL from .env (e.g. https://pfecglobal.in).

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

// How important a page is, and how often it changes (hints for search engines)
function hints(url) {
  if (url === "/") return { changeFrequency: "daily", priority: 1 };
  if (/^\/(blog|events)(\/|$)/.test(url)) return { changeFrequency: "weekly", priority: 0.7 };
  if (/^\/(privacy-policy|terms-of-use|sitemap)$/.test(url)) return { changeFrequency: "yearly", priority: 0.3 };
  if (/^\/(category|author)\//.test(url)) return { changeFrequency: "weekly", priority: 0.5 };
  return { changeFrequency: "monthly", priority: 0.8 };
}

export default async function sitemap() {
  // Build the list on every request, never once at build time, so it always matches the CMS
  await connection();

  const groups = await getSitePages();
  const urls = groups.flatMap((group) => group.pages.map((page) => page.href));

  const now = new Date();
  return [...new Set(urls)].sort().map((url) => ({
    // Every address ends in "/" (trailingSlash in next.config.mjs), so search engines get the final address, not a redirect.
    // encodeURI: an address with a space or another special character is written the way browsers send it
    url: `${SITE_URL}${url === "/" ? "/" : `${encodeURI(url)}/`}`,
    lastModified: now,
    ...hints(url),
  }));
}
