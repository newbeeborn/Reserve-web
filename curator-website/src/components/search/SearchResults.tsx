"use client";

import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/utils";
import type { Product } from "@/types/product";

interface SearchResultsProps {
  products: Product[];
  query: string;
  onSelect: () => void;
}

export function SearchResults({ products, query, onSelect }: SearchResultsProps) {
  if (!query.trim()) return null;

  if (products.length === 0) {
    return (
      <div className="px-6 py-8 text-center">
        <p className="text-sm text-black/50">No results for &ldquo;{query}&rdquo;</p>
      </div>
    );
  }

  return (
    <div className="px-6 py-4 space-y-2">
      <p className="text-xs text-black/40 uppercase tracking-widest font-medium">
        {products.length} result{products.length !== 1 ? "s" : ""}
      </p>
      <ul className="space-y-1">
        {products.map((product) => (
          <li key={product.id}>
            <Link
              href={`/products/${product.handle}`}
              onClick={onSelect}
              className="flex items-center gap-4 py-3 px-3 -mx-3 hover:bg-black/5 transition-colors rounded"
            >
              <div className="relative w-12 h-16 flex-shrink-0 bg-black/5 overflow-hidden">
                {product.featuredImage ? (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText ?? product.title}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                ) : (
                  <div className="w-full h-full bg-black/10" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{product.title}</p>
                <p className="text-xs text-black/50 mt-0.5">
                  {formatMoney(product.priceRange.minVariantPrice.amount, product.priceRange.minVariantPrice.currencyCode)}
                </p>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-black/30">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
