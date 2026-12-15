"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  LuArrowRight,
  LuCircleCheck,
  LuClock,
  LuGlobe,
  LuHouse,
  LuMail,
  LuMapPin,
  LuNavigation,
  LuPhone,
  LuX,
} from "react-icons/lu";
import { readLeadDetails, takeLeadSent } from "@/lib/leadForm";
import FlagWheel from "@/components/FlagWheel";
import { destinations } from "@/data/countries";
import { branches } from "@/data/branches";

const TOAST_MS = 5000; // how long the toast stays before closing by itself

// Green tick loop, 2.6s: outline draws (5-30%), tick draws (30-45%), both hold, then fade (85-100%); 0.4s pause
const TICK_LOOP = {
  duration: 2.6,
  times: [0, 0.05, 0.3, 0.45, 0.85, 1],
  ease: "easeOut",
  delay: 0.2,
  repeat: Infinity,
  repeatDelay: 0.4,
};

// true: the page only opens right after the form was sent (anything else goes to the home page).
// false: anyone can open /thank-you/ directly.
const LOCKED = false;

// The mark is taken away when read, so it is read once per page load and kept here
let leadSent;
const readLeadSent = () => (leadSent ??= takeLeadSent()) || !LOCKED;
const noSubscribe = () => () => {};

// The answers the visitor just sent (src/lib/leadForm.js), read once per page load; null when there are none
let leadDetails;
const readDetails = () => (leadDetails === undefined ? (leadDetails = readLeadDetails()) : leadDetails);
const OFFICE_LABEL = "Your Nearest PFEC Office";

// Content of /thank-you/. When LOCKED, shown only right after the registration form was sent (the mark saved by
// prepareLeadForm in src/lib/leadForm.js); otherwise the visitor is sent to the home page.
// Shows a short "submitted" toast in the top right corner, which closes after 5 seconds or with its X.
// Background of the hero: soft coloured lights drifting slowly, and small sparkles that twinkle and float up.
// Fixed positions (in % of the hero), so it looks the same on every visit. Still for visitors who turn off motion.
const ORBS = [
  { className: "left-[-8rem] top-[-6rem] size-[26rem] bg-accent/30", x: [0, 120, 40, 0], y: [0, 60, 140, 0], duration: 22 },
  { className: "right-[-6rem] top-[10%] size-[22rem] bg-sky-400/25", x: [0, -100, -30, 0], y: [0, 90, -20, 0], duration: 18 },
  { className: "bottom-[-8rem] left-[35%] size-[28rem] bg-violet-400/25", x: [0, 80, -90, 0], y: [0, -70, -30, 0], duration: 26 },
];
const SPARKLES = [
  [6, 18, 3], [14, 72, 2], [22, 40, 4], [31, 85, 2], [38, 12, 3], [47, 62, 2], [55, 30, 3], [61, 90, 4],
  [68, 15, 2], [74, 55, 3], [82, 28, 2], [88, 78, 3], [94, 45, 2], [10, 52, 2], [50, 8, 2], [78, 92, 2],
].map(([left, top, size], i) => ({ left, top, size, delay: (i * 0.7) % 5, duration: 4 + (i % 4) }));

function HeroBackground({ still }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {ORBS.map(({ className, x, y, duration }) => (
        <motion.span
          key={className}
          className={`absolute rounded-full blur-3xl ${className}`}
          animate={still ? undefined : { x, y, scale: [1, 1.12, 0.95, 1] }}
          transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      {SPARKLES.map(({ left, top, size, delay, duration }) => (
        <motion.span
          key={`${left}-${top}`}
          className="absolute rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.6)]"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
          initial={{ opacity: still ? 0.5 : 0 }}
          animate={still ? undefined : { opacity: [0, 0.9, 0], y: [0, -40], scale: [0.6, 1.2, 0.6] }}
          transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

// The visitor's nearest office (picked in the form), as a wide strip under the hero: a welcome to visit, its
// address, phone, email and hours, and links to the branch's own page (/study-abroad-consultant-in-<city>/) and to
// directions in Google Maps. Details on the left and buttons on the right on desktop; stacked on phones.
function BranchBox({ branch, branchKey }) {
  const { city } = branch;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.mapQuery)}`;
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-2xl bg-white p-6 text-left shadow-[0_10px_30px_rgba(0,0,0,0.18)] sm:p-7 lg:flex-row lg:items-center lg:gap-10">
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-indigo">Your nearest office</p>
        <p className="mt-1 font-jakarta text-xl font-bold text-ink">PFEC Global {city}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink/75">
          Prefer to talk face to face? You&apos;re always welcome at our {city} office for a free one-on-one counselling
          session &ndash; our team would love to meet you.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-neutral-200 pt-4 text-[13px] text-neutral-700">
          <li className="flex gap-2">
            <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
            <span>{branch.addressLines.join(" ")}</span>
          </li>
          <li className="flex items-center gap-2">
            <LuPhone className="h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
            <a href={branch.phoneHref} className="whitespace-nowrap font-semibold text-ink hover:text-accent">
              {branch.phone}
            </a>
          </li>
          {branch.email && (
            <li className="flex min-w-0 items-center gap-2">
              <LuMail className="h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
              <a href={`mailto:${branch.email}`} className="break-all font-semibold text-ink hover:text-accent">
                {branch.email}
              </a>
            </li>
          )}
          {branch.hours?.length > 0 && (
            <li className="flex gap-2">
              <LuClock className="mt-0.5 h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
              <span>{branch.hours.join(" · ")}</span>
            </li>
          )}
        </ul>
      </div>
      <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:w-56 lg:flex-col">
        <Link
          href={`/study-abroad-consultant-in-${branchKey}/`}
          className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-indigo px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:opacity-90"
        >
          Visit PFEC {city}
          <LuArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-indigo/25 px-4 py-3 text-sm font-semibold text-indigo transition duration-300 hover:bg-indigo/5"
        >
          <LuNavigation className="h-4 w-4" aria-hidden="true" />
          Get directions
        </a>
      </div>
    </div>
  );
}

export default function ThankYou() {
  const router = useRouter();
  // null on the server and while the page loads, then true/false in the browser
  const allowed = useSyncExternalStore(noSubscribe, readLeadSent, () => null);
  // The visitor's own answers: shown in the card when the form was just sent in this tab
  const details = useSyncExternalStore(noSubscribe, readDetails, () => null);
  const firstName = details?.name?.split(/\s+/)[0];
  const office = details?.answers?.find((answer) => answer.label === OFFICE_LABEL)?.value;
  // The branch of the office the visitor picked (Ahmedabad, Kolkata, Pune - src/data/branches.js), if it has one
  const branchKey = office?.trim().toLowerCase();
  const branch = branchKey ? branches[branchKey] : null;
  const answers = details?.answers?.filter((answer) => answer.label !== OFFICE_LABEL) ?? [];
  // "+919876543210" -> "+91 98765 43210"
  const phone = details?.mobile?.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2");
  const [toastClosed, setToastClosed] = useState(false);
  const toast = allowed && !toastClosed;
  const reduceMotion = useReducedMotion();
  const tickLoop = reduceMotion ? { duration: 0 } : TICK_LOOP;

  useEffect(() => {
    if (allowed === false) router.replace("/");
  }, [allowed, router]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToastClosed(true), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  // Nothing is shown until it is known that the form was sent (no flash before going to the home page)
  if (!allowed) return <section className="min-h-[60vh] bg-indigo" aria-hidden="true" />;

  return (
    <>
      {/* Indigo band with a faint wave along the bottom (a see-through white picture, so it only shows on a dark
          background). public/images/thank-you/shapes.png is no longer used: it clashed with the flag wheel. */}
      <section
        className={`relative flex min-h-[60vh] items-center overflow-hidden bg-indigo px-4 pt-16 sm:px-6 ${
          branch ? "pb-28" : "pb-16"
        }`}
      >
        <HeroBackground still={reduceMotion} />
        <Image
          src="/images/thank-you/wave.png"
          alt=""
          width={2880}
          height={830}
          sizes="100vw"
          className="pointer-events-none absolute bottom-0 left-0 w-full select-none"
        />

        {/* The card, with the turning wheel of country flags beside it (as on the Awards page; below it on phones and
            tablets). The wheel uses its dark-background look: white orbit line and glow. */}
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-10 lg:flex-row lg:justify-between lg:gap-12">
          <div
            className={`relative w-full rounded-2xl bg-white p-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.25)] sm:p-10 ${
              details ? "max-w-2xl" : "max-w-lg"
            }`}
          >
            {/* Green tick: the circle pops in once, then its outline and the tick draw themselves, hold, fade and draw
              again, over and over (same shapes as LuCircleCheck). Drawn once, without the loop, for "reduce motion".
              It glows softly all the time, and a green glow swells out and fades each time the tick is complete. */}
            <div className="relative mx-auto h-14 w-14">
              {!reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-green-400 blur-md"
                  initial={{ scale: 1, opacity: 0 }}
                  animate={{ scale: [1, 1, 1.8, 1.8], opacity: [0, 0.7, 0, 0] }}
                  transition={{ ...TICK_LOOP, times: [0, 0.45, 0.85, 1] }}
                />
              )}
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="relative flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-600 shadow-[0_0_24px_rgba(34,197,94,0.45)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-8 w-8"
                  aria-hidden="true"
                >
                  <motion.circle
                    cx="12"
                    cy="12"
                    r="10"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      reduceMotion
                        ? { pathLength: 1, opacity: 1 }
                        : {
                            pathLength: [0, 0, 1, 1, 1, 1],
                            opacity: [0, 1, 1, 1, 1, 0],
                          }
                    }
                    transition={tickLoop}
                  />
                  <motion.path
                    d="m9 12 2 2 4-4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={
                      reduceMotion
                        ? { pathLength: 1, opacity: 1 }
                        : {
                            pathLength: [0, 0, 0, 1, 1, 1],
                            opacity: [0, 0, 1, 1, 1, 0],
                          }
                    }
                    transition={tickLoop}
                  />
                </svg>
              </motion.span>
            </div>
            <h1 className="mt-5 font-jakarta text-2xl font-bold text-ink sm:text-3xl">
              Thank You{firstName ? `, ${firstName}` : ""}!
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
              {details ? (
                <>
                  Your details have been received. A counsellor from our{" "}
                  {office ? <strong className="font-semibold text-ink">{office}</strong> : "nearest"} office will call
                  you
                  {details.mobile ? (
                    <>
                      {" "}
                      on <strong className="whitespace-nowrap font-semibold text-ink">{phone}</strong>
                    </>
                  ) : null}{" "}
                  soon to help you take the next step.
                </>
              ) : (
                "Your details have been received. One of our counsellors will get in touch with you soon to help you take the next step."
              )}
            </p>

            {/* What the visitor sent, so they can check it (only when the form was just sent in this tab) */}
            {details && (
              <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-5 text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo">Your enquiry</p>
                <dl className="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  {answers.map(({ label, value }) => (
                    <div key={label} className="min-w-0">
                      <dt className="text-[12px] text-neutral-500">{label}</dt>
                      <dd className="mt-0.5 font-semibold text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
                {(details.email || details.mobile) && (
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-neutral-200 pt-4 text-[13px] text-neutral-600">
                    {details.email && (
                      <span className="flex min-w-0 items-center gap-2 break-all">
                        <LuMail className="h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
                        {details.email}
                      </span>
                    )}
                    {details.mobile && (
                      <span className="flex items-center gap-2">
                        <LuPhone className="h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
                        {phone}
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-[#d93f2d]"
              >
                <LuHouse className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
              <Link
                href="/destination-page/"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 px-5 py-3 text-sm font-semibold text-ink transition duration-300 hover:border-neutral-400 hover:bg-neutral-50"
              >
                <LuGlobe className="h-4 w-4" aria-hidden="true" />
                Explore Destinations
              </Link>
            </div>
          </div>

          {/* The wheel on a soft round glow, with a caption under it */}
          <div className="relative flex shrink-0 flex-col items-center lg:w-[26rem]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[11rem] size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.05)_45%,transparent_70%)] max-sm:top-[9rem] max-sm:size-[20rem]"
            />
            <FlagWheel dark />
            <p className="relative mt-4 max-w-xs text-center text-sm leading-relaxed text-white/80">
              <span className="font-semibold text-white">{destinations.length} study destinations</span>, one team
              to guide you all the way.
            </p>
          </div>
        </div>
      </section>

      {/* The office the visitor picked: a wide strip that overlaps the bottom of the hero */}
      {branch && (
        <div className="relative z-10 -mt-20 px-4 sm:px-6">
          <BranchBox branch={branch} branchKey={branchKey} />
        </div>
      )}

      {/* Toast, top right, above the sticky navbar (z-50) */}
      <div
        className="pointer-events-none fixed right-4 top-4 z-[60] sm:right-6 sm:top-6"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-auto flex w-[min(20rem,calc(100vw-2rem))] items-start gap-3 rounded-xl border border-neutral-200 bg-white p-4 shadow-lg"
            >
              <LuCircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-600" aria-hidden="true" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-ink">Form submitted</p>
                <p className="mt-0.5 text-[13px] text-neutral-600">We&apos;ve received your details.</p>
              </div>
              <button
                type="button"
                onClick={() => setToastClosed(true)}
                aria-label="Close"
                className="cursor-pointer rounded p-0.5 text-neutral-400 transition hover:text-ink"
              >
                <LuX className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
