import { readdir } from "node:fs/promises";
import path from "node:path";
import { countryHref } from "@/lib/homepage";
import { getCountrySlugs } from "@/lib/countryDetail";
import { getScholarshipSlugs } from "@/lib/scholarshipDetail";
import { getEventSlugs } from "@/lib/eventDetail";
// import { getCourses } from "@/lib/courses"; // course pages are turned off for now (see src/app/_courses/page.js)
import { getBlogAuthorSlugs, getBlogCategorySlugs, getBlogPostSlugs } from "@/lib/blogs";

// Every page of the site, in groups - shared by /sitemap.xml (src/app/sitemap.js) and the /sitemap/ page,
// so both always list the same pages. Nothing is kept: the list is built fresh each time, so new content shows up by itself:
//   - the fixed pages: every page.js under src/app (so a page added to the code is listed automatically)
//   - the pages made from the CMS: countries, scholarships, courses, events, blog posts, blog categories and authors
// Server only.

// Used when src/app cannot be read on the server (e.g. a build deployed without the source files)
const FALLBACK_PAGES = [
  "/",
  "/about-pfec-global",
  "/admission-support",
  "/awards-and-achievements",
  "/blog",
  "/contact-us",
  // "/courses", // Course pages are turned off for now (see src/app/_courses/page.js)
  "/destination-page",
  "/events",
  "/health-insurance",
  "/our-leadership-team",
  "/privacy-policy",
  "/scholarships",
  "/service-archive-page",
  "/sitemap",
  "/student-accommodations",
  "/terms-of-use",
  "/visa-services",
];

// Folders that are not part of the address: route groups "(name)", private "_name", parallel "@name"
const skipsInUrl = (name) => /^\(.*\)$/.test(name);
// thank-you: only opens after sending the lead form, so it is not listed
const notAPage = (name) => name.startsWith("_") || name.startsWith("@") || name === "api" || name === "thank-you";

// Every page.js under src/app that has no [slug] part -> its address ("/", "/about-us", ...)
// The turbopackIgnore comments stop the build from copying the whole project into the server bundle
// because of this folder scan. Where the source files are not on the server, FALLBACK_PAGES is used instead.
async function findStaticPages(dir = path.join(/*turbopackIgnore: true*/ process.cwd(), "src", "app"), url = "") {
  const entries = await readdir(/*turbopackIgnore: true*/ dir, { withFileTypes: true });
  const pages = entries.some((entry) => entry.isFile() && /^page\.(js|jsx|ts|tsx|mdx)$/.test(entry.name)) ? [url || "/"] : [];
  for (const entry of entries) {
    if (!entry.isDirectory() || notAPage(entry.name) || entry.name.includes("[")) continue;
    const childUrl = skipsInUrl(entry.name) ? url : `${url}/${entry.name}`;
    pages.push(...(await findStaticPages(path.join(/*turbopackIgnore: true*/ dir, entry.name), childUrl)));
  }
  return pages;
}

// Words kept in capitals, and short words kept small, when a page name is made from its address
const UPPERCASE = new Set(["pfec", "uk", "usa", "uae", "nz", "eu", "ielts", "pte", "toefl", "gre", "gmat", "sat", "mba", "bba", "gpa", "sop", "lor", "stem", "faq", "faqs"]);
const SMALL = new Set(["a", "an", "and", "at", "for", "in", "of", "on", "or", "the", "to", "vs", "with"]);

// "study-in-australia" -> "Study in Australia", "/about-us" -> "About Us" (the last part of the address)
export function labelFromSlug(slug) {
  const words = slug.split("/").filter(Boolean).pop()?.split(/[-_\s]+/).filter(Boolean) ?? [];
  return words
    .map((word, i) => {
      const lower = word.toLowerCase();
      if (UPPERCASE.has(lower)) return lower.toUpperCase();
      if (i > 0 && SMALL.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

// CMS slugs -> { href, label }. Some slugs were saved with spaces around them, which would make broken links: trimmed here.
const fromSlugs = (slugs, toHref) =>
  Array.isArray(slugs)
    ? slugs
        .filter((slug) => typeof slug === "string" && slug.trim())
        .map((slug) => ({ href: toHref(slug.trim()), label: labelFromSlug(slug.trim()) }))
    : [];

const byLabel = (a, b) => a.label.localeCompare(b.label);

// Fixed pages whose address does not make a good name
const PAGE_LABELS = { "/": "Home", "/destination-page": "Study Destinations", "/service-archive-page": "Our Services" };

// [{ title, pages: [{ href, label }] }] - groups with no pages are left out; an address is listed only once
export async function getSitePages() {
  const [staticPages, countries, scholarships, courses, events, posts, categories, authors] = await Promise.all([
    findStaticPages().catch(() => FALLBACK_PAGES),
    getCountrySlugs(),
    getScholarshipSlugs(),
    null, // getCourses() - course pages are turned off for now (see src/app/_courses/page.js)
    getEventSlugs(),
    getBlogPostSlugs(),
    getBlogCategorySlugs(),
    getBlogAuthorSlugs(),
  ]);

  const mainPages = staticPages
    .map((href) => ({ href, label: PAGE_LABELS[href] ?? labelFromSlug(href) }))
    // Home first, the rest A-Z
    .sort((a, b) => (a.href === "/" ? -1 : b.href === "/" ? 1 : byLabel(a, b)));

  const groups = [
    { title: "Main Pages", pages: mainPages },
    { title: "Study Destinations", pages: fromSlugs(countries, countryHref).sort(byLabel) },
    { title: "Scholarships", pages: fromSlugs(scholarships, (slug) => `/${slug}`).sort(byLabel) },
    // Course pages are turned off for now (see src/app/_courses/page.js)
    // {
    //   title: "Courses",
    //   pages: (courses ?? [])
    //     .filter((course) => course?.slug?.trim())
    //     .map((course) => ({ href: `/courses/${course.slug.trim()}`, label: course.name?.trim() || labelFromSlug(course.slug) }))
    //     .sort(byLabel),
    // },
    { title: "Events", pages: fromSlugs(events, (slug) => `/events/${slug}`).sort(byLabel) },
    { title: "Blog Categories", pages: fromSlugs(categories, (slug) => `/category/${slug}`).sort(byLabel) },
    { title: "Blog Authors", pages: fromSlugs(authors, (slug) => `/author/${slug}`).sort(byLabel) },
    { title: "Blog Posts", pages: fromSlugs(posts, (slug) => `/blog/${slug}`).sort(byLabel) },
  ];

  // The same address in two groups (e.g. a scholarship slug that is also a fixed page) is kept in the first one
  const seen = new Set();
  return groups
    .map((group) => ({
      ...group,
      pages: group.pages.filter((page) => !seen.has(page.href) && seen.add(page.href)),
    }))
    .filter((group) => group.pages.length > 0);
}
