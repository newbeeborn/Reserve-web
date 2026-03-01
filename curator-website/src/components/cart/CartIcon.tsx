"use client";

import { useCartStore } from "@/lib/store/cart";
import { useUIStore } from "@/lib/store/ui";
import { motion, AnimatePresence } from "framer-motion";

export function CartIcon() {
  const totalQuantity = useCartStore((s) => s.totalQuantity);
  const openCart = useUIStore((s) => s.openCart);

  return (
    <button
      onClick={openCart}
      className="relative flex items-center justify-center w-10 h-10 hover:opacity-60 transition-opacity"
      aria-label={`Cart (${totalQuantity} items)`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
      <AnimatePresence>
        {totalQuantity > 0 && (
          <motion.span
            key="cart-badge"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 bg-black text-cream text-[9px] font-bold rounded-full"
          >
            {totalQuantity > 99 ? "99+" : totalQuantity}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
