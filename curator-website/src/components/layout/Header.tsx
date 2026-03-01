"use client";

import Link from "next/link";
import { useUIStore } from "@/lib/store/ui";
import { CartIcon } from "@/components/cart/CartIcon";

export function Header() {
  const toggleMenu = useUIStore((s) => s.toggleMenu);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cream border-b border-black/10">
      <div className="flex items-center justify-between h-12 px-5">
        {/* Left: Menu button */}
        <button
          onClick={toggleMenu}
          className="text-sm tracking-widest uppercase hover:opacity-60 transition-opacity min-w-[60px]"
          aria-label="Open menu"
        >
          Menu
        </button>

        {/* Center: Brand wordmark */}
        <Link
          href="/"
          className="text-sm tracking-[0.2em] uppercase font-medium hover:opacity-70 transition-opacity absolute left-1/2 -translate-x-1/2"
        >
          FF Shop
        </Link>

        {/* Right: Cart only */}
        <div className="min-w-[60px] flex justify-end">
          <CartIcon />
        </div>
      </div>
    </header>
  );
}
