import { useEffect, useRef } from "react";

export function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = innerWidth, h = innerHeight, raf = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => {
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const petals = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * -h,
      r: Math.random() * 6 + 4,
      vy: Math.random() * 0.6 + 0.3,
      vx: Math.random() * 0.6 - 0.3,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.02,
      hue: Math.random() < 0.5 ? "#FF6B9D" : "#E0B0FF",
    }));
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of petals) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.hue;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-40" />;
}
