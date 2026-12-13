import Link from "next/link";
import * as motion from "motion/react-client";
import { LuArrowRight } from "react-icons/lu";
import { fadeUp } from "@/lib/motion";

// "Limited Seats" call to action for the event pages: a red warning sign that gently pulses, the heading, two lines
// and a "Get Started for Free" button (opens the consultation popup). Edit the words here.
const CONTENT = {
  heading: "Limited Seats Available at top universities!",
  lines: [
    "This is your best chance to apply for upcoming intakes before deadlines close.",
    "By applying with our assistance, you will get faster acceptances and up to 100% scholarship!",
  ],
  button: "Get Started for Free",
};

// Rounded red warning triangle with a white "!"
function WarningSign() {
  return (
    <svg viewBox="0 0 64 58" className="h-16 w-[4.4rem] drop-shadow-[0_10px_14px_rgba(233,75,60,0.35)]" aria-hidden="true">
      <defs>
        <linearGradient id="event-seats-warning" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2624f" />
          <stop offset="100%" stopColor="#d23a2c" />
        </linearGradient>
      </defs>
      <path
        d="M27.7 4.6a5 5 0 0 1 8.6 0l25 43.4A5 5 0 0 1 57 55.5H7A5 5 0 0 1 2.7 48z"
        fill="url(#event-seats-warning)"
      />
      <rect x="29.2" y="17" width="5.6" height="22" rx="2.8" fill="#fff" />
      <circle cx="32" cy="46" r="3.4" fill="#fff" />
    </svg>
  );
}

// heading, lines and button can be passed in to show different words; without them the ones above are used
export default function EventSeats({ heading = CONTENT.heading, lines = CONTENT.lines, button = CONTENT.button }) {
  return (
    <section className="bg-[#ffeceb] py-14 lg:py-20">
      <motion.div {...fadeUp()} className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* The sign swings slightly and pulses, to catch the eye (still for visitors who turn motion off) */}
        <motion.div
          className="mx-auto w-fit"
          animate={{ scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
        >
          <WarningSign />
        </motion.div>

        <h2 className="mt-6 text-2xl font-bold leading-tight text-navy sm:text-3xl">{heading}</h2>
        <div className="mt-4 space-y-1 text-sm leading-7 text-ink/70 sm:text-base">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        {/* data-consultation: opens the consultation popup (ConsultationModal) */}
        <Link
          href="#contact"
          data-consultation
          className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40"
        >
          {button}
          <LuArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
        </Link>
      </motion.div>
    </section>
  );
}
