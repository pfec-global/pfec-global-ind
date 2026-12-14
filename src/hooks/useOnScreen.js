import { useEffect, useRef } from "react";

// Is the element on screen right now? For a slider's autoplay: it only moves while it can be seen.
// Every move measures the page and redraws the row, so a slider moving far below the screen (or in a hidden tab)
// only keeps the phone busy - and a visitor who scrolls to it starts at the first card.
// Returns a ref: read onScreen.current in the autoplay timer (reading it does not re-render the component).
export default function useOnScreen(ref) {
  const onScreen = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      onScreen.current = entry.isIntersecting;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return onScreen;
}
