import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/utils";
import type { Product } from "@/types/product";

interface NewArrivalsProps {
  products: Product[];
}

export function NewArrivals({ products }: NewArrivalsProps) {
  if (products.length === 0) return null;

  const [featured, ...rest] = products;
  const sideProducts = rest.slice(0, 3);
  const featuredPrice = featured.priceRange.minVariantPrice;

  return (
    <section className="py-12 tablet:py-16 border-t border-black/10">
      <div className="max-w-container mx-auto px-5 tablet:px-8 desktop:px-12">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 tablet:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/50 mb-2">
              Just Landed
            </p>
            <h2 className="font-bricolage font-extrabold text-3xl tablet:text-4xl">
              New Arrivals
            </h2>
          </div>
          <Link
            href="/collections/new-arrivals"
            className="hidden tablet:flex items-center gap-1.5 text-sm font-medium hover:opacity-60 transition-opacity"
          >
            View all
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>

        {/* Layout: large left + stacked right */}
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-5">
          {/* Featured large product */}
          <Link href={`/products/${featured.handle}`} className="group block">
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-100">
              {featured.featuredImage && (
                <Image
                  src={featured.featuredImage.url}
                  alt={featured.featuredImage.altText ?? featured.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 810px) 100vw, 50vw"
                  unoptimized
                />
              )}
              <div className="absolute top-3 left-3">
                <span className="bg-accent text-white text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1">
                  New
                </span>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-semibold group-hover:underline underline-offset-2">
                {featured.title}
              </h3>
              <p className="text-sm text-black/60 mt-1">
                {formatMoney(featuredPrice.amount, featuredPrice.currencyCode)}
              </p>
            </div>
          </Link>

          {/* Side stacked products */}
          <div className="flex flex-col gap-5">
            {sideProducts.map((product) => {
              const price = product.priceRange.minVariantPrice;
              return (
                <Link
                  key={product.id}
                  href={`/products/${product.handle}`}
                  className="group flex gap-4 items-start"
                >
                  <div className="relative w-28 h-28 tablet:w-36 tablet:h-36 shrink-0 overflow-hidden bg-neutral-100">
                    {product.featuredImage && (
                      <Image
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText ?? product.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="144px"
                        unoptimized
                      />
                    )}
                  </div>
                  <div className="py-1">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-accent">
                      New Arrival
                    </span>
                    <h4 className="text-sm font-semibold mt-1 group-hover:underline underline-offset-2">
                      {product.title}
                    </h4>
                    <p className="text-sm text-black/60 mt-1">
                      {formatMoney(price.amount, price.currencyCode)}
                    </p>
                    <p className="text-xs text-black/40 mt-2 line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
