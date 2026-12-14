"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import useDragScroll from "@/hooks/useDragScroll";
import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";
import HighlightText from "@/components/HighlightText";
import { cardSizes } from "@/lib/destinationImages";
import useOnScreen from "@/hooks/useOnScreen";

// Built-in cards, used when Strapi does not send the countries. image: null shows the placeholder.
const destinations = [
  "Australia",
  "USA",
  "UK",
  "Canada",
  "New Zealand",
  "Ireland",
  "Germany",
  "Europe",
  "Dubai",
  "Malaysia",
].map((name) => ({ name, href: `/study-in-${name.toLowerCase().replaceAll(" ", "-")}`, image: null }));

// Card width in CSS px / vw at each breakpoint (matches the card classes below)
const CARD_WIDTHS = [
  ["(min-width: 1024px)", 200, "px"],
  ["(min-width: 768px)", 29, "vw"],
  ["(min-width: 640px)", 38, "vw"],
  [null, 62, "vw"],
];

// heading, subheading and items ({ name, href, image }) come from Strapi; without them the built-in content is used
// A heading or subheading passed as null is left out (the home page does this for fields Strapi does not send).
export default function Destinations({
  heading,
  subheading = "PFEC Global is a partner of renowned institutions across 11 countries. Pick a destination below and learn everything you need to make an informed decision.",
  items = destinations,
}) {
  const trackRef = useRef(null);
  useDragScroll(trackRef);
  const pausedRef = useRef(false);
  const onScreen = useOnScreen(trackRef);

  // Slide the card row left (-1) or right (1) by most of its visible width
  const slide = (direction) => {
    const track = trackRef.current;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };

  // Autoplay: move one card every 3 seconds, back to the start after the last card.
  // Paused while the mouse is over the slider, and while it is off screen or the tab is hidden.
  useEffect(() => {
    const timer = setInterval(() => {
      if (pausedRef.current || !onScreen.current || document.hidden) return;
      const track = trackRef.current;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
      const step = track.firstElementChild.offsetWidth + 16; // card width + gap-4
      track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + step, behavior: "smooth" });
    }, 3000);
    return () => clearInterval(timer);
  }, [onScreen]);

  return (
    <section className="bg-[#f9f9f9] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp()} className="text-center">
          {heading !== null && (
            <h2 className="text-2xl font-semibold sm:text-3xl">
              {heading != null ? <HighlightText text={heading} /> : (
                <>
                  Gain Access to <span className="text-indigo">Top Institutions across the Globe</span>
                </>
              )}
            </h2>
          )}
          {subheading && (
            <p className="mx-auto mt-4 max-w-xl text-sm text-ink/70 sm:text-base">
              {subheading}
            </p>
          )}
        </motion.div>

        <motion.div {...fadeUp(0.15)} className="mt-6 flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous destinations"
            onClick={() => slide(-1)}
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-accent shadow-md transition duration-300 hover:bg-accent hover:text-white sm:flex"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Scrollable card row - swipe on touch screens, arrows on larger screens.
              "safe center" centres the cards when they do not fill the row, and does nothing once they overflow. */}
          <div
            ref={trackRef}
            onMouseEnter={() => (pausedRef.current = true)}
            onMouseLeave={() => (pausedRef.current = false)}
            className="flex min-w-0 flex-1 snap-x snap-mandatory cursor-grab select-none active:cursor-grabbing gap-4 [justify-content:safe_center] overflow-x-auto py-4 [scrollbar-width:none]"
          >
            {items.map((country) => (
              <Link
                key={country.href}
                href={country.href}
                className="group relative aspect-3/4 w-[62%] shrink-0 snap-start overflow-hidden rounded-xl shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl sm:w-[38%] md:w-[29%] lg:w-[calc((100%-5rem)/6)]"
              >
                {country.image ? (
                  <Image
                    src={country.image.src}
                    alt={country.image.alt}
                    fill
                    // The file is picked for the width the photo is drawn at, at quality 85, so it stays sharp
                    sizes={cardSizes(country.image, CARD_WIDTHS)}
                    draggable={false}
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  // Placeholder until the country has a photo
                  <div className="absolute inset-0 flex items-center justify-center bg-linear-to-b from-sky-200 to-sky-600 text-xs text-white/70 transition-transform duration-500 group-hover:scale-110">
                    Image
                  </div>
                )}
                {/* Glass effect on hover (and keyboard focus): a shine sweeps once across the photo... */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-y-4 -left-full w-3/4 -skew-x-12 bg-linear-to-r from-transparent via-white/35 to-transparent opacity-0 transition-[left,opacity] duration-700 ease-out group-hover:left-full group-hover:opacity-100 group-focus-visible:left-full group-focus-visible:opacity-100 motion-reduce:hidden"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/70 to-transparent p-3 pt-10 text-white">
                  {/* ...and the name sits on a frosted glass panel */}
                  <div className="-m-1.5 rounded-lg border border-transparent p-1.5 transition duration-300 group-hover:border-white/30 group-hover:bg-white/15 group-hover:backdrop-blur-md group-focus-visible:border-white/30 group-focus-visible:bg-white/15 group-focus-visible:backdrop-blur-md">
                    <p className="text-sm font-semibold">Study in {country.name}</p>
                    <p className="mt-1 text-xs text-white/80 transition-colors duration-300 group-hover:text-accent">
                      Learn More &gt;
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next destinations"
            onClick={() => slide(1)}
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-accent shadow-md transition duration-300 hover:bg-accent hover:text-white sm:flex"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>

        <motion.div {...fadeUp(0.2)} className="mt-6 text-center">
          <p className="text-sm text-ink/70 sm:text-base">
            Not sure where to start? Our team of experts can provide free end-to-end assistance
          </p>
          {/* On hover an orange fill sweeps in from the left behind the text */}
          <Link href="#" className="group mt-2 relative isolate inline-flex items-center gap-3 overflow-hidden rounded-lg px-4 py-2.5 text-sm font-semibold text-accent transition-colors duration-300 hover:text-white focus-visible:text-white before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:before:scale-x-100 focus-visible:before:scale-x-100">
            Book a FREE Consultation
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 12h16m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
