import { motion } from "framer-motion";

export function GlowOrb({ className = "" }) {
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute h-80 w-80 rounded-full bg-gradient-to-br from-violet-500/40 via-blue-500/35 to-cyan-400/30 blur-3xl ${className}`}
      animate={{
        x: [0, 25, -15, 0],
        y: [0, -20, 15, 0],
        scale: [1, 1.08, 0.96, 1],
      }}
      transition={{
        duration: 14,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}
