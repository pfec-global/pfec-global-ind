// HTML + CSS + JS written in the CMS (the home hero's customCode), made ready for the page. Server side.
//
// prepareCustomCode(code, scope) -> { html, scripts }
// - Markdown code fence lines (```), left over from where the code was copied, are removed.
// - html: the code without its <script> tags. The CSS of every <style> tag is limited to the element matching scope
//   (CSS @scope), so a rule such as "* { margin: 0 }", "body { ... }" or "h1 { ... }" changes the custom code only,
//   not the navbar, the footer or the other sections. @font-face, @keyframes, @import... stay global, as CSS needs.
//   <link rel="stylesheet"> files are not limited: write their rules with a class of the custom code.
// - scripts: the <script> tags, run in the browser by src/components/HeroCustomCode.js
// - preload: { image, stylesheets } - the CSS background picture and @import style sheets, to download early

const SCRIPT_TAG = /<script\b[^>]*>[\s\S]*?<\/script\s*>/gi;
const STYLE_TAG = /<style\b([^>]*)>([\s\S]*?)<\/style\s*>/gi;
// At-rules that may hold style rules, and so go inside @scope with them. Every other at-rule stays outside.
const SCOPED_AT_RULES = /^@(media|supports|container)\b/i;

// "a{x}@media m{b{y}}@import url(z);" -> ["a{x}", "@media m{b{y}}", "@import url(z);"]
function topLevelRules(css) {
  const rules = [];
  let depth = 0;
  let start = 0;
  let quote = null;
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = null;
    } else if (c === '"' || c === "'") quote = c;
    else if (c === "{") depth++;
    else if ((c === "}" && --depth === 0) || (c === ";" && depth === 0)) {
      rules.push(css.slice(start, i + 1));
      start = i + 1;
    }
  }
  rules.push(css.slice(start));
  return rules.map((rule) => rule.trim()).filter(Boolean);
}

function scopeCss(css, scope) {
  const rules = topLevelRules(css.replace(/\/\*[\s\S]*?\*\//g, ""));
  const global = rules.filter((rule) => rule.startsWith("@") && !SCOPED_AT_RULES.test(rule));
  const scoped = rules.filter((rule) => !global.includes(rule));
  return [...global, scoped.length ? `@scope (${scope}) {\n${scoped.join("\n")}\n}` : ""].join("\n");
}

// A line holding only a Markdown code fence: ``` or ```html. Code copied from a chat or a README often
// comes wrapped in them, and the browser would show them as text.
const FENCE_LINE = /^[ \t]*```[\w-]*[ \t]*$/gm;

// The first picture the CSS draws as a background - in a banner that is the big picture, which is usually the
// largest thing on screen. The browser only finds it once it has worked out the styles, so the page asks for it early.
const CSS_BACKGROUND_IMAGE = /background(?:-image)?\s*:[^;{}]*?url\(\s*['"]?(https?:\/\/[^'")\s]+)/i;
// Style sheets loaded with @import url(...) (Google Fonts...): the page connects to their server early
const CSS_IMPORT = /@import\s+url\(\s*['"]?(https?:\/\/[^'")\s]+)/gi;

// The files to start downloading before the browser reaches them: { image, stylesheets }
// (used by the home hero, see src/components/Hero.js)
function earlyDownloads(code) {
  const css = [...code.matchAll(STYLE_TAG)].map((match) => match[2]).join("\n");
  return {
    image: css.match(CSS_BACKGROUND_IMAGE)?.[1],
    stylesheets: [...css.matchAll(CSS_IMPORT)].map((match) => match[1]),
  };
}

export function prepareCustomCode(code, scope) {
  code = code.replace(FENCE_LINE, "");
  return {
    preload: earlyDownloads(code),
    html: code
      .replace(SCRIPT_TAG, "")
      .replace(STYLE_TAG, (_, attributes, css) => `<style${attributes}>${scopeCss(css, scope)}</style>`)
      .trim(),
    scripts: (code.match(SCRIPT_TAG) ?? []).join("\n") || undefined,
  };
}
