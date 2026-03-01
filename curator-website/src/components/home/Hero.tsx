"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CircleArrow } from "@/components/ui/CircleArrow";

const CATEGORIES = [
  { href: "/shop", label: "Shop All" },
  { href: "/collections/chairs", label: "Chairs" },
  { href: "/collections/tables", label: "Tables" },
  { href: "/collections/lamps", label: "Lamps" },
];

// Delays tuned to reference site: intro overlay ~2.15s total (1.5s display + 0.65s slide)
// Reference appear animations: image at 2.1s, tagline at 2.5s, icons at 3.0s
const D = {
  image: 2.1,
  tagline: 2.5,
  nav: 2.65,
};

const easeOut = [0.075, 0.82, 0.165, 1] as const;

export function Hero() {
  return (
    <section className="flex h-[calc(100dvh-48px)] overflow-hidden">
      {/* Left panel */}
      <div className="w-[38%] flex flex-col justify-between border-r border-black/10 shrink-0">
        {/* Tagline */}
        <motion.div
          className="p-5 tablet:p-8"
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D.tagline, duration: 1, ease: easeOut }}
        >
          <p className="text-sm font-normal leading-relaxed text-black/70 max-w-[200px]">
            Curated Design<br />
            for a timeless living.
          </p>
        </motion.div>

        {/* Category nav */}
        <nav>
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.href}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: D.nav + i * 0.07,
                duration: 0.6,
                type: "spring",
                bounce: 0.3,
              }}
            >
              <Link
                href={cat.href}
                className="group flex items-center justify-between px-5 tablet:px-8 py-4 border-t border-black/10 hover:bg-black/[0.03] transition-colors duration-150"
              >
                <span className="text-sm font-normal">{cat.label}</span>
                <CircleArrow />
              </Link>
            </motion.div>
          ))}
        </nav>
      </div>

      {/* Right panel — slides up from y:400 matching reference */}
      <motion.div
        className="flex-1 relative overflow-hidden"
        initial={{ opacity: 0, y: 400 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: D.image, duration: 1, ease: easeOut }}
      >
        <Image
          src="https://framerusercontent.com/images/9RiwkGMjkr8ikSZUHvTsjHGFps.jpg"
          alt="Editorial — curated furniture"
          fill
          className="object-cover"
          priority
          unoptimized
        />
      </motion.div>
    </section>
  );
}
