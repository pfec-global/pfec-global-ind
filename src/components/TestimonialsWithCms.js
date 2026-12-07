import { Suspense } from "react";
import { getAllTestimonials } from "@/lib/testimonials";
import Testimonials from "@/components/Testimonials";

// Every testimonial in Strapi (GET /api/testimonials), for the pages that show them without a heading
// (the service pages). Left out when Strapi sends none: the built-in example testimonials are never shown here,
// as they are not real students.
async function TestimonialsFromCms() {
  const items = await getAllTestimonials();
  if (!items) return null;
  return <Testimonials items={items} />;
}

// The rest of the page shows straight away; the testimonials appear as soon as Strapi sends them,
// so the page does not wait for the CMS.
export default function TestimonialsWithCms() {
  return (
    <Suspense fallback={null}>
      <TestimonialsFromCms />
    </Suspense>
  );
}
