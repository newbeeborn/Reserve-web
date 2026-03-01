"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/utils";
import type { Product } from "@/types/product";

interface PromoBannerProps {
  products: Product[];
}

export function PromoBanner({ products }: PromoBannerProps) {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((i) => (i + 1) % products.length);
  }, [products.length]);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  if (products.length === 0) return null;
  const product = products[active];
  const price = product.priceRange.minVariantPrice;
  const isSale = product.tags.includes("sale");
  const isNew = product.tags.includes("new");

  return (
    <section className="relative w-full max-h-[50vh] h-[50vh] overflow-hidden bg-neutral-100">
      {/* Background image */}
      {product.featuredImage && (
        <Image
          src={product.featuredImage.url}
          alt={product.featuredImage.altText ?? product.title}
          fill
          className="object-cover transition-opacity duration-700"
          priority
          unoptimized
        />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-container mx-auto w-full px-5 tablet:px-8 desktop:px-12">
          <div className="max-w-lg">
            {/* Badges */}
            <div className="flex gap-2 mb-3">
              {isSale && (
                <span className="bg-red-600 text-white text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1">
                  Sale
                </span>
              )}
              {isNew && (
                <span className="bg-accent text-white text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1">
                  New
                </span>
              )}
            </div>

            <h2 className="font-bricolage font-extrabold text-3xl tablet:text-5xl text-white leading-tight">
              {product.title}
            </h2>

            <p className="mt-2 text-xl tablet:text-2xl font-semibold text-white/90">
              {formatMoney(price.amount, price.currencyCode)}
            </p>

            <div className="mt-6 flex gap-3">
              <Link
                href={`/products/${product.handle}`}
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white text-sm font-semibold uppercase tracking-wider px-6 py-3 transition-colors"
              >
                Shop Now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 border border-white/50 text-white text-sm font-semibold uppercase tracking-wider px-6 py-3 hover:bg-white hover:text-black transition-colors"
              >
                Browse All
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {products.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i === active ? "bg-white" : "bg-white/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
