"use client";

import { motion } from "framer-motion";

export function BehindTheCraft() {
  return (
    <section className="relative min-h-[70vh] tablet:min-h-[80vh] flex items-center overflow-hidden bg-black">
      {/* Video placeholder background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-black/60">
        {/* Replace with <video> when ready */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/10 border border-white/10 px-6 py-3 text-sm tracking-widest uppercase">
            Video Placeholder
          </div>
        </div>
        {/* Darkening overlay for text legibility */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Overlaid text content */}
      <div className="relative z-10 px-8 tablet:px-16 desktop:px-24 py-20 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-terracotta text-xs tracking-[0.3em] uppercase mb-6">
            Behind the Craft
          </p>
          <h2 className="font-bricolage font-extrabold text-white text-4xl tablet:text-5xl desktop:text-7xl leading-[1] mb-8">
            Made by hand.
            <br />
            Made to last.
          </h2>
          <p className="text-white/60 text-sm tablet:text-base leading-relaxed max-w-lg mb-4">
            Our makers spend an average of 40 hours on each piece — shaping,
            sanding, and finishing by hand in our Brooklyn workshop. No
            shortcuts, no compromises.
          </p>
          <p className="text-white/60 text-sm tablet:text-base leading-relaxed max-w-lg">
            From responsibly-sourced hardwoods to hand-mixed finishes, every
            material is chosen for longevity. We build furniture meant to be
            passed down, not thrown away.
          </p>
          <a
            href="/shop"
            className="inline-flex items-center gap-2 mt-10 border border-terracotta text-terracotta text-sm font-medium px-6 py-3 hover:bg-terracotta hover:text-white transition-colors"
          >
            See the Workshop
            <span aria-hidden>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
