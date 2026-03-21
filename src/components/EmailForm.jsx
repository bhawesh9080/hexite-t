import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";

// Shared SVG Checkmark for Success State
const Checkmark = () => (
  <motion.svg
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
    viewBox="0 0 24 24"
    fill="none"
    className="h-5 w-5 shrink-0 text-cyan-400"
  >
    <path
      d="M5 13l4 4L19 7"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </motion.svg>
);

export function EmailForm() {
  const [email, setEmail] = useState("");
  const [isSticky, setIsSticky] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showError, setShowError] = useState(false);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top < 16) {
          setIsSticky(true);
        } else {
          setIsSticky(false);
        }
      },
      {
        rootMargin: "-16px 0px 0px 0px",
        threshold: 0,
      }
    );

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email) {
      setShowError(true);
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("access_key", "f9618642-e11b-4f74-9b8a-0cef5297d88d");
      formData.append("email", email);
      formData.append("subject", "New Waitlist Request from Hexite Teaser");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        console.error("Form submission error:", data);
        alert(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleButtonClick = (e) => {
    if (!email) {
      e.preventDefault();
      const hero = document.getElementById("home");
      if (hero) {
        hero.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          const inputEl = document.getElementById("hero-email-input");
          if (inputEl) {
            inputEl.focus();
            setShowError(true);
          }
        }, 500);
      }
    }
  };

  const buttonClasses =
    "overflow-hidden group/btn font-sans font-bold uppercase tracking-[0.08em] text-white bg-gradient-to-r from-cyan-500/40 to-blue-600/40 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-shadow duration-500 will-change-transform";

  const lightSweep = (
    <motion.div
      initial={{ x: "-150%" }}
      animate={{ x: "150%" }}
      transition={{ repeat: Infinity, duration: 2.5, ease: "linear", repeatDelay: 1 }}
      className="pointer-events-none absolute inset-0 z-0 w-1/2 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
    />
  );

  const floatingButton = typeof document !== "undefined" ? createPortal(
    <div className="fixed top-4 z-[90] flex w-full justify-center px-6 pointer-events-none sm:!hidden">
      <AnimatePresence>
        {isSticky && !isSubmitted && (
          <motion.div
            initial={{ y: -60, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -60, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[34rem]"
          >
            <motion.button
              form="waitlist-form"
              type="submit"
              onClick={handleButtonClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`relative pointer-events-auto flex h-14 w-full items-center justify-center rounded-[1.25rem] px-6 text-[13px] ${buttonClasses}`}
            >
              <span className="invisible pointer-events-none block">Request Access</span>
              <span className="absolute left-[50%] top-[50%] z-10 w-full -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">Request Access</span>
              {lightSweep}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body
  ) : null;

  return (
    <div className="flex w-full flex-col items-center">
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex w-full max-w-[34rem] items-center justify-center gap-3 rounded-2xl sm:rounded-full border border-cyan-500/20 bg-cyan-950/20 p-4 shadow-[0_0_40px_rgba(6,182,212,0.15)] backdrop-blur-xl"
          >
            <div className="flex h-8 w-8 shrink-0 grid place-items-center rounded-full bg-cyan-0/10">
              <Checkmark />
            </div>
            <span className="text-sm font-semibold tracking-wide text-cyan-100 sm:text-base">
              Request Received. Access is pending.
            </span>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            id="waitlist-form"
            onSubmit={handleSubmit}
            className="group relative mx-auto flex w-full max-w-[34rem] flex-col gap-3 rounded-[1.5rem] border border-white/5 bg-[#030303]/60 p-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:flex-row sm:items-center sm:rounded-full"
          >
            {/* Soft Noise Texture + Glowing Radial Background */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[1.5rem] sm:rounded-full">
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.15)_0%,transparent_70%)] opacity-40 transition-opacity duration-700 group-focus-within:opacity-100" />

              {/* Minimal floating particles */}
              <motion.div animate={{ y: [0, -10, 0], x: [0, 5, 0], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute left-[15%] top-[30%] h-1 w-1 rounded-full bg-cyan-400 blur-[1px]" />
              <motion.div animate={{ y: [0, 15, 0], x: [0, -5, 0], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute right-[20%] top-[60%] h-[5px] w-[5px] rounded-full bg-blue-500 blur-[2px]" />
              <motion.div animate={{ y: [0, -15, 0], x: [0, 10, 0], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute bottom-[10%] left-[45%] h-[3px] w-[3px] rounded-full bg-cyan-300 blur-[1px]" />
            </div>

            <div className="relative flex-1 shrink-0 px-0 sm:shrink">
              <input
                id="hero-email-input"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (showError) setShowError(false);
                }}
                placeholder="Enter your email"
                className={`peer relative z-10 w-full h-[3.25rem] rounded-[1.15rem] border bg-white/[0.02] px-5 font-sans text-[15px] text-white shadow-[inset_0_1px_4px_rgba(255,255,255,0.05),inset_0_-1px_4px_rgba(0,0,0,0.5)] outline-none backdrop-blur-md transition-all duration-300 placeholder:text-white/40 sm:h-[3.5rem] sm:rounded-full ${showError
                  ? "border-red-500/60 shadow-[0_0_15px_rgba(239,68,68,0.25)]"
                  : "border-white/[0.08] focus:border-cyan-400/60 focus:bg-cyan-950/20 focus:shadow-[inset_0_1px_4px_rgba(255,255,255,0.05),0_0_15px_rgba(6,182,212,0.25)]"
                  }`}
              />
            </div>

            {/* Unified responsive inline button */}
            <motion.button
              ref={sentinelRef}
              type="submit"
              onClick={handleButtonClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              disabled={isSubmitting}
              className={`relative flex h-[3.25rem] sm:h-[3.5rem] w-full sm:w-auto shrink-0 items-center justify-center rounded-[1.15rem] sm:rounded-full px-0 sm:px-8 text-[13px] text-center transition-all duration-300 ${buttonClasses} ${isSticky
                ? "opacity-0 pointer-events-none sm:opacity-100 sm:pointer-events-auto"
                : "opacity-100 pointer-events-auto"
                } ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              <span className="invisible pointer-events-none block">
                {isSubmitting ? "Sending..." : "Request Access"}
              </span>
              <span className="absolute left-[50%] top-[50%] z-10 w-full -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                {isSubmitting ? "Sending..." : "Request Access"}
              </span>
              {lightSweep}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isSubmitted && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 text-center text-xs font-medium tracking-[0.04em] text-white/30"
          >
            Strictly confidential. No spam.
          </motion.p>
        )}
      </AnimatePresence>

      {floatingButton}
    </div>
  );
}
