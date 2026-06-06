import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import confetti from "canvas-confetti";

export function Surprise() {
  const [open, setOpen] = useState(false);

  const burst = () => {
    setOpen(true);
    const end = Date.now() + 1500;
    const colors = ["#FF6B9D", "#E0B0FF", "#FFD7B5", "#ffffff"];
    (function frame() {
      confetti({ particleCount: 4, angle: 60, spread: 70, origin: { x: 0 }, colors });
      confetti({ particleCount: 4, angle: 120, spread: 70, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };

  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-script text-xl text-rose">chapter six</p>
        <h2 className="mt-2 text-4xl text-white sm:text-6xl">A <span className="text-romance">Birthday Surprise</span></h2>
      </div>

      <div className="mx-auto mt-16 flex max-w-2xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="box"
              exit={{ scale: 1.5, opacity: 0, rotate: 15 }}
              onClick={burst}
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative cursor-pointer"
            >
              <div className="relative h-48 w-48 sm:h-60 sm:w-60">
                {/* lid */}
                <motion.div
                  whileHover={{ y: -6 }}
                  className="absolute left-0 right-0 top-0 h-12 rounded-t-xl bg-gradient-to-b from-rose to-rose/80 shadow-glow"
                />
                {/* box */}
                <div className="absolute inset-x-0 bottom-0 top-12 rounded-b-xl bg-gradient-to-b from-rose/90 to-purple-glow/80">
                  {/* ribbon */}
                  <div className="absolute left-1/2 top-0 h-full w-6 -translate-x-1/2 bg-gold" />
                  <div className="absolute left-0 right-0 top-1/2 h-6 -translate-y-1/2 bg-gold" />
                </div>
                {/* bow */}
                <div className="absolute left-1/2 top-2 h-10 w-16 -translate-x-1/2 rounded-full bg-gold shadow-glow" />
              </div>
              <p className="mt-6 font-script text-2xl text-rose animate-pulse">tap to open ✦</p>
            </motion.button>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, scale: 0.5, rotateX: 90 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
              className="w-full"
            >
              <motion.h3
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-center font-display text-4xl text-white sm:text-6xl"
              >
                Happy Birthday <span className="text-romance">Sweetie</span> ❤
              </motion.h3>

              <motion.article
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 1 }}
                className="mx-auto mt-10 max-w-xl rounded-3xl border border-rose/30 bg-[#fefaf3] p-8 text-left text-[#2a1a1a] shadow-glow sm:p-12"
                style={{ backgroundImage: "repeating-linear-gradient(transparent, transparent 31px, rgba(0,0,0,0.06) 32px)" }}
              >
                <p className="font-script text-3xl leading-relaxed sm:text-4xl">
                  My Sweetie,
                </p>
                <p className="mt-4 font-script text-xl leading-relaxed sm:text-2xl">
                  I don't have the right words. I never do, when it's you. But here is what I know —
                  every messy, beautiful, impossible day with you has been worth a hundred without.
                  You stayed when staying was hard. You loved me on the days I couldn't love myself.
                  You made a home out of pixels and patience and 3 AM whispers.
                </p>
                <p className="mt-4 font-script text-xl leading-relaxed sm:text-2xl">
                  Happy birthday, my whole heart. I am still here. I will always be.
                </p>
                <p className="mt-6 text-right font-script text-2xl text-rose">— Pratham</p>
              </motion.article>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
