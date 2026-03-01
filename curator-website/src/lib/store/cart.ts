import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types/cart";
import type { Product } from "@/types/product";

interface CartStore {
  lines: CartLine[];
  totalQuantity: number;
  addLine: (product: Product, variantId: string, quantity?: number) => void;
  updateLine: (lineId: string, quantity: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
}

function computeTotalQuantity(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      lines: [],
      totalQuantity: 0,

      addLine: (product, variantId, quantity = 1) =>
        set((state) => {
          const variant = product.variants.find((v) => v.id === variantId);
          if (!variant) return state;

          const existingLineIndex = state.lines.findIndex(
            (l) => l.merchandise.id === variantId
          );

          let newLines: CartLine[];

          if (existingLineIndex >= 0) {
            newLines = state.lines.map((l, i) =>
              i === existingLineIndex
                ? { ...l, quantity: l.quantity + quantity }
                : l
            );
          } else {
            const newLine: CartLine = {
              id: `line-${variantId}-${Date.now()}`,
              quantity,
              merchandise: {
                id: variantId,
                title: variant.title,
                product: {
                  id: product.id,
                  title: product.title,
                  handle: product.handle,
                  featuredImage: product.featuredImage,
                },
                price: variant.price,
              },
            };
            newLines = [...state.lines, newLine];
          }

          return {
            lines: newLines,
            totalQuantity: computeTotalQuantity(newLines),
          };
        }),

      updateLine: (lineId, quantity) =>
        set((state) => {
          const newLines =
            quantity <= 0
              ? state.lines.filter((l) => l.id !== lineId)
              : state.lines.map((l) =>
                  l.id === lineId ? { ...l, quantity } : l
                );

          return {
            lines: newLines,
            totalQuantity: computeTotalQuantity(newLines),
          };
        }),

      removeLine: (lineId) =>
        set((state) => {
          const newLines = state.lines.filter((l) => l.id !== lineId);
          return {
            lines: newLines,
            totalQuantity: computeTotalQuantity(newLines),
          };
        }),

      clearCart: () => set({ lines: [], totalQuantity: 0 }),
    }),
    {
      name: "ff-shop-cart",
    }
  )
);

// Computed helpers
export function getCartSubtotal(lines: CartLine[]): number {
  return lines.reduce(
    (sum, l) => sum + parseFloat(l.merchandise.price.amount) * l.quantity,
    0
  );
}
