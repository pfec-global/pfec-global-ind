import Link from "next/link";
import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";
import { blogCategories, blogSections } from "@/data/blogs";
import { getBlogSections, searchBlogs } from "@/lib/blogs";
import BlogHero from "@/components/BlogHero";
import BlogCategoryBar from "@/components/BlogCategoryBar";
import BlogPostList from "@/components/BlogPostList";
import BlogSlider from "@/components/BlogSlider";
import Contact from "@/components/Contact";
import HighlightText from "@/components/HighlightText";

export const metadata = {
  title: "Study Abroad Guides, Tips & Insights | PFEC Global",
  description:
    "From choosing a university to preparing for a student visa, find practical study abroad articles that help Indian students plan their next move.",
};

// The page waits for the blog CMS on every visit while caching is switched off.
// This tells Next.js that waiting is expected here. Remove it when caching is switched back on.
export const instant = false;

export default async function BlogsPage({ searchParams }) {
  // ?q=... comes from the search box in the hero (?q=a&q=b gives a list: only the first one counts)
  const { q } = await searchParams;
  const query = String([q].flat()[0] ?? "").trim().replace(/\s+/g, " ").slice(0, 100);
  const resultsPromise = query ? searchBlogs(query) : null;

  // The posts come from the blog CMS, grouped by category (12 newest per category).
  // If the CMS cannot be reached, the built-in dummy sections are shown instead.
  const cmsSections = await getBlogSections();
  const sections = cmsSections ?? blogSections;
  // The "Explore by Category" bar lists the categories that have posts
  const categories = cmsSections
    ? cmsSections.map((section) => ({ label: section.name, href: section.href }))
    : blogCategories;
  const results = await resultsPromise; // undefined if the CMS did not answer the search

  return (
    <>
      <BlogHero searchQuery={query} />

      <BlogCategoryBar categories={categories} />

      <section className="bg-[#f9f9f9] py-10 lg:py-14">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:space-y-14 lg:px-8">
          {/* After a search: the matching posts instead of the sliders */}
          {query && (
            <div id="results" className="scroll-mt-24">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-indigo sm:text-2xl">
                  {results ? `${results.length} ${results.length === 1 ? "result" : "results"} for` : "Search:"} “{query}”
                </h2>
                <Link href="/blog/" className="text-sm font-semibold text-accent hover:underline">
                  Clear search
                </Link>
              </div>
              {results?.length > 0 ? (
                <BlogPostList key={query} posts={results} showSearch={false} />
              ) : (
                <p className="rounded-xl bg-white px-4 py-12 text-center text-sm text-ink/70">
                  {results
                    ? "No posts found. Try another word, or pick a category above."
                    : "The search is not available right now. Please try again in a moment."}
                </p>
              )}
            </div>
          )}

          {/* One slider per category */}
          {!query &&
            sections.map((section) => (
              <motion.div key={section.slug} {...fadeUp()} id={section.slug} className="scroll-mt-24">
                {/* Title, a line filling the space in between, and the Explore All button */}
                <div className="flex items-center gap-4">
                  <h2 className="text-xl font-bold text-indigo sm:text-2xl"><HighlightText text={section.title} /></h2>
                  <span className="h-px flex-1 bg-indigo/40" />
                  <Link
                    href={section.href}
                    className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-accent px-3 py-2 text-xs font-semibold text-accent transition duration-300 hover:bg-accent hover:text-white sm:px-4 sm:text-sm"
                  >
                    Explore All
                    <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 12h16m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
                <div className="mt-2">
                  <BlogSlider posts={section.posts} />
                </div>
              </motion.div>
            ))}
        </div>
      </section>

      {/* Same component as the home page */}
      <Contact />
    </>
  );
}
