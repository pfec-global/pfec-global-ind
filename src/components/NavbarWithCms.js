import { connection } from "next/server";
import { getDestinationPage } from "@/lib/destinationPage";
import { getScholarshipPage } from "@/lib/scholarshipPage";
import Navbar from "@/components/Navbar";
import { countryFlag } from "@/data/countries";

// One line of a navbar dropdown. The logo is shown when Strapi sends one, otherwise the country's flag
// from public/images/flags (nothing if there is none for that country).
const toMenuItem = (item) => ({ label: item.label, href: item.href, flag: item.flag?.src ?? countryFlag(item.href) });

// The navbar with its two dropdowns taken from Strapi:
// Destinations from GET /api/destination-page (logo = the country's flag),
// Scholarships from GET /api/scholarship-page (logo = the scholarship's logo, or else the country's flag).
// A dropdown that Strapi sends nothing for keeps its built-in list.
export default async function NavbarWithCms() {
  // Read on each visit, like the footer (FooterWithCms.js): without this, Next.js meets Date.now() in the call to
  // Strapi while it prerenders the page, and stops with "encountered the unstable value Date.now()"
  await connection();
  const [destinationPage, scholarshipPage] = await Promise.all([getDestinationPage(), getScholarshipPage()]);
  return (
    <Navbar
      destinationItems={destinationPage.items?.map(toMenuItem)}
      scholarshipItems={scholarshipPage.items?.map(toMenuItem)}
    />
  );
}
