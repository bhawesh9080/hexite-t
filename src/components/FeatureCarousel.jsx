import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function FeatureCarousel({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full"
    >
      <div className="hidden w-full items-stretch justify-center gap-3 md:flex">
        {items.map((item, index) => {
          const isActive = activeIndex === index;
          const subject = item.subject;
          const description = item.description;

          return (
            <motion.article
              key={item.title}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              initial={false}
              animate={{ width: isActive ? "28rem" : "7rem" }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="group relative h-[25rem] cursor-pointer overflow-hidden rounded-2xl bg-white/[0.03] backdrop-blur-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/12 via-blue-500/8 to-cyan-400/12" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),transparent_45%)]" />

              <AnimatePresence mode="wait">
                {isActive ? (
                  <motion.div
                    key={`${item.title}-active`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25 }}
                    className="relative flex h-full flex-col p-7"
                  >
                    <div>
                      <div className="flex flex-nowrap items-center justify-start gap-3">
                        <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-cyan-100">
                          {item.icon}
                        </div>
                        <h3 className="whitespace-nowrap text-3xl font-semibold tracking-tight text-white">
                          {item.title}
                        </h3>
                      </div>
                      {subject ? (
                        <p className="mt-2 text-2xl font-medium text-cyan-100/90">
                          {subject}
                        </p>
                      ) : null}
                    </div>

                    {description ? (
                      <div className="flex flex-1 items-center">
                        <p className="w-full max-w-md text-xl leading-relaxed text-white/75">
                          {description}
                        </p>
                      </div>
                    ) : null}
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${item.title}-collapsed`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative flex h-full flex-col items-center justify-between p-4"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-cyan-100">
                      {item.icon}
                    </div>
                    <p className="[writing-mode:vertical-rl] rotate-180 text-xs uppercase tracking-[0.28em] text-white/70">
                      {item.title}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>

      <div className="grid gap-4 md:hidden">
        {items.map((item, index) => {
          const subject = item.subject;
          const description = item.description;

          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative overflow-hidden rounded-2xl bg-white/[0.03] p-6 backdrop-blur-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-blue-500/7 to-cyan-400/10" />
              <div className="relative">
                <div className="flex items-center justify-start gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-cyan-100">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                </div>
                {subject ? (
                  <p className="mt-2 text-2xl font-medium text-cyan-100/90">
                    {subject}
                  </p>
                ) : null}
                {description ? (
                  <p className="mt-2 text-xl leading-relaxed text-white/75">
                    {description}
                  </p>
                ) : null}
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.div>
  );
}
