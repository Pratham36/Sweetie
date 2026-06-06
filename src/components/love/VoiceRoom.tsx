import { motion } from "motion/react";
import { useEffect, useState } from "react";

const messages = [
  { who: "her", text: "Are you okay?" },
  { who: "him", text: "Why are you still here?" },
  { who: "her", text: "Because I can't leave you alone." },
  { who: "him", text: "You shouldn't have to stay." },
  { who: "her", text: "I don't have to. I want to." },
];

function Wave({ active }: { active: boolean }) {
  return (
    <div className="flex items-end gap-1 h-12">
      {[...Array(7)].map((_, i) => (
        <motion.span
          key={i}
          animate={active ? { height: ["20%", "100%", "30%", "80%", "20%"] } : { height: "20%" }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1 }}
          className="w-1.5 rounded-full bg-rose"
          style={{ height: "20%" }}
        />
      ))}
    </div>
  );
}

export function VoiceRoom() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setActive((a) => (a + 1) % (messages.length + 1)), 2400);
    return () => clearInterval(iv);
  }, []);

  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-script text-xl text-rose">chapter five</p>
        <h2 className="mt-2 text-4xl text-white sm:text-6xl">Our <span className="text-romance">Voice Room</span></h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
          Eight App. A dark room. Two glowing souls. A conversation that decided everything.
        </p>
      </div>

      <div className="relative mx-auto mt-16 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-black p-8 sm:p-12">
        <div className="pointer-events-none absolute -left-32 top-1/4 h-64 w-64 rounded-full bg-rose/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-1/4 h-64 w-64 rounded-full bg-purple-glow/30 blur-3xl" />

        {/* Avatars */}
        <div className="relative flex items-center justify-around gap-6">
          {["him", "her"].map((w, i) => {
            const speaking = (messages[active % messages.length]?.who === w);
            return (
              <div key={w} className="flex flex-col items-center gap-3">
                <motion.div
                  animate={speaking ? { scale: [1, 1.08, 1], boxShadow: ["0 0 30px rgba(255,107,157,0.4)", "0 0 90px rgba(255,107,157,0.9)", "0 0 30px rgba(255,107,157,0.4)"] } : { scale: 1 }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className={`relative flex h-24 w-24 items-center justify-center rounded-full sm:h-32 sm:w-32 ${i === 0 ? "bg-gradient-to-br from-purple-glow to-rose" : "bg-gradient-to-br from-rose to-gold"}`}
                >
                  <span className="font-display text-3xl text-white">{i === 0 ? "P" : "S"}</span>
                </motion.div>
                <p className="font-script text-rose">{i === 0 ? "Pratham" : "Sweetie"}</p>
                <Wave active={speaking} />
              </div>
            );
          })}
        </div>

        {/* Messages */}
        <div className="relative mt-12 space-y-3">
          {messages.slice(0, active).map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`flex ${m.who === "her" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm sm:text-base ${m.who === "her" ? "bg-rose/20 text-white" : "bg-white/5 text-white/90"}`}>
                {m.text}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
