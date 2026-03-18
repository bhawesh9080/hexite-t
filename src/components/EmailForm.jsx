import { useState } from "react";
import { motion } from "framer-motion";

export function EmailForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    // Placeholder: connect to your waitlist provider/API.
    console.log("Notify request:", email);
    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-[34rem] flex-col gap-2 rounded-3xl bg-black/45 p-2 backdrop-blur-xl sm:flex-row sm:items-center sm:rounded-full"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email"
        className="h-12 flex-1 rounded-2xl border border-white/10 bg-transparent px-4 text-sm text-white placeholder:text-white/45 outline-none transition focus:border-cyan-300/70 sm:rounded-full sm:border-0 sm:px-5"
      />

      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="h-12 rounded-2xl bg-cyan-500 px-6 text-sm font-semibold uppercase tracking-[0.06em] text-slate-950 sm:rounded-full sm:px-8"
      >
        Request Access
      </motion.button>
    </form>
  );
}
