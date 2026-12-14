import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";
import { zoomIn } from "@/lib/motion";
import { destinations } from "@/data/countries";

// PFEC logo in the middle with the round country flags turning around it like a wheel.
// The ring turns (animate-wheel) and each flag turns back the other way (animate-wheel-reverse), so the flags stay upright.
// Hovering the wheel pauses it, so a flag can be clicked; each flag links to its "Study in <country>" page.
// --r is the distance from the centre to the flags: it matches the dashed orbit line (inset-7 / sm:inset-8).
// dark: for a dark background (e.g. the blue scholarship banner) - the orbit line and the glow are white.
export default function FlagWheel({ countries = destinations, dark = false }) {
  const step = 360 / countries.length;

  return (
    <motion.div
      {...zoomIn(0.15)}
      // size-64 on very small phones (under 360px), where size-72 is wider than the room it has
      className="group relative mx-auto size-64 [--r:100px] min-[360px]:size-72 min-[360px]:[--r:116px] sm:size-[22rem] sm:[--r:144px]"
    >
      {/* Orbit line the flags travel on */}
      <span
        aria-hidden="true"
        className={`absolute inset-7 rounded-full border-2 border-dashed sm:inset-8 ${dark ? "border-white/30" : "border-indigo/20"}`}
      />

      {/* Turning ring of flags */}
      <div className="absolute inset-0 animate-wheel group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {countries.map((country, i) => (
          <div
            key={country.href}
            className="absolute left-1/2 top-1/2 -ml-5 -mt-5 size-10 sm:-ml-6 sm:-mt-6 sm:size-12"
            style={{ transform: `rotate(${i * step}deg) translateY(calc(-1 * var(--r))) rotate(${-i * step}deg)` }}
          >
            <Link
              href={country.href}
              title={country.label}
              aria-label={country.label}
              className="block size-full animate-wheel-reverse rounded-full bg-white p-0.5 shadow-md ring-1 ring-black/5 transition-shadow duration-300 group-hover:[animation-play-state:paused] hover:shadow-xl hover:ring-2 hover:ring-accent motion-reduce:animate-none"
            >
              <Image
                src={country.flag}
                alt=""
                width={48}
                height={48}
                className="size-full rounded-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </Link>
          </div>
        ))}
      </div>

      {/* PFEC logo in the centre, glowing like a bulb in the PFEC blues: a glow layer behind the circle fades in and
          out (animate-bulb-glow) while the logo zooms in and out (animate-logo-pulse) - see globals.css */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 m-auto size-32 animate-bulb-glow rounded-full motion-reduce:animate-none sm:size-36 ${dark ? "shadow-bulb-glow-white" : "shadow-bulb-glow"}`}
      />
      <div className="absolute inset-0 m-auto flex size-32 items-center justify-center overflow-hidden rounded-full bg-white p-4 sm:size-36">
        <Image
          src="/images/pfec_ ind_footer_logo.webp"
          alt="PFEC Global"
          width={500}
          height={201}
          sizes="144px"
          className="relative h-auto w-full animate-logo-pulse drop-shadow-[0_0_6px_rgb(21_15_146/0.3)] motion-reduce:animate-none"
        />
      </div>
    </motion.div>
  );
}
