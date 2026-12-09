
"use client";

import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdmissionForm from "@/components/AdmissionForm";

export default function ContactUs() {
  return (
    <section
      id="contact-us"
      className="w-full overflow-hidden bg-[#E4F7FA] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-10">

        {/* Left Content */}
        <motion.div {...fadeUp()} className="w-full">
          {/* Breadcrumbs: Home > Contact Us */}
          <Breadcrumbs items={[{ label: "Contact Us" }]} />

          <h1 className="mt-6 max-w-[600px] font-serif text-3xl font-bold leading-tight text-[#192B82] sm:text-4xl lg:text-[34px]">
            Reach out to us and get started on your Study Abroad Dreams
          </h1>

          <p className="mt-6 max-w-[650px] text-base leading-7 text-[#101828] sm:text-xl sm:leading-9">
            Our team of experts are waiting to assist you further. You can
            get in touch by:
          </p>

          {/* Illustration */}
          <div className="relative mx-auto mt-6 w-full max-w-[660px] sm:mt-10 lg:mt-8">


            {/* Graduate Image - on hover it zooms in a little from the bottom and lifts slightly.
                On phones the box takes the picture's own shape (1074 x 605), so there is no empty space above it;
                from sm it has a fixed height. */}
            <div className="group relative z-10 flex aspect-[1074/605] items-end justify-center sm:aspect-auto sm:h-[330px] lg:h-[320px]">
              <img
                src="/images/contact-graduate.webp"
                alt="Graduate holding a diploma"
                className="h-full w-full origin-bottom object-contain object-bottom transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-105"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Registration Form */}
        <motion.div
          {...fadeUp(0.15)}
          className="w-full"
        >
          

            <AdmissionForm />
       
        </motion.div>

      </div>
    </section>
  );
}
