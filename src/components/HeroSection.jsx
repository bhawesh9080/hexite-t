import { motion } from "framer-motion";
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
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-10 pt-32 sm:px-8"
    >
      <nav className="absolute left-1/2 top-10 z-20 w-[min(99vw,100rem)] -translate-x-1/2 rounded-full bg-white/[0.03] px-8 py-3 backdrop-blur-xl sm:px-14 lg:px-20">
        <div className="flex items-center justify-between gap-4">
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
          <ul className="flex items-center gap-7 text-xs uppercase tracking-[0.2em] text-white/70 sm:gap-11 sm:text-sm">
            <li><a href="#features" className="transition hover:text-white">Features</a></li>
            <li><a href="#about" className="transition hover:text-white">About</a></li>
            <li><a href="#contact" className="transition hover:text-white">Contact</a></li>
          </ul>
        </div>
      </nav>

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
          <div className="mb-8 inline-flex items-center gap-3">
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
