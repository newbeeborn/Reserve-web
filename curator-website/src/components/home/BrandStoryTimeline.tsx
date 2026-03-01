"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const MILESTONES = [
  {
    year: "2016",
    title: "The Beginning",
    caption:
      "Founded in a small Brooklyn workshop with a belief that furniture should outlast trends.",
    image: "https://picsum.photos/seed/timeline1/600/400",
  },
  {
    year: "2018",
    title: "First Collection",
    caption:
      "Launched our debut line of 12 handcrafted pieces — every one sold within the first month.",
    image: "https://picsum.photos/seed/timeline2/600/400",
  },
  {
    year: "2020",
    title: "Sustainable Shift",
    caption:
      "Committed to 100% responsibly-sourced hardwoods and zero-waste production.",
    image: "https://picsum.photos/seed/timeline3/600/400",
  },
  {
    year: "2022",
    title: "Flagship Studio",
    caption:
      "Opened our first showroom — a living gallery where customers experience each piece in context.",
    image: "https://picsum.photos/seed/timeline4/600/400",
  },
  {
    year: "2025",
    title: "Global Reach",
    caption:
      "Now shipping to 30+ countries, still handmade in our original workshop.",
    image: "https://picsum.photos/seed/timeline5/600/400",
  },
];

export function BrandStoryTimeline() {
  return (
    <section id="brand-story" className="py-20 tablet:py-28 bg-black text-white">
      {/* Section header */}
      <div className="px-8 tablet:px-16 desktop:px-24 mb-12">
        <p className="text-terracotta text-xs tracking-[0.3em] uppercase mb-3">
          Our Journey
        </p>
        <h2 className="font-bricolage font-extrabold text-3xl tablet:text-5xl leading-tight">
          A story built on craft
        </h2>
      </div>

      {/* Horizontal timeline */}
      <div className="timeline-scroll flex gap-0 px-8 tablet:px-16 desktop:px-24">
        {MILESTONES.map((m, i) => (
          <motion.article
            key={m.year}
            className="shrink-0 w-[80vw] tablet:w-[40vw] desktop:w-[28vw] border-l border-white/20 pl-6 pr-10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <span className="font-bricolage text-terracotta text-5xl tablet:text-6xl font-extrabold leading-none">
              {m.year}
            </span>
            <div className="relative w-full aspect-[3/2] mt-5 overflow-hidden bg-white/5">
              <Image
                src={m.image}
                alt={m.title}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                unoptimized
              />
            </div>
            <h3 className="mt-4 font-bricolage font-semibold text-lg">
              {m.title}
            </h3>
            <p className="mt-2 text-white/60 text-sm leading-relaxed max-w-xs">
              {m.caption}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
