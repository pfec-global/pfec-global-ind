import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";
import { destinations } from "@/data/countries";
import { cardSizes } from "@/lib/destinationImages";

// Grid of cards that link to the details pages. items is a list of { label, href, image }:
// the countries by default (from Strapi when it sends them), or the scholarships on the scholarship list page.
// image ({ src, alt }) is optional - a card without one shows the placeholder.
// zoomImages: for pictures that have an empty (transparent) border built into the file, like the scholarship
// artwork - the picture is enlarged so that border falls outside the card and the photo fills it.
// Card width in CSS px / vw at each breakpoint (matches the grid below)
const CARD_WIDTHS = [
  ["(min-width: 1024px)", 200, "px"],
  ["(min-width: 768px)", 25, "vw"],
  ["(min-width: 640px)", 33, "vw"],
  [null, 50, "vw"],
];

// The first row (6 cards on desktop) is on screen as soon as the page opens. It is shown straight away instead of
// fading in: a fade-in starts invisible and only plays once the page's JavaScript has loaded, which holds back
// what Lighthouse times as "Largest Contentful Paint" (on a phone that is one of the first two photos).
const FIRST_ROW = 6;
// The first two photos (the first row on a phone) are downloaded straight away and before other pictures,
// instead of waiting until the browser has laid out the page (lazy loading)
const FIRST_PHOTOS = 2;

export default function DestinationList({ items = destinations, zoomImages = false }) {
  return (
    <section className="bg-[#f9f9f9] pb-12 pt-6 lg:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 2 cards per row on mobile, 3 on tablet, 4 on small laptops, 6 on desktop. A leftover last row is centred. */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {items.map((item, i) => {
            const Card = i < FIRST_ROW ? "div" : motion.div;
            return (
            <Card
              key={item.href}
              {...(i < FIRST_ROW ? {} : fadeUp((i % 6) * 0.06))}
              className="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-5rem)/6)]"
            >
              <Link
                href={item.href}
                className="group relative block aspect-3/4 overflow-hidden rounded-xl shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {item.image ? (
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    {...(i < FIRST_PHOTOS && { loading: "eager", fetchPriority: "high" })}
                    // An enlarged wide picture is drawn about three times wider than the card, so it needs a bigger file
                    sizes={zoomImages ? "(min-width: 1024px) 600px, 150vw" : cardSizes(item.image, CARD_WIDTHS)}
                    className={`object-cover transition-transform duration-500 ${
                      zoomImages ? "scale-[1.3] group-hover:scale-[1.42]" : "group-hover:scale-110"
                    }`}
                  />
                ) : (
                  // Placeholder until the card has a photo
                  <div className="absolute inset-0 flex items-center justify-center bg-linear-to-b from-sky-200 to-sky-600 text-xs text-white/70 transition-transform duration-500 group-hover:scale-110">
                    Image
                  </div>
                )}
                {/* Glass effect on hover (and keyboard focus), same as the home page slider: a shine sweeps once across the photo... */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-y-4 -left-full w-3/4 -skew-x-12 bg-linear-to-r from-transparent via-white/35 to-transparent opacity-0 transition-[left,opacity] duration-700 ease-out group-hover:left-full group-hover:opacity-100 group-focus-visible:left-full group-focus-visible:opacity-100 motion-reduce:hidden"
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black via-black/70 to-transparent p-3 pt-10 text-white">
                  {/* ...and the name sits on a frosted glass panel */}
                  <div className="-m-1.5 rounded-lg border border-transparent p-1.5 transition duration-300 group-hover:border-white/30 group-hover:bg-white/15 group-hover:backdrop-blur-md group-focus-visible:border-white/30 group-focus-visible:bg-white/15 group-focus-visible:backdrop-blur-md">
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="mt-1 text-xs text-white/80 transition-colors duration-300 group-hover:text-accent">
                      Learn More &gt;
                    </p>
                  </div>
                </div>
              </Link>
            </Card>
            );
          })}
        </div>

        <motion.div {...fadeUp()} className="mt-10 text-center">
          <p className="text-sm text-ink/70 sm:text-base">
            Not sure where to start? Our team of experts can provide free end-to-end assistance
          </p>
          <Link
            href="#"
            className="group mt-4 inline-flex items-center gap-2 rounded-lg border border-accent px-5 py-2.5 text-sm font-semibold text-accent transition duration-300 hover:bg-accent hover:text-white"
          >
            Book a FREE Consultation
            <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 12h16m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
