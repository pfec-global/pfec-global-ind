
"use client";

import { LuCrown } from "react-icons/lu";
import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";
import AdmissionForm from "@/components/AdmissionForm";

const reasons = [
  "FREE End-to-End Assistance",
  "Trusted by 22,000+ Students",
  "550+ Partner Institutions",
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#f1f4f8] py-12 lg:py-16"
    >
      {/* Text above the form on phones and tablets; side by side from lg, where the form gets the wider column
          (1.3 : 1) so its two columns of fields have room for their labels */}
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:px-8">

        {/* Left Content */}
        <motion.div {...fadeUp()}>
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Contact Us
          </h2>

          <p className="mt-3 max-w-xs text-sm text-ink/70 sm:text-base">
            Planning to study abroad? Share your details and our expert
            counsellors will guide you on courses, universities, and
            admissions — completely free.
          </p>

          <h3 className="mt-6 font-semibold">Why Choose Us</h3>

          <ul className="mt-3 space-y-3 text-sm">
            {reasons.map((reason, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-accent shadow-sm">
                  <LuCrown className="h-4 w-4" />
                </span>
                {reason}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Reusable Admission Form */}
        <motion.div {...fadeUp(0.15)}>
          <AdmissionForm />
        </motion.div>

      </div>
    </section>
  );
}
