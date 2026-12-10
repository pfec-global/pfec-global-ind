"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LuCircleCheck, LuGlobe, LuHouse, LuX } from "react-icons/lu";
import { takeLeadSent } from "@/lib/leadForm";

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

// Content of /thank-you/. When LOCKED, shown only right after the registration form was sent (the mark saved by
// prepareLeadForm in src/lib/leadForm.js); otherwise the visitor is sent to the home page.
// Shows a short "submitted" toast in the top right corner, which closes after 5 seconds or with its X.
export default function ThankYou() {
  const router = useRouter();
  // null on the server and while the page loads, then true/false in the browser
  const allowed = useSyncExternalStore(noSubscribe, readLeadSent, () => null);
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
      {/* Indigo band with a faint wave along the bottom and soft shapes behind the card
          (both pictures are see-through white, so they only show on a dark background) */}
      <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-indigo px-4 py-16 sm:px-6">
        <Image
          src="/images/thank-you/wave.png"
          alt=""
          width={2880}
          height={830}
          sizes="100vw"
          className="pointer-events-none absolute bottom-0 left-0 w-full select-none"
        />
        <Image
          src="/images/thank-you/shapes.png"
          alt=""
          width={1128}
          height={545}
          sizes="(min-width: 768px) 48rem, 100vw"
          className="pointer-events-none absolute left-1/2 top-1/2 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 select-none opacity-50"
        />

        <div className="relative mx-auto w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-[0_10px_30px_rgba(0,0,0,0.25)] sm:p-10">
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
                  animate={reduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: [0, 0, 1, 1, 1, 1], opacity: [0, 1, 1, 1, 1, 0] }}
                  transition={tickLoop}
                />
                <motion.path
                  d="m9 12 2 2 4-4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={reduceMotion ? { pathLength: 1, opacity: 1 } : { pathLength: [0, 0, 0, 1, 1, 1], opacity: [0, 0, 1, 1, 1, 0] }}
                  transition={tickLoop}
                />
              </svg>
            </motion.span>
          </div>
          <h1 className="mt-5 font-jakarta text-2xl font-bold text-ink sm:text-3xl">Thank You!</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
            Your details have been received. One of our counsellors will get in touch with you soon to help you take
            the next step.
          </p>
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
      </section>

      {/* Toast, top right, above the sticky navbar (z-50) */}
      <div className="pointer-events-none fixed right-4 top-4 z-[60] sm:right-6 sm:top-6" role="status" aria-live="polite">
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
