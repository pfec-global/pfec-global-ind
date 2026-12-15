import Image from "next/image";
import * as motion from "motion/react-client";
import { fadeUp, fadeUpOnLoad } from "@/lib/motion";
import HeroDecorations from "@/components/HeroDecorations";
import Breadcrumbs from "@/components/Breadcrumbs";
import { FaLinkedin } from "react-icons/fa";
import HighlightText from "@/components/HighlightText";

// The built-in leaders, shown until Strapi sends its own (see src/lib/leadershipPage.js).
// The pictures (built-in and from Strapi) already carry the name and title, so those are only printed without a picture.
const defaultLeaders = [
  {
    name: "Mohammad Shaiful Islam",
    designation: "Director and Managing Director",
    image: { src: "/images/leadership/mohammad-shaiful-islam.webp" },
    points: [
      "Driven by a strong belief in the power of education and its ability to change lives.",
      "Guided by certified expertise (QEAC D468) and a deep commitment to student success.",
      "Focused on creating life-changing opportunities, high-paying careers, and brighter futures abroad.",
    ],
  },
  {
    name: "Md. Shahidul Islam",
    designation: "Chief Executive Officer",
    image: { src: "/images/leadership/md-shahidul-islam.png" },
    points: [
      "Founded on the belief that education and opportunity should have no limits.",
      "Backed by strong industry ties and memberships in leading associations like IEAA, MIA, ISANA, ICEF, and Migration Alliance.",
      "Brings certified expertise as a QEAC (H018) and Registered Migration Agent (MARN 1795751).",
    ],
  },
  {
    name: "Mosharraf Khan Yaafi",
    designation: "Chief Growth Officer",
    image: { src: "/images/leadership/mosharraf-khan-yaafi.webp" },
    points: [
      "25+ years of corporate leadership across industries like FMCG, Telecom, international test management, and overseas education.",
      "Proven expertise in operations, business development, growth strategy, and commercial management.",
      "Has led successful projects across the UK, Australia, India, Sri Lanka, and Bangladesh.",
    ],
  },
  {
    name: "Fareha Begum",
    designation: "Country Manager, Bangladesh",
    image: { src: "/images/leadership/fareha-begum.webp" },
    points: [
      "A seasoned education professional with a strong foundation of knowledge and insight.",
      "Contributing to the industry with proven expertise since 1999.",
      "A key force behind the success and operations of PFEC Global Bangladesh.",
    ],
  },
];

// leaders ({ id, name, designation, image, points, linkedinUrl }) come from Strapi; without them the built-in ones are shown
// heading and subheading (from Strapi on the home page): without them the built-in heading is shown;
// passed as null they are left out. decorations: the ribbon lines, hat and plane of the page heroes at the top
// (the leadership page). breadcrumbs (optional, [{ label, href }] after Home): centred above the heading.
// background is the section's colour class (the home page uses the site's light grey).
export default function LeadershipTeam({
  leaders = defaultLeaders,
  heading,
  subheading,
  background = "bg-[#e5f7fb]",
  decorations = false,
  breadcrumbs,
}) {
  // At the top of its own page (the leadership page passes breadcrumbs) rather than a section of another page
  const pageTop = Boolean(breadcrumbs);
  const Wrapper = pageTop ? "div" : motion.div;
  const Heading = pageTop ? "h1" : "h2";
  const headingEnter = pageTop ? fadeUpOnLoad() : {};
  return (
    <section className={`${background} py-12 sm:py-16 lg:py-20 ${decorations ? "relative overflow-hidden" : ""}`}>
      {decorations && <HeroDecorations />}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        {breadcrumbs && (
          <div {...fadeUpOnLoad()} className="mb-6">
            <Breadcrumbs items={breadcrumbs} center />
          </div>
        )}

        {/* Heading. At the top of its own page (with breadcrumbs) it is the page's h1 and plays as soon as the page is
            drawn, in CSS (fadeUpOnLoad): the title only slides up, visible from the first paint. It is the page's
            "Largest Contentful Paint", which the scroll fade (sent invisible, shown once the JavaScript has loaded)
            held back by over 2 seconds on phones. Further down a page (home) it fades in on scroll, as an h2. */}
        <Wrapper {...(pageTop ? {} : fadeUp())} className="mx-auto max-w-3xl text-center">
          {heading === undefined ? (
            <>
              {/* Small red label - left out on the leadership page, where the breadcrumb above already names the page */}
              {!breadcrumbs && (
                <span className="mb-4 inline-block rounded-sm bg-[#fff1ef] px-2 py-1 text-[11px] font-medium text-[#f15a4a]">
                  Our Leadership Team
                </span>
              )}

              <Heading {...headingEnter} className="text-2xl font-bold leading-tight text-[#17318f] sm:text-3xl lg:text-[32px]">
                Rich with Experience. Fueled by Passion.
                <br />
                Driven by the Dreams of Study Abroad
                <br className="hidden sm:block" />
                Aspirants.
              </Heading>
            </>
          ) : (
            heading && (
              <Heading {...headingEnter} className="text-2xl font-bold leading-tight text-[#17318f] sm:text-3xl lg:text-[32px]">
                <HighlightText text={heading} />
              </Heading>
            )
          )}

          {subheading !== null && (
            <p {...(pageTop ? fadeUpOnLoad(0.15) : {})} className="mt-4 text-sm text-black/80 sm:text-base">
              {subheading ?? "Meet the team that spearheads PFEC Global."}
            </p>
          )}
        </Wrapper>

        {/* Leadership Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:gap-7">
          {leaders.map((leader, index) => (
            <motion.div
              key={leader.id ?? leader.name}
              {...fadeUp(index * 0.08)}
              className="group overflow-hidden rounded-xl bg-white shadow-[0_4px_15px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_14px_35px_rgba(0,0,0,0.16)]"
            >
              {/* Image */}
              {leader.image && (
                <div className="relative aspect-[16/8] w-full overflow-hidden bg-white">
                  <Image
                    src={leader.image.src}
                    alt={leader.image.alt || leader.name || ""}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
              )}

              {/* Name and title - only when there is no picture to show them */}
              {!leader.image && (
                <div className="px-6 pt-6 sm:px-7">
                  {leader.name && <h3 className="text-lg font-bold text-[#17318f]">{leader.name}</h3>}
                  {leader.designation && <p className="mt-1 text-sm font-medium text-[#f15a4a]">{leader.designation}</p>}
                </div>
              )}

              {/* Content */}
              <div className="px-6 py-6 sm:px-7 sm:py-7">
                <ul className="space-y-4 text-sm leading-6 text-black/80">
                  {leader.points?.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-black/70" />

                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {leader.linkedinUrl && (
                  <a
                    href={leader.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${leader.name} on LinkedIn`}
                    className="mt-5 inline-flex text-[#0a66c2] transition-opacity hover:opacity-80"
                  >
                    <FaLinkedin className="h-6 w-6" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}