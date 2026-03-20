import { motion } from "framer-motion";
import TextPressure from "./TextPressure";

export function VisionSection() {
  return (
    <section id="about" className="px-6 pt-10 pb-24 sm:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-5xl rounded-2xl bg-white/[0.03] px-8 py-14 text-center backdrop-blur-xl"
      >
        <div className="mx-auto mb-8 h-20 w-full max-w-3xl sm:h-28">
          <TextPressure
            text="    genesis"
            minFontSize={30}
            textColor="#E6F6FF"
            stroke={false}
            flex={false}
            width={true}
            weight={true}
            italic={false}
            alpha={false}
          />
        </div>

        <p className="text-2xl font-medium leading-relaxed tracking-tight text-white sm:text-4xl">
          To accelerate the creation of the future.
        </p>
      </motion.div>
    </section>
  );
}
