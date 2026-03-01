"use client";

import { useState } from "react";
import Image from "next/image";

const TESTIMONIALS = [
  {
    quote:
      `\u201EFF Shop redefines the concept of curated design. In a world saturated with options, this store excels by focusing on the essentials\u2014carefully selected pieces that embody timeless sophistication and pure simplicity\u201C`,
    author: "Anna Herzog",
    avatar: "https://picsum.photos/seed/avatar1/80/80",
  },
  {
    quote:
      `\u201EEvery piece in this collection tells a story of craftsmanship and intention. FF Shop has become my first destination when furnishing spaces that need to feel both lived-in and elevated.\u201C`,
    author: "Marcus Reiter",
    avatar: "https://picsum.photos/seed/avatar2/80/80",
  },
  {
    quote:
      `\u201EThe attention to material and form is unmatched. Each product feels considered, purposeful \u2014 the opposite of fast furniture. I return every season.\u201C`,
    author: "Sophie Lund",
    avatar: "https://picsum.photos/seed/avatar3/80/80",
  },
];

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);
  const t = TESTIMONIALS[index];

  return (
    <section className="relative flex items-center justify-center py-24 tablet:py-32 px-12 tablet:px-20">
      {/* Prev arrow */}
      <button
        onClick={prev}
        className="absolute left-4 tablet:left-6 flex items-center justify-center w-9 h-9 rounded-full border border-black/20 hover:border-black transition-colors text-sm"
        aria-label="Previous"
      >
        ←
      </button>

      {/* Content */}
      <div className="text-center max-w-xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-full overflow-hidden relative border border-black/10">
            <Image
              src={t.avatar}
              alt={t.author}
              fill
              className="object-cover grayscale"
              unoptimized
            />
          </div>
        </div>

        <p className="text-base tablet:text-lg leading-relaxed text-black/80">
          {t.quote}
        </p>

        <div className="mt-6 flex items-center justify-center gap-2">
          <span className="text-sm font-medium">{t.author}</span>
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-black/40 text-[10px]">
            ↗
          </span>
        </div>
      </div>

      {/* Next arrow */}
      <button
        onClick={next}
        className="absolute right-4 tablet:right-6 flex items-center justify-center w-9 h-9 rounded-full border border-black/20 hover:border-black transition-colors text-sm"
        aria-label="Next"
      >
        →
      </button>
    </section>
  );
}
