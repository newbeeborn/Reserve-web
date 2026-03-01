import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types/product";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-16 tablet:py-20">
      <div className="max-w-container mx-auto px-4 tablet:px-6 desktop:px-8">
        {/* Section header */}
        <div className="flex items-end justify-between mb-8 tablet:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/50 mb-2">
              Curated Selection
            </p>
            <h2 className="font-bricolage font-extrabold text-3xl tablet:text-4xl">
              Featured Pieces
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden tablet:flex items-center gap-1.5 text-sm font-medium hover:opacity-60 transition-opacity"
          >
            View all
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 tablet:grid-cols-2 desktop:grid-cols-4 gap-x-5 gap-y-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-8 tablet:hidden text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium border-b border-black pb-0.5 hover:opacity-60 transition-opacity"
          >
            View all products
          </Link>
        </div>
      </div>
    </section>
  );
}
