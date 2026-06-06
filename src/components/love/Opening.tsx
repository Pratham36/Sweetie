import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const lines = [
  "Some people come into your life not to save you...",
  "...but to remind you that you are worth saving.",
  "This is our story.",
];

export function Opening({ onBegin }: { onBegin: () => void }) {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (step >= lines.length) return;
    const target = lines[step];
    let i = 0;
    setTyped("");
    const iv = setInterval(() => {
      i++;
      setTyped(target.slice(0, i));
      if (i >= target.length) {
        clearInterval(iv);
        setTimeout(() => setStep((s) => s + 1), step === lines.length - 1 ? 99999 : 1600);
      }
    }, 55);
    return () => clearInterval(iv);
  }, [step]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-3xl leading-tight text-white sm:text-5xl md:text-6xl">
              {typed}
              <span className="ml-1 inline-block h-[1em] w-[2px] animate-pulse bg-rose align-middle" />
            </h1>
          </motion.div>
        </AnimatePresence>

        {step >= lines.length - 1 && typed === lines[lines.length - 1] && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-12"
          >
            <button
              onClick={onBegin}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-rose/40 bg-rose/10 px-8 py-4 text-sm uppercase tracking-[0.3em] text-white backdrop-blur-md transition hover:scale-105 hover:bg-rose/25 sm:text-base"
            >
              <span className="absolute inset-0 animate-shimmer" />
              <span className="relative z-10">Begin The Journey</span>
              <span className="relative z-10 text-rose">→</span>
            </button>
            <p className="mt-6 font-script text-lg text-rose/80">a love letter from Pratham to Sweetie</p>
          </motion.div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-white/40"
      >
        scroll · or · click
      </motion.div>
    </section>
  );
}
