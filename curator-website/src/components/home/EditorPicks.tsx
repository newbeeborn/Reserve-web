"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";

/** Short editorial blurbs keyed by product index (fallback provided). */
const EDITORIAL_BLURBS = [
  "A quiet masterpiece of proportion — the kind of piece that anchors an entire room without raising its voice.",
  "Born from centuries-old joinery techniques and finished by hand, this design bridges heritage and modernity.",
  "Stripped of ornament, rich in material. Every surface invites touch; every angle rewards a second look.",
];

function formatPrice(amount: string): string {
  return `$${parseFloat(amount).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

interface EditorPicksProps {
  products: Product[];
}

export function EditorPicks({ products }: EditorPicksProps) {
  return (
    <section className="py-20 tablet:py-28">
      {/* Section header */}
      <div className="px-8 tablet:px-16 desktop:px-24 mb-16">
        <p className="text-terracotta text-xs tracking-[0.3em] uppercase mb-3">
          Curated Selection
        </p>
        <h2 className="font-bricolage font-extrabold text-3xl tablet:text-5xl desktop:text-6xl leading-tight max-w-2xl">
          Editor&rsquo;s Picks
        </h2>
      </div>

      {/* Alternating rows */}
      <div className="flex flex-col gap-0">
        {products.map((product, i) => {
          const isReversed = i % 2 !== 0;
          const blurb = EDITORIAL_BLURBS[i] ?? EDITORIAL_BLURBS[0];
          const price = product.priceRange.minVariantPrice;

          return (
            <motion.div
              key={product.id}
              className="border-t border-black/10"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <Link
                href={`/products/${product.handle}`}
                className={`group flex flex-col ${
                  isReversed
                    ? "tablet:flex-row-reverse"
                    : "tablet:flex-row"
                } hover:bg-black/[0.02] transition-colors`}
              >
                {/* Image */}
                <div className="relative tablet:w-[55%] bg-black/5 overflow-hidden aspect-[4/3]">
                  {product.featuredImage && (
                    <Image
                      src={product.featuredImage.url}
                      alt={product.featuredImage.altText ?? product.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 810px) 100vw, 55vw"
                      unoptimized
                    />
                  )}
                </div>

                {/* Editorial blurb */}
                <div className="flex flex-col justify-center tablet:w-[45%] px-8 tablet:px-14 desktop:px-20 py-10 tablet:py-16">
                  <span className="text-terracotta font-sans text-xs tracking-[0.2em] uppercase mb-4">
                    Pick {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-bricolage font-extrabold text-2xl tablet:text-3xl desktop:text-4xl leading-[1.1] mb-4">
                    {product.title}
                  </h3>
                  <p className="text-black/60 text-sm tablet:text-base leading-relaxed max-w-md mb-6">
                    {blurb}
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="font-bricolage font-semibold text-lg">
                      {formatPrice(price.amount)}
                    </span>
                    <span className="text-xs text-terracotta font-medium tracking-wider uppercase group-hover:underline">
                      View Details →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
