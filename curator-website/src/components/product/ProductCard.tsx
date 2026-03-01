import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { formatMoney } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { handle, title, featuredImage, priceRange, tags, availableForSale } = product;
  const isNew = tags.includes("new");
  const isSale = tags.includes("sale");
  const isSoldOut = !availableForSale;

  const price = priceRange.minVariantPrice;

  return (
    <Link href={`/products/${handle}`} className="group block">
      {/* Image Container — 3:4 aspect ratio */}
      <div className="relative w-full overflow-hidden bg-black/5" style={{ aspectRatio: "3/4" }}>
        {featuredImage ? (
          <Image
            src={featuredImage.url}
            alt={featuredImage.altText ?? title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 810px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-black/10" />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {isSoldOut && <Badge variant="soldout" />}
          {!isSoldOut && isNew && <Badge variant="new" />}
          {!isSoldOut && isSale && <Badge variant="sale" />}
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 space-y-1">
        <p className="text-sm font-medium group-hover:underline underline-offset-2 transition-all truncate">
          {title}
        </p>
        <p className="text-sm text-black/60">
          {formatMoney(price.amount, price.currencyCode)}
        </p>
      </div>
    </Link>
  );
}
