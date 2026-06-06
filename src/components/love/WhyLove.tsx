import { motion } from "motion/react";

const reasons = [
  "I love your smile.",
  "I love how you stay.",
  "I love how you make me feel safe.",
  "I love your voice.",
  "I love your kindness.",
  "I love the way you say my name.",
  "I love your stubborn little heart.",
  "I love that you choose me, every day.",
  "I love your laugh at 2 AM.",
  "I love how patient you are with me.",
  "I love your dreams.",
  "I love that you're you.",
];

export function WhyLove() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-script text-xl text-rose">chapter three</p>
        <h2 className="mt-2 text-4xl text-white sm:text-6xl">Why I <span className="text-romance">Love You</span></h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
          A few. There are more. There will always be more.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30, rotate: i % 2 ? -2 : 2 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: (i % 6) * 0.08 }}
            whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
            style={{ animationDelay: `${i * 0.3}s` }}
            className="glass animate-float-slow group relative overflow-hidden rounded-2xl p-7 transition"
          >
            <span className="absolute -right-6 -top-6 text-7xl text-rose/10 transition group-hover:text-rose/30">♥</span>
            <p className="relative font-display text-2xl leading-snug text-white">{r}</p>
            <p className="relative mt-3 text-xs uppercase tracking-widest text-rose/70">no. {String(i + 1).padStart(2, "0")}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
