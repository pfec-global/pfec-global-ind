
"use client";

import { useState } from "react";
import Image from "next/image";
import { LuCalendarCheck } from "react-icons/lu";
import { officeCountries as countries, officeMapUrl } from "@/data/offices";
import FlagWheel from "@/components/FlagWheel";
import * as motion from "motion/react-client";

/* Inline SVG icons */

function MapPinIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.25 1.02Z" />
    </svg>
  );
}

function OfficeCard({ office, buttonText = "Schedule a Virtual Meeting" }) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-[#dddddd] bg-white p-5 shadow-[0_5px_10px_rgba(0,0,0,0.09)] transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6">
      <h3 className="text-xl font-bold leading-7 text-[#182B82]">
        {office.city}
      </h3>

      {/* Address */}
      <div className="mt-4 flex items-start gap-3">
        <span className="mt-1 shrink-0 text-[#FF4058]">
          <MapPinIcon />
        </span>

        <p className="min-w-0 break-words text-[15px] leading-[1.65] text-[#626B7A]">
          {office.address}

          {office.map && (
            <>
              {" "}
              (
              <a
                href={officeMapUrl(office)}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-transparent transition hover:text-[#182B82] hover:decoration-current"
              >
                Get Location on Google Map
              </a>
              )
            </>
          )}
        </p>
      </div>

      {/* Phone */}
      <a
        href={`tel:${office.phone.replace(/\s/g, "")}`}
        className="mb-4 mt-3 flex items-center gap-3 text-[15px] leading-6 text-[#626B7A] transition hover:text-[#FF4050]"
      >
        <span className="shrink-0 text-[#FF4058]">
          <PhoneIcon />
        </span>
        <span>{office.phone}</span>
      </a>

      {/* Button - the same size as the other red buttons of the site (as on the AU site).
          mt-auto keeps it at the bottom of the card, so the buttons of a row line up
          whatever the length of the addresses above them */}
      <a
        href="#contact"
        data-consultation
        className="group mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white shadow-md shadow-accent/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      >
        {/* Calendar icon; gives a little bounce when the button is hovered */}
        <LuCalendarCheck
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
          aria-hidden="true"
        />
        {buttonText}
      </a>
    </article>
  );
}

export default function OfficeLocations() {
  const [activeCountry, setActiveCountry] = useState(countries[0].id);
  const country = countries.find((item) => item.id === activeCountry);

  return (
    // overflow-x-clip: the turning flag wheel's square frame pokes out at the corners mid-turn; this stops it making
    // the page scroll sideways on phones (the flags themselves always fit)
    <section
      id="office-locations"
      className="w-full overflow-x-clip bg-[#F0F4F7] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">

        {/* Appointment Instructions - the heading and the 3 steps on the left, the turning wheel of country flags
            around the PFEC logo on the right (laptops); on smaller screens the wheel sits below the steps */}
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-8 sm:py-10 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            {/* The line break only from sm: on phones the browser balances the lines instead */}
            <h2 className="text-balance text-2xl font-bold leading-tight text-black sm:text-[26px]">
              Schedule an Appointment
              <br className="hidden sm:block" /> with your nearest PFEC Office
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-[#7B8491] sm:text-xl lg:mx-0">
              Whether you want to meet us virtually or in-person, we got you
              covered. Here’s what you need to do:
            </p>

            {/* The steps one under another */}
            <div className="mx-auto mt-8 grid max-w-xl gap-6 text-left lg:mx-0">
              {[
                <>
                  <strong>Step 1:</strong> Select your Nearest PFEC Office
                </>,
                <>
                  <strong>Step 2:</strong> Choose the preferred mode, date and
                  time slot
                </>,
                <>
                  <strong>Step 3:</strong> Fill the requested details. Your
                  Appointment is scheduled. See you there!
                </>,
              ].map((step, index) => (
                // The steps come in one after another when scrolled into view: each slides in from the left,
                // its slanted marker growing first and the text following
                <motion.div
                  key={index}
                  className="flex items-center gap-5"
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* The skew sits on the inner span: motion writes its own transform on the outer one */}
                  <motion.span
                    className="block shrink-0 origin-bottom"
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.35, ease: "easeOut" }}
                  >
                    <span className="block h-9 w-4 -skew-x-[20deg] bg-[#17109A]" />
                  </motion.span>
                  <p className="text-base leading-7 text-black sm:text-lg">
                    {step}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <FlagWheel />
        </div>

        {/* Country Offices */}
        <div className="pt-10 sm:pt-12">
          <h2 className="text-center text-2xl font-bold text-black sm:text-[25px]">
            Our Services can be Availed in {countries.length} Countries
          </h2>

          <p className="mt-2 text-center text-base leading-7 text-[#7B8491] sm:text-xl">
            Pick a country and get the details to connect with our team
            located near you:
          </p>

          {/* Country Tabs */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-12"
            role="tablist"
            aria-label="Select country"
          >
            {countries.map((item) => {
              const isActive = activeCountry === item.id;

              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="office-panel"
                  onClick={() => setActiveCountry(item.id)}
                  className={`inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-base shadow-sm transition duration-200 sm:px-6 sm:text-lg ${
                    isActive
                      ? "bg-[#10004F] text-white ring-1 ring-[#10004F]"
                      : "bg-white text-[#161616] hover:bg-[#E7E5F4]"
                  }`}
                >
                  <Image
                    src={item.flag}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 shrink-0 rounded-full object-cover"
                  />
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Office Cards: up to three per row, a row that is not full is centred */}
          <div
            id="office-panel"
            role="tabpanel"
            aria-labelledby={`tab-${activeCountry}`}
            className="mx-auto mt-8 flex max-w-[1200px] flex-wrap justify-center gap-6"
          >
            {country.offices.map((office) => (
              <div
                key={office.city}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <OfficeCard office={office} buttonText={country.buttonText} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
