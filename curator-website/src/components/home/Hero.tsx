"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const easeOut = [0.075, 0.82, 0.165, 1] as const;

export function Hero() {
  return (
    <section className="relative h-[100dvh] w-full overflow-hidden">
      {/* Full-bleed background image */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: easeOut }}
      >
        <Image
          src="https://framerusercontent.com/images/9RiwkGMjkr8ikSZUHvTsjHGFps.jpg"
          alt="Editorial — curated furniture"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      {/* Centered headline */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        <motion.h1
          className="font-bricolage text-5xl tablet:text-7xl desktop:text-8xl font-normal leading-[1.05] text-white text-center max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease: easeOut }}
        >
          Curated Design
          <br />
          for Timeless Living
        </motion.h1>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/70">
          Scroll
        </span>
        <div className="w-px h-8 bg-white/40 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-white animate-scroll-line" />
        </div>
      </motion.div>
    </section>
  );
}
