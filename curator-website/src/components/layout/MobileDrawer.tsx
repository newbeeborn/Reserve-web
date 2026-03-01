"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useUIStore } from "@/lib/store/ui";

const NAV_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/collections/chairs", label: "Chairs" },
  { href: "/collections/tables", label: "Tables" },
  { href: "/collections/lamps", label: "Lamps" },
  { href: "/collections/new-arrivals", label: "New Arrivals" },
  { href: "/collections/sale", label: "Sale" },
];

export function MobileDrawer() {
  const menuOpen = useUIStore((s) => s.menuOpen);
  const closeMenu = useUIStore((s) => s.closeMenu);

  return (
    <AnimatePresence>
      {menuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/20"
            onClick={closeMenu}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.25, ease: [0.25, 0, 0, 1] }}
            className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-cream flex flex-col border-r border-black/10"
          >
            {/* Header row */}
            <div className="flex items-center justify-between h-12 px-5 border-b border-black/10">
              <span className="text-sm tracking-widest uppercase font-medium">Menu</span>
              <button
                onClick={closeMenu}
                className="flex items-center justify-center w-8 h-8 hover:opacity-60 transition-opacity"
                aria-label="Close menu"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="2" y1="2" x2="14" y2="14" />
                  <line x1="14" y1="2" x2="2" y2="14" />
                </svg>
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between px-5 py-4 text-sm border-b border-black/10 hover:bg-black/5 transition-colors"
                >
                  {link.label}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12L12 2M12 2H5M12 2V9" />
                  </svg>
                </Link>
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
