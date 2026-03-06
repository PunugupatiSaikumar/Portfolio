"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.2 });

  return (
    <motion.div
      className="fixed top-0 right-0 left-0 z-[60] h-1 origin-left bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500"
      style={{ scaleX }}
    />
  );
}
