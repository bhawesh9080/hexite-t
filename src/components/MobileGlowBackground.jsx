import { motion } from "framer-motion";

const orbs = [
  {
    color: "from-blue-600/80 to-cyan-800/60",
    size: "h-[180px] w-[180px]",
    position: "top-[5%] left-[8%]",
    animation: {
      x: [0, 40, -20, 0],
      y: [0, -30, 40, 0],
      opacity: [0.7, 1.0, 0.8, 0.7],
    },
    duration: 25,
  },
  {
    color: "from-purple-600/80 to-blue-800/60",
    size: "h-[200px] w-[200px]",
    position: "top-[10%] right-[5%]",
    animation: {
      x: [0, -60, 40, 0],
      y: [0, 50, -50, 0],
      opacity: [0.65, 0.95, 0.75, 0.65],
    },
    duration: 26,
  },
  {
    color: "from-cyan-600/80 to-blue-800/60",
    size: "h-[180px] w-[180px]",
    position: "bottom-[5%] left-1/2 -translate-x-1/2",
    animation: {
      x: [0, -25, 30, 0],
      y: [0, 40, -10, 0],
      opacity: [0.7, 1.0, 0.8, 0.7],
    },
    duration: 32,
  },
];










export default function MobileGlowBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030303]"
      aria-hidden
    >
      {/* Noise Texture */}
      <div
        className="absolute inset-0 z-[2] opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Main Orbs */}
      <div className="relative h-full w-full">
        {orbs.map((orb, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full bg-gradient-to-br blur-[90px] ${orb.color} ${orb.size} ${orb.position}`}
            animate={orb.animation}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ willChange: "transform, opacity" }}
          />
        ))}

        {/* Faint CTA Radial Glow - Centered behind email form (restored visibility) */}
        <div 
          className="absolute left-1/2 top-[50%] h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-[60%] rounded-full bg-cyan-400/50 blur-[80px] z-[0]" 
        />






      </div>
    </div>
  );
}




