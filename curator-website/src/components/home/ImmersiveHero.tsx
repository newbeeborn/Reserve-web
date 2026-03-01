"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const HERO_IMAGES = [
  {
    src: "https://framerusercontent.com/images/9RiwkGMjkr8ikSZUHvTsjHGFps.jpg",
    alt: "Minimalist living room with curated furniture",
  },
  {
    src: "https://framerusercontent.com/images/sGEEPhmCCJBmplN1u4WIxLRO0.jpg",
    alt: "Handcrafted wooden chair in warm light",
  },
  {
    src: "https://picsum.photos/seed/editorial3/800/1000",
    alt: "Artisan workshop — behind the scenes",
  },
];

const easeOut = [0.075, 0.82, 0.165, 1] as const;

export function ImmersiveHero() {
  return (
    <section className="flex flex-col tablet:flex-row min-h-[calc(100dvh-48px)] overflow-hidden">
      {/* Left — brand manifesto */}
      <motion.div
        className="flex flex-col justify-center bg-black px-8 tablet:px-14 desktop:px-20 py-16 tablet:py-0 tablet:w-1/2"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: easeOut, delay: 2.1 }}
      >
        <p className="text-terracotta font-sans text-xs tracking-[0.3em] uppercase mb-8">
          Our Manifesto
        </p>
        <h1 className="font-bricolage font-extrabold text-white text-5xl tablet:text-6xl desktop:text-8xl leading-[0.95] tracking-tight">
          We believe
          <br />
          furniture
          <br />
          should tell
          <br />
          <span className="text-terracotta">a story.</span>
        </h1>
        <p className="mt-8 text-white/60 text-sm tablet:text-base max-w-md leading-relaxed">
          Every curve, joint, and surface carries the mark of intention — pieces
          designed not for trends, but for the chapters of your life.
        </p>
        <div className="mt-10 flex items-center gap-4">
          <a
            href="/shop"
            className="inline-flex items-center gap-2 bg-terracotta text-white text-sm font-medium px-6 py-3 hover:bg-terracotta-dark transition-colors"
          >
            Explore the Collection
            <span aria-hidden>→</span>
          </a>
          <a
            href="#brand-story"
            className="text-white/50 text-sm hover:text-white transition-colors"
          >
            Our Story
          </a>
        </div>
      </motion.div>

      {/* Right — crossfading editorial photos */}
      <motion.div
        className="relative tablet:w-1/2 min-h-[60vh] tablet:min-h-0"
        initial={{ opacity: 0, y: 200 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: easeOut, delay: 2.1 }}
      >
        <div className="crossfade-stack absolute inset-0">
          {HERO_IMAGES.map((img) => (
            <div key={img.src} className="absolute inset-0">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          ))}
        </div>
        {/* Overlay gradient from left (black panel bleed) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent pointer-events-none hidden tablet:block" />
      </motion.div>
    </section>
  );
}
