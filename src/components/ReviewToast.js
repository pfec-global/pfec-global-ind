"use client";

import { useEffect, useRef, useState } from "react";
import { reviews } from "@/data/reviews";

// Timings (ms): the first review comes once the page has settled. Each one stays while its progress bar fills
// (SHOW_MS), slides away, and the next one comes GAP_MS later.
const FIRST_DELAY = 5000;
const SHOW_MS = 5000;
const GAP_MS = 10000;
// After the × closes a review, the next one waits this long (ms)
const AFTER_CLOSE_MS = 15000;

// Every review once, in a random order (Fisher-Yates), before any comes back
function shuffledOrder(last) {
  const order = reviews.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  // The next one is taken from the end: never the one just shown
  if (order.length > 1 && order.at(-1) === last) [order[0], order[order.length - 1]] = [order.at(-1), order[0]];
  return order;
}

// Student reviews that slide into the bottom-left corner one after another, at random. A progress bar fills while
// one is shown; when it is full the review slides away and the next one comes. Hovering pauses the bar (and so
// keeps the review open); the × closes the one shown (the next comes 15 s later). Starts after the page has loaded and only
// animates transform and opacity, so it costs the page nothing.
export default function ReviewToast() {
  const [review, setReview] = useState(null);
  const [shown, setShown] = useState(false);
  const timer = useRef();
  // pause() / resume() of the running review, for hovering (set by the effect below)
  const hover = useRef({ pause() {}, resume() {} });
  const close = useRef(() => {});

  // A timer moves on to the next review; the progress bar only shows the time left, so the reviews keep coming
  // even if the bar's animation does not run. Hovering pauses both.
  useEffect(() => {
    if (reviews.length === 0) return;
    let order = [];
    let last = -1;
    let left = 0; // ms the current review still stays
    let startedAt = 0;
    let paused = false;

    const run = () => {
      startedAt = Date.now();
      timer.current = setTimeout(() => finish(), left);
    };
    // Slides the next review in: a random one, never the one just shown
    const showNext = () => {
      if (order.length === 0) order = shuffledOrder(last);
      last = order.pop();
      setReview(reviews[last]);
      // Drawn hidden first, then slid in on the next frame so the transition runs
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      left = SHOW_MS;
      if (!paused) run();
    };
    // Time is up: slide this review away, the next one follows
    const finish = (wait = GAP_MS) => {
      clearTimeout(timer.current);
      left = 0;
      startedAt = 0;
      setShown(false);
      timer.current = setTimeout(showNext, wait);
    };

    // The ×: this review slides away, the next one comes a little later
    close.current = () => finish(AFTER_CLOSE_MS);

    hover.current = {
      pause() {
        if (paused) return;
        paused = true;
        if (left > 0 && startedAt) {
          clearTimeout(timer.current);
          left = Math.max(0, left - (Date.now() - startedAt));
          startedAt = 0;
        }
      },
      resume() {
        if (!paused) return;
        paused = false;
        if (left > 0 && !startedAt) run();
      },
    };

    timer.current = setTimeout(showNext, FIRST_DELAY);
    return () => clearTimeout(timer.current);
  }, []);

  if (!review) return null;

  return (
    <aside
      aria-label="Student review"
      onMouseEnter={() => hover.current.pause()}
      onMouseLeave={() => hover.current.resume()}
      className={`group fixed bottom-3 left-3 z-40 w-[calc(100vw-5.5rem)] max-w-xs transition duration-500 ease-out motion-reduce:transition-none sm:bottom-6 sm:left-6 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      {/* Phones: a compact card (name and label on one line, two lines of the review); larger screens: roomier */}
      <div className="relative overflow-hidden rounded-xl bg-white px-3 pb-3.5 pt-2.5 pr-8 shadow-[0_8px_30px_rgba(16,6,148,0.2)] ring-1 ring-black/5 sm:rounded-2xl sm:p-4 sm:pr-9">
        <p className="flex items-baseline gap-1.5 truncate sm:block">
          <span className="truncate text-[13px] font-semibold text-ink sm:block sm:text-sm">{review.name}</span>
          <span className="shrink-0 text-[10px] font-medium text-accent-text sm:block sm:text-[11px]">Student review</span>
        </p>
        <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-ink/80 sm:mt-2.5 sm:line-clamp-3 sm:text-xs sm:leading-relaxed">
          <span aria-hidden="true" className="mr-0.5 font-serif text-sm leading-none text-accent sm:text-base">
            “
          </span>
          {review.text}
        </p>

        <button
          type="button"
          onClick={() => close.current()}
          aria-label="Close this review"
          className="absolute right-1 top-1 flex h-7 w-7 sm:right-1.5 sm:top-1.5 items-center justify-center rounded-full text-ink/50 transition hover:bg-ink/5 hover:text-ink"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* Progress bar: fills while the review is shown, the time it has left (paused while hovered) */}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-accent/15 sm:h-1">
          {shown && (
            <span
              key={review.name}
              className="toast-progress block h-full w-full origin-left rounded-r-full bg-accent group-hover:[animation-play-state:paused]"
              style={{ "--toast-ms": `${SHOW_MS}ms` }}
            />
          )}
        </span>
      </div>
    </aside>
  );
}
