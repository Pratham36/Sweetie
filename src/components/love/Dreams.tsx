import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const dreams = [
  { icon: "🏡", title: "A Dream House", text: "Warm light. Your books. My mess. Our doorway." },
  { icon: "✈️", title: "Travel Together", text: "Every city, hand in hand. Especially the rainy ones." },
  { icon: "💍", title: "Marriage", text: "A small day. A forever promise. You in white." },
  { icon: "👶", title: "Family", text: "Tiny feet. Your laugh in a smaller voice." },
  { icon: "🌅", title: "Growing Old Together", text: "Wrinkles, gray hair, same love. Same hand to hold." },
];

export function Dreams() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const line = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-script text-xl text-rose">chapter seven</p>
        <h2 className="mt-2 text-4xl text-white sm:text-6xl">Future <span className="text-romance">Dreams</span></h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
          The road we haven't walked yet — but already know.
        </p>
      </div>

      <div className="relative mx-auto mt-16 max-w-3xl">
        <div className="absolute left-6 top-0 h-full w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2">
          <motion.div style={{ height: line }} className="w-full bg-gradient-to-b from-rose via-purple-glow to-gold" />
        </div>

        <ul className="space-y-12">
          {dreams.map((d, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0.3, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`relative pl-16 sm:grid sm:grid-cols-2 sm:gap-12 sm:pl-0 ${i % 2 ? "sm:[&>div]:col-start-2" : ""}`}
            >
              <motion.span
                initial={{ scale: 0.5, opacity: 0.3 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="absolute left-2 top-2 flex h-10 w-10 items-center justify-center rounded-full bg-rose/20 text-xl shadow-glow sm:left-1/2 sm:-translate-x-1/2"
              >
                {d.icon}
              </motion.span>
              <div className={`${i % 2 ? "sm:pl-12" : "sm:pr-12 sm:text-right"}`}>
                <div className="glass rounded-2xl p-6">
                  <h3 className="font-display text-2xl text-white">{d.title}</h3>
                  <p className="mt-2 text-sm text-white/70 sm:text-base">{d.text}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
