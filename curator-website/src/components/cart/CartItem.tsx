"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cart";
import { formatMoney } from "@/lib/utils";
import type { CartLine } from "@/types/cart";

interface CartItemProps {
  line: CartLine;
}

export function CartItem({ line }: CartItemProps) {
  const { updateLine, removeLine } = useCartStore();
  const { merchandise, quantity } = line;
  const { product, price, title: variantTitle } = merchandise;

  const lineTotal = parseFloat(price.amount) * quantity;

  return (
    <div className="flex gap-4 py-4 border-b border-black/10 last:border-0">
      {/* Thumbnail */}
      <Link href={`/products/${product.handle}`} className="flex-shrink-0">
        <div className="relative w-20 h-24 bg-black/5 overflow-hidden">
          {product.featuredImage ? (
            <Image
              src={product.featuredImage.url}
              alt={product.featuredImage.altText ?? product.title}
              fill
              className="object-cover"
              sizes="80px"
            />
          ) : (
            <div className="w-full h-full bg-black/10" />
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link href={`/products/${product.handle}`}>
          <p className="text-sm font-medium truncate hover:opacity-70 transition-opacity">
            {product.title}
          </p>
        </Link>
        <p className="text-xs text-black/50 mt-0.5">{variantTitle}</p>
        <p className="text-sm font-medium mt-1">{formatMoney(price.amount, price.currencyCode)}</p>

        {/* Qty + remove */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center border border-black/20">
            <button
              className="w-8 h-8 flex items-center justify-center hover:bg-black/5 transition-colors text-sm"
              onClick={() => updateLine(line.id, quantity - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 h-8 flex items-center justify-center text-sm font-medium">
              {quantity}
            </span>
            <button
              className="w-8 h-8 flex items-center justify-center hover:bg-black/5 transition-colors text-sm"
              onClick={() => updateLine(line.id, quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">
              {formatMoney(lineTotal.toFixed(2), price.currencyCode)}
            </span>
            <button
              className="text-xs text-black/40 hover:text-black transition-colors underline underline-offset-2"
              onClick={() => removeLine(line.id)}
              aria-label="Remove item"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
