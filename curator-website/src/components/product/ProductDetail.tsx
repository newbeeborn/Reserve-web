"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/store/cart";
import { useUIStore } from "@/lib/store/ui";
import { ProductGallery } from "./ProductGallery";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatMoney, cn } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { title, description, images, variants, priceRange, tags, availableForSale } = product;
  const addLine = useCartStore((s) => s.addLine);
  const openCart = useUIStore((s) => s.openCart);

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    variants.find((v) => v.availableForSale)?.id ?? variants[0]?.id ?? ""
  );
  const [adding, setAdding] = useState(false);

  const selectedVariant = variants.find((v) => v.id === selectedVariantId);
  const price = selectedVariant?.price ?? priceRange.minVariantPrice;

  const isNew = tags.includes("new");
  const isSale = tags.includes("sale");

  const hasMultipleSizes = variants.length > 1 || (variants[0]?.title !== "Default Title" && variants[0]?.title !== "One Size");

  async function handleAddToCart() {
    if (!selectedVariantId || !selectedVariant?.availableForSale) return;
    setAdding(true);
    addLine(product, selectedVariantId, 1);
    await new Promise((r) => setTimeout(r, 400));
    setAdding(false);
    openCart();
  }

  return (
    <div className="grid grid-cols-1 tablet:grid-cols-2 gap-8 desktop:gap-16">
      {/* Gallery */}
      <ProductGallery images={images} title={title} />

      {/* Info panel */}
      <div className="flex flex-col">
        {/* Badges */}
        <div className="flex gap-2 mb-4">
          {!availableForSale && <Badge variant="soldout" />}
          {availableForSale && isNew && <Badge variant="new" />}
          {availableForSale && isSale && <Badge variant="sale" />}
        </div>

        {/* Title */}
        <h1 className="font-bricolage font-extrabold text-3xl desktop:text-4xl leading-tight">
          {title}
        </h1>

        {/* Price */}
        <p className="mt-4 text-xl font-medium">
          {formatMoney(price.amount, price.currencyCode)}
        </p>

        {/* Description */}
        <p className="mt-6 text-sm text-black/60 leading-relaxed">{description}</p>

        {/* Variant selector */}
        {hasMultipleSizes && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold uppercase tracking-widest">
                {variants[0]?.selectedOptions[0]?.name ?? "Size"}
              </p>
              <button className="text-xs text-black/40 underline underline-offset-2 hover:text-black transition-colors">
                Size guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariantId(variant.id)}
                  disabled={!variant.availableForSale}
                  className={cn(
                    "relative min-w-[44px] h-11 px-3 text-sm font-medium border transition-colors",
                    selectedVariantId === variant.id
                      ? "border-black bg-black text-cream"
                      : "border-black/20 hover:border-black",
                    !variant.availableForSale && "opacity-30 cursor-not-allowed line-through"
                  )}
                  aria-label={`${variant.selectedOptions[0]?.name ?? "Size"}: ${variant.title}${!variant.availableForSale ? " (unavailable)" : ""}`}
                >
                  {variant.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Add to cart */}
        <div className="mt-8 space-y-3">
          <Button
            fullWidth
            size="lg"
            disabled={!availableForSale || !selectedVariant?.availableForSale || adding}
            onClick={handleAddToCart}
          >
            {adding ? "Adding..." : !availableForSale ? "Sold Out" : "Add to Cart"}
          </Button>
          <p className="text-xs text-center text-black/40">Free returns · 30-day policy</p>
        </div>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mt-8 pt-8 border-t border-black/10">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="text-xs text-black/40 border border-black/10 px-2 py-1 capitalize">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
