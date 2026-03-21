import { AnimatePresence, motion } from "framer-motion";
import { useState, useRef, useCallback } from "react";

export function FeatureCarousel({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);

  // ── Mobile carousel state ──
  const [mobileIndex, setMobileIndex] = useState(0);
  const touchStart = useRef(0);
  const touchDelta = useRef(0);
  const [offset, setOffset] = useState(0);

  const goTo = useCallback(
    (i) => {
      setMobileIndex(Math.max(0, Math.min(items.length - 1, i)));
      setOffset(0);
    },
    [items.length]
  );

  const onTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
    touchDelta.current = 0;
  };

  const onTouchMove = (e) => {
    const delta = e.touches[0].clientX - touchStart.current;
    touchDelta.current = delta;
    setOffset(delta);
  };

  const onTouchEnd = () => {
    const d = touchDelta.current;
    if (d < -50) goTo(mobileIndex + 1);
    else if (d > 50) goTo(mobileIndex - 1);
    else setOffset(0);
  };

  // Google Photos squeeze: compress on drag
  const abs = Math.min(Math.abs(offset), 150);
  const sx = 1 - (abs / 150) * 0.08;
  const sy = 1 + (abs / 150) * 0.02;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full"
    >
      {/* ── Desktop accordion (unchanged) ── */}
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

      {/* ── Mobile squeeze carousel ── */}
      <div className="md:hidden">
        <div
          className="relative overflow-hidden"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex"
            style={{
              transform: `translateX(calc(${-mobileIndex * 100}% + ${offset}px))`,
              transition: offset === 0 ? "transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)" : "none",
            }}
          >
            {items.map((item, index) => {
              const isCurrent = mobileIndex === index;

              return (
                <div key={item.title} className="w-full shrink-0 px-4">
                  <motion.article
                    className="relative overflow-hidden rounded-2xl bg-white/[0.03] px-8 py-14 text-center backdrop-blur-xl"
                    animate={{
                      scale: isCurrent ? 1 : 0.9,
                      opacity: isCurrent ? 1 : 0.4,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
                    style={
                      isCurrent && offset !== 0
                        ? { transform: `scaleX(${sx}) scaleY(${sy})` }
                        : {}
                    }
                  >
                    <div className="relative">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-cyan-100">
                        {item.icon}
                      </div>
                      <h3 className="text-2xl font-semibold tracking-tight text-white">
                        {item.title}
                      </h3>
                      {item.subject ? (
                        <p className="mt-3 text-lg font-medium leading-relaxed text-cyan-100/90">
                          {item.subject}
                        </p>
                      ) : null}
                      {item.description ? (
                        <p className="mt-2 text-base leading-relaxed text-white/65">
                          {item.description}
                        </p>
                      ) : null}
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>


        {/* Swipe hint */}
        <p className="mt-1.5 animate-pulse text-center text-xs uppercase tracking-[0.25em] text-white/30">
          swipe →
        </p>
      </div>
    </motion.div>
  );
}
