import { getAwardPage } from "@/lib/awardPage";
import { toMetadata } from "@/lib/seo";
import AwardsHero from "@/components/AwardsHero";
import KeyHighlights from "@/components/KeyHighlights";
import AwardTrophies from "@/components/AwardTrophies";
import Certifications from "@/components/Certifications";
// import Recognitions from "@/components/Recognitions";
// import AwardsGallery from "@/components/AwardsGallery";
import Contact from "@/components/Contact";

// The page waits for Strapi on every visit while its Strapi content is not cached (CACHED_TAGS in src/lib/strapi.js).
// This tells Next.js that waiting is expected here. Remove it when caching is switched back on.
export const instant = false;

// SEO tags come from the "seo" block of the page in Strapi; these are used for whatever Strapi does not send
const defaultMetadata = {
  title: "Awards & Achievements | PFEC Global",
  description: "PFEC Global has been recognised with many prestigious awards by universities around the world.",
};

export async function generateMetadata() {
  const { seo } = await getAwardPage();
  return toMetadata(seo, defaultMetadata);
}

export default async function AwardsAndAchievements() {
  // Both come from the awards in Strapi (GET /api/award-page):
  // - "Our Awards" (AwardTrophies): their pictures; without any, the section is left out
  // - "Awards Gallery" (hidden for now): one card per university ("awardedBy") listing its awards; without any, the
  //   built-in cards. To show it again, take "gallery" from getAwardPage() too and uncomment it below.
  const { awards } = await getAwardPage();

  return (
    <main>
      <AwardsHero />
      <KeyHighlights />
      <AwardTrophies awards={awards} />
      <Certifications />
      {/* <Recognitions /> */}
      {/* Hidden: shows the same awards as "Our Awards" above (both come from the awards in Strapi) */}
      {/* <AwardsGallery items={gallery} /> */}
      <Contact />
    </main>
  );
}
