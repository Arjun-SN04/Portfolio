"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin bar at the top of the page showing how far you've scrolled. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-linear-to-r from-white/30 via-white to-white/30"
    />
  );
}
