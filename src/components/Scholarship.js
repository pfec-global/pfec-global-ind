import Link from "next/link";
import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";
import FlagWheel from "@/components/FlagWheel";

// Blue "up to 50% Scholarship" banner.
// wheel (the destination page): split in two - the text on one half, the turning wheel of country flags around the
// PFEC logo on the other. Without it, the text alone is centred (the scholarships page).
export default function Scholarship({ wheel = false }) {
  const text = (
    <>
      <motion.h2
        {...fadeUp()}
        className={`text-balance text-2xl font-semibold leading-snug sm:text-3xl ${wheel ? "mx-auto max-w-xl lg:mx-0" : "mx-auto max-w-3xl"}`}
      >
        You may be eligible for up to 50% Scholarship at a renowned University Abroad
      </motion.h2>
      <motion.p {...fadeUp(0.15)} className="mt-4 text-sm text-white/85 sm:text-base">
        Check your eligibility and receive end to end assistance for FREE!
      </motion.p>
      <motion.div {...fadeUp(0.3)} className="mt-6">
        {/* data-consultation: opens the registration popup (see ConsultationModal) */}
        <Link
          href="#"
          data-consultation
          className="group inline-flex items-center gap-3 rounded-lg bg-accent px-5 py-3 text-sm font-semibold shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30"
        >
          Get Started
          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 12h16m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </motion.div>
    </>
  );

  if (!wheel) {
    return <section className="bg-indigo px-4 py-12 text-center text-white sm:px-6 lg:py-16">{text}</section>;
  }

  // Text on the left and the wheel on the right on laptops; on smaller screens the wheel sits below the text
  return (
    <section className="overflow-hidden bg-indigo py-12 text-white lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="text-center lg:text-left">{text}</div>
        <FlagWheel dark />
      </div>
    </section>
  );
}
