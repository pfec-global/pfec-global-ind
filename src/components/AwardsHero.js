import Image from "next/image";
import { slideUpOnLoad } from "@/lib/motion";
import Breadcrumbs from "@/components/Breadcrumbs";
import { PlaneRibbon } from "@/components/HeroDecorations";

export default function AwardsHero() {
  return (
    <section className="overflow-hidden bg-[#e8f8fc] pt-12 sm:pt-16 lg:pt-6">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">

        {/* Left Content. Both halves play as soon as the page is drawn, in CSS, and only slide up (no fade): the
            picture is the page's "Largest Contentful Paint", which the scroll fade (sent invisible, shown once the
            JavaScript has loaded) held back by almost 2 seconds on phones. */}
        <div {...slideUpOnLoad()} className="lg:pb-20">
          {/* Breadcrumbs: Home > About PFEC Global > Awards and Achievements */}
          <Breadcrumbs
            items={[
              { label: "About PFEC Global", href: "/about-pfec-global" },
              { label: "Awards and Achievements" },
            ]}
          />

          <h1 className="mt-7 max-w-xl font-serif text-3xl font-bold leading-tight text-[#17318f] sm:text-4xl lg:text-4xl">
            PFEC Global: Shining with Prestigious Awards!
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-black/80 sm:text-base">
            Our efforts have been recognized with many prestigious accolades
            over the years.
          </p>

          <a
            href="#register-now"
            className="group mt-7 inline-flex items-center gap-3 rounded-md bg-[#ef4b3b] px-7 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#d83a2b]"
          >
            Book a FREE Consultation
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M4 12h16m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Right Hero Image */}
        <div {...slideUpOnLoad(0.12)} className="flex justify-center self-end lg:justify-end lg:pt-24">
          {/* Hover: the three bars grow taller one after another and the people zoom in a little from the bottom */}
          <div className="group relative aspect-[3/2] w-full max-w-[650px]">
            {/* The three slanted bars behind the people - same colours as in Key Highlights */}
            <span className="absolute bottom-0 left-[3%] top-[14%] w-[20%] -skew-x-[20deg] bg-[#150f92] transition-[top] duration-500 ease-out group-hover:top-[9%]" />
            <span className="absolute bottom-0 left-[33%] top-[14%] w-[20%] -skew-x-[20deg] bg-[#958bc1] transition-[top] delay-75 duration-500 ease-out group-hover:top-[9%]" />
            <span className="absolute bottom-0 left-[63%] top-[14%] w-[20%] -skew-x-[20deg] bg-[#c8cce6] transition-[top] delay-150 duration-500 ease-out group-hover:top-[9%]" />
            {/* award.png has a wide empty area on its left: object position frames just the people */}
            <Image
              src="/images/award.png"
              alt="PFEC Global awards and achievements"
              fill
              preload
              fetchPriority="high"
              // The picture is drawn about twice as wide as its frame (the sides are cut off), and sizes has to say so
              sizes="(min-width: 1024px) 1330px, 205vw"
              className="origin-bottom object-cover object-[93%_bottom] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* The ribbon line with the gliding paper plane just above the picture, at the same size and place as on the
                country pages (DetailHero.js) - lg:pt-24 above makes room for it. Laptops only, like the other heroes. */}
            <PlaneRibbon className="bottom-full left-[8%] mb-2 hidden w-[55%] lg:block" />
          </div>
        </div>

      </div>
    </section>
  );
}