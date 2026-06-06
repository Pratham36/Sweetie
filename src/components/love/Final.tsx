import { motion } from "motion/react";
import { StarsBg } from "./StarsBg";

export function Final() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
      <StarsBg density={220} />

      {/* two stars moving together */}
      <div className="pointer-events-none absolute inset-0">
        <motion.span
          initial={{ x: "-40vw", y: "10vh" }}
          whileInView={{ x: "-2vw", y: "0vh" }}
          transition={{ duration: 4, ease: "easeInOut" }}
          viewport={{ once: true }}
          className="absolute left-1/2 top-1/2 block h-3 w-3 rounded-full bg-white shadow-glow"
        />
        <motion.span
          initial={{ x: "40vw", y: "-10vh" }}
          whileInView={{ x: "2vw", y: "0vh" }}
          transition={{ duration: 4, ease: "easeInOut" }}
          viewport={{ once: true }}
          className="absolute left-1/2 top-1/2 block h-3 w-3 rounded-full bg-rose shadow-glow"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="font-display text-3xl text-white sm:text-5xl"
        >
          No matter how many miles stand between us...
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 2 }}
          className="mt-6 font-display text-3xl text-white sm:text-5xl"
        >
          ...I am <span className="text-romance">still here.</span>
        </motion.p>

        <motion.h3
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 4 }}
          className="mt-16 font-script text-5xl text-rose sm:text-7xl"
        >
          Happy Birthday Sweetie ❤
        </motion.h3>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 5.5, duration: 1.5 }}
          className="mt-8 text-sm uppercase tracking-[0.4em] text-white/60"
        >
          — Pratham
        </motion.p>
      </div>

      {/* floating hearts */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ y: "110vh", x: `${(i * 7) % 100}vw`, opacity: 0 }}
            animate={{ y: "-20vh", opacity: [0, 1, 1, 0] }}
            transition={{ duration: 10 + (i % 5), repeat: Infinity, delay: i * 0.7, ease: "linear" }}
            className="absolute text-2xl text-rose"
            style={{ filter: "drop-shadow(0 0 8px rgba(255,107,157,0.7))" }}
          >
            ❤
          </motion.span>
        ))}
      </div>
    </section>
  );
}
