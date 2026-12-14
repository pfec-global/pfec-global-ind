import { revalidateTag } from "next/cache";

// Strapi webhook: POST /api/revalidate?secret=<REVALIDATE_SECRET>  (or the secret in an "x-revalidate-secret" header).
// Refreshes the content fetched from Strapi so an edit in the CMS shows on the site without waiting for the hourly refresh.
// Optional: ?tag=homepage to refresh one thing only. Without it every Strapi tag below is refreshed.
// Every tag the site reads from Strapi with (getFromStrapi in src/lib/*.js). Only the ones in CACHED_TAGS
// (src/lib/strapi.js) are cached; refreshing the others does nothing, so they are ready when they are cached too.
const tags = [
  "homepage",
  "destination-page",
  "country",
  "service-page",
  "scholarship-page",
  "scholarship",
  "testimonials",
  "events",
  "award-page",
  "leadership-page",
  "contact-page",
  "study-area-page",
  "study-areas",
  "privacy-policy",
  "terms-of-use",
];

export async function POST(request) {
  const { searchParams } = new URL(request.url);
  const secret = request.headers.get("x-revalidate-secret") ?? searchParams.get("secret");
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return Response.json({ revalidated: false, message: "Invalid secret" }, { status: 401 });
  }

  const tag = searchParams.get("tag");
  const refreshed = tag ? tags.filter((item) => item === tag) : tags;
  // expire: 0 - the old content is dropped at once, so the very next visit (an editor checking their change) gets
  // the new content. That one visit waits for Strapi; everyone after it gets the saved page again.
  // ("max" would keep showing the old page to that first visit while the new one is prepared.)
  for (const item of refreshed) revalidateTag(item, { expire: 0 });
  return Response.json({ revalidated: true, tags: refreshed });
}
