import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";

const events = [
  { date: "June 19", title: "First Meeting", note: "An ordinary day on the internet. Two strangers. One first hello that would change everything." },
  { date: "The Nights After", title: "First Late Night Talks", note: "3 AM became our favorite hour. Voices, laughs, silences that felt like home." },
  { date: "Slowly", title: "Building Trust", note: "Walls came down one secret at a time. You told me your fears. I told you mine. We held them safe." },
  { date: "Soon", title: "Becoming Family", note: "Not friends. Not lovers yet. Something more — chosen people. Mine. Yours." },
  { date: "Then", title: "The First Fight", note: "Words hurt. Silence hurt more. But you came back. I came back. We learned: love is the choosing." },
  { date: "Quiet morning", title: "Realizing Love", note: "It wasn't fireworks. It was the calm. The way your name made me smile before I knew why." },
  { date: "Miles apart", title: "Long Distance Journey", note: "India to Bangladesh. Borders couldn't dim what we built across time zones and bad connections." },
  { date: "Feb 14", title: "Valentine's Day", note: "No roses I could hand you. Just a screen, a heart full, and the promise: one day, in person." },
  { date: "Today", title: "Birthday Celebration", note: "And here we are. Another year of you. Another year of us. The best gift was the day you were born." },
];

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section ref={ref} className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="font-script text-xl text-rose"
        >chapter one</motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-2 text-4xl text-white sm:text-6xl"
        >Our <span className="text-romance">Timeline</span></motion.h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
          Every moment, in order. Every chapter, on purpose.
        </p>
      </div>

      <div className="relative mx-auto mt-20 max-w-3xl">
        <div className="absolute left-4 top-0 h-full w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2">
          <motion.div style={{ height: lineH }} className="w-full bg-gradient-to-b from-rose via-purple-glow to-gold" />
        </div>

        <ul className="space-y-12">
          {events.map((e, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className={`relative pl-14 sm:grid sm:grid-cols-2 sm:gap-12 sm:pl-0 ${i % 2 ? "sm:[&>div]:col-start-2" : ""}`}
            >
              <span className="absolute left-2 top-2 z-10 flex h-5 w-5 items-center justify-center sm:left-1/2 sm:-translate-x-1/2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose/60" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-rose shadow-glow" />
              </span>

              <div className={`${i % 2 ? "sm:pl-12" : "sm:pr-12 sm:text-right"}`}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="glass group w-full rounded-2xl p-6 text-left transition hover:border-rose/40 hover:shadow-glow"
                >
                  <p className="font-script text-rose">{e.date}</p>
                  <h3 className="mt-1 font-display text-2xl text-white">{e.title}</h3>
                  <motion.p
                    initial={false}
                    animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                    className="overflow-hidden text-sm leading-relaxed text-white/70"
                  >
                    <span className="mt-3 block">{e.note}</span>
                    <span className="mt-3 block text-xs uppercase tracking-widest text-rose/70">
                      ♥ a memory kept
                    </span>
                  </motion.p>
                  <span className="mt-2 inline-block text-xs text-rose/70 sm:inline">
                    {open === i ? "— close" : "open memory →"}
                  </span>
                </button>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
