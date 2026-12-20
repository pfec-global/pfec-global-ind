import { Montserrat, Yeseva_One } from "next/font/google";
import { MotionConfig } from "motion/react";
import { Suspense } from "react";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import NavbarWithCms from "@/components/NavbarWithCms";
import Footer from "@/components/Footer";
import FooterWithCms from "@/components/FooterWithCms";
import ConsultationModal from "@/components/ConsultationModal";
import ReviewToast from "@/components/ReviewToast";
import NavigationProgress from "@/components/NavigationProgress";
import { SITE_URL, siteOpenGraph } from "@/lib/siteMeta";
import "./globals.css";

// Google Analytics 4 measurement ID, from .env (NEXT_PUBLIC_GA_MEASUREMENT_ID). Empty: the tag is left out.
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
// Google Tag Manager container ID, from .env (NEXT_PUBLIC_GTM_ID). Empty: Tag Manager is left out.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

// Yeseva One only comes in one weight (400)
const yeseva = Yeseva_One({
  variable: "--font-yeseva",
  weight: "400",
  subsets: ["latin"],
});

export const metadata = {
  // Lets image and page addresses below (and in every page) be written as paths, like /images/og-image.jpg
  metadataBase: new URL(SITE_URL),
  title: "PFEC Global | Study Abroad & Visa",
  description: "From education to visas, we've got your back.",
  // Link previews when a page is shared (src/lib/siteMeta.js). Pages without their own openGraph use these,
  // with their own title and description.
  openGraph: siteOpenGraph,
  // X / Twitter: the big picture card. Its title, description and picture are copied from openGraph.
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: browser extensions add their own attributes to <html> and <body>,
    // which makes React report a hydration mismatch in development. It only applies to these two tags.
    // data-scroll-behavior: tells Next.js the page uses smooth scrolling (scroll-smooth below), so it jumps
    // straight to the top when changing page. Without it the new page stops short, hidden under the navbar.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${montserrat.variable} ${yeseva.variable} scroll-smooth antialiased`}
    >
      {/* overflow-x-clip: nothing that pokes out at the sides (sliding rows, floating decorations, hover lifts)
          can make the page scroll sideways. "clip" rather than "hidden", so the sticky navbar keeps working. */}
      <body className="overflow-x-clip font-sans" suppressHydrationWarning>
        {/* Google Tag Manager for visitors with JavaScript turned off (Google asks for it right after <body>) */}
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {/* Skips the movement in animations for visitors who turned on "reduce motion" on their device */}
        <MotionConfig reducedMotion="user">
          {/* Navbar and Footer are shared by every page */}
          {/* The navbar shows straight away with its built-in countries, and swaps to the ones from Strapi
              as soon as they arrive - so no page has to wait for the CMS just to show its navbar. */}
          <Suspense fallback={<Navbar />}>
            <NavbarWithCms />
          </Suspense>
          <main>{children}</main>
          {/* Same as the navbar: shows straight away with the built-in lists, then swaps to the ones from Strapi */}
          <Suspense fallback={<Footer />}>
            <FooterWithCms />
          </Suspense>
          {/* Loading bar at the top of the window while moving to another page.
              In Suspense because it reads the address's ?query (useSearchParams). */}
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          {/* Popup with the registration form - opens from any "Book a FREE Consultation" button */}
          <ConsultationModal />
          {/* A random student review slides into the bottom-left corner now and then (src/data/reviews.js) */}
          <ReviewToast />
        </MotionConfig>
        {/* Zoho Forms UTM tracking, on every page: remembers where the visitor came from (utm_source, utm_medium, ...)
            and passes it to Zoho Forms forms, so each lead shows its traffic source. The code is in public/. */}
        <Script id="zoho-forms-utm-tracking" src="/zoho-forms-utm-tracking.js" strategy="afterInteractive" />
        {/* Google Tag Manager, on every page: Google's standard container code */}
        {GTM_ID && (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${GTM_ID}');
            `}
          </Script>
        )}
        {/* Google tag (Google Analytics 4), on every page */}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              id="google-tag"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-tag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
