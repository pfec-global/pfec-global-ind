// The city branch landing pages (/study-abroad-consultant-in-<city>/), all built from the same sections
// (src/components/branch/BranchPage.js). Everything that differs from one city to the next is here:
// to add a branch, copy an entry, change its details and add a page folder like the existing ones.

export const branches = {
  ahmedabad: {
    // Leaves out the "Upcoming Events" section on this branch page
    hideEvents: true,
    // The student stories of this branch (photos in public/images/testimonial/ahmedabad/); see src/components/branch/Testimonials.js
    testimonials: [
      {
        photo: "/images/testimonial/ahmedabad/Abdul_Deriya.png",
        photoClass: "object-center",
        quote:
          "My name is Abdul Deriya, and I recently received my Dubai student visa. I would like to give special thanks to PFEC Global for supporting me throughout the entire process, from counselling to visa approval. I visited many local consultancies, but I did not receive the proper guidance I was looking for. am very satisfied with the support and professionalism of the PFEC counsellor team.",
        name: "Abdul Deriya",
        course: "Manipal Academy of Higher Education - Dubai Campus",
      },
      {
        photo: "/images/testimonial/ahmedabad/HITAKSHI_VISHAL_MALHOTRA.png",
        photoClass: "object-top origin-top scale-[1.35]",
        quote: "Grateful for the smooth guidance and constant support throughout my study abroad process.",
        name: "Hitakshi Vishal Malhotra",
        course: "La Trobe University | Master of Business Analytics\nFeb 26 Intake | 20% Scholarship",
      },
      {
        photo: "/images/testimonial/ahmedabad/Vishwa_Patel.png",
        photoClass: "object-top origin-top scale-[1.15]",
        quote:
          "I am extremely grateful to PFEC global for their constant help and support throughout my Australian student visa process. From the very beginning, they handled everything with great care, professionalism, and genuine concern for my future. They patiently guided me through each step, clarified all my doubts, and ensured that every document was accurate and submitted on time. What truly stood out was their availability and willingness to help, which made the entire process stress-free and smooth.",
        name: "Vishwa Patel",
      },
      {
        photo: "/images/testimonial/ahmedabad/Franjo_Pious.png",
        photoClass: "object-top origin-top scale-[1.15]",
        quote:
          "I successfully received my German student visa and also got admission for my Master's course. All thanks to PFEC Global for their excellent support throughout the entire process.\n\nA special thank you to Jolly Ma'am, who was extremely supportive and helped me at every step—from counselling and university selection to documentation and visa application. The process was smooth and well-guided.\n\nThank you so much, PFEC Global! Highly recommended.",
        name: "Franjo Pious",
        course: "Chemnitz University of Technology",
      },
    ],
    // The "Your counsellors at PFEC <city>" section (src/components/branch/Team.js): name and photo of each
    // counsellor. Photos in public/images/counselor/<city>/, cropped to the card (600x690).
    counsellors: [
      { name: "Karsh Mahendrabhai Panchal", photo: "/images/counselor/ahmedabad/karsh-panchal.webp" },
      { name: "Minaxi RahulSingh Rajput", photo: "/images/counselor/ahmedabad/minaxi-rajput.webp" },
      { name: "Prakruti Patel", photo: "/images/counselor/ahmedabad/prakruti-patel.webp" },
      { name: "Priyanka Chandwani", photo: "/images/counselor/ahmedabad/priyanka-chandwani.webp" },
      { name: "Sakshi Jain", photo: "/images/counselor/ahmedabad/sakshi-jain.webp" },
    ],
    city: "Ahmedabad",
    region: "Gujarat",
    language: "Gujarati",
    phone: "079 4090 3800",
    phoneHref: "tel:+917940903800",
    email: "ahmedabad@pfecglobal.com",
    // TODO: replace with the Ahmedabad office's WhatsApp link (https://wa.me/<number>)
    whatsappUrl: "#",
    addressLines: [
      "102, Mahalaya Complex, Chimanlal Girdharlal Rd, opp. Hotel President,",
      "Vasant Vihar, Navrangpura, Ahmedabad, Gujarat 380009",
    ],
    // What Google Maps searches for to drop its pin on the office
    mapQuery: "PFEC Global, 102 Mahalaya Complex, Chimanlal Girdharlal Rd, Navrangpura, Ahmedabad, Gujarat 380009",
    // Opening hours, shown in the "Visit Us" box (one line each)
    hours: ["Monday – Saturday: 10 AM – 6 PM", "Sunday: Closed"],
    about: [
      "Ahmedabad has long been one of India's strongest sources of international students. Families here value global education, and many students already have relatives or friends studying in Canada, the UK, Australia or the USA. At PFEC Ahmedabad, we help you turn that ambition into a clear, realistic plan.",
      "Students from Ahmedabad and across Gujarat often choose courses that connect to the region's growing industries – Business and Management, Computer Science and IT, Data Science, Engineering, Pharmacy and Life Sciences, and Finance, a field gaining attention with the rise of GIFT City.",
      "Your journey starts with a free one-on-one counselling session at our office off C.G. Road. From there, we guide you through university shortlisting, applications, English test preparation, scholarships and visa documentation – then health insurance and accommodation before you fly.",
    ],
    // Office photos in public/images/branch/<galleryFolder>
    galleryFolder: "ahmedbad",
    photos: ["1.png", "2.png", "3.png", "4.png", "5.png"],
    metadata: {
      title: "PFEC Global - Ahmedabad | Best Study Abroad Consultant in Ahmedabad",
      description:
        "Free expert guidance from your first counselling session to your visa – and support after you land. Trusted by 22,000+ students.",
    },
  },

  kolkata: {
    // The student stories of this branch (photos in public/images/testimonial/ahmedabad/kolkata/); see src/components/branch/Testimonials.js
    testimonials: [
      {
        photo: "/images/testimonial/ahmedabad/kolkata/Zinnia_chand.png",
        photoClass: "object-[center_40%]",
        quote:
          "I had an absolutely wonderful experience with PFEC Global throughout my UK university application and student visa journey. From the very beginning, the team guided me through every step, right from filling out my university applications and helping me narrow down the best options to completing the entire CAS process. A special mention to my counselor, who was my constant support system throughout this journey. Honestly, without her guidance and support, I would have felt completely lost.",
        name: "Zinnia Chand",
        course: "UK",
      },
      {
        // Cropped from the top: the bottom of the photo has a name printed on it
        photo: "/images/testimonial/ahmedabad/kolkata/Asmi_Kaur_Mallik.png",
        photoClass: "object-top origin-top scale-[1.2]",
        quote:
          "I absolutely recommend PFEC Global to anyone looking to study outside India. My counselor has been very helpful. His expertise, professionalism and support has helped me get my visa within 24 hours.\n\nThe facilities are top-notch, and the environment has been extremely friendly.\n\nI’m truly grateful, thank you so much.",
        name: "Asmi Kaur Mallik",
        course: "Deakin University | Australia\n20% Scholarship",
      },
      {
        photo: "/images/testimonial/ahmedabad/kolkata/SUTANU_MAITI.png",
        photoClass: "object-top",
        quote:
          "I am going to the University of Dundee, Scotland, for my master’s in the January 2026 intake. Throughout this process, they helped me a lot. Special thanks to the entire PFEC Global team. I received my UK student visa within 3 days!",
        name: "Sutanu Maiti",
        course: "University of Dundee | Scotland\nJanuary 2026 Intake",
      },
    ],
    // The "Your counsellors at PFEC <city>" section (src/components/branch/Team.js): name and photo of each
    // counsellor. Photos in public/images/counselor/<city>/, cropped to the card (600x690).
    counsellors: [
      { name: "Priyam Ghosh", photo: "/images/counselor/kolkata/priyam-ghosh.webp" },
      { name: "Prantika Das", photo: "/images/counselor/kolkata/prantika-das.webp" },
      { name: "Komal Roy", photo: "/images/counselor/kolkata/komal-roy.webp" },
    ],
    city: "Kolkata",
    region: "West Bengal",
    language: "Bengali",
    // The number and WhatsApp of the Kolkata page on pfecglobal.in
    phone: "+91 79803 55356",
    phoneHref: "tel:+917980355356",
    // TODO: no Kolkata email address is known yet - the email line is hidden until one is set here
    email: null,
    whatsappUrl: "https://wa.me/917980355356",
    addressLines: ["Landmark Building (Opp. of Minto Park Bus Stand), 9th Floor,", "228A, A.J.C Bose Road, Kolkata - 700020"],
    mapQuery: "PFEC Global, Landmark Building, 228A, A.J.C Bose Road, Kolkata 700020",
    // Opening hours, shown in the "Visit Us" box (one line each)
    hours: ["Monday – Saturday: 10 AM – 6 PM", "Sunday: Closed"],
    about: [
      "Kolkata has long been one of India's strongest sources of international students. Families here value global education, and many students already have relatives or friends studying in Canada, the UK, Australia or the USA. At PFEC Kolkata, we help you turn that ambition into a clear, realistic plan.",
      "Students from Kolkata and across West Bengal often choose courses that connect to the region's growing industries – Business and Management, Computer Science and IT, Data Science, Engineering, Pharmacy and Life Sciences, and Finance.",
      "Your journey starts with a free one-on-one counselling session at our office on A.J.C Bose Road. From there, we guide you through university shortlisting, applications, English test preparation, scholarships and visa documentation – then health insurance and accommodation before you fly.",
    ],
    // TODO: photos of the Kolkata office - the Ahmedabad ones are shown until then
    galleryFolder: "ahmedbad",
    photos: ["1.png", "2.png", "3.png", "4.png", "5.png"],
    metadata: {
      title: "PFEC Global - Kolkata | Best Study Abroad Consultant in Kolkata",
      description:
        "Free expert guidance from your first counselling session to your visa – and support after you land. Trusted by 22,000+ students.",
    },
  },

  pune: {
    // Leaves out the "Upcoming Events" section on this branch page
    hideEvents: true,
    // No student testimonials section on this page (set to true to hide it on any branch)
    hideTestimonials: true,
    // The "Your counsellors at PFEC <city>" section (src/components/branch/Team.js): name and photo of each
    // counsellor. Photos in public/images/counselor/<city>/, cropped to the card (600x690).
    counsellors: [
      { name: "Shalini Jain", photo: "/images/counselor/pune/shalini-jain.webp" },
    ],
    city: "Pune",
    region: "Maharashtra",
    language: "Marathi",
    phone: "+91 77788 49791",
    phoneHref: "tel:+917778849791",
    // TODO: no Pune email address is known yet - the email line is hidden until one is set here
    email: null,
    // The office mobile number on WhatsApp - TODO: confirm this number is on WhatsApp
    whatsappUrl: "https://wa.me/917778849791",
    addressLines: [
      "Regus Platinum Capital, 81/27 CTS 1340, N Main Rd,",
      "Opp. Punawala Fincorp Building, Mundhwa, Pune, Maharashtra 411036",
    ],
    mapQuery: "Regus Platinum Capital, 81/27 CTS 1340, N Main Rd, Mundhwa, Pune, Maharashtra 411036",
    // Opening hours, shown in the "Visit Us" box (one line each)
    hours: ["Monday – Saturday: 10 AM – 6 PM", "Sunday: Closed"],
    about: [
      "Pune has long been one of India's strongest sources of international students. Families here value global education, and many students already have relatives or friends studying in Canada, the UK, Australia or the USA. At PFEC Pune, we help you turn that ambition into a clear, realistic plan.",
      "Students from Pune and across Maharashtra often choose courses that connect to the region's growing industries – Business and Management, Computer Science and IT, Data Science, Engineering, Automotive and Manufacturing, and Finance.",
      "Your journey starts with a free one-on-one counselling session at our office in Mundhwa. From there, we guide you through university shortlisting, applications, English test preparation, scholarships and visa documentation – then health insurance and accommodation before you fly.",
    ],
    // TODO: photos of the Pune office - the Ahmedabad ones are shown until then
    galleryFolder: "ahmedbad",
    photos: ["1.png", "2.png", "3.png", "4.png", "5.png"],
    metadata: {
      title: "PFEC Global - Pune | Best Study Abroad Consultant in Pune",
      description:
        "Free expert guidance from your first counselling session to your visa – and support after you land. Trusted by 22,000+ students.",
    },
  },
};
