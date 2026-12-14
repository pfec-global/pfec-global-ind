import Link from "next/link";
import { serviceItems } from "@/data/services";

// Outline icons (24×24) for the service cards.
const icons = {
  university: <path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10h20L12 3z" />,
  health: (
    <>
      <path d="M12 21s-7-4.4-7-10V5l7-2 7 2v6c0 5.6-7 10-7 10z" />
      <path d="M12 8v6M9 11h6" />
    </>
  ),
  accommodation: (
    <>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9v12h14V9M10 21v-6h4v6" />
    </>
  ),
  visa: (
    <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  ),
};

// One card per service of the "Our Services" menu (src/data/services.js), in its order and with its names,
// so this section always matches the menu. Each card adds a line of text and an icon.
const details = {
  "/admission-support": {
    text: "Shortlist universities and courses that fit your profile, then get your applications prepared and submitted on time.",
    icon: "university",
  },
  "/health-insurance": {
    text: "Choose the right student health insurance for your destination, visa and budget.",
    icon: "health",
  },
  "/student-accommodations": {
    text: "Find safe, comfortable student housing near your university before you fly.",
    icon: "accommodation",
  },
  "/visa-services": {
    text: "Step-by-step help with your student visa file, from documents to interview.",
    icon: "visa",
  },
};
const services = serviceItems.map(({ label, href }) => ({ title: label, href, ...details[href] }));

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

        <ul className="grid gap-4 sm:grid-cols-2 xl:gap-[calc(1.3*var(--bu))]">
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
