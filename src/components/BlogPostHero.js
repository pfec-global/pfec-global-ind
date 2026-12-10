import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";
import { fadeUpOnLoad, shineSweep } from "@/lib/motion";
import ShareLinks from "@/components/ShareLinks";
import Breadcrumbs from "@/components/Breadcrumbs";
import HighlightText, { plainText } from "@/components/HighlightText";

// Hero of the blog details page: a card with the breadcrumbs, title, author line (with the category tag), summary,
// share icons and cover image.
// Desktop: breadcrumbs across the top, then text on the left and image on the right.
// Mobile: breadcrumbs, title and author line, then the image, then the summary and share icons.
// Without a cover image the text takes the full width.
export default function BlogPostHero({ post }) {
  // The upright line between the items of the author line (only when they are on one row)
  const divider = <span aria-hidden="true" className="hidden h-3.5 w-px bg-ink/50 sm:block" />;

  return (
    <section className="px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={`mx-auto grid max-w-7xl gap-6 rounded-xl bg-[#F3F3F8] p-5 shadow-md sm:p-8 lg:gap-x-12 lg:p-10 ${
          post.image ? "lg:grid-cols-2" : ""
        }`}
      >
        {/* Breadcrumbs, across the top of the box: Home > Blog > the post's category (when it has one) > the post */}
        <Breadcrumbs
          className="lg:col-span-full"
          items={[
            { label: "Blog", href: "/blog" },
            ...(post.tagHref && post.tagHref !== "/blog" ? [{ label: post.tag, href: post.tagHref }] : []),
            { label: post.title },
          ]}
        />

        <motion.div {...fadeUpOnLoad()} className="lg:col-start-1 lg:self-end">
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl"><HighlightText text={post.title} /></h1>
          {/* Mobile: one item per line. From tablet up: one row with dividers. */}
          <p className="mt-3 flex flex-col gap-1 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:text-sm">
            {/* The post's category */}
            {post.tag && (
              <Link
                href={post.tagHref}
                className="self-start rounded bg-accent px-2 py-1 text-xs font-semibold text-white transition-opacity duration-300 hover:opacity-85 sm:self-auto"
              >
                {post.tag}
              </Link>
            )}
            {post.tag && divider}
            <span>
              Author:{" "}
              <Link href={post.authorHref} className="font-semibold text-accent hover:underline">
                {post.author}
              </Link>
            </span>
            {divider}
            <span>Last Updated on {post.updated}</span>
            {divider}
            <span>{post.readTime}</span>
          </p>
        </motion.div>

        {/* On desktop the image sits in the second column, beside both text blocks (below the breadcrumbs) */}
        {post.image && (
          <motion.div
            {...fadeUpOnLoad(0.2)}
            className="mx-auto w-full max-w-xl lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:self-center"
          >
            {/* The whole picture, at its own shape (never cropped). quality 85: sharper than the default 75.
                Posts without the picture's size (the built-in ones) get a 1200 x 628 frame, the usual cover size.
                On hover: the frame lifts, the picture zooms in slowly and a band of light sweeps across it (shineSweep),
                like the service pages' hero (DetailHero.js). Kept on this inner box: the outer one's position is
                driven by the fade-in animation. */}
            <div
              className={`group relative overflow-hidden rounded-xl border-2 border-accent shadow-md transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${shineSweep}`}
            >
              {post.imageWidth && post.imageHeight ? (
                <Image
                  src={post.image}
                  alt={post.imageAlt ?? ""}
                  width={post.imageWidth}
                  height={post.imageHeight}
                  quality={85}
                  preload
                  sizes="(min-width: 1024px) 576px, 100vw"
                  className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              ) : (
                <div className="relative aspect-[1200/628]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt ?? ""}
                    fill
                    quality={85}
                    preload
                    sizes="(min-width: 1024px) 576px, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              )}
            </div>
          </motion.div>
        )}

        <motion.div {...fadeUpOnLoad(0.1)} className="space-y-6 lg:col-start-1">
          {post.summary && (
            <div>
              <h2 className="text-[18px] font-semibold text-accent">Summary</h2>
              <p className="mt-1 text-[16px] leading-relaxed text-ink/85">{post.summary}</p>
            </div>
          )}
          <ShareLinks title={plainText(post.title)} />
        </motion.div>
      </div>
    </section>
  );
}
