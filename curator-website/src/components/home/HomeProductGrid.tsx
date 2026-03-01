import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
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

export function HomeProductGrid({ products }: HomeProductGridProps) {
  return (
    <section className="border-t border-black/10">
      <div className="grid grid-cols-1 tablet:grid-cols-3">
        {products.map((product, index) => {
          const isNew = product.tags.includes("new");
          const price = product.priceRange.minVariantPrice;
          // Add right border to every item except the last column (every 3rd)
          const isLastCol = (index + 1) % 3 === 0;

          return (
            <Link
              key={product.id}
              href={`/products/${product.handle}`}
              className={cn(
                "group block p-5 tablet:p-8 hover:bg-black/[0.02] transition-colors",
                "border-b border-black/10",
                !isLastCol && "tablet:border-r tablet:border-black/10"
              )}
            >
              {/* Image */}
              <div className="relative w-full bg-black/5 overflow-hidden" style={{ aspectRatio: "1/1" }}>
                {product.featuredImage && (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText ?? product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 810px) 100vw, 33vw"
                    unoptimized
                  />
                )}
              </div>

              {/* Info */}
              <div className="mt-4 flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm">{product.title}</p>
                  <p className="text-sm text-black/50 mt-0.5">
                    {formatHomeMoney(price.amount)}
                  </p>
                </div>
                {isNew && (
                  <span className="shrink-0 text-xs border border-black/20 rounded-full px-2 py-0.5 mt-0.5">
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
