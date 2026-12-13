import { Suspense } from "react";
import ThankYou from "@/components/ThankYou";
import ThankYouSections from "@/components/ThankYouSections";

export const metadata = {
  title: "Thank You | PFEC Global",
  description: "Your details have been received. Our counsellor will get in touch with you soon.",
  // Only shown after sending the lead form: kept out of search engines (and out of the sitemap, src/lib/sitePages.js)
  robots: { index: false, follow: false },
};

// /thank-you/ - where Zoho sends the visitor after the registration form is sent (zf_redirect_url, src/lib/leadForm.js).
// Can be limited to visitors who just sent the form: LOCKED in src/components/ThankYou.js.
// Under the thank-you card come sections of the home page (src/components/ThankYouSections.js), loaded on their own
// so the card does not wait for the CMS.
export default function ThankYouPage() {
  return (
    <>
      <ThankYou />
      <Suspense fallback={null}>
        <ThankYouSections />
      </Suspense>
    </>
  );
}
