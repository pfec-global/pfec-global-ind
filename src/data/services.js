import { FaBriefcaseMedical, FaBuildingColumns, FaHouse, FaPlane } from "react-icons/fa6";

// The service pages, used by the "Our Services" dropdown in the navbar and the footer
export const serviceItems = [
  { label: "Admission Support", href: "/admission-support", Icon: FaBuildingColumns },
  { label: "Health Insurance", href: "/health-insurance", Icon: FaBriefcaseMedical },
  { label: "Student Accommodation", href: "/student-accommodations", Icon: FaHouse },
  { label: "Visa Services", href: "/visa-services", Icon: FaPlane },
];
