import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";
import { LuArrowRight, LuBadgePercent, LuBookOpenCheck, LuPlane, LuUsers } from "react-icons/lu";
import { fadeUp } from "@/lib/motion";

// "Who Should Attend?" for the event pages: a round photo and a caption for each kind of visitor, then a line and
// a "Sign up for Free" button (opens the consultation popup). Edit the words here; add or remove a person in PEOPLE
// and the row follows (four in a row on desktop, two on phones and tablets).
const CONTENT = {
  heading: "Who Should Attend?",
  note: "Sounds like you are one of them? Don't wait any further",
  button: "Sign up for Free",
};

// image: a photo in public/ (square works best). It is shown slightly zoomed in, so a photo that is already
// cut into a circle with a pale edge (like the avatars) fills the circle without a second ring.
// Until a photo is set, the circle shows the icon instead.
const PEOPLE = [
  { label: "Students Planning to Study Abroad", image: "/images/avater/avatwe1.webp", icon: LuPlane },
  { label: "Students Preparing for IELTS, PTE, or Other English Tests", image: "/images/avater/avater3.webp", icon: LuBookOpenCheck },
  { label: "Students Looking for Scholarships", image: "/images/avater/avater4.webp", icon: LuBadgePercent },
  { label: "Parents Seeking Reliable Guidance", image: "/images/avater/avater2.webp", icon: LuUsers },
];

// Hover: the card lifts, a dashed orange ring turns slowly around the circle, the photo zooms in a little
// and an orange glow fills in behind it.
function Person({ person, i }) {
  const Icon = person.icon;
  return (
    <motion.li {...fadeUp(0.1 * i)} className="group flex flex-col items-center text-center">
      <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-2">
        {/* Turning dashed ring, shown on hover */}
        <span
          aria-hidden="true"
          className="absolute -inset-2.5 rounded-full border-2 border-dashed border-accent/60 opacity-0 transition-opacity duration-500 group-hover:animate-[spin_12s_linear_infinite] group-hover:opacity-100"
        />
        {/* Soft glow behind the circle */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-accent/30 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white bg-[#fff5f3] shadow-[0_12px_30px_rgba(29,41,124,0.15)] transition-shadow duration-500 group-hover:shadow-[0_18px_40px_rgba(233,75,60,0.3)] sm:h-44 sm:w-44">
          {person.image ? (
            <Image
              src={person.image}
              alt={person.label}
              fill
              sizes="176px"
              className="scale-[1.12] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.24]"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center bg-linear-to-br from-[#fff5f3] to-[#ffe1db]">
              <Icon className="h-14 w-14 text-accent transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-115 sm:h-16 sm:w-16" aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
      <p className="mt-5 max-w-[16rem] text-base leading-snug text-ink transition-colors duration-300 group-hover:text-accent sm:text-lg">
        {person.label}
      </p>
    </motion.li>
  );
}

// heading, note, button and people can be passed in to show different words; without them the ones above are used
export default function EventAudience({
  heading = CONTENT.heading,
  note = CONTENT.note,
  button = CONTENT.button,
  people = PEOPLE,
}) {
  if (!people?.length) return null;
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2 {...fadeUp()} className="text-center text-2xl font-bold text-indigo sm:text-3xl">
          {heading}
        </motion.h2>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:mt-14 lg:grid-cols-4">
          {people.map((person, i) => (
            <Person key={person.label} person={person} i={i} />
          ))}
        </ul>

        <motion.div {...fadeUp(0.2)} className="mt-12 text-center">
          {note && <p className="text-sm text-ink/70 sm:text-base">{note}</p>}
          {/* data-consultation: opens the consultation popup (ConsultationModal) */}
          <Link
            href="#contact"
            data-consultation
            className="group mt-4 inline-flex items-center gap-3 rounded-lg bg-accent px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/35"
          >
            {button}
            <LuArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
