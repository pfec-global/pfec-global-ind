"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { hoverShine, shineSweep } from "@/lib/motion";

// Pixels per second of the automatic movement
const SPEED = 40;

function AwardCard({ item }) {
  return (
    // On hover the card lifts and a band of light sweeps across it (shineSweep)
    <div
      className={`group relative flex w-72 shrink-0 flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-[0_4px_15px_rgba(0,0,0,0.10)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_35px_rgba(0,0,0,0.16)] ${shineSweep}`}
    >
      {/* Logo Section */}
      <div className="flex min-h-[125px] flex-col items-center justify-center bg-white px-5 py-4">
        <span className="mb-1 text-[10px] text-black/40">
          Recognized by
        </span>

        {/* Without a logo file, the university's name (and CRICOS code) are written out instead */}
        {item.logo ? (
          <div className="relative h-[70px] w-full">
            <Image
              src={item.logo}
              alt={`${item.name} logo`}
              fill
              draggable={false}
              className="object-contain transition-transform duration-500 group-hover:scale-105"
              sizes="288px"
            />
          </div>
        ) : (
          <div className="flex h-[70px] w-full flex-col items-center justify-center text-center">
            <span className="text-base font-bold leading-tight text-navy">{item.name}</span>
            {item.cricos && <span className="mt-1.5 text-[10px] text-black/70">CRICOS: {item.cricos}</span>}
          </div>
        )}
      </div>

      {/* Awards Content */}
      <div className="flex-1 bg-[#fff9e8] px-6 py-5">
        <ul className="space-y-2 text-sm leading-5 text-black/80">
          {item.awards.map((award) => (
            <li
              key={award}
              className="flex items-start gap-2"
            >
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-black/70" />

              <span>{award}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// An award picture from Strapi, small, in a frame of the given shape (ratio = width / height). Portrait pictures
// (trophy photos) get a fixed width and landscape ones (award cards) a fixed height, so neither comes out too
// small or too big. On hover it lifts, grows a little and a band of light sweeps across it (hoverShine).
function PictureCard({ item, ratio }) {
  const portrait = ratio < 1;
  return (
    <div className={`${hoverShine} shrink-0`}>
      <div className={`relative ${portrait ? "w-32 sm:w-36 lg:w-40" : "h-28 sm:h-32 lg:h-36"}`} style={{ aspectRatio: ratio }}>
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          draggable={false}
          sizes={portrait ? "160px" : "260px"}
          className="object-contain"
        />
      </div>
    </div>
  );
}

// A short list is repeated until a set has this many cards, so the loop never shows an empty gap on wide screens
const MIN_SET = 10;

// One endless row of award cards. direction 1 moves to the left, -1 to the right.
// variant "logo" draws the university cards of the awards page ({ name, logo, awards }),
// "picture" the award pictures of the home page ({ id, image: { src, alt } }), in frames of shape ratio (width / height).
// The cards are drawn twice: when one full set has passed, the row jumps back by exactly that distance,
// which looks the same, so the row never reaches an end - also when dragged by hand in either direction.
// The movement pauses while the mouse is over the row, and "reduce motion" switches it off (dragging still works).
export default function AwardsRow({ items, direction = 1, variant = "logo", ratio = 670 / 1070 }) {
  const Card = variant === "picture" ? PictureCard : AwardCard;
  const repeat = Math.max(1, Math.ceil(MIN_SET / items.length));
  const set = Array.from({ length: repeat }, () => items).flat();
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const hoveredRef = useRef(false);
  const dragRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;
    let last = performance.now();

    const tick = (now) => {
      const seconds = Math.min((now - last) / 1000, 0.1); // a hidden tab must not cause a big jump
      last = now;
      if (!reducedMotion && !hoveredRef.current && !dragRef.current) {
        offsetRef.current += direction * SPEED * seconds;
      }
      // Width of one set of cards, including the gap after it
      const setWidth = track.children[set.length].offsetLeft - track.children[0].offsetLeft;
      offsetRef.current = ((offsetRef.current % setWidth) + setWidth) % setWidth;
      track.style.transform = `translateX(${-offsetRef.current}px)`;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [direction, set.length]);

  const onPointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { x: event.clientX, offset: offsetRef.current };
  };

  const onPointerMove = (event) => {
    if (dragRef.current) offsetRef.current = dragRef.current.offset - (event.clientX - dragRef.current.x);
  };

  const onPointerEnd = () => {
    dragRef.current = null;
  };

  return (
    <div
      onPointerEnter={(event) => event.pointerType === "mouse" && (hoveredRef.current = true)}
      onPointerLeave={() => (hoveredRef.current = false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      className="cursor-grab touch-pan-y select-none overflow-hidden py-3 active:cursor-grabbing"
    >
      <div ref={trackRef} className={`flex w-max ${variant === "picture" ? "gap-4" : "gap-6"}`}>
        {/* The cards repeated only to fill the row are hidden from screen readers, like the second set */}
        {set.map((item, i) => (
          <div key={i} aria-hidden={i >= items.length || undefined} className="flex">
            <Card item={item} ratio={ratio} />
          </div>
        ))}
        {/* The second set, only there for the endless effect */}
        {set.map((item, i) => (
          <div key={`copy-${i}`} aria-hidden="true" className="flex">
            <Card item={item} ratio={ratio} />
          </div>
        ))}
      </div>
    </div>
  );
}
