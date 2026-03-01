"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { formatMoney } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart";
import type { Product } from "@/types/product";

interface TrendingNowProps {
  products: Product[];
}

function QuickAddButton({ product }: { product: Product }) {
  const addLine = useCartStore((s) => s.addLine);
  const defaultVariant = product.variants[0];

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (defaultVariant) addLine(product, defaultVariant.id);
      }}
      className="absolute bottom-3 left-3 right-3 bg-accent hover:bg-accent-dark text-white text-xs font-semibold uppercase tracking-wider py-2.5 text-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
    >
      + Add to Cart
    </button>
  );
}

export function TrendingNow({ products }: TrendingNowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.6;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-12 tablet:py-16 border-t border-black/10">
      <div className="max-w-container mx-auto px-5 tablet:px-8 desktop:px-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/50 mb-2">
              What&apos;s Hot
            </p>
            <h2 className="font-bricolage font-extrabold text-3xl tablet:text-4xl">
              Trending Now
            </h2>
          </div>
          <div className="hidden tablet:flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="flex items-center justify-center w-10 h-10 border border-black/20 hover:border-black transition-colors"
              aria-label="Scroll left"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              className="flex items-center justify-center w-10 h-10 border border-black/20 hover:border-black transition-colors"
              aria-label="Scroll right"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 tablet:gap-5 overflow-x-auto pl-5 tablet:pl-8 desktop:pl-[calc((100vw-1200px)/2+48px)] pr-5 pb-2"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {products.map((product) => {
          const price = product.priceRange.minVariantPrice;
          const isSale = product.tags.includes("sale");
          const isNew = product.tags.includes("new");

          return (
            <Link
              key={product.id}
              href={`/products/${product.handle}`}
              className="group flex-none w-[260px] tablet:w-[280px]"
              style={{ scrollSnapAlign: "start" }}
            >
              {/* Image */}
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-100">
                {product.featuredImage && (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText ?? product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="280px"
                    unoptimized
                  />
                )}

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {isSale && (
                    <span className="bg-red-600 text-white text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5">
                      Sale
                    </span>
                  )}
                  {isNew && (
                    <span className="bg-black text-white text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5">
                      New
                    </span>
                  )}
                </div>

                {/* Quick add */}
                <QuickAddButton product={product} />
              </div>

              {/* Info */}
              <div className="mt-3">
                <p className="text-sm font-medium truncate">{product.title}</p>
                <p className="text-sm text-black/60 mt-0.5">
                  {formatMoney(price.amount, price.currencyCode)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
