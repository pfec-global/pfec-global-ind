import * as motion from "motion/react-client";
import { LuAward, LuBriefcaseBusiness, LuGraduationCap, LuIdCard, LuLanguages } from "react-icons/lu";
import { fadeUp } from "@/lib/motion";
import FlagWheel from "@/components/FlagWheel";

// "Bring These Documents" for the event pages, on a dark blue band: on one half the heading, a short line and one
// chip per document; on the other half the turning wheel of country flags (the same as the awards page).
// Edit the words here; add or remove a document in DOCUMENTS and the chips follow (they wrap).
// icon is any icon from react-icons.
const CONTENT = {
  heading: "Bring These Documents for a Smooth Experience",
  text: "These will help you apply on spot and claim your rewards!",
};

const DOCUMENTS = [
  { label: "Academic documents & transcripts", icon: LuGraduationCap },
  { label: "Passport", icon: LuIdCard },
  { label: "Certificates", icon: LuAward },
  { label: "IELTS/PTE certificate (if available)", icon: LuLanguages },
  { label: "Job experience certificate (if any)", icon: LuBriefcaseBusiness },
];

// heading, text and documents can be passed in to show different words; without them the ones above are used
export default function EventDocuments({ heading = CONTENT.heading, text = CONTENT.text, documents = DOCUMENTS }) {
  if (!documents?.length) return null;
  return (
    <section className="overflow-hidden bg-[#06215F] py-14 text-white lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-8">
        <div className="text-center lg:text-left">
          <motion.div {...fadeUp()}>
            <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{heading}</h2>
            {text && <p className="mt-4 text-sm text-white/80 sm:text-base">{text}</p>}
          </motion.div>

          <ul className="mt-8 flex flex-wrap justify-center gap-4 lg:mt-10 lg:justify-start">
            {documents.map(({ label, icon: Icon }, i) => (
              <motion.li
                key={label}
                {...fadeUp(0.08 * i)}
                className="group flex items-center gap-3 rounded-lg bg-white px-5 py-3.5 text-sm text-ink shadow-[0_6px_18px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(233,75,60,0.35)] sm:text-[15px]"
              >
                <Icon className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6" aria-hidden="true" />
                {label}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* The flag wheel, with a soft white glow behind it */}
        <div className="relative flex justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.05)_45%,transparent_70%)] max-sm:size-[20rem]"
          />
          <FlagWheel dark />
        </div>
      </div>
    </section>
  );
}
