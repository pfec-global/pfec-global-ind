import { getFromStrapi, toImage } from "@/lib/strapi";
import { awardsGallery } from "@/data/awardsGallery";

// Awards page content from Strapi (GET /api/award-page).
// Returns { seo, awards, gallery }: seo is the page's SEO block, awards are the trophies ("Our Awards":
// { id, title, awardedBy, year, image }), sorted by their "order" field, and gallery is the same awards grouped by
// who gave them (the "Awards Gallery" cards). Every field of an award is optional; an award without a picture is
// left out of awards, one without a title or "awardedBy" out of gallery.
// Whatever Strapi does not send comes back as undefined.
const text = (value) => (typeof value === "string" && value.trim() ? value.trim() : undefined);

// Strapi awards -> the award cards, sorted by "order" (an award without a picture is left out); undefined when
// there are none. Also used for the awards section of the home page (src/lib/homepage.js).
export function toAwardCards(list) {
  const awards = (Array.isArray(list) ? list : [])
    .filter((award) => award.image?.url)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((award) => {
      const title = text(award.title);
      const awardedBy = text(award.awardedBy);
      return {
        id: award.id,
        title,
        awardedBy,
        year: award.year ?? undefined,
        // The picture's alt text: the image's own alt text in Strapi, or else the award's name, who gave it and
        // the year, e.g. "ACU 2024 Silver Award, awarded by Australian Catholic University (2024)"
        image: toImage(
          award.image,
          [title, awardedBy && `awarded by ${awardedBy}`].filter(Boolean).join(", ") +
            (award.year ? ` (${award.year})` : "") || "PFEC Global award",
        ),
      };
    });
  return awards.length > 0 ? awards : undefined;
}

// "The University of Western Australia" -> "universityofwesternaustralia", so small differences in how a name is
// written (capitals, "The", dashes, spaces) still find the built-in logo
const nameKey = (name) => name.toLowerCase().replace(/^the\s+/, "").replace(/[^a-z0-9]/g, "");
const builtInByName = new Map(awardsGallery.map((card) => [nameKey(card.name), card]));

// Strapi awards -> the Awards Gallery cards: one card per "awardedBy" ({ name, logo, cricos, awards }), each listing
// the titles of the awards it gave as "Title (year)" (the year is not added again when the title has it already).
// The cards and their lines follow the awards' "order". Strapi has no logo field: the logo is the built-in one of
// the university with the same name (src/data/awardsGallery.js); without one, the card writes out the name.
// undefined when no award has a title and "awardedBy", so the built-in gallery is shown.
export function toGalleryCards(list) {
  const cards = new Map();
  [...(Array.isArray(list) ? list : [])]
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .forEach((award) => {
      const title = text(award.title);
      const awardedBy = text(award.awardedBy);
      if (!title || !awardedBy) return;
      const key = nameKey(awardedBy);
      if (!cards.has(key)) {
        const builtIn = builtInByName.get(key);
        cards.set(key, { name: awardedBy, logo: builtIn?.logo ?? null, cricos: builtIn?.cricos, awards: [] });
      }
      const year = award.year ? String(award.year) : "";
      cards.get(key).awards.push(year && !title.includes(year) ? `${title} (${year})` : title);
    });
  return cards.size > 0 ? [...cards.values()] : undefined;
}

export async function getAwardPage() {
  const response = await getFromStrapi("award-page", "award-page");
  const page = response?.data ?? response ?? {};

  return {
    seo: page.seo ?? undefined,
    awards: toAwardCards(page.awards),
    gallery: toGalleryCards(page.awards),
  };
}

