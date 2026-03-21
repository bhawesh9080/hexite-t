import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EmailForm } from "./EmailForm";
import iconSvg from "./images/icon.svg";
import iconText from "./images/icon_text.png";

const edgeFadeMask = {
  WebkitMaskImage:
    "radial-gradient(140% 130% at 50% 50%, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
  maskImage:
    "radial-gradient(140% 130% at 50% 50%, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 100%)",
};

export function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-10 pt-32 sm:px-8"
    >
      {/* Top Header Group */}
      <div className="absolute left-1/2 top-10 z-20 flex w-[calc(100%-3rem)] max-w-5xl -translate-x-1/2 items-center justify-between sm:w-[min(99vw,100rem)] sm:justify-center sm:gap-8">
        <nav className="ml-[40px] w-fit rounded-full bg-white/[0.03] px-8 h-[52px] flex items-center backdrop-blur-xl border border-white/5 sm:ml-0 sm:w-full sm:px-14 lg:px-20">
          <div className="flex w-full items-center justify-center sm:justify-between gap-4">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <img
                src={iconSvg}
                alt="Hexite icon"
                className="h-7 w-7 object-contain sm:h-8 sm:w-8"
              />
              <img
                src={iconText}
                alt="Hexite"
                className="h-4 w-auto object-contain sm:h-5"
              />
            </a>
            <ul className="hidden sm:flex items-center gap-7 text-xs uppercase tracking-[0.2em] text-white/70 sm:gap-11 sm:text-sm">
              <li><a href="#features" className="transition hover:text-white">Features</a></li>
              <li><a href="#about" className="transition hover:text-white">About</a></li>
              <li><a href="#contact" className="transition hover:text-white">Contact</a></li>
            </ul>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="relative block h-[52px] w-[52px] shrink-0 rounded-full bg-white/[0.03] backdrop-blur-xl transition hover:bg-white/[0.08] sm:hidden border border-white/5 mr-[25px]"
          aria-label="Toggle Menu"
        >
          <span className={`absolute left-1/2 h-[2px] w-[20px] -translate-x-1/2 rounded-full bg-white transition-all duration-300 ${isMenuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[19px]"}`} />
          <span className={`absolute left-1/2 top-1/2 h-[2px] w-[20px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-opacity duration-300 ${isMenuOpen ? "opacity-0" : ""}`} />
          <span className={`absolute left-1/2 h-[2px] w-[20px] -translate-x-1/2 rounded-full bg-white transition-all duration-300 ${isMenuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-[31px]"}`} />
        </button>
      </div>

      {/* Mobile Pop Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 top-[100px] z-20 flex w-[calc(100vw-3rem)] max-w-[20rem] -translate-x-1/2 flex-col gap-6 rounded-[2.75rem] border border-white/5 bg-white/[0.03] px-8 py-8 backdrop-blur-xl shadow-2xl sm:hidden"
          >
            <a href="#features" onClick={() => setIsMenuOpen(false)} className="text-sm uppercase tracking-[0.2em] text-white/70 transition hover:text-white">Features</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-sm uppercase tracking-[0.2em] text-white/70 transition hover:text-white">About</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-sm uppercase tracking-[0.2em] text-white/70 transition hover:text-white">Contact</a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mx-auto w-full max-w-5xl overflow-hidden rounded-[2.75rem] px-6 py-10 text-center sm:px-10 sm:py-12 lg:px-14"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0 rounded-[2.75rem] bg-white/[0.03] backdrop-blur-xl"
          style={edgeFadeMask}
        />

        <div className="relative z-10">
          <div className="mb-8 hidden sm:inline-flex items-center gap-3">
            <img
              src={iconSvg}
              alt="Hexite icon"
              className="h-12 w-12 object-contain sm:h-16 sm:w-16"
            />
            <img
              src={iconText}
              alt="Hexite"
              className="h-6 w-auto object-contain sm:h-10"
            />
          </div>

          <h1 className="mx-auto max-w-5xl text-3xl font-semibold uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-7xl">
            Quietly Engineering
            <br />
            The Future.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-xl">
            Exclusive tools for builders shaping tomorrow.
            <br />
            Access is limited.
          </p>

          <div className="mt-9">
            <EmailForm />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
