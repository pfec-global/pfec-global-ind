"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { isConsultationButton } from "@/components/ConsultationModal";

// Thin bar across the very top of the window with a small spinning circle at the top right, shown while the site
// moves to another page (the classic "NProgress" look). Next.js has no page-change event for the whole site, so:
// - it starts when a link to another page of the site is clicked, or the browser's back / forward button is used
// - it finishes when the new page's address (path or ?query) is in place
// Links that open the consultation popup, open in a new tab, go to another website or only jump within the same
// page don't start it. If a page never arrives, the bar gives up after a while so it cannot stay stuck.
const GIVE_UP_AFTER = 15000;

// Should a click on this link start the bar?
function startsNavigation(event, link) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  if (link.target && link.target !== "_self") return false;
  if (link.hasAttribute("download") || link.closest("[data-consultation-modal]") || isConsultationButton(link)) {
    return false;
  }
  const href = link.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return false;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return false;
  // Same page (perhaps another #section of it): no page change
  return url.pathname !== window.location.pathname || url.search !== window.location.search;
}

export default function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0); // 0 to 1
  const [visible, setVisible] = useState(false);
  const timers = useRef({});

  const clearTimers = () => {
    clearInterval(timers.current.trickle);
    clearTimeout(timers.current.giveUp);
    clearTimeout(timers.current.hide);
  };

  const finish = () => {
    clearTimers();
    setProgress(1);
    // Let the bar reach the end, then fade it out and put it back to the start
    timers.current.hide = setTimeout(() => {
      setVisible(false);
      timers.current.hide = setTimeout(() => setProgress(0), 300);
    }, 250);
  };

  const start = () => {
    clearTimers();
    setVisible(true);
    setProgress(0.08);
    // Creeps forward, slower and slower, without ever reaching the end on its own
    timers.current.trickle = setInterval(() => {
      setProgress((value) => (value < 0.9 ? value + (0.9 - value) * 0.1 : value));
    }, 250);
    timers.current.giveUp = setTimeout(finish, GIVE_UP_AFTER);
  };

  // Start: clicks on links (capture phase, so it also sees links whose own handler stops the click) and back / forward
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.("a[href]");
      if (link && startsNavigation(event, link)) start();
    };
    const onPopState = () => start();
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Finish: the new page's address is in place
  const address = `${pathname}?${searchParams}`;
  const firstAddress = useRef(address);
  useEffect(() => {
    if (address === firstAddress.current) return;
    firstAddress.current = address;
    finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [address]);

  return (
    <div
      data-navigation-progress
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-[100] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* The bar, with a soft glow at its leading edge */}
      <div
        className="h-[3px] origin-left bg-accent shadow-[0_0_10px_rgba(233,75,60,0.7)] transition-transform duration-200 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
      {/* The spinning circle at the top right */}
      <span className="absolute right-4 top-3 block h-[18px] w-[18px] animate-spin rounded-full border-2 border-transparent border-l-accent border-t-accent" />
    </div>
  );
}
