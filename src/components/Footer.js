import Image from "next/image";
import Link from "next/link";
import { FaLinkedin, FaYoutubeSquare, FaFacebookSquare, FaInstagramSquare } from "react-icons/fa";
import { FaLocationDot, FaPhone, FaSquareXTwitter } from "react-icons/fa6";
import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";
import { destinations, scholarships } from "@/data/countries";
import { officeCountries, officeMapUrl } from "@/data/offices";
import { serviceItems } from "@/data/services";

// The branches listed under "PFEC Global Offices in India" - the India offices of src/data/offices.js
const indiaOffices = officeCountries.find((country) => country.id === "india")?.offices ?? [];

// Footer lists stay short: only the first few lines of each are shown
const firstFew = (items, count = 5) => items.slice(0, count);

// "Follow Us" icons. Only the ones with an href are shown (the others are hidden until their link is added here),
// and the whole "Follow Us" block is left out when none has a link. They open in a new tab.
const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/pfec-global-india/", Icon: FaLinkedin, color: "text-[#0a66c2]" },
  { label: "YouTube", href: "https://www.youtube.com/@PFECGlobalIndia", Icon: FaYoutubeSquare, color: "text-[#e62117]" },
  { label: "Facebook", href: "", Icon: FaFacebookSquare, color: "text-[#1b3f8b]" },
  { label: "Instagram", href: "", Icon: FaInstagramSquare, color: "text-[#d6249f]" },
  { label: "X", href: "", Icon: FaSquareXTwitter, color: "text-black" },
].filter((social) => social.href);

// The small icons on an India office card, in this order - one for each link in the office's socials
// (src/data/offices.js); a network without a link there is left out
const officeSocials = [
  { key: "facebook", label: "Facebook", Icon: FaFacebookSquare, color: "text-[#1b3f8b]" },
  { key: "instagram", label: "Instagram", Icon: FaInstagramSquare, color: "text-[#d6249f]" },
  { key: "linkedin", label: "LinkedIn", Icon: FaLinkedin, color: "text-[#0a66c2]" },
  { key: "youtube", label: "YouTube", Icon: FaYoutubeSquare, color: "text-[#e62117]" },
];

const legalLinks = [
  { label: "Terms & Conditions", href: "/terms-of-use" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Sitemap", href: "/sitemap" },
];

// destinationItems and scholarshipItems come from Strapi (see FooterWithCms.js); without them the built-in lists are used.
// Both are lists of { label, href }.
// year also comes from FooterWithCms.js, because the shell of the page is built ahead of time and cannot read the date.
export default function Footer({
  destinationItems = destinations,
  scholarshipItems = scholarships,
  year = 2026,
}) {
  // The link lists, row by row: on large and laptop screens three sit side by side next to the logo,
  // so Our Services and Resources start on the same line however long the lists above them are
  const groups = [
    { title: "Study Abroad", links: firstFew(destinationItems) },
    { title: "Scholarships", links: firstFew(scholarshipItems) },
    {
      title: "PFEC Global",
      links: [
        { label: "Contact Us", href: "/contact-us" },
        { label: "About Us", href: "/about-pfec-global" },
        // { label: "Careers", href: "#" },
      ],
    },
    { title: "Our Services", links: serviceItems },
    {
      title: "Resources",
      links: [
        { label: "Blogs", href: "/blog" },
        { label: "Events", href: "/events" },
        // { label: "Downloadable Content", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-[#f8f9fb] text-ink">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <motion.div {...fadeUp()} className="grid gap-x-10 gap-y-8 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo and contact */}
          <div className="lg:row-span-2">
            <Image
              src="/images/pfec_ ind_footer_logo.webp"
              alt="PFEC Global - Study Abroad | Visa"
              width={500}
              height={201}
              className="h-14 w-auto"
            />

            <p className="mt-6 max-w-xs text-sm leading-6">
              Since 2006, PFEC Global has been guiding students toward a better life abroad through expert higher
              education consultancy and end-to-end support.
            </p>

            {socials.length > 0 && (
              <>
                <p className="mt-6 font-semibold">Follow Us</p>
                <div className="mt-3 flex gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`PFEC Global on ${social.label}`}
                      className={`transition duration-300 hover:-translate-y-0.5 hover:opacity-80 ${social.color}`}
                    >
                      <social.Icon className="h-7 w-7" />
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Link lists */}
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold text-accent-text">{group.title}</h3>
              <ul className="mt-3 space-y-3 text-sm">
                {group.links.map(({ label, href }, j) => (
                  <li key={j}>
                    <Link href={href} className="hover:text-accent">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* PFEC Global Offices in India - one card per branch, from src/data/offices.js */}
        {indiaOffices.length > 0 && (
          <div className="border-t border-black/10 py-10">
            <h3 className="text-center text-xl font-semibold text-ink sm:text-2xl">PFEC Global Offices in India</h3>
            {/* The offices sit centred under the heading, however many there are (a row that is not full stays
                in the middle too); the text inside each one stays left-aligned */}
            <div className="mt-8 flex flex-wrap justify-center gap-x-12 gap-y-8 lg:gap-x-16">
              {indiaOffices.map((office) => (
                <div key={office.city} className="w-full max-w-xs text-sm sm:w-72">
                  <h4 className="text-xl text-accent-text">{office.city}</h4>
                  <p className="mt-3 leading-7">{office.address}</p>
                  <a
                    href={`tel:${office.phone.replace(/\s/g, "")}`}
                    className="mt-2 inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <FaPhone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {office.phone}
                  </a>
                  {/* Opens the office on Google Maps in a new tab */}
                  <a
                    href={officeMapUrl(office)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Show the ${office.city} office on Google Maps`}
                    className="group mt-2 flex w-fit items-center gap-2 transition-colors hover:text-accent"
                  >
                    <FaLocationDot className="h-3.5 w-3.5 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                    Show on Map
                  </a>
                  <p className="mt-2">
                    <Link
                      href={office.learnMoreHref ?? "/contact-us"}
                      aria-label={`Learn more about the ${office.city} office`}
                      className="text-accent-text transition-opacity hover:opacity-80"
                    >
                      Learn More &gt;&gt;
                    </Link>
                  </p>
                  {/* The office's own social pages - only the ones that have a link */}
                  {officeSocials.some((social) => office.socials?.[social.key]) && (
                    <div className="mt-3 flex gap-2.5">
                      {officeSocials
                        .filter((social) => office.socials?.[social.key])
                        .map((social) => (
                          <a
                            key={social.key}
                            href={office.socials[social.key]}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`PFEC Global ${office.city} on ${social.label}`}
                            className={`transition duration-300 hover:-translate-y-0.5 hover:opacity-80 ${social.color}`}
                          >
                            <social.Icon className="h-6 w-6" />
                          </a>
                        ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Countries with a PFEC office - same list as the contact page, India first. Each flag opens the PFEC
            website of its country (website in src/data/offices.js) - another country's site in a new tab; a country
            without a website links to the contact page */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-black/10 py-5 text-sm font-medium">
          {officeCountries.map((country) => {
            const href = country.website ?? "/contact-us";
            const external = /^https?:\/\//.test(href);
            const content = (
              <>
                <Image
                  src={country.flag}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {country.name}
              </>
            );
            const className = "group flex items-center gap-2 transition-colors hover:text-accent";
            return external ? (
              <a
                key={country.id}
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={`PFEC Global ${country.name} website`}
                className={className}
              >
                {content}
              </a>
            ) : (
              <Link key={country.id} href={href} className={className}>
                {content}
              </Link>
            );
          })}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 border-t border-black/10 py-5 text-sm md:flex-row md:justify-between">
          <p>© {year} PFEC Global | All Rights Reserved</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {legalLinks.map(({ label, href }) => (
              <Link key={label} href={href} className="hover:text-accent">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
