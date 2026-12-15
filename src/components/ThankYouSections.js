import { getHomeSections } from "@/lib/homepage";
import { getDestinationPage } from "@/lib/destinationPage";
import Destinations from "@/components/Destinations";
import Steps from "@/components/Steps";
import Events from "@/components/Events";
import Achievements from "@/components/Achievements";
import AwardTrophies from "@/components/AwardTrophies";
import HomeTestimonials from "@/components/HomeTestimonials";

// The sections under the thank-you card: the same ones as on the home page, in the same order and with the same
// content from Strapi - destinations to explore, how the process works, upcoming events, our achievements,
// awards & recognition and student stories. A section that gets no data is left out, as on the home page.
// Server component: put it inside <Suspense>, so the thank-you card shows without waiting for the CMS.

// The "While you wait, explore your study destinations" slider: hidden for now. true shows it again.
const SHOW_DESTINATIONS = false;
// The "Upcoming Events" section: hidden for now. true shows it again.
const SHOW_EVENTS = false;

export default async function ThankYouSections() {
  const [cms, destinationPage] = await Promise.all([
    getHomeSections(),
    SHOW_DESTINATIONS ? getDestinationPage() : null,
  ]);
  // Same list as the home page slider: the countries of the "Destination" menu, else the home page's own ones
  const destinations =
    SHOW_DESTINATIONS &&
    (destinationPage.items?.map((country) => ({
      name: country.label.replace(/^Study in /, ""),
      href: country.href,
      image: country.image ?? cms.countries?.items?.find((item) => item.href === country.href)?.image ?? null,
    })) ?? cms.countries?.items);

  return (
    <>
      {destinations && <Destinations heading="While you wait, {explore your study destinations}" items={destinations} />}
      <Steps />
      {SHOW_EVENTS && cms.events?.items && <Events {...cms.events} heading={cms.events.heading ?? null} subheading={cms.events.subheading ?? null} />}
      <Achievements />
      {/* "Awards & Recognition": the award slider of the home page, heading and awards from Strapi */}
      {cms.awards?.awards && (
        <AwardTrophies {...cms.awards} heading={cms.awards.heading ?? null} subheading={cms.awards.subheading ?? null} slider />
      )}
      <HomeTestimonials />
    </>
  );
}
