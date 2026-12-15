"use client";

import Image from "next/image";
import useLoopSlider from "./useLoopSlider";

const AUTOPLAY_MS = 3500;

// More counsellors than this and the cards slide (with arrows); this many or fewer simply sit side by side.
const SLIDE_FROM = 4;

function Arrow({ label, onClick, flip }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-accent shadow-[0_2px_8px_rgba(0,0,0,0.15)] transition-transform hover:scale-105 xl:h-[calc(3*var(--bu))] xl:w-[calc(3*var(--bu))]"
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-6 w-6 ${flip ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14.5 5l-7 7 7 7" />
      </svg>
    </button>
  );
}

// One counsellor: photo and name
// fluid: takes the width of its grid column (the still layout) instead of the slider's fixed card width
function Card({ name, photo, hidden, fluid }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className={`group shrink-0 overflow-hidden rounded-lg bg-white text-neutral-900 xl:rounded-[calc(0.6*var(--bu))] ${
        fluid
          ? "w-full max-w-[calc(17.3*var(--bu))]"
          : "w-[calc(15*var(--bu))] sm:w-[calc(17*var(--bu))] xl:w-[calc(17.3*var(--bu))]"
      }`}
    >
      <div className="relative h-[calc(18*var(--bu))] overflow-hidden bg-neutral-100 xl:h-[calc(19.9*var(--bu))]">
        <Image
          src={photo}
          alt={name}
          fill
          sizes="(min-width: 1280px) 18rem, 17rem"
          draggable={false}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <p className="px-3 py-3 text-center text-lg font-bold leading-snug text-accent xl:px-[calc(0.8*var(--bu))] xl:py-[calc(0.85*var(--bu))] xl:text-[length:calc(1.25*var(--bu))]">
        {name}
      </p>
    </li>
  );
}

// The branch's own counsellors (branch.counsellors in src/data/branches.js: name and photo), each on a card with
// their name. branch is one entry of src/data/branches.js. Left out when the branch lists no counsellors.
export default function Team({ branch }) {
  const team = branch.counsellors ?? [];
  const count = team.length;
  const slider = count >= SLIDE_FROM;
  // The list is rendered twice so the track can loop without a visible jump.
  const {
    animate,
    trackStyle,
    dragProps,
    next,
    prev,
    handleTransitionEnd,
    setPaused,
  } = useLoopSlider(count, slider ? AUTOPLAY_MS : 0);

  if (count === 0) return null;

  return (
    <section id="team" className="overflow-hidden bg-accent text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:px-8 xl:grid-cols-[25rem_1fr] xl:gap-0 xl:py-[calc(5*var(--bu))]">
        <div>
          <p className="text-xs font-bold uppercase xl:text-[length:calc(0.8*var(--bu))]">
            Meet Our Team
          </p>
          <h2 className="mt-1 text-3xl font-bold leading-tight xl:text-[length:calc(1.85*var(--bu))] xl:leading-[calc(2.3*var(--bu))]">
            Your counsellors at
            <br />
            PFEC {branch.city}
          </h2>
          <p className="mt-2 max-w-[calc(24.5*var(--bu))] text-sm text-white/95 xl:mt-[calc(0.5*var(--bu))] xl:text-[length:calc(1*var(--bu))] xl:leading-[calc(1.25*var(--bu))]">
            Talk to a real person who knows your destination – in English, Hindi
            or {branch.language}.
          </p>

          {/* data-consultation: opens the consultation popup (ConsultationModal); without JavaScript it scrolls to the form */}
          <a
            href="#consultation"
            data-consultation
            className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#290098] px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 xl:mt-[calc(3.8*var(--bu))] xl:px-[calc(1*var(--bu))] xl:py-[calc(0.95*var(--bu))] xl:text-[length:calc(1*var(--bu))]"
          >
            Book FREE Appointment
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>

          {slider && (
            <div className="mt-7 flex gap-4 xl:mt-[calc(3.9*var(--bu))] xl:gap-[calc(1.5*var(--bu))]">
              <Arrow label="Previous counsellor" onClick={prev} />
              <Arrow label="Next counsellor" onClick={next} flip />
            </div>
          )}
        </div>

        <div className="min-w-0 overflow-hidden">
          {slider ? (
            // The list is rendered twice so the track can loop without a visible jump
            <ul
              onTransitionEnd={handleTransitionEnd}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              {...dragProps}
              style={trackStyle}
              className={`flex cursor-grab touch-pan-y select-none gap-4 active:cursor-grabbing [--step:calc(16*var(--bu))] sm:[--step:calc(18*var(--bu))] xl:gap-[calc(1.55*var(--bu))] xl:[--step:calc(18.85*var(--bu))] ${
                animate ? "transition-transform duration-700 ease-out" : ""
              }`}
            >
              {[...team, ...team].map((person, i) => (
                <Card key={i} {...person} hidden={i >= count} />
              ))}
            </ul>
          ) : (
            // Side by side, up to 3 in a row (2 on tablets, 1 on phones), sharing the width
            <ul className="grid grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 sm:justify-items-start xl:grid-cols-3 xl:gap-[calc(1.55*var(--bu))]">
              {team.map((person) => (
                <Card key={person.name} {...person} fluid />
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
