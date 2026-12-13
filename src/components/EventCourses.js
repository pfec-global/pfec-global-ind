import Image from "next/image";
import * as motion from "motion/react-client";
import { LuArrowRight, LuBookOpen } from "react-icons/lu";
import { fadeUp, zoomIn } from "@/lib/motion";
import { courseFinderHref } from "@/lib/courses";

// "Popular Courses" for the event pages: the courses (study areas) picked for the event in Strapi, each a chip
// with its icon, beside a graduation cap on slanted stripes. The courses come from the event (event.courses, see
// src/lib/eventDetail.js); the words are here. Without any course the section is not shown.
const CONTENT = {
  heading: "Popular Courses Chosen by Other Study Abroad Aspirants",
  text: "Choose from a wide range of courses designed to boost your career prospects.",
  note: "That's not all! Institutions offer various courses that meet the career aspirations of every individual.",
  button: "Explore more",
};

// courses: [{ name, icon }] - icon is a Strapi image ({ src, width, height }) or null (a book icon is shown instead)
export default function EventCourses({ courses, heading = CONTENT.heading, text = CONTENT.text, note = CONTENT.note }) {
  if (!courses?.length) return null;
  return (
    <section className="overflow-hidden bg-[#f7f7f7] py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8">
        <div>
          <motion.div {...fadeUp()}>
            <h2 className="text-2xl font-bold leading-tight text-indigo sm:text-3xl">{heading}</h2>
            {text && <p className="mt-4 max-w-xl text-sm leading-7 text-ink/75 sm:text-base">{text}</p>}
          </motion.div>

          <ul className="mt-7 flex flex-wrap gap-3 sm:gap-4">
            {courses.map((course, i) => (
              <motion.li
                key={course.name}
                {...fadeUp(Math.min(i, 8) * 0.05)}
                className="group flex items-center gap-3 rounded-lg border border-ink/10 bg-white px-4 py-3 text-sm font-medium text-ink shadow-[0_2px_6px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent hover:shadow-[0_10px_22px_rgba(233,75,60,0.14)] sm:text-[15px]"
              >
                {course.icon ? (
                  <Image
                    src={course.icon.src}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px] shrink-0 object-contain transition-transform duration-300 group-hover:scale-115"
                  />
                ) : (
                  <LuBookOpen className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                )}
                {course.name}
              </motion.li>
            ))}
          </ul>

          <motion.div {...fadeUp(0.15)} className="mt-8">
            {note && <p className="max-w-md text-sm leading-6 text-ink/65 sm:text-base">{note}</p>}
            {/* The CourseFinder search, where every course of every institution can be explored */}
            <a
              href={courseFinderHref("event_page")}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-3 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/35"
            >
              {CONTENT.button}
              <LuArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* The graduation cap on three slanted stripes (drawn here, not part of the picture) */}
        <motion.div {...zoomIn(0.1)} className="relative mx-auto aspect-[1.75] w-full max-w-[19rem] sm:max-w-md" aria-hidden="true">
          <div className="absolute inset-y-0 left-[6%] right-[6%] flex -skew-x-[20deg] gap-[3%]">
            <span className="flex-1 bg-[#7266c0]" />
            <span className="flex-1 bg-[#b9b5de]" />
            <span className="flex-1 bg-[#dcdaf0]" />
          </div>
          {/* The cap floats gently up and down with a slight sway (it stays still for visitors who turn motion off) */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ y: [0, -14, 0], rotate: [0, -2.5, 0, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/images/graduation-cap-diploma.webp"
              alt=""
              width={420}
              height={375}
              sizes="(min-width: 1024px) 300px, 55vw"
              className="h-[80%] w-auto drop-shadow-[0_20px_30px_rgba(16,0,79,0.22)] transition-transform duration-500 hover:scale-110"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
