"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUIStore } from "@/lib/store/ui";
import { getMockProducts } from "@/lib/data/mock-products";
import { SearchResults } from "./SearchResults";
import type { Product } from "@/types/product";

export function SearchModal() {
  const { searchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter products as user types
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const filtered = getMockProducts({ query });
    setResults(filtered);
  }, [query]);

  // Focus input when modal opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [searchOpen]);

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    },
    [closeSearch]
  );

  useEffect(() => {
    if (searchOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [searchOpen, handleEscape]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[8px]"
            onClick={closeSearch}
          />

          {/* Modal */}
          <motion.div
            key="search-modal"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 bg-cream shadow-2xl max-h-[80vh] flex flex-col"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 px-4 tablet:px-6 desktop:px-8 border-b border-black/10">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-black/40 flex-shrink-0">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 h-16 bg-transparent text-base placeholder:text-black/40 outline-none"
              />
              <button
                onClick={closeSearch}
                className="flex items-center justify-center w-8 h-8 hover:opacity-60 transition-opacity flex-shrink-0"
                aria-label="Close search"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Results */}
            <div className="overflow-y-auto max-w-container mx-auto w-full">
              <SearchResults
                products={results}
                query={query}
                onSelect={closeSearch}
              />
              {!query.trim() && (
                <div className="px-6 py-8 text-center">
                  <p className="text-sm text-black/40">Start typing to search products</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
