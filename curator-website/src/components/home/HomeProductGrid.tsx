import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

interface HomeProductGridProps {
  products: Product[];
}

function formatHomeMoney(amount: string): string {
  return `${parseFloat(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}$`;
}

/**
 * Masonry-style layout: first product spans 7 columns (large),
 * remaining products fill 5 columns each (small).
 */
export function HomeProductGrid({ products }: HomeProductGridProps) {
  if (!products.length) return null;

  return (
    <section className="px-5 tablet:px-10 desktop:px-16 py-20 tablet:py-32">
      {/* Section heading */}
      <p className="text-xs uppercase tracking-[0.2em] text-black/40 mb-12 tablet:mb-16">
        Selected Pieces
      </p>

      <div className="grid grid-cols-1 tablet:grid-cols-12 gap-5 tablet:gap-6">
        {products.map((product, index) => {
          const isLarge = index === 0;
          const price = product.priceRange.minVariantPrice;
          const isNew = product.tags.includes("new");

          return (
            <Link
              key={product.id}
              href={`/products/${product.handle}`}
              className={`group block ${
                isLarge
                  ? "tablet:col-span-7 tablet:row-span-2"
                  : "tablet:col-span-5"
              }`}
            >
              {/* Image */}
              <div
                className="relative w-full overflow-hidden bg-neutral-200"
                style={{ aspectRatio: isLarge ? "4/5" : "3/4" }}
              >
                {product.featuredImage && (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText ?? product.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    sizes={isLarge ? "(max-width: 810px) 100vw, 58vw" : "(max-width: 810px) 100vw, 42vw"}
                    unoptimized
                  />
                )}
              </div>

              {/* Info */}
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-black/80">{product.title}</p>
                  <p className="text-sm text-black/40 mt-0.5">
                    {formatHomeMoney(price.amount)}
                  </p>
                </div>
                {isNew && (
                  <span className="shrink-0 text-[10px] uppercase tracking-wider text-black/40 border border-black/15 rounded-full px-2.5 py-0.5 mt-0.5">
                    New
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
