import { timingSafeEqual } from "node:crypto";
import { cache } from "react";
import { faqToMarkdown, prepareBlogMarkdown, stripMarkdown } from "@/lib/blogMarkdown";

// Blog posts come from a different CMS than the rest of the site (the shared PFEC "country" CMS).
// It is public, so no token is needed. Server only.
// Nothing here is cached for now, like the rest of the CMS content (see CACHED_TAGS in src/lib/strapi.js).

const BLOG_CMS_URL = (process.env.BLOG_CMS_URL || "https://countrycms.pfecglobal.com").replace(/\/+$/, "");
// Only the posts written for this country's site. Set BLOG_COUNTRY in .env (IN = India).
const COUNTRY = (process.env.BLOG_COUNTRY || "IN").trim();

// How many posts one category shows on the blog list page, and how many a category page shows per page
export const BLOGS_PER_PAGE = 12;

// "/uploads/x.webp" -> "https://countrycms.pfecglobal.com/uploads/x.webp"
const absolute = (url) => (url.startsWith("http") ? url : `${BLOG_CMS_URL}/${url.replace(/^\/+/, "")}`);

export const categoryHref = (slug) => `/category/${slug}`;

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// "2026-09-21" -> "21st September 2026"
const formatDate = (value) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return "";
  const day = date.getUTCDate();
  const suffix = day > 3 && day < 21 ? "th" : (["th", "st", "nd", "rd"][day % 10] ?? "th");
  return `${day}${suffix} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

// One post of the CMS -> the shape the blog cards use
const toPost = (post) => {
  // The medium size (750px wide) is plenty for a card; older uploads may only have the original
  const cover = post.cover_image?.formats?.medium ?? post.cover_image;
  const category = post.category;
  return {
    id: post.documentId ?? post.id,
    title: post.title,
    href: `/blog/${post.slug}`,
    image: cover?.url ? absolute(cover.url) : null,
    imageAlt: post.image_alt_text || post.title,
    tag: category?.name?.trim() ?? "Blog",
    tagSlug: category?.slug ?? null,
    tagHref: category?.slug ? categoryHref(category.slug) : "/blog",
    author: post.author?.name?.trim() ?? "PFEC Global",
    authorHref: post.author?.slug ? `/author/${post.author.slug}` : "/blog",
    date: new Date(post.published_time).getTime() || 0, // used for sorting
    updated: formatDate(post.published_time),
    readTime: post.reading_time ? `${post.reading_time} Min Read` : "",
  };
};

// One page of posts of this country's site, newest first. extraFilters is a list like ["filters[title][$containsi]=visa"].
// Throws if the CMS cannot be reached or answers with an error.
async function fetchPosts({ page = 1, pageSize = BLOGS_PER_PAGE, extraFilters = [] } = {}) {
  const query = [
    `filters[country][$eq]=${encodeURIComponent(COUNTRY)}`,
    "filters[is_enhanceenglish][$eq]=false",
    "filters[is_courseFiender][$eq]=false",
    ...extraFilters,
    "fields=title,slug,published_time,reading_time,image_alt_text",
    "populate=cover_image",
    "populate=author",
    "populate=category",
    `pagination[page]=${page}`,
    `pagination[pageSize]=${pageSize}`,
    "sort[0]=published_time:desc",
  ].join("&");

  const response = await fetch(`${BLOG_CMS_URL}/api/blogs?${query}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  const { data, meta } = await response.json();
  return { posts: Array.isArray(data) ? data.map(toPost) : [], pageCount: meta?.pagination?.pageCount ?? 1 };
}

// Every post that matches, 100 at a time (stops after 1000 posts as a safety net)
async function fetchAllPosts(extraFilters = []) {
  const all = [];
  for (let page = 1; page <= 10; page++) {
    const { posts, pageCount } = await fetchPosts({ page, pageSize: 100, extraFilters });
    all.push(...posts);
    if (page >= pageCount) break;
  }
  return all;
}

// Runs a blog CMS call and returns undefined instead of failing, so the page can show its built-in content.
// cache(): within one page view the same question is only asked once (a page and its SEO tags share the answer).
const safely = (load) =>
  cache(async (...args) => {
    try {
      return await load(...args);
    } catch (error) {
      const reason = error.cause?.message ?? error.cause?.code;
      console.warn(`[blogs] ${error.message}${reason ? ` (${reason})` : ""} - using the built-in posts`);
      return undefined;
    }
  });

// Home page: the newest posts, as { id, title, href, category, image: { src, alt } | null }
export const getLatestBlogs = safely(async (count = 10) => {
  const { posts } = await fetchPosts({ pageSize: count });
  if (posts.length === 0) return undefined;
  return posts.map((post) => ({
    id: post.id,
    title: post.title,
    href: post.href,
    category: post.tag,
    image: post.image ? { src: post.image, alt: post.imageAlt } : null,
  }));
});

// Blog list page: the posts grouped by category - one group per category that has posts.
// Returns [{ slug, title, href, posts }], each with its newest BLOGS_PER_PAGE posts.
// The categories are ordered by their newest post, so the most recently active category comes first.
export const getBlogSections = safely(async () => {
  const posts = await fetchAllPosts();
  if (posts.length === 0) return undefined;

  const groups = new Map();
  for (const post of posts) {
    if (!post.tagSlug) continue;
    if (!groups.has(post.tagSlug)) {
      groups.set(post.tagSlug, { slug: post.tagSlug, name: post.tag, title: post.tag, href: post.tagHref, posts: [] });
    }
    const group = groups.get(post.tagSlug);
    if (group.posts.length < BLOGS_PER_PAGE) group.posts.push(post);
  }
  return [...groups.values()];
});

// Search on the blog list page: every post where each of the words is in the title or the category name, newest first.
// "visa australia" finds "Student Visa for Australia" as well as a visa post in the category "Study in Australia".
export const searchBlogs = safely(async (query) => {
  const words = query.split(/\s+/).filter(Boolean).slice(0, 10);
  return fetchAllPosts(
    words.flatMap((word, i) => [
      `filters[$and][${i}][$or][0][title][$containsi]=${encodeURIComponent(word)}`,
      `filters[$and][${i}][$or][1][category][name][$containsi]=${encodeURIComponent(word)}`,
    ])
  );
});

// Category page: { name, slug, posts } with every post of the category, or null if the category does not exist.
export const getBlogCategory = safely(async (slug) => {
  const safeSlug = encodeURIComponent(slug);
  const response = await fetch(`${BLOG_CMS_URL}/api/categories?filters[slug][$eq]=${safeSlug}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  const category = (await response.json()).data?.[0];
  if (!category) return null;

  const posts = await fetchAllPosts([`filters[category][slug][$eq]=${safeSlug}`]);
  return { name: category.name.trim(), slug: category.slug, posts };
});

// Category pages: the slug of every category in the CMS
export const getBlogCategorySlugs = safely(async () => {
  const response = await fetch(`${BLOG_CMS_URL}/api/categories?fields=slug&pagination[pageSize]=100`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  return ((await response.json()).data ?? []).map((category) => category.slug);
});

// Strapi rich text ([{ type: "paragraph", children: [{ text }] }]) -> plain text
const plainText = (blocks) =>
  Array.isArray(blocks)
    ? blocks
        .map((block) => (block.children ?? []).map((child) => child.text ?? "").join(""))
        .filter(Boolean)
        .join(" ")
    : typeof blocks === "string"
      ? blocks
      : "";

// "2024-03-01" -> "March 2024"
const monthAndYear = (value) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return null;
  return `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

// Author page: the author with every post they wrote for this country's site, or null if there is no such author.
// Returns { name, slug, avatar, bio, linkedin, activeSince, posts } - avatar, linkedin and activeSince can be null.
export const getBlogAuthor = safely(async (slug) => {
  const safeSlug = encodeURIComponent(slug);
  const response = await fetch(`${BLOG_CMS_URL}/api/authors?filters[slug][$eq]=${safeSlug}&populate=image`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  const author = (await response.json()).data?.[0];
  if (!author) return null;

  const photo = author.image?.formats?.small ?? author.image;
  const posts = await fetchAllPosts([`filters[author][slug][$eq]=${safeSlug}`]);
  return {
    name: author.name.trim(),
    slug: author.slug,
    avatar: photo?.url ? absolute(photo.url) : null,
    bio: plainText(author.description),
    linkedin: author.social_url || null,
    activeSince: monthAndYear(author.active_since),
    posts,
  };
});

// Author pages: the slug of every author in the CMS
export const getBlogAuthorSlugs = safely(async () => {
  const response = await fetch(`${BLOG_CMS_URL}/api/authors?fields=slug&pagination[pageSize]=100`, {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  return ((await response.json()).data ?? []).map((author) => author.slug);
});

// ---------- Blog details page ----------

// Draft preview: Strapi opens a post as /blog/<slug>/?status=draft&secret=<BLOG_PREVIEW_SECRET>.
// Only when the secret matches is the unpublished draft fetched (with BLOG_CMS_TOKEN). Both live in .env, never in the code.
export function isBlogPreview({ status, secret } = {}) {
  const expected = process.env.BLOG_PREVIEW_SECRET;
  if (status !== "draft" || !expected || typeof secret !== "string") return false;
  const given = Buffer.from(secret);
  const wanted = Buffer.from(expected);
  return given.length === wanted.length && timingSafeEqual(given, wanted);
}

// One full post, or null if there is no post with that slug for this country's site.
// preview: true fetches the draft version (see isBlogPreview).
// content is markdown ready for BlogContent: the body, followed by the FAQ of the post as its last section.
export const getBlogPost = safely(async (slug, preview = false) => {
  const query = [
    `filters[slug][$eq]=${encodeURIComponent(slug)}`,
    "filters[is_courseFiender][$eq]=false",
    `filters[country][$eq]=${encodeURIComponent(COUNTRY)}`,
    "populate[cover_image]=true",
    "populate[category]=true",
    "populate[author]=true",
    "populate[content_blocks][on][blog.blog-content][populate]=*",
    "populate[content_blocks][on][blog.faq][populate]=*",
    ...(preview ? ["status=draft"] : []),
  ].join("&");

  const response = await fetch(`${BLOG_CMS_URL}/api/blogs?${query}`, {
    headers: preview && process.env.BLOG_CMS_TOKEN ? { Authorization: `Bearer ${process.env.BLOG_CMS_TOKEN}` } : {},
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  const post = (await response.json()).data?.[0];
  if (!post) return null;

  // The body can be split over several content blocks; the FAQ block always goes last
  const blocks = Array.isArray(post.content_blocks) ? post.content_blocks : [];
  const body = blocks
    .filter((block) => block.__component === "blog.blog-content")
    .map((block) => prepareBlogMarkdown(block.BlogContent));
  const faq = blocks
    .filter((block) => block.__component === "blog.faq")
    .map((block) => faqToMarkdown(block.question_answer));

  const card = toPost(post);
  // The original upload, not a resized copy: Strapi's copies are smaller and compressed again, which made the
  // hero picture blurry. Its width and height let the hero show the whole picture, uncropped.
  const cover = post.cover_image;
  const summary = stripMarkdown(post.summary);
  return {
    ...card,
    slug: post.slug,
    image: cover?.url ? absolute(cover.url) : null,
    imageWidth: cover?.width ?? null,
    imageHeight: cover?.height ?? null,
    // "21st September 2026 · 10:30 AM"
    updated: [card.updated, post.time?.trim()].filter(Boolean).join(" · "),
    summary,
    content: [...body, ...faq].filter(Boolean).join("\n\n"),
    seo: {
      title: post.seo_title?.trim() || post.title,
      description: post.seo_description?.trim() || summary,
      keywords: post.seo_keyword?.trim() || undefined,
    },
  };
});

// "Related Blogs" of a post: the newest posts of the same category, without the post itself
export const getRelatedBlogs = safely(async (slug, categorySlug, count = 8) => {
  const { posts } = await fetchPosts({
    pageSize: count,
    extraFilters: [
      `filters[slug][$ne]=${encodeURIComponent(slug)}`,
      ...(categorySlug ? [`filters[category][slug][$eq]=${encodeURIComponent(categorySlug)}`] : []),
    ],
  });
  return posts;
});

// Blog details pages: the slug of every post of this country's site
export const getBlogPostSlugs = safely(async () => {
  const slugs = [];
  for (let page = 1; page <= 10; page++) {
    const query = [
      `filters[country][$eq]=${encodeURIComponent(COUNTRY)}`,
      "filters[is_courseFiender][$eq]=false",
      "fields=slug",
      `pagination[page]=${page}`,
      "pagination[pageSize]=100",
    ].join("&");
    const response = await fetch(`${BLOG_CMS_URL}/api/blogs?${query}`, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`answered ${response.status}`);
    const { data, meta } = await response.json();
    slugs.push(...(data ?? []).map((post) => post.slug));
    if (page >= (meta?.pagination?.pageCount ?? 1)) break;
  }
  return slugs;
});

// The newest posts of this country's site, in the card shape (e.g. "Related Blogs" under a scholarship page)
export const getRecentBlogPosts = safely(async (count = 8) => (await fetchPosts({ pageSize: count })).posts);
