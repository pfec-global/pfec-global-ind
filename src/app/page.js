import { connection } from "next/server";
import { getHomeSections, getHomeSeo } from "@/lib/homepage";
import { getNextEventHref, withRegisterLinks } from "@/lib/events";
import { toMetadata } from "@/lib/seo";
import { getLatestBlogs } from "@/lib/blogs";
import { getDestinationPage } from "@/lib/destinationPage";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Destinations from "@/components/Destinations";
import CourseFinder from "@/components/CourseFinder";
// import PopularCourses from "@/components/PopularCourses";
import Steps from "@/components/Steps";
import Events from "@/components/Events";
import Achievements from "@/components/Achievements";
// import WhyTrust from "@/components/WhyTrust";
import Partners from "@/components/Partners";
import LeadershipTeam from "@/components/LeadershipTeam";
import AwardTrophies from "@/components/AwardTrophies";
import Certifications from "@/components/Certifications";
// import Recognitions from "@/components/Recognitions";
import HomeTestimonials from "@/components/HomeTestimonials";
import Blogs from "@/components/Blogs";
import Faq from "@/components/Faq";
import FaqSchema from "@/components/FaqSchema";

import Contact from "@/components/Contact";


// The home page waits for Strapi on every visit while its Strapi content is not cached (CACHED_TAGS in src/lib/strapi.js).
// This tells Next.js that waiting is expected here. Remove it when caching is switched back on.
export const instant = false;

// SEO tags come from the "seo" block of the home page in Strapi; these are used for whatever Strapi does not send
const defaultMetadata = {
  title: "PFEC Global | Study Abroad & Visa",
  description: "From education to visas, we've got your back.",
};

export async function generateMetadata() {
  return toMetadata(await getHomeSeo(), defaultMetadata);
}

// A section's heading and subheading exactly as Strapi sends them: a field it leaves empty becomes null,
// which the components read as "leave it out" (instead of showing their built-in text)
const onlyFromCms = (section) => ({ ...section, heading: section.heading ?? null, subheading: section.subheading ?? null });

export default async function Home() {
  // Content from Strapi (and the blog CMS). A section that gets no data - Strapi sends nothing for it,
  // or cannot be reached - is left out of the page; it shows again as soon as its content is added.
  // Inside a section, a heading or subheading Strapi does not send is left out too.
  // Sections without a "?" test below have built-in content only.
  const [cms, latestBlogs, destinationPage] = await Promise.all([
    getHomeSections(),
    getLatestBlogs(10),
    getDestinationPage(),
  ]);
  // The event cards open each event's registration page, so its link (registrationUrl) is added to them
  if (cms.events?.items) cms.events = { ...cms.events, items: await withRegisterLinks(cms.events.items) };
  // The event banner (eventBanner in Strapi) opens the page of the next event when clicked.
  // connection(): "the next event" depends on today's date, so it is worked out on every visit.
  let eventBannerHref;
  if (cms.hero?.isEventBanner) {
    await connection();
    eventBannerHref = await getNextEventHref(new Date());
  }
  // The destination slider shows the same countries as the "Destination" menu (GET /api/destination-page).
  // Only if that list is empty does it fall back to the countries picked in the home page's own section.
  const destinations =
    destinationPage.items?.map((country) => ({
      name: country.label.replace(/^Study in /, ""),
      href: country.href,
      image: country.image ?? cms.countries?.items?.find((item) => item.href === country.href)?.image ?? null,
    })) ?? cms.countries?.items;
  // The same questions feed the FAQ section and its schema for search engines, so the two always match
  const faqs = cms.faq?.faqs;
  // The home page has a second partnerships section ("Our Partners") after the awards
  const morePartners = cms.all.partnerships?.[1];

  return (
    <>
      {/* Hero: the slider, or the custom HTML when its type in Strapi is "customCode" */}
      {(cms.hero?.slides || cms.hero?.customCode) && <Hero {...cms.hero} href={eventBannerHref} />}
      {/* The cards are the four service pages; Strapi gives the heading and the pictures */}
      {cms.services?.items && <Services {...onlyFromCms(cms.services)} />}
      {/* CourseFinder search, just above "Top Institutions across the Globe" */}
      <CourseFinder />
      {destinations && <Destinations {...onlyFromCms(cms.countries ?? {})} items={destinations} />}
      {/* Course pages are turned off for now (see src/app/_courses/page.js): no "Explore All Courses" button.
          When they come back, add moreHref="/courses" again. */}
      {/* Hidden for now: "Explore Popular courses chosen by other study abroad aspirants" */}
      {/* {cms["study-areas"]?.items && <PopularCourses {...onlyFromCms(cms["study-areas"])} />} */}
      <Steps />
      {cms.events?.items && <Events {...onlyFromCms(cms.events)} />}
      <Achievements />
      {/* "Why Trust PFEC": hidden on the home page for now (still shown on the branch pages) */}
      {/* <WhyTrust /> */}
      {cms.partnerships?.items && <Partners {...onlyFromCms(cms.partnerships)} />}
      {cms.leadership?.leaders && <LeadershipTeam {...onlyFromCms(cms.leadership)} background="bg-[#f9f9f9]" />}
      {cms.awards?.awards && <AwardTrophies {...onlyFromCms(cms.awards)} slider />}
      {/* "Our Professional Certifications, Memberships, and Partnerships" and "Recognitions": animated logos */}
      {/* The cards in one centred row. The turning flag wheel is hidden for now: put back "wheel" to show it beside the cards */}
      <Certifications />
      {/* Recognitions: hidden on the home page for now */}
      {/* <Recognitions /> */}
      {morePartners?.items && <Partners {...onlyFromCms(morePartners)} />}
      <HomeTestimonials />
      {latestBlogs && <Blogs items={latestBlogs} />}
      {faqs && (
        <>
          <Faq faqs={faqs} title={cms.faq.title ?? null} />
          <FaqSchema faqs={faqs} />
        </>
      )}
      <Contact />
    </>
  );
}
