import { motion } from "framer-motion";

export function FeatureCard({ icon, title, description, delay = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group relative overflow-hidden rounded-2xl bg-white/5 p-6 backdrop-blur-xl"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-violet-500/0 via-cyan-400/0 to-blue-500/0 opacity-0 blur transition duration-500 group-hover:opacity-70" />
      <div className="relative">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan-200">
          {icon}
        </div>
        <h3 className="text-lg font-semibold tracking-tight text-white">{title}</h3>
        <p className="mt-2 text-sm text-white/70">{description}</p>
      </div>
    </motion.article>
  );
}
