import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Memory {
  title: string;
  date: string;
  message: string;
}

const memories: Memory[] = [
  { title: "The First Hello", date: "June 19", message: "I didn't know hello could change a life. Yours did." },
  { title: "3 AM Voice Notes", date: "Endless nights", message: "Your sleepy voice is my favorite sound on earth." },
  { title: "The Laugh", date: "I forget when", message: "You laughed so hard you couldn't breathe. I fell a little more." },
  { title: "Bad Day", date: "A Tuesday", message: "You said 'I'm here.' That's all I needed." },
  { title: "Our Song", date: "On repeat", message: "Every time it plays, I'm next to you." },
  { title: "The Photo", date: "You sent it", message: "I stared at it for an hour. I'm not sorry." },
  { title: "Promise", date: "Whispered", message: "Whatever comes — I'm not going anywhere." },
  { title: "Forgiveness", date: "After the fight", message: "We chose each other again. We always do." },
  { title: "Distance", date: "Every day", message: "Borders are nothing to a heart that has decided." },
  { title: "The Future", date: "Soon", message: "I see a house, a door, you on the other side of it." },
  { title: "Just You", date: "Today", message: "Still here. Still yours. Always." },
  { title: "Birthday Wish", date: "Right now", message: "May the universe be as kind to you as you've been to me." },
];

export function Galaxy() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const starsRef = useRef<{ x: number; y: number; r: number; tw: number; idx: number }[]>([]);

  useEffect(() => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;
    const particles: { x: number; y: number; vx: number; vy: number; life: number }[] = [];

    const layout = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      starsRef.current = memories.map((_, i) => {
        const angle = (i / memories.length) * Math.PI * 2 + Math.random() * 0.3;
        const radius = Math.min(w, h) * (0.18 + Math.random() * 0.28);
        return {
          x: w / 2 + Math.cos(angle) * radius,
          y: h / 2 + Math.sin(angle) * radius,
          r: 4 + Math.random() * 3,
          tw: Math.random() * Math.PI * 2,
          idx: i,
        };
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      // bg dust
      for (let i = 0; i < 80; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.15})`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
      }
      // connecting lines (subtle)
      ctx.strokeStyle = "rgba(255,107,157,0.08)";
      ctx.lineWidth = 1;
      for (let i = 0; i < starsRef.current.length; i++) {
        const a = starsRef.current[i];
        const b = starsRef.current[(i + 1) % starsRef.current.length];
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      // stars
      for (const s of starsRef.current) {
        s.tw += 0.04;
        const glow = (Math.sin(s.tw) + 1) / 2;
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 24);
        grad.addColorStop(0, `rgba(255,107,157,${0.6 + glow * 0.4})`);
        grad.addColorStop(1, "rgba(255,107,157,0)");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(s.x, s.y, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        if (Math.random() < 0.02) particles.push({ x: s.x, y: s.y, vx: (Math.random() - 0.5), vy: (Math.random() - 0.5), life: 1 });
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.02;
        ctx.fillStyle = `rgba(255,200,230,${p.life})`;
        ctx.fillRect(p.x, p.y, 1.5, 1.5);
        if (p.life <= 0) particles.splice(i, 1);
      }
      raf = requestAnimationFrame(tick);
    };

    const click = (e: MouseEvent) => {
      const rect = c.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      for (const s of starsRef.current) {
        if ((s.x - x) ** 2 + (s.y - y) ** 2 < 24 * 24) { setSelected(s.idx); return; }
      }
    };

    layout();
    tick();
    addEventListener("resize", layout);
    c.addEventListener("click", click);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", layout); c.removeEventListener("click", click); };
  }, []);

  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-script text-xl text-rose">chapter two</p>
        <h2 className="mt-2 text-4xl text-white sm:text-6xl">Memory <span className="text-romance">Galaxy</span></h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
          Every star a moment. Tap one. Remember with me.
        </p>
      </div>

      <div className="relative mx-auto mt-12 aspect-square w-full max-w-3xl overflow-hidden rounded-3xl border border-white/5 bg-night">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full cursor-pointer" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="font-script text-xl text-rose/40">us</span>
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.8, y: 30 }}
              className="glass max-w-md rounded-3xl p-8 text-center shadow-glow"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-script text-rose">{memories[selected].date}</p>
              <h3 className="mt-1 font-display text-3xl text-white">{memories[selected].title}</h3>
              <p className="mt-4 text-white/80">{memories[selected].message}</p>
              <button onClick={() => setSelected(null)} className="mt-6 text-xs uppercase tracking-widest text-rose">close ✦</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
