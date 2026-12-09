"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { INDIA_CODE } from "@/lib/leadForm";

// Small pieces shared by the two looks of the lead form (AdmissionForm and branch/ConsultationForm)

// Red message under a field, with a warning icon. id: linked from the field's aria-describedby.
export function ErrorText({ id, children, className = "" }) {
  if (!children) return null;
  return (
    <p id={id} className={`mt-1.5 flex items-start gap-1 text-[12px] leading-snug text-red-600 ${className}`}>
      <svg viewBox="0 0 20 20" fill="currentColor" className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"
          clipRule="evenodd"
        />
      </svg>
      {children}
    </p>
  );
}

// Arrow at the right of a dropdown (the browser's own one is hidden with appearance-none)
export function Chevron({ open = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// "🇮🇳 +91" at the start of the mobile number field. The flag is drawn, because flag emojis show as
// letters on Windows.
export function IndiaPrefix({ className = "" }) {
  return (
    <span
      className={`flex shrink-0 select-none items-center gap-1.5 border-r border-neutral-200 bg-neutral-50 px-3 font-medium text-ink ${className}`}
    >
      <svg viewBox="0 0 30 20" className="h-3 w-[18px] rounded-[2px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.2)]" aria-hidden="true">
        <rect width="30" height="20" fill="#fff" />
        <rect width="30" height="6.67" fill="#ff9933" />
        <rect y="13.33" width="30" height="6.67" fill="#138808" />
        <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.8" />
      </svg>
      {INDIA_CODE}
    </span>
  );
}

// Small round picture beside a dropdown option (nothing when there is none)
function OptionIcon({ src }) {
  if (!src) return null;
  return (
    <Image
      src={src}
      alt=""
      width={20}
      height={20}
      className="h-5 w-5 shrink-0 rounded-full object-cover shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
    />
  );
}

// Colours of the dropdown list: "accent" (orange, AdmissionForm) or "brand" (blue, branch pages)
const tones = {
  accent: { active: "bg-accent/[0.07]", selected: "text-accent" },
  brand: { active: "bg-brand/[0.06]", selected: "text-brand" },
};

// Height of the open list (max-h-64 = 16rem) plus its gap
const LIST_SPACE = 270;

// Room below an element before it would be cut off: by the bottom of the window, or of a section around it
// that hides what overflows (several sections around the forms have overflow-hidden)
function roomBelow(el) {
  let limit = window.innerHeight;
  for (let parent = el.parentElement; parent; parent = parent.parentElement) {
    if (/hidden|clip|auto|scroll/.test(getComputedStyle(parent).overflowY)) {
      limit = Math.min(limit, parent.getBoundingClientRect().bottom);
    }
  }
  return limit - el.getBoundingClientRect().bottom;
}

// Dropdown with a styled list of options (the browser's own <select> list can't be styled).
// Works like a <select>: click or Enter/Space/Arrow keys to open, arrows to move, Enter to pick, Escape to close,
// typing a letter jumps to the option starting with it. The chosen value is sent with the form through a hidden
// field named `name`.
//   field: what useLeadForm's bind(name) returns (id, value, onChange, onBlur, aria-*)
// The list opens upward when there is no room for it below.
//   className: classes of the closed field (border, height, text size...); optionClassName: text size of the options
//   iconFor (optional): option -> picture address, shown beside each option and the chosen one (e.g. country flags)
export function LeadSelect({
  name,
  field,
  placeholder,
  options,
  iconFor,
  className = "",
  optionClassName = "text-[14px]",
  tone = "accent",
}) {
  const { id, value, onChange, onBlur, ...aria } = field;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0); // highlighted option, by index
  const [up, setUp] = useState(false); // list opens above the field
  const box = useRef(null);
  const list = useRef(null);
  const colors = tones[tone];
  const listId = `${id}-list`;

  const show = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setUp(roomBelow(box.current) < LIST_SPACE && box.current.getBoundingClientRect().top > LIST_SPACE);
    setOpen(true);
  };
  const pick = (option) => {
    onChange({ target: { value: option } });
    setOpen(false);
  };

  // Closes on a tap or click anywhere else (touch screens don't always move the focus away)
  useEffect(() => {
    if (!open) return;
    const onDown = (event) => !box.current?.contains(event.target) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keeps the highlighted option in view when moving with the arrow keys
  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onKeyDown = (event) => {
    const { key } = event;
    if (!open) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    if (key === "Escape") {
      event.preventDefault();
      event.stopPropagation(); // closes only the list, not the popup the form is in
      setOpen(false);
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (i + (key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    } else if (key === "Home" || key === "End") {
      event.preventDefault();
      setActive(key === "Home" ? 0 : options.length - 1);
    } else if (key === "Enter" || key === " ") {
      event.preventDefault();
      pick(options[active]);
    } else if (key === "Tab") {
      setOpen(false);
    } else if (key.length === 1) {
      const next = options.findIndex((option) => option.toLowerCase().startsWith(key.toLowerCase()));
      if (next >= 0) setActive(next);
    }
  };

  return (
    <div
      ref={box}
      className="relative"
      onBlur={(event) => {
        if (box.current?.contains(event.relatedTarget)) return;
        setOpen(false);
        onBlur();
      }}
    >
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${id}-option-${active}` : undefined}
        {...aria}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`${className} cursor-pointer truncate pr-10 text-left ${value ? "" : "text-neutral-400!"}`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {value && <OptionIcon src={iconFor?.(value)} />}
          <span className="truncate">{value || placeholder}</span>
        </span>
      </button>
      <Chevron open={open} />

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={list}
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: up ? 6 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: up ? 6 : -6 }}
            transition={{ duration: 0.15 }}
            className={`absolute left-0 right-0 z-30 max-h-64 ${up ? "bottom-full mb-1.5" : "top-full mt-1.5"} overflow-y-auto overscroll-contain rounded-xl border border-neutral-200 bg-white p-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.14)]`}
          >
            {options.map((option, index) => {
              const selected = option === value;
              return (
                <li
                  key={option}
                  id={`${id}-option-${index}`}
                  role="option"
                  aria-selected={selected}
                  // Keeps the focus on the field while clicking an option
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => pick(option)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 leading-snug transition-colors ${optionClassName} ${
                    index === active ? colors.active : ""
                  } ${selected ? `font-semibold ${colors.selected}` : "text-neutral-800"}`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <OptionIcon src={iconFor?.(option)} />
                    {option}
                  </span>
                  {selected && (
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.58l7.3-7.3a1 1 0 0 1 1.4 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
