"use client";

import { motion } from "framer-motion";

const PRESS_QUOTES = [
  {
    quote:
      "FF Shop redefines the concept of curated design — carefully selected pieces that embody timeless sophistication.",
    source: "Architectural Digest",
    year: "2024",
  },
  {
    quote:
      "Every piece tells a story of craftsmanship and intention. A first destination for spaces that feel both lived-in and elevated.",
    source: "Wallpaper*",
    year: "2024",
  },
  {
    quote:
      "The attention to material and form is unmatched. Considered, purposeful — the opposite of fast furniture.",
    source: "Monocle",
    year: "2023",
  },
  {
    quote:
      "A refreshingly restrained approach to retail. Each object earns its place through sheer quality of design.",
    source: "Kinfolk",
    year: "2023",
  },
  {
    quote:
      "In a market awash with disposable goods, FF Shop stands as a quiet rebellion — championing permanence over convenience.",
    source: "T: The New York Times Style Magazine",
    year: "2025",
  },
  {
    quote:
      "Furniture as editorial statement. The curation is impeccable, the craft undeniable.",
    source: "Dezeen",
    year: "2024",
  },
];

export function PressReviews() {
  return (
    <section className="py-20 tablet:py-28 bg-white border-y border-black/10">
      {/* Header */}
      <div className="px-8 tablet:px-16 desktop:px-24 mb-14">
        <p className="text-terracotta text-xs tracking-[0.3em] uppercase mb-3">
          In the Press
        </p>
        <h2 className="font-bricolage font-extrabold text-3xl tablet:text-5xl leading-tight">
          Press &amp; Reviews
        </h2>
      </div>

      {/* Multi-column newspaper grid */}
      <div className="px-8 tablet:px-16 desktop:px-24 columns-1 tablet:columns-2 desktop:columns-3 gap-8">
        {PRESS_QUOTES.map((item, i) => (
          <motion.blockquote
            key={i}
            className="pull-quote relative break-inside-avoid mb-8 pl-8 border-l-2 border-terracotta"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <p className="font-bricolage text-lg tablet:text-xl leading-snug text-black/90 pt-6">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="mt-4 flex items-baseline gap-2">
              <cite className="not-italic text-sm font-semibold text-black">
                {item.source}
              </cite>
              <span className="text-xs text-black/40">{item.year}</span>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
