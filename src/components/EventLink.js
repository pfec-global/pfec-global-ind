import Link from "next/link";
import { isExternal } from "@/lib/eventHref";

// The link of an event card: a page of this site (next/link), or the registration page on another site,
// which opens in a new tab so the visitor keeps this site open.
export default function EventLink({ href, ...props }) {
  return isExternal(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
  ) : (
    <Link href={href} {...props} />
  );
}
