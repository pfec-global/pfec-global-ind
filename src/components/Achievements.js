"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LuUser, LuGem, LuCrown, LuTrophy } from "react-icons/lu";
import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";
import OfficeMap from "@/components/OfficeMap";

const stats = [
  { value: 22000, decimals: 0, suffix: "+", label: "Students Assisted", Icon: LuUser },
  { value: 550, decimals: 0, suffix: "+", label: "Partner Institutions", Icon: LuGem },
  { value: 96.7, decimals: 1, suffix: "%", label: "Visa Grants", Icon: LuCrown },
  { value: 20, decimals: 0, suffix: "", label: "Years of Expertise", Icon: LuTrophy },
];

export default function Achievements() {
  const sectionRef = useRef(null);
  // Goes from 0 to 1 over two seconds; every number is shown as value * progress
  const [progress, setProgress] = useState(0);

  // Start counting the first time the section scrolls into view
  useEffect(() => {
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / 2000, 1);
          setProgress(1 - (1 - t) ** 3); // fast at first, slows down at the end
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#f9f9f9] py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:px-8">
        <div>
          <motion.h2 {...fadeUp()} className="text-2xl font-semibold sm:text-3xl">
            Our <span className="text-indigo">Achievements</span>
          </motion.h2>

          <div className="mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} {...fadeUp(i * 0.1)} className="group">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                  <stat.Icon className="h-5 w-5" />
                </span>
                <p className="mt-3 text-2xl font-bold tabular-nums text-accent">
                  {(stat.value * progress).toLocaleString("en-US", {
                    minimumFractionDigits: stat.decimals,
                    maximumFractionDigits: stat.decimals,
                  })}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 max-w-xs text-sm text-ink/70">
            Founded in Melbourne in 2006, PFEC Global now guides students from offices in five countries – from
            choosing a course to settling in abroad.
          </p>
          {/* Same hover as the "Book a FREE Consultation" links: an orange fill sweeps in from the left behind the text */}
          <Link href="/about-pfec-global" className="group mt-3 -ml-4 relative isolate inline-flex items-center gap-3 overflow-hidden rounded-lg px-4 py-2.5 text-sm font-semibold text-accent transition-colors duration-300 hover:text-white focus-visible:text-white before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 hover:before:scale-x-100 focus-visible:before:scale-x-100">
            Learn more About us
            <svg
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 12h16m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* World map of the offices, with animated pins and labels. A little narrower on very small phones
            (under 360px), so the labels of the pins near its right edge (Bangladesh, Indonesia) stay on screen. */}
        <OfficeMap className="max-[359px]:w-[90%]" />
      </div>
    </section>
  );
}
