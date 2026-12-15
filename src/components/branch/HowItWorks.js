"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import * as motion from "motion/react-client";
import {
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

// Icons are in public/images/branch/how_it_work; each title is split into its two lines, as in the design.
const steps = [
  { icon: "1.png", title: ["Request a callback", "through the form"] },
  {
    icon: "2.png",
    title: ["Our team contacts you to", "understand your needs"],
  },
  { icon: "3.png", title: ["We recommend the", "right IELTS option"] },
  { icon: "4.png", title: ["Availability Check", "and Registration"] },
];

// Desktop (steps in a row): the section stops on screen just below the navbar and the steps play with the scroll -
// each step appears, then its line fills to the next; the button follows the last step. Then the page scrolls on.
// Phones and tablets: the section scrolls normally and each step fades in as it comes into view.
const DESKTOP = "(min-width: 1024px)";
const subscribe = (callback) => {
  const query = matchMedia(DESKTOP);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};
const useDesktop = () =>
  useSyncExternalStore(
    subscribe,
    () => matchMedia(DESKTOP).matches,
    () => false,
  );

// Desktop timeline, in "units" of scroll while the section is held: each step takes 1 unit to appear,
// then its line fills for 2.5 units until the next step; the button takes the last unit.
const STEP_UNITS = 3.5;
const TOTAL_UNITS = steps.length * STEP_UNITS + 1;
const at = (units) => units / TOTAL_UNITS;
// How long the page must be still (ms) before the hold is removed
const IDLE_MS = 300;
const ease = [0.22, 1, 0.36, 1];
// Plays when the list is a little way into the screen, once per visit
const viewport = { once: true, margin: "0px 0px -15% 0px" };

function StepContent({ icon, title, i, fill }) {
  return (
    <>
      <p className="text-center text-5xl font-bold leading-none text-[#d9d9d9] lg:text-left xl:text-[length:calc(3.2*var(--bu))]">
        {String(i + 1).padStart(2, "0")}
      </p>

      {/* Centred on phones and tablets; on desktop it lines up on the left with the line after it */}
      <div className="mt-2 flex items-center justify-center lg:justify-start xl:mt-[calc(0.6*var(--bu))]">
        {/* The picture includes its own soft shadow, so on desktop it is pulled left to line up with the text */}
        <Image
          src={`/images/branch/how_it_work/${icon}`}
          alt=""
          width={126}
          height={126}
          className="-my-2 h-[calc(4.5*var(--bu))] w-[calc(4.5*var(--bu))] shrink-0 lg:-ml-2 xl:-ml-[calc(0.55*var(--bu))] xl:h-[calc(5.3*var(--bu))] xl:w-[calc(5.3*var(--bu))]"
        />
        {/* Line to the next step - desktop only, not after the last step. It fills from the left as you scroll. */}
        {i < steps.length - 1 && (
          <span className="relative ml-2 mr-5 hidden h-[calc(0.55*var(--bu))] flex-1 overflow-hidden rounded-full bg-[#ececf8] lg:block xl:ml-[calc(0.4*var(--bu))] xl:mr-[calc(1.2*var(--bu))]">
            <motion.span
              style={{ scaleX: fill }}
              className="absolute inset-0 origin-left rounded-full bg-linear-to-r from-[#1d0b8f] to-[#e6e6f7]"
            />
          </span>
        )}
      </div>

      <h3 className="mt-3 text-center text-lg font-bold leading-snug text-[#290098] lg:text-left xl:mt-[calc(0.9*var(--bu))] xl:text-[length:calc(1.2*var(--bu))] xl:leading-[calc(1.5*var(--bu))]">
        {title[0]}
        <br />
        {title[1]}
      </h3>
    </>
  );
}

// Desktop: the step appears, then its line fills, as the section is scrolled.
function ScrollStep({ step, i, progress, still }) {
  const start = at(i * STEP_UNITS);
  const shown = at(i * STEP_UNITS + 1);
  const next = at((i + 1) * STEP_UNITS);
  const opacity = useTransform(progress, [start, shown], [0, 1]);
  const y = useTransform(progress, [start, shown], [still ? 0 : 40, 0]);
  const fill = useTransform(progress, [shown, next], [0, 1]);
  return (
    <motion.li style={{ opacity, y }}>
      <StepContent {...step} i={i} fill={fill} />
    </motion.li>
  );
}

export default function HowItWorks() {
  const ref = useRef(null);
  const desktop = useDesktop();
  const still = useReducedMotion();
  // 0 when the section reaches the bottom of the navbar (80px from the top), 1 when it starts to scroll away
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80px", "end end"],
  });
  // The furthest point reached: scrolling back up never undoes a step that has already played.
  const progress = useMotionValue(0);
  // Once all 4 steps have played the stop is removed, so later passes (up or down) scroll straight through.
  // It is removed only after the section has fully left the screen, so the change is never seen.
  const [done, setDone] = useState(false);
  const finished = useRef(false);
  // Height removed above the screen, to scroll back by (null when the section is below the screen)
  const removed = useRef(null);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (value > progress.get()) progress.set(value);
    if (value >= 1) finished.current = true;
  });

  // Removed only once the section is off screen AND the page has stopped scrolling: changing the page height (and
  // scrolling back by it) in the middle of a scroll interrupts it, which shows as a jerk on the next section.
  useEffect(() => {
    if (!desktop || done) return;
    const section = ref.current;
    let outside = false;
    let timer;
    const release = () => {
      if (!outside || !finished.current) return;
      const box = section.getBoundingClientRect();
      // Above the screen: the page below moves up when the section gets shorter, so remember its height
      removed.current = box.bottom <= 0 ? box.height : null;
      // Chrome and Firefox would also correct the scroll by themselves ("scroll anchoring"), and the two corrections
      // together move the page; it is turned off for this one change, and the correction below is the only one
      if (removed.current !== null) document.documentElement.style.overflowAnchor = "none";
      setDone(true);
    };
    // Waits for a short pause in the scrolling, restarted by every scroll
    const releaseWhenStill = () => {
      clearTimeout(timer);
      timer = setTimeout(release, IDLE_MS);
    };
    const observer = new IntersectionObserver(([entry]) => {
      outside = !entry.isIntersecting;
      if (outside) releaseWhenStill();
    });
    observer.observe(section);
    window.addEventListener("scroll", releaseWhenStill, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", releaseWhenStill);
      clearTimeout(timer);
    };
  }, [desktop, done]);

  // Scroll by the height that was removed above the screen, so what is on screen stays exactly where it was
  useLayoutEffect(() => {
    if (!done || removed.current === null) return;
    window.scrollBy({
      top: ref.current.offsetHeight - removed.current,
      behavior: "instant",
    });
    removed.current = null;
    requestAnimationFrame(() => document.documentElement.style.removeProperty("overflow-anchor"));
  }, [done]);

  const pinned = desktop && !done;
  const ctaOpacity = useTransform(
    progress,
    [at(TOTAL_UNITS - 1), at(TOTAL_UNITS)],
    [0, 1],
  );
  const ctaY = useTransform(
    progress,
    [at(TOTAL_UNITS - 1), at(TOTAL_UNITS)],
    [still ? 0 : 24, 0],
  );

  return (
    // Desktop, until the steps have played: the section is 250% of the screen tall; its content sticks below the
    // navbar for the extra scrolling, which drives the steps. The content sits at the top, so the heading is always in view.
    <section
      id="how-it-works"
      ref={ref}
      className={`bg-white ${pinned ? "h-[250vh]" : ""}`}
    >
      <div className={pinned ? "sticky top-20 h-[calc(100vh-5rem)]" : ""}>
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 xl:pb-[calc(3.8*var(--bu))] xl:pt-[calc(4.3*var(--bu))]">
          <h2 className="text-center text-3xl font-bold text-[#290098] xl:text-[length:calc(1.95*var(--bu))]">
            How Does it Work?
          </h2>

          <ol className="mx-auto mt-10 grid max-w-[calc(97.5*var(--bu))] gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0 xl:mt-[calc(3.6*var(--bu))]">
            {steps.map((step, i) =>
              desktop ? (
                <ScrollStep
                  key={step.icon}
                  step={step}
                  i={i}
                  progress={progress}
                  still={still}
                />
              ) : (
                <motion.li
                  key={step.icon}
                  initial={{ opacity: 0, y: still ? 0 : 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewport}
                  transition={{ duration: 0.6, delay: (i % 2) * 0.15, ease }}
                >
                  <StepContent {...step} i={i} fill={1} />
                </motion.li>
              ),
            )}
          </ol>

          {/* Desktop: shows after the last step, with the scroll. Phones and tablets: always shown. */}
          <motion.div
            style={desktop ? { opacity: ctaOpacity, y: ctaY } : undefined}
            className="mt-12 text-center xl:mt-[calc(3.6*var(--bu))]"
          >
            <p className="text-sm text-neutral-800 xl:text-[length:calc(1*var(--bu))]">
              Interested in Australia? We can check your eligibility and guide
              you on the next steps for FREE!
            </p>
            {/* data-consultation: opens the consultation popup (ConsultationModal); without JavaScript it scrolls to the form */}
            <a
              href="#consultation"
              data-consultation
              className="mt-5 inline-flex items-center gap-3 rounded-lg bg-accent px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 xl:mt-[calc(1.4*var(--bu))] xl:px-[calc(1.15*var(--bu))] xl:py-[calc(0.95*var(--bu))] xl:text-[length:calc(1*var(--bu))]"
            >
              Check Eligibility
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
