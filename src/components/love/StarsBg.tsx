import { useEffect, useRef } from "react";

interface Props {
  density?: number;
  shooting?: boolean;
  className?: string;
}

export function StarsBg({ density = 180, shooting = true, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let w = 0, h = 0, raf = 0;
    const stars: { x: number; y: number; r: number; a: number; s: number; hue: number }[] = [];
    const shoots: { x: number; y: number; vx: number; vy: number; life: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars.length = 0;
      for (let i = 0; i < density; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.4 + 0.2,
          a: Math.random(),
          s: Math.random() * 0.02 + 0.005,
          hue: Math.random() < 0.2 ? 320 : Math.random() < 0.4 ? 280 : 0,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.a += s.s;
        const alpha = (Math.sin(s.a) + 1) / 2 * 0.9 + 0.1;
        ctx.beginPath();
        ctx.fillStyle = s.hue === 0
          ? `rgba(255,255,255,${alpha})`
          : s.hue === 320
          ? `rgba(255,180,220,${alpha})`
          : `rgba(200,150,255,${alpha})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (shooting && Math.random() < 0.008) {
        shoots.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.5,
          vx: 6 + Math.random() * 4,
          vy: 2 + Math.random() * 2,
          life: 1,
        });
      }
      for (let i = shoots.length - 1; i >= 0; i--) {
        const sh = shoots[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life -= 0.015;
        const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 10, sh.y - sh.vy * 10);
        grad.addColorStop(0, `rgba(255,180,220,${sh.life})`);
        grad.addColorStop(1, "rgba(255,180,220,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * 10, sh.y - sh.vy * 10);
        ctx.stroke();
        if (sh.life <= 0) shoots.splice(i, 1);
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density, shooting]);

  return <canvas ref={ref} className={`absolute inset-0 h-full w-full ${className}`} />;
}
