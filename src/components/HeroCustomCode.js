"use client";

import { useEffect, useRef } from "react";

// The home hero when its type in Strapi is "customCode": the HTML, CSS and JS written in the CMS.
// Prepared on the server by src/lib/customCode.js:
// - html is part of the page sent by the server, so search engines read it. Give it its own <h1>.
//   The CSS of its <style> tags only reaches inside this hero. Simple HTML gets the site's look from
//   .hero-custom-code in globals.css, and a link with the class "open-consultation" opens the consultation popup.
// - scripts are the <script> tags of the code. They run in the browser once the hero is on the page, one after the
//   other in the order they were written (a script waits for the file of the one before it to load), at the end of
//   the hero, so an embed that draws itself next to its script shows up inside it.
// Also used for custom code elsewhere (the event pages): className is then the scope its CSS was limited to,
// and label names the section for screen readers.
export default function HeroCustomCode({ html, scripts, className = "hero-custom-code", label = "Highlights" }) {
  const ref = useRef(null);
  // The scripts that already ran in this hero, so they run once even when React runs the effect twice (development)
  const ran = useRef(null);

  useEffect(() => {
    const box = ref.current;
    if (!scripts || !box || ran.current === scripts) return;
    ran.current = scripts;
    runScripts(scripts, box);
  }, [scripts]);

  return <section ref={ref} aria-label={label} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

async function runScripts(scripts, box) {
  // Scripts put in the page through innerHTML never run, so each one is rebuilt as a new <script> element
  const template = document.createElement("template");
  template.innerHTML = scripts;
  const restore = pageAlreadyLoaded(box);
  try {
    for (const original of template.content.querySelectorAll("script")) {
      // The hero left the page (the visitor went on): the scripts still waiting their turn are dropped
      if (!box.isConnected) return;
      const script = document.createElement("script");
      for (const { name, value } of original.attributes) script.setAttribute(name, value);
      script.text = original.text;
      const loaded = script.src ? new Promise((resolve) => (script.onload = script.onerror = resolve)) : null;
      box.appendChild(script);
      if (loaded) await loaded;
    }
  } finally {
    restore();
  }
}

// Code copied from a full web page expects to run while the page loads. By the time the hero's scripts run it has
// loaded, so while they run:
// - a listener for "DOMContentLoaded" (document) or "load" (window), and window.onload, is called straight away
//   instead of never
// - document.write and document.writeln add their HTML where the script is, instead of wiping out the whole page
// Returns the function that puts everything back.
function pageAlreadyLoaded(box) {
  const late = (target, type) =>
    (target === document && type === "DOMContentLoaded" && document.readyState !== "loading") ||
    (target === window && type === "load" && document.readyState === "complete");
  const call = (target, type, listener) =>
    setTimeout(() => (typeof listener === "function" ? listener.call(target, new Event(type)) : listener?.handleEvent?.(new Event(type))));

  const saved = [document, window].map((target) => [target, target.addEventListener]);
  for (const [target, add] of saved) {
    target.addEventListener = function (type, listener, options) {
      if (late(target, type)) call(target, type, listener);
      else add.call(this, type, listener, options);
    };
  }

  const { write, writeln } = document;
  const writeHere = (html) =>
    document.currentScript ? document.currentScript.insertAdjacentHTML("beforebegin", html) : box.insertAdjacentHTML("beforeend", html);
  document.write = (...parts) => writeHere(parts.join(""));
  document.writeln = (...parts) => writeHere(`${parts.join("")}\n`);

  const onload = window.onload;
  return () => {
    for (const [target, add] of saved) target.addEventListener = add;
    document.write = write;
    document.writeln = writeln;
    if (window.onload !== onload && typeof window.onload === "function" && document.readyState === "complete") {
      call(window, "load", window.onload);
    }
  };
}
