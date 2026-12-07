import * as motion from "motion/react-client";
import { fadeUp } from "@/lib/motion";
import AwardsRow from "@/components/AwardsRow";
import { awardsGallery } from "@/data/awardsGallery";

// The Awards Gallery of the awards page: one card per university ({ name, logo, awards }).
// items are built from the awards in Strapi (toGalleryCards in src/lib/awardPage.js); without them the built-in
// cards (src/data/awardsGallery.js) are shown.
export default function AwardsGallery({ items = awardsGallery }) {
  // More than four cards: two endless rows moving in opposite directions. Fewer: one row.
  const half = Math.ceil(items.length / 2);
  const rows = items.length > 4 ? [items.slice(0, half), items.slice(half)] : [items];

  return (
    <section className="overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div {...fadeUp()} className="text-center">
          <h2 className="text-2xl font-bold text-black sm:text-3xl">
            <span className="text-[#17318f]">Awards</span> Gallery
          </h2>
        </motion.div>
      </div>

      <motion.div {...fadeUp(0.1)} className="mt-7 space-y-3">
        {rows.map((row, i) => (
          <AwardsRow key={i} items={row} direction={i === 0 ? 1 : -1} />
        ))}
      </motion.div>
    </section>
  );
}
