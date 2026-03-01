"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BRAND = "FF Shop";

export function IntroOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          // z-[49]: sits below the header (z-50) so Menu + Cart stay visible
          className="fixed inset-0 z-[49] bg-cream flex items-center justify-center"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-baseline" aria-label={BRAND}>
            {BRAND.split("").map((char, i) => (
              <motion.span
                key={i}
                className="font-bricolage font-semibold text-5xl tablet:text-[60px] tracking-[-0.02em]"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15 + i * 0.07,
                  duration: 0.5,
                  ease: [0.075, 0.82, 0.165, 1],
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
