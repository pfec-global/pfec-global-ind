import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";

// "How it works" for the event pages: a small label, the heading, a short intro on the right, then one card per
// step with its number, title and text. Edit the words here; add or remove a step in STEPS and the cards follow
// (four sit in a row on wide screens, two on tablets and small laptops, one on phones).
const CONTENT = {
  eyebrow: "How it works",
  heading: "Your plan, your goals. We just make it happen.",
  intro: "We're here to assist you, not to change your plans. Four steps from first chat to take-off.",
};

const STEPS = [
  {
    title: "Explore Universities and Programs",
    text: "Discover participating universities and courses across popular disciplines that match your academic background.",
  },
  {
    title: "Learn About Admission Process & Timelines",
    text: "Review entry requirements, essential documents, and upcoming intake cycles to plan your enrollment.",
  },
  {
    title: "Explore Scholarships and Funding Options",
    text: "Find funding opportunities, eligibility criteria, and potential tuition fee reductions up to 50%*.",
  },
  {
    title: "Submit Your Application",
    text: "Get practical guidance to prepare materials and officially submit your application during the event.",
  },
];

// The heading's last sentence in the theme orange: "Your plan, your goals. <We just make it happen.>"
function Heading({ text }) {
  const match = text.match(/^(.*[.!?])\s+(\S.*)$/);
  if (!match) return text;
  return (
    <>
      {match[1]} <span className="text-accent">{match[2]}</span>
    </>
  );
}

// eyebrow, heading, intro and steps can be passed in to show different words; without them the ones above are used
export default function EventSteps({
  eyebrow = CONTENT.eyebrow,
  heading = CONTENT.heading,
  intro = CONTENT.intro,
  steps = STEPS,
}) {
  if (!steps?.length) return null;
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp()} className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-accent sm:text-sm">{eyebrow}</p>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-navy sm:text-3xl">
              <Heading text={heading} />
            </h2>
          </div>
          {intro && <p className="max-w-sm text-sm leading-7 text-ink/65 sm:text-base lg:text-right">{intro}</p>}
        </motion.div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 xl:grid-cols-4">
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              {...fadeUp(0.1 * i)}
              className="group rounded-3xl border border-accent/10 bg-[#fff5f3] p-6 sm:p-7 transition duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:bg-white hover:shadow-[0_18px_40px_rgba(233,75,60,0.15)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-xl sm:h-14 sm:w-14 sm:text-2xl font-bold text-white shadow-lg shadow-accent/30 transition-transform duration-300 group-hover:scale-110">
                {i + 1}
              </span>
              <h3 className="mt-6 text-lg font-bold leading-snug text-navy sm:text-xl">{step.title}</h3>
              <p className="mt-4 text-sm leading-7 text-ink/65 sm:text-[15px]">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
