"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { StepsHeading, stepTexts } from "@/components/StepPieces";

// Mobile (below md): the six steps one under another, zig-zagging - picture on the left and text on the right,
// then the other way round. The "Step N" tag and the text are real text (not pictures), so they stay readable
// on a phone. Each step slides in as it comes up the screen. Tablet and desktop use StepsRow.
//
// The picture of a step sits on the slanted shape (/images/6_step_mobile/shape.png, 298 x 348). Its place and size
// on the shape are taken from the Figma mobile frame, as % of the shape: x, y = top-left corner, size = width.
const arts = [
  { x: 15, y: -3, size: 75 },
  { x: 32, y: 7, size: 49 },
  { x: 36, y: 10, size: 43 },
  { x: 34, y: 9, size: 47 },
  { x: 32, y: 10, size: 47 },
  { x: 34, y: 9, size: 47 },
];

export default function StepsColumn() {
  return (
    <div className="mx-auto max-w-xl overflow-hidden px-4 pb-10 pt-12 md:hidden">
      <StepsHeading />

      <ol className="mt-8 space-y-6 sm:space-y-8">
        {stepTexts.map((text, i) => {
          const art = arts[i];
          const flip = i % 2 === 1; // every second step: text on the left, picture on the right
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className={`group grid items-center gap-3 sm:gap-5 ${
                flip ? "grid-cols-[minmax(0,1fr)_38%]" : "grid-cols-[38%_minmax(0,1fr)]"
              }`}
            >
              {/* Slanted shape with the step's picture on it */}
              <div aria-hidden className={`relative ${flip ? "order-2" : ""}`}>
                <Image
                  src="/images/6_step_mobile/shape.png"
                  alt=""
                  width={298}
                  height={348}
                  className="h-auto w-full transition duration-300 group-hover:scale-105 group-hover:brightness-95"
                />
                <div className="absolute" style={{ left: `${art.x}%`, top: `${art.y}%`, width: `${art.size}%` }}>
                  {/* The picture keeps bobbing gently, each step at its own pace */}
                  <Image
                    src={`/images/6_step_mobile/step-${i + 1}-art.png`}
                    alt=""
                    width={223}
                    height={223}
                    className="h-auto w-full animate-hero-drift-y motion-reduce:animate-none"
                    style={{
                      "--drift-y": "2.5%",
                      "--drift-tilt": "0deg",
                      animationDuration: `${2.6 + ((i * 3) % 5) * 0.35}s`,
                      animationDelay: `${-i * 0.7}s`,
                    }}
                  />
                </div>
              </div>

              {/* "Step N" tag on top of the text card */}
              <div className={flip ? "order-1" : ""}>
                <span className="inline-block rounded-t-md bg-indigo px-3 py-1 text-xs font-bold text-white">
                  Step {i + 1}
                </span>
                <p className="rounded-lg rounded-tl-none bg-white px-3.5 py-3 text-[13px] leading-snug text-ink shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_22px_rgba(0,0,0,0.12)] sm:text-sm">
                  {text}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
