import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useSpring, useTransform } from "framer-motion";
import hexiteDarkLogo from "./images/hexite_darkk5kb.svg";

/**
 * PremiumPreloader
 *
 * Loading logic:
 * - 0% -> 70% uses a fake, fast animation-frame driven ramp for strong perceived performance.
 * - 70% -> 100% waits for the real `window.load` event, then eases smoothly to completion.
 * - Exit waits until 100% is reached, then fades/scales out and reveals page content.
 */
export default function PremiumPreloader({
  brand = "HEXITE",
  minVisibleMs = 550,
  onComplete,
}) {
  const [show, setShow] = useState(true);
  const [targetProgress, setTargetProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(
    typeof document !== "undefined" ? document.readyState === "complete" : false
  );
  const [hasFinished, setHasFinished] = useState(false);

  const startedAtRef = useRef(typeof performance !== "undefined" ? performance.now() : Date.now());

  // Spring creates smooth interpolation so counter/bar never jump abruptly.
  const progressSpring = useSpring(0, {
    stiffness: 85,
    damping: 20,
    mass: 0.9,
  });

  useEffect(() => {
    const unsubscribe = progressSpring.on("change", (v) => {
      // Clamp for safety and avoid oscillation overshoot visually.
      const clamped = Math.max(0, Math.min(100, v));
      if (Math.abs(clamped - v) > 0.0001) progressSpring.set(clamped);
    });
    return unsubscribe;
  }, [progressSpring]);

  useEffect(() => {
    progressSpring.set(targetProgress);
  }, [targetProgress, progressSpring]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.readyState === "complete") {
      setIsLoaded(true);
      return;
    }
    const onLoad = () => setIsLoaded(true);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const fakeDuration = 1250;

    const tick = (now) => {
      if (!isLoaded) {
        const elapsed = now - startedAtRef.current;
        // Fast early loading feel with easeOut shape.
        const t = Math.max(0, Math.min(1, elapsed / fakeDuration));
        const easedOut = 1 - Math.pow(1 - t, 3);
        const next = Math.min(70, easedOut * 70);
        setTargetProgress((prev) => (next > prev ? next : prev));
      } else {
        // Once real load resolves, continue toward 100 smoothly.
        setTargetProgress((prev) => (prev < 70 ? 70 : prev));
        const settleStart = performance.now();
        const settleDuration = 680;

        const settle = (ts) => {
          const t = Math.max(0, Math.min(1, (ts - settleStart) / settleDuration));
          // Slower near completion for believable finish.
          const eased = 0.5 - 0.5 * Math.cos(Math.PI * t); // easeInOut
          const next = 70 + (100 - 70) * eased;
          setTargetProgress(next);
          if (t < 1) {
            rafId = requestAnimationFrame(settle);
          } else {
            setHasFinished(true);
          }
        };

        rafId = requestAnimationFrame(settle);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isLoaded]);

  useEffect(() => {
    if (!hasFinished) return;
    const elapsed = (typeof performance !== "undefined" ? performance.now() : Date.now()) - startedAtRef.current;
    const remaining = Math.max(0, minVisibleMs - elapsed);
    const timer = setTimeout(() => setShow(false), remaining + 220);
    return () => clearTimeout(timer);
  }, [hasFinished, minVisibleMs]);

  const percentText = useTransform(progressSpring, (v) => `${Math.round(v)}%`);
  const barWidth = useTransform(progressSpring, (v) => `${v}%`);
  const glowX = useTransform(progressSpring, (v) => `${Math.max(0, v - 12)}%`);

  useEffect(() => {
    if (!show) onComplete?.();
  }, [show, onComplete]);

  const shellVariants = useMemo(
    () => ({
      initial: { opacity: 1 },
      exit: {
        transition: { when: "beforeChildren" },
      },
    }),
    []
  );

  const contentVariants = useMemo(
    () => ({
      initial: { opacity: 1, scale: 1 },
      exit: {
        opacity: 0,
        scale: 0.98,
        transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
      },
    }),
    []
  );

  const backdropVariants = useMemo(
    () => ({
      initial: { opacity: 1 },
      exit: {
        opacity: 0,
        transition: { duration: 0.38, delay: 0.16, ease: [0.4, 0, 0.2, 1] },
      },
    }),
    []
  );

  const leftPanelVariants = useMemo(
    () => ({
      initial: { x: "0%", borderTopRightRadius: 0, borderBottomRightRadius: 0 },
      exit: {
        x: "-108%",
        borderTopRightRadius: 120,
        borderBottomRightRadius: 120,
        transition: { duration: 1.02, ease: [0.76, 0, 0.24, 1] },
      },
    }),
    []
  );

  const rightPanelVariants = useMemo(
    () => ({
      initial: { x: "0%", borderTopLeftRadius: 0, borderBottomLeftRadius: 0 },
      exit: {
        x: "108%",
        borderTopLeftRadius: 120,
        borderBottomLeftRadius: 120,
        transition: { duration: 1.02, ease: [0.76, 0, 0.24, 1] },
      },
    }),
    []
  );

  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          key="premium-preloader"
          variants={shellVariants}
          initial="initial"
          animate="initial"
          exit="exit"
          className="fixed inset-0 z-[9999] overflow-hidden"
        >
          <motion.div variants={backdropVariants} className="pointer-events-none absolute inset-0 bg-[#0B0B0F]">
            <div
              className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(59,130,246,0.12) 42%, rgba(139,92,246,0.06) 72%, rgba(11,11,15,0) 100%)",
              }}
            />
          </motion.div>

          <motion.div variants={leftPanelVariants} className="absolute inset-y-0 left-0 w-[calc(50%+1px)] overflow-hidden bg-[#0B0B0F]" />
          <motion.div variants={rightPanelVariants} className="absolute inset-y-0 right-0 w-[calc(50%+1px)] overflow-hidden bg-[#0B0B0F]" />

          <motion.div
            variants={contentVariants}
            className="relative flex h-full w-full items-center justify-center px-6"
          >
            <div className="w-full max-w-xl">
              <img src={hexiteDarkLogo} alt={brand} className="mx-auto mb-4 h-14 w-auto" />
              <div className="mb-4 text-center text-lg font-bold tracking-[0.28em] text-white/85">{brand}</div>
              <motion.div className="mb-6 text-center text-6xl font-medium leading-none tracking-tight text-[#FFFFFF]">
                {percentText}
              </motion.div>

              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/20">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    width: barWidth,
                    background: "linear-gradient(90deg, #FFFFFF 0%, #E6F6FF 100%)",
                  }}
                />
                <motion.div
                  className="absolute inset-y-[-3px] w-12 rounded-full blur-md"
                  style={{ left: glowX, background: "rgba(56,189,248,0.75)" }}
                />
              </div>

              <div className="mt-5 text-center text-sm font-semibold tracking-[0.18em] text-white/75">PREPARING EXPERIENCE</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Example usage in a layout/page:
 *
 * import PremiumPreloader from "./PremiumPreloader";
 *
 * export default function AppLayout() {
 *   return (
 *     <>
 *       <PremiumPreloader brand="HEXITE" />
 *       <main className="min-h-screen bg-neutral-950 text-white">
 *         { ...your page content... }
 *       </main>
 *     </>
 *   );
 * }
 */
