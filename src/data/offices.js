// Every country with its offices. To add a country, add one more entry here:
// a tab, its flag and its office cards appear on their own.
// flag is a round picture in public/images/flags. buttonText (optional) replaces "Schedule a Virtual Meeting".
// map: true adds a "Get Location on Google Map" link to the office address (contact page).
// mapLink (optional): the office's own Google Maps link (e.g. a "Share" link from Google Maps) - used by every
// map link of the office instead of a search for its address (see officeMapUrl below).
// website: the PFEC website of the country, opened by its flag in the footer's flag row ("/" for India: this site).
// The same list gives the flag row in the footer, in this order, and the India offices also appear in the footer
// under "PFEC Global Offices in India" - add a branch to India's offices and it shows there too.
// learnMoreHref (optional) is where that footer card's "Learn More >>" goes (the contact page when not set).
// socials (optional, India offices in the footer): { facebook, instagram, linkedin, youtube } - the office's own pages.
// Only the ones with a link get an icon on the footer card; an office without any shows no icons.
export const officeCountries = [
  {
    id: "india",
    name: "India",
    flag: "/images/flags/india.svg",
    website: "/",
    offices: [
      {
        city: "Kolkata",
        learnMoreHref: "/study-abroad-consultant-in-kolkata",
        address:
          "Landmark Building (Opp. of Minto Park Bus Stand), 9th Floor, 228A, A.J.C Bose Road, Kolkata - 700020",
        phone: "+91 98 3693 4948",
        socials: {
          facebook: "https://www.facebook.com/PFECGlobal.Kolkata/",
          instagram: "https://www.instagram.com/pfeckolkata/",
          youtube: "https://www.youtube.com/@PFECGlobalIndia",
        },
      },
      {
        city: "Ahmedabad",
        learnMoreHref: "/study-abroad-consultant-in-ahmedabad",
        address:
          "Unit No. 102, First Floor, Mahalaya Building, Nr. President Hotel, Off. C.G Road, Ahmedabad – 380009",
        phone: "+91 79 4090 3800",
        socials: {
          facebook: "https://www.facebook.com/PFEC.Ahmedabad/",
          instagram: "https://www.instagram.com/pfec_ahmedabad/",
          youtube: "https://www.youtube.com/@PFECGlobalIndia",
        },
      },
      {
        city: "Pune",
        learnMoreHref: "/study-abroad-consultant-in-pune",
        address:
          "Regus Platinum Capital, 81/27 CTS 1340, N Main Rd, Opp. Punawala Fincorp Building, Mundhwa, Pune, Maharashtra – 411036",
        phone: "+91 77788 49791",
        socials: {
          facebook: "https://www.facebook.com/p/PFEC-Global-Pune-61596851606437/",
          instagram: "https://www.instagram.com/pfecglobalpune/",
          youtube: "https://www.youtube.com/@PFECGlobalIndia",
        },
      },
    ],
  },
  {
    id: "australia",
    name: "Australia",
    flag: "/images/flags/australia.png",
    website: "https://pfecglobal.com.au/",
    buttonText: "Book an Appointment",
    offices: [
      {
        city: "Sydney",
        address:
          "Suite 402, Level 4/447 Kent St, Sydney NSW 2000, Australia",
        phone: "+61 2 8378 4282",
        map: true,
      },
      {
        city: "Melbourne",
        address:
          "11/50 Queen St, Melbourne VIC 3000, Australia",
        phone: "+61 3 9620 1773",
        map: true,
      },
      {
        city: "Adelaide",
        address:
          "Level M/90 King William St, Adelaide SA 5000, Australia",
        phone: "+61 8 7099 2258",
        map: true,
      },
      {
        city: "Perth",
        address:
          "Suite A, Level 8th/16 St Georges Terrace, Perth WA 6000, Australia",
        phone: "+61 8 6266 8335",
      },
      {
        city: "Brisbane",
        address:
          "Level 18/324 Queen St, Brisbane City QLD 4000, Australia",
        phone: "+61 7 3102 1707",
        map: true,
      },
      {
        city: "Lakemba",
        address:
          "13/61-67 Haldon St, Lakemba NSW 2195, Australia",
        phone: "+61 2 8378 4282",
        map: true,
      },
    ],
  },
  {
    id: "bangladesh",
    name: "Bangladesh",
    flag: "/images/flags/bangladesh.svg",
    website: "https://pfecglobal.com.bd/",
    offices: [
      {
        city: "Dhanmondi",
        address:
          "SIMA Blossom (5th Floor) Plot 390 (Old), 03 (New), Road-27 (Old) 16, New, Dhaka 1209, Bangladesh",
        phone: "+880 9609 80 03 00",
      },
      {
        city: "Banani",
        address:
          "RSR Tower (7th Floor), House no. 50, Block C, Rd No. 11, Banani, Dhaka 1213",
        phone: "+880 9609 80 07 00",
      },
      {
        city: "Chattogram",
        address:
          "5th floor, Equity Centrum, O R Nizam Road, GEC Circle, Chattogram",
        phone: "+880 9609 80 04 00",
      },
      {
        city: "Uttara",
        address:
          "Level 8, RM Plaza, 20 Sonargaon Jonopath Road, Sector 11, Dhaka 1230",
        phone: "+880 9609 80 05 00",
      },
    ],
  },
  {
    id: "sri-lanka",
    name: "Sri Lanka",
    flag: "/images/flags/sri-lanka.svg",
    website: "https://pfecglobal.com.lk/",
    offices: [
      {
        city: "Colombo",
        address:
          "PFEC Global, 2nd Floor, 72C Bauddhaloka Mawatha, Colombo 04 (Irish Consulate Building)",
        phone: "+94 77 734 3234",
      },
    ],
  },
  {
    id: "indonesia",
    name: "Indonesia",
    flag: "/images/flags/indonesia.svg",
    website: "https://pfecglobal.id/",
    offices: [
      {
        city: "Jakarta",
        address: "Pondok Indah Plaza 5, Block A No. 10 Jl. Margaguna Raya, Kebayoran Baru Jakarta Selatan 12140",
        phone: "+62 821 282 0300",
      },
    ],
  },
];

// The Google Maps link of an office: its own mapLink when it has one, otherwise a Google Maps search for its address
// and city. Used by the contact page cards and the "Show on Map" links of the footer.
export function officeMapUrl(office) {
  if (office.mapLink) return office.mapLink;
  const query = encodeURIComponent(`${office.address}, ${office.city}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
