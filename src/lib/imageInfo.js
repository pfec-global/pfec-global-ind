import { cache } from "react";
import { cacheLife } from "next/cache";

// The first bytes of a picture (up to 64 KB): enough for its size and type, without downloading all of it.
// A normal download, stopped once the start of the file has arrived. (Not a "Range" request: the CMS server
// answers those with a broken response when the range is longer than a small file.)
// Returns null when the picture cannot be read.
async function readStart(url) {
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
  if (!response.ok || !response.body) return null;
  const reader = response.body.getReader();
  const parts = [];
  let size = 0;
  while (size < 65536) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    size += value.length;
  }
  reader.cancel().catch(() => {});
  const bytes = new Uint8Array(size);
  parts.reduce((offset, part) => (bytes.set(part, offset), offset + part.length), 0);
  return bytes;
}

// The size of a picture in pixels, { width, height }, read from the start of its file (PNG, WebP or JPEG),
// or null when it cannot be read. Used to reserve a picture's space before it has downloaded.
// Cached: a CMS file never changes (a new upload gets a new address), so a size is read once and kept;
// a failed read is tried again after a few minutes.
export async function imageSize(url) {
  "use cache";
  let found = null;
  try {
    const bytes = url ? await readStart(url) : null;
    if (bytes) found = sizeFromHeader(bytes);
  } catch {
    found = null;
  }
  cacheLife(found ? "max" : "minutes");
  return found;
}

function sizeFromHeader(b) {
  const text = (start, length) => String.fromCharCode(...b.subarray(start, start + length));
  const u16be = (i) => (b[i] << 8) | b[i + 1];
  const u32be = (i) => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
  const u24le = (i) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16);
  const valid = (width, height) => (width > 0 && height > 0 ? { width, height } : null);

  // PNG: the IHDR chunk right after the signature holds width and height
  if (b[0] === 0x89 && text(1, 3) === "PNG") return valid(u32be(16), u32be(20));
  // WebP: "RIFF" .... "WEBP", then one of three kinds of first chunk
  if (text(0, 4) === "RIFF" && text(8, 4) === "WEBP") {
    const chunk = text(12, 4);
    if (chunk === "VP8X") return valid(u24le(24) + 1, u24le(27) + 1);
    if (chunk === "VP8 ") return valid(((b[27] << 8) | b[26]) & 0x3fff, ((b[29] << 8) | b[28]) & 0x3fff);
    if (chunk === "VP8L") {
      const bits = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24);
      return valid((bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1);
    }
    return null;
  }
  // JPEG: walk the markers to the "start of frame" one (SOF0-SOF15, except DHT/JPG/DAC)
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i + 9 < b.length; ) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return valid(u16be(i + 7), u16be(i + 5));
      i += 2 + u16be(i + 2);
    }
  }
  return null;
}


// Does a picture have see-through parts? The country banners in Strapi come in two kinds: plain photos, and
// finished designs (their own frame, flag and slanted stripes) with see-through edges. A design must be drawn as
// uploaded - put inside the hero's white photo card, its see-through edges show the card as a white background.
// The answer is in the first bytes of the file, so only those are read:
//   PNG:  the colour type in its header (4 or 6 = with transparency), or a transparency chunk (tRNS) for a palette
//   WebP: the "has transparency" flag of its extended header (VP8X), or of a lossless picture (VP8L)
//   anything else (JPEG...): no transparency
// Returns false when the picture cannot be read, so the page then simply uses the photo card.
// cache(): asked once per page view, however many times a page needs the answer.
export const hasSeeThroughParts = cache(async function hasSeeThroughParts(url) {
  if (!url) return false;
  try {
    const bytes = await readStart(url);
    if (!bytes) return false;
    const text = (start, length) => String.fromCharCode(...bytes.subarray(start, start + length));

    // PNG: 8-byte signature, then the IHDR chunk; the colour type is byte 25
    if (bytes[0] === 0x89 && text(1, 3) === "PNG") {
      if (bytes[25] === 4 || bytes[25] === 6) return true;
      // A palette picture is see-through when it has a tRNS chunk (it comes before the image data)
      for (let i = 8; i + 8 < bytes.length; ) {
        const length = (bytes[i] << 24) | (bytes[i + 1] << 16) | (bytes[i + 2] << 8) | bytes[i + 3];
        const type = text(i + 4, 4);
        if (type === "tRNS") return true;
        if (type === "IDAT" || type === "IEND") return false;
        i += 12 + length;
      }
      return false;
    }

    // WebP: "RIFF" .... "WEBP", then the first chunk
    if (text(0, 4) === "RIFF" && text(8, 4) === "WEBP") {
      const chunk = text(12, 4);
      if (chunk === "VP8X") return (bytes[20] & 0x10) !== 0; // the alpha flag
      if (chunk === "VP8L") return (bytes[24] & 0x10) !== 0; // the "alpha is used" bit of a lossless picture
      return false; // "VP8 " (lossy without transparency)
    }
    return false;
  } catch {
    return false;
  }
});
