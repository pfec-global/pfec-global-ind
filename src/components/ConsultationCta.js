import Link from "next/link";

// "Not sure where to start?" line with a "Book a FREE Consultation" button, centred on the light grey background.
// Used between "5 Reasons" and "Factors to Consider" on the destination and scholarships pages.
// data-consultation: the button opens the consultation popup (ConsultationModal.js); /#contact without JavaScript.
// On hover an orange fill sweeps in from the left behind the text.
export default function ConsultationCta() {
  return (
    <section className="bg-[#f9f9f9] px-4 pb-12 text-center lg:pb-16">
      <p className="text-sm text-ink/70 sm:text-base">
        Not sure where to start? Our team of experts can provide free end-to-end assistance
      </p>
      <Link
        href="/#contact"
        data-consultation
        className="group relative isolate mt-4 inline-flex items-center gap-3 overflow-hidden rounded-lg border border-accent px-5 py-2.5 text-sm font-semibold text-accent transition-colors duration-300 hover:text-white focus-visible:text-white before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:before:scale-x-100 focus-visible:before:scale-x-100"
      >
        Book a FREE Consultation
        <svg className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 12h16m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </section>
  );
}
