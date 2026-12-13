import Image from "next/image";
import Link from "next/link";
import { getAwardPage } from "@/lib/awardPage";

// Seconds each award card takes to cross the marquee: the more cards in a row, the longer one loop takes,
// so the speed stays the same whatever Strapi sends
const SECONDS_PER_CARD = 5;

// Used only when Strapi sends no awards (or cannot be reached): the award cards of the branch design,
// in public/images/branch/why_trust (each picture is a complete card)
const builtInAwards = [
  { src: "1.png", width: 650, alt: "Best Newcomer Gold (2024), recognised by The University of Western Australia" },
  { src: "2.png", width: 650, alt: "Double Platinum Eagle (2023) and Most Engaged Agency (2024), recognised by La Trobe University" },
  { src: "3.png", width: 650, alt: "Outstanding Partnership & Support for Sarawak Campus (2024), recognised by Swinburne University of Technology" },
  { src: "4.png", width: 632, alt: "Outstanding Achievement (2024) and Rising Star Agent Award (2022), recognised by Western Sydney University" },
].map(({ src, ...image }) => ({ src: `/images/branch/why_trust/${src}`, height: 372, ...image }));

// The marquee animation, written here so it always comes with the section: each track holds its cards twice and
// slides by one copy (-50%), so it loops without a jump. Paused while the mouse is over it; still for visitors
// who turn off motion in their system settings (the row can then be scrolled by hand).
const MARQUEE_CSS = `
@keyframes why-trust-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.why-trust-track { animation: why-trust-marquee var(--marquee-duration, 60s) linear infinite; }
.why-trust-track.reverse { animation-direction: reverse; }
.why-trust-track:hover { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .why-trust-track { animation: none; } }
`;

// One row of the marquee. reverse: moves left to right (otherwise right to left).
// The cards are drawn twice so the row loops without a jump; the second copy is hidden from screen readers.
// It stops while the mouse is over it, and stands still (scrollable by hand) for visitors who turn off motion.
function MarqueeRow({ images, reverse = false }) {
  return (
    <div className="overflow-hidden motion-reduce:overflow-x-auto">
      <ul
        style={{ "--marquee-duration": `${images.length * SECONDS_PER_CARD}s` }}
        className={`why-trust-track flex w-max ${reverse ? "reverse" : ""}`}
      >
        {[...images, ...images].map((image, i) => (
          <li
            key={i}
            aria-hidden={i >= images.length || undefined}
            // Spacing is a right padding, not a gap, so the two copies are exactly the same width
            className="w-[calc(16*var(--bu))] shrink-0 pr-4 sm:w-[calc(19*var(--bu))] xl:w-[calc(22*var(--bu))] xl:pr-[calc(1.6*var(--bu))]"
          >
            <Image
              src={image.src}
              alt={i >= images.length ? "" : image.alt}
              width={image.width ?? 650}
              height={image.height ?? 372}
              sizes="(min-width: 1280px) 22rem, 19rem"
              draggable={false}
              className="aspect-[1.72] w-full rounded-xl object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

// "Why Trust PFEC": the awards of the Awards page in Strapi (GET /api/award-page, in their "order"), as two endless
// marquee rows - the first moves left to right, the second right to left. The awards are shared between the
// two rows (every other one); with fewer than 8, both rows show all of them.
// Used on the branch pages (and, commented out, the home page). Server component: put it inside <Suspense>.
// Its sizes are written in --bu units: figma-scale (globals.css) gives the section those units.
export default async function WhyTrust() {
  const { awards } = await getAwardPage();
  const images = awards?.map((award) => award.image) ?? builtInAwards;

  const split = images.length >= 8;
  const rows = split
    ? [images.filter((_, i) => i % 2 === 0), images.filter((_, i) => i % 2 === 1)]
    : [images, images];

  return (
    <section id="why-trust" className="figma-scale overflow-hidden bg-white">
      <style>{MARQUEE_CSS}</style>
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 xl:pt-[calc(5.5*var(--bu))]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-[#290098] xl:text-[length:calc(0.77*var(--bu))]">
              Why Trust PFEC
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-tight text-[#1d297c] sm:text-3xl xl:mt-[calc(1.1*var(--bu))] xl:text-[length:calc(1.95*var(--bu))] xl:leading-[calc(2.2*var(--bu))]">
              Recognised by universities.
              <br />
              Accredited by the industry.
            </h2>
          </div>

          <p className="max-w-[calc(26*var(--bu))] text-sm text-neutral-600 sm:text-right xl:text-[length:calc(0.95*var(--bu))] xl:leading-[calc(1.45*var(--bu))]">
            Founded in Melbourne in 2006, now with offices in Australia,
            Bangladesh, India, Sri Lanka and Indonesia.
          </p>
        </div>
      </div>

      {/* Full width rows, faded out at both edges of the screen */}
      <div className="mt-8 space-y-4 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] xl:mt-[calc(2.7*var(--bu))] xl:space-y-[calc(1.6*var(--bu))]">
        <MarqueeRow images={rows[0]} reverse />
        <MarqueeRow images={rows[1]} />
      </div>

      {/* Its text opens the consultation popup (ConsultationModal); without JavaScript it goes to the contact page */}
      <div className="flex justify-center px-4 pb-14 pt-8 xl:pb-[calc(5.5*var(--bu))] xl:pt-[calc(2.4*var(--bu))]">
        <Link
          href="/contact-us/"
          className="group inline-flex items-center gap-3 rounded-lg bg-accent px-6 py-3 text-sm font-bold text-white shadow-[0_6px_16px_rgba(233,75,60,0.3)] transition hover:-translate-y-0.5 hover:bg-[#d93f2d] focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 xl:px-[calc(1.5*var(--bu))] xl:py-[calc(0.95*var(--bu))] xl:text-[length:calc(1*var(--bu))]"
        >
          Book a FREE Consultation
          <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
