"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore, getCartSubtotal } from "@/lib/store/cart";
import { useUIStore } from "@/lib/store/ui";
import { CartItem } from "./CartItem";
import { formatMoney } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const { lines } = useCartStore();
  const { cartOpen, closeCart } = useUIStore();

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (cartOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cartOpen, closeCart]);

  // Lock body scroll
  useEffect(() => {
    if (cartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  const subtotal = getCartSubtotal(lines);
  const isEmpty = lines.length === 0;

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[8px]"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-cream z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
              <h2 className="font-bricolage font-extrabold text-lg">
                Your Cart
                {!isEmpty && (
                  <span className="ml-2 text-sm font-sans font-normal text-black/50">
                    ({lines.length} {lines.length === 1 ? "item" : "items"})
                  </span>
                )}
              </h2>
              <button
                onClick={closeCart}
                className="w-8 h-8 flex items-center justify-center hover:opacity-60 transition-opacity"
                aria-label="Close cart"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6">
              {isEmpty ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-black/20">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  <div>
                    <p className="font-medium text-sm">Your cart is empty</p>
                    <p className="text-xs text-black/50 mt-1">Add something beautiful</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={closeCart}>
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <div className="divide-y divide-black/10">
                  {lines.map((line) => (
                    <CartItem key={line.id} line={line} />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {!isEmpty && (
              <div className="px-6 py-5 border-t border-black/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-black/60">Subtotal</span>
                  <span className="font-medium text-sm">{formatMoney(subtotal.toFixed(2))}</span>
                </div>
                <p className="text-xs text-black/40">Taxes and shipping calculated at checkout</p>
                <Button fullWidth size="lg">
                  Checkout
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
