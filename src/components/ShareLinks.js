"use client";

import { useEffect, useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { LuCheck, LuLink } from "react-icons/lu";

const COPIED_MS = 2000; // how long "Link copied!" stays

// The page's address, without any #section
const pageUrl = () => window.location.href.split("#")[0];

// Puts text on the clipboard. The Clipboard API only works on https (and localhost); elsewhere, the older way:
// a hidden text box is selected and copied.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(box);
    box.select();
    const copied = document.execCommand("copy");
    box.remove();
    return copied;
  }
}

// Each network's "share this page" address. url is the address of the page being shared.
const networks = [
  { label: "Facebook", Icon: FaFacebook, share: (url) => `https://www.facebook.com/sharer/sharer.php?u=${url}` },
  { label: "X", Icon: FaXTwitter, share: (url, title) => `https://twitter.com/intent/tweet?url=${url}&text=${title}` },
  // Instagram has no "share a link" page, so this opens Instagram itself
  { label: "Instagram", Icon: FaInstagram, share: () => "https://www.instagram.com/" },
  { label: "LinkedIn", Icon: FaLinkedin, share: (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
];

// "Share via:" row of the blog details page. Shares the page that is open in the browser.
// The last icon copies the page's address: it turns into a green tick and "Link copied!" shows above it for 2 seconds.
export default function ShareLinks({ title }) {
  const [copied, setCopied] = useState(false);

  const open = (network) => {
    const url = encodeURIComponent(pageUrl());
    window.open(network.share(url, encodeURIComponent(title)), "_blank", "noopener,noreferrer");
  };

  const copy = async () => {
    if (await copyText(pageUrl())) setCopied(true);
  };

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPIED_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-semibold text-accent">Share via:</span>
      {networks.map((network) => (
        <button
          key={network.label}
          type="button"
          aria-label={`Share on ${network.label}`}
          onClick={() => open(network)}
          className="cursor-pointer text-ink transition-colors duration-300 hover:text-accent"
        >
          <network.Icon className="h-5 w-5" />
        </button>
      ))}
      <button
        type="button"
        aria-label={copied ? "Link copied" : "Copy link"}
        title="Copy link"
        onClick={copy}
        className={`relative cursor-pointer transition-colors duration-300 ${
          copied ? "text-green-600" : "text-ink hover:text-accent"
        }`}
      >
        {copied ? <LuCheck className="h-5 w-5" /> : <LuLink className="h-5 w-5" />}
        {/* "Link copied!" above the icon */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2 py-1 text-xs font-medium text-white shadow transition-opacity duration-200 ${
            copied ? "opacity-100" : "opacity-0"
          }`}
        >
          Link copied!
        </span>
      </button>
      {/* Tells screen readers that the link was copied */}
      <span role="status" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
