import { getServicePage } from "@/lib/servicePage";
import { toMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { ServiceCards, activeServiceCards } from "@/components/Services";
import Steps from "@/components/Steps";
import Contact from "@/components/Contact";
import DestinationContent from "@/components/DestinationContent";

// The page waits for Strapi on every visit while its Strapi content is not cached (CACHED_TAGS in src/lib/strapi.js).
// This tells Next.js that waiting is expected here. Remove it when caching is switched back on.
export const instant = false;

// SEO tags come from the "seo" block of the page in Strapi; these are used for whatever Strapi does not send
const defaultMetadata = {
  title: "Abroad Services: Admissions, Visas & More | PFEC",
  description: "From university applications to visa guidance, explore PFEC Global’s study abroad services and see how we support Indian students at every stage.",
};

export async function generateMetadata() {
  const { seo } = await getServicePage();
  return toMetadata(seo, defaultMetadata);
}

// Only the SEO comes from Strapi: the cards are the services of the "Our Services" menu, each linked to its page
export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Our Services" }]}
        tag="Services"
        titleTop="Get End-to-End Assistance"
        titleBottom="and Realize Your Study Abroad Dreams"
        subtitle="Explore Various factors that you need to consider before you choose a study destination"
      />
      <section className="bg-[#f9f9f9] px-4 pb-12 pt-4 sm:px-6 lg:pb-16">
        <div className="mx-auto max-w-5xl">
          <ServiceCards items={activeServiceCards()} large />
        </div>
      </section>
      {/* Same components as the home page */}
      <Steps />
      <Contact />
      {/* Same component as the destinations page */}
      <DestinationContent />
    </>
  );
}
