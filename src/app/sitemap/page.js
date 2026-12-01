import Link from "next/link";
import { connection } from "next/server";
import * as motion from "motion/react-client";
import { fadeUp, fadeUpOnLoad } from "@/lib/motion";
import { getSitePages } from "@/lib/sitePages";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Sitemap | PFEC Global",
  description:
    "A complete list of the pages on the PFEC Global website: study destinations, scholarships, courses, student services, events and blogs.",
};

// The list is read from the code and the CMS on every visit (src/lib/sitePages.js), so new pages appear by themselves.
// This tells Next.js that waiting is expected here.
export const instant = false;

// /sitemap/ - every page of the site for visitors, in groups (the same list as /sitemap.xml for search engines)
export default async function SitemapPage() {
  // Read on each visit, never prerendered: the CMS lists change, and some of its helpers read the current time
  await connection();
  const groups = await getSitePages();

  return (
    <section className="bg-[#f9f9f9] px-4 pb-12 pt-12 sm:px-6 lg:pb-16 lg:pt-20">
      <div className="text-center">
        <motion.div {...fadeUpOnLoad()} className="mb-4">
          <Breadcrumbs items={[{ label: "Sitemap" }]} center />
        </motion.div>
        <motion.h1 {...fadeUpOnLoad()} className="font-serif text-3xl leading-tight text-indigo sm:text-4xl xl:text-5xl">
          Sitemap
        </motion.h1>
        <motion.p {...fadeUpOnLoad(0.1)} className="mx-auto mt-3 max-w-xl text-sm text-ink/70 sm:text-base">
          Find every page on our website in one place, from study destinations and scholarships to student services and
          the latest blogs.
        </motion.p>
      </div>

      <div className="mx-auto mt-10 max-w-6xl space-y-10 lg:mt-14">
        {groups.map((group) => (
          <motion.div key={group.title} {...fadeUp()}>
            <h2 className="border-b border-black/10 pb-2 text-lg font-semibold text-accent sm:text-xl">
              {group.title} <span className="text-sm font-normal text-ink/50">({group.pages.length})</span>
            </h2>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {group.pages.map((page) => (
                <li key={page.href} className="min-w-0">
                  <Link href={page.href} className="break-words text-ink/80 transition-colors hover:text-accent">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
