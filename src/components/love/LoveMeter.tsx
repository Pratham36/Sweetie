import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function LoveMeter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [km, setKm] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let s = 0; const target = 2147;
    const iv = setInterval(() => {
      s += Math.ceil(target / 60);
      if (s >= target) { s = target; clearInterval(iv); }
      setKm(s);
    }, 30);
    return () => clearInterval(iv);
  }, [inView]);

  return (
    <section ref={ref} className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-script text-xl text-rose">chapter four</p>
        <h2 className="mt-2 text-4xl text-white sm:text-6xl">The <span className="text-romance">Love Meter</span></h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">A scientifically inaccurate, emotionally exact measurement.</p>
      </div>

      <div className="mx-auto mt-16 max-w-4xl">
        <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
          {/* Map line */}
          <div className="relative mb-10">
            <div className="flex items-center justify-between">
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-rose/20 text-2xl shadow-glow">🇮🇳</div>
                <p className="font-display text-lg text-white">India</p>
                <p className="text-xs text-white/50">Pratham</p>
              </div>

              <div className="relative mx-4 flex-1">
                <svg viewBox="0 0 200 40" className="h-10 w-full">
                  <motion.path
                    d="M5 20 Q 100 -10 195 20"
                    stroke="url(#g)"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={inView ? { pathLength: 1 } : {}}
                    transition={{ duration: 2 }}
                  />
                  <defs>
                    <linearGradient id="g" x1="0" x2="1">
                      <stop offset="0" stopColor="#FF6B9D" />
                      <stop offset="1" stopColor="#E0B0FF" />
                    </linearGradient>
                  </defs>
                </svg>
                <motion.span
                  initial={{ left: "0%" }}
                  animate={inView ? { left: ["0%", "100%", "0%"] } : {}}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl"
                >❤️</motion.span>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-rose/20 text-2xl shadow-glow">🇧🇩</div>
                <p className="font-display text-lg text-white">Bangladesh</p>
                <p className="text-xs text-white/50">Sweetie</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-6 text-center">
              <p className="text-xs uppercase tracking-widest text-white/50">Distance</p>
              <p className="mt-2 font-display text-5xl text-white">{km.toLocaleString()}</p>
              <p className="text-sm text-white/60">kilometers</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: "92%" } : {}}
                  transition={{ duration: 2 }}
                  className="h-full bg-gradient-to-r from-white/40 to-white/70"
                />
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-rose/40 bg-gradient-to-br from-rose/20 to-purple-glow/20 p-6 text-center shadow-glow">
              <p className="text-xs uppercase tracking-widest text-rose">Love</p>
              <p className="mt-2 font-display text-5xl text-white">∞</p>
              <p className="text-sm text-white/80">infinite</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: "100%" } : {}}
                  transition={{ duration: 2, delay: 0.4 }}
                  className="h-full bg-romance animate-pulse-glow"
                />
              </div>
            </div>
          </div>

          <p className="mt-8 text-center font-script text-2xl text-rose">distance loses. always.</p>
        </div>
      </div>
    </section>
  );
}
