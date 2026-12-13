import Link from "next/link";

// Outline icons (24×24) for the service cards.
const icons = {
  profile: (
    <path d="M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4.5 17.5l3 3M7.5 17.5l-3 3M11 6.5h9M11 12.5h9M11 19h9" />
  ),
  university: <path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10h20L12 3z" />,
  application: (
    <>
      <path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
      <path d="M5 8h4M5 12h4M15 8h4M15 12h4" />
    </>
  ),
  scholarship: (
    <>
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <rect x="3" y="7" width="18" height="14" rx="3" />
      <path d="M14 11.5c-.4-.6-1.1-1-2-1-1.1 0-2 .6-2 1.5s.9 1.3 2 1.5 2 .6 2 1.5-.9 1.5-2 1.5c-.9 0-1.6-.4-2-1M12 9.5v1M12 16.5v1" />
    </>
  ),
  visa: (
    <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  ),
  departure: (
    <path d="M11 17l2 2a1 1 0 1 0 3-3M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.3L21 4M21 3l1 11h-2M3 3L2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" />
  ),
};

// The service cards. href: the service page the card opens.
const services = [
  {
    title: "Profile Review & Counselling",
    text: "A free one-on-one session to understand your goals and plan the right path.",
    href: "/service-archive-page",
    icon: "profile",
  },
  {
    title: "University & Course Selection",
    text: "Shortlist universities and courses that match your profile, budget and career plans.",
    href: "/admission-support",
    icon: "university",
  },
  {
    title: "Application Assistance",
    text: "Documents, SOPs and applications prepared and submitted on time.",
    href: "/admission-support",
    icon: "application",
  },
  {
    title: "Scholarship Guidance",
    text: "Find the scholarships you qualify for and apply with confidence.",
    href: "/scholarships",
    icon: "scholarship",
  },
  {
    title: "Visa Assistance",
    text: "Step-by-step help with your student visa file, from documents to interview.",
    href: "/visa-services",
    icon: "visa",
  },
  {
    title: "Pre-Departure Support",
    text: "Accommodation, health insurance and travel sorted before you fly.",
    href: "/student-accommodations",
    icon: "departure",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#290098] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:px-8 xl:grid-cols-[calc(24*var(--bu))_1fr] xl:gap-[calc(3*var(--bu))] xl:py-[calc(5*var(--bu))]">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/80 xl:text-[length:calc(0.77*var(--bu))]">
            Our Services
          </p>
          <h2 className="mt-2 max-w-[calc(22*var(--bu))] text-3xl font-bold leading-tight xl:mt-[calc(0.6*var(--bu))] xl:text-[length:calc(1.95*var(--bu))] xl:leading-[calc(2.4*var(--bu))]">
            Everything you need to Study Abroad, in One Place.
          </h2>
          <hr className="mt-5 w-24 border-t-2 border-accent xl:mt-[calc(1.45*var(--bu))] xl:w-[calc(6*var(--bu))]" />
          <p className="mt-5 max-w-[calc(24*var(--bu))] text-sm leading-relaxed text-white/85 xl:mt-[calc(1.45*var(--bu))] xl:text-[length:calc(1*var(--bu))] xl:leading-[calc(1.55*var(--bu))]">
            From your first conversation to your departure, get expert support
            across your study abroad journey.
          </p>
          <Link
            href="/service-archive-page"
            className="group mt-6 inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-accent hover:bg-accent xl:mt-[calc(1.8*var(--bu))] xl:text-[length:calc(0.95*var(--bu))]"
          >
            View All Services
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-[calc(1.3*var(--bu))]">
          {services.map(({ title, text, href, icon }) => (
            <li key={icon}>
              {/* Card: lifts on hover (and keyboard focus), its icon turns orange and the arrow slides */}
              <Link
                href={href}
                className="group flex h-full flex-col rounded-2xl border-b-4 border-transparent bg-white p-5 text-neutral-900 shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_14px_30px_rgba(0,0,0,0.3)] focus-visible:-translate-y-1.5 focus-visible:border-accent xl:rounded-[calc(1.1*var(--bu))] xl:p-[calc(1.5*var(--bu))]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#290098]/[0.08] text-[#290098] transition-colors duration-300 group-hover:bg-accent group-hover:text-white group-focus-visible:bg-accent group-focus-visible:text-white xl:h-[calc(3.1*var(--bu))] xl:w-[calc(3.1*var(--bu))]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 xl:h-[calc(1.6*var(--bu))] xl:w-[calc(1.6*var(--bu))]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {icons[icon]}
                  </svg>
                </span>
                <h3 className="mt-4 text-[17px] font-bold leading-snug xl:mt-[calc(1.1*var(--bu))] xl:text-[length:calc(1.15*var(--bu))]">
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 xl:text-[length:calc(0.88*var(--bu))]">
                  {text}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent xl:mt-[calc(1*var(--bu))] xl:text-[length:calc(0.88*var(--bu))]">
                  Learn More
                  <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
