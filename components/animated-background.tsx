"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background">
      <motion.div
        className="absolute inset-0 bg-radial-grid"
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="grid-mask absolute inset-0" />
      <motion.div
        className="absolute left-1/2 top-24 h-64 w-64 rounded-full bg-cyan-brand/10 blur-3xl"
        animate={{ x: [-140, 60, -140], y: [0, 70, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-violet-brand/10 blur-3xl"
        animate={{ x: [0, -90, 0], y: [0, -50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
