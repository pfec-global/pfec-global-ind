// "sizes" for a country photo on a tall 3:4 card (the destination slider and the destination page grid).
// object-cover fills the tall card by height, so a wide picture is drawn wider than the card
// (a 16:9 photo is about 2.3x the card width). The browser picks the file from "sizes", so it has to
// describe the drawn width, not the card width - otherwise it loads a file that is too small and the photo looks blurry.
// widths: the card width at each breakpoint, as [media query or null, number, "px" | "vw"].
const CARD_RATIO = 3 / 4;
// Most country photos are wide (about 16:9); a picture without a known size is assumed to be that wide
const DEFAULT_IMAGE_RATIO = 1.7;
// The photo grows by 10% on hover; the file is picked big enough to stay sharp then too
const HOVER_ZOOM = 1.1;

export function cardSizes(image, widths) {
  const ratio = image.width && image.height ? image.width / image.height : DEFAULT_IMAGE_RATIO;
  const factor = Math.max(1, ratio / CARD_RATIO) * HOVER_ZOOM;
  return widths
    .map(([query, width, unit]) => {
      const size = `${Math.ceil(width * factor)}${unit}`;
      return query ? `${query} ${size}` : size;
    })
    .join(", ");
}
