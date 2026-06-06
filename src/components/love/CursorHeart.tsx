import { useEffect, useState } from "react";

export function CursorHeart() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.classList.add("cursor-none-all");
    let id = 0;
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (Math.random() < 0.25) {
        const t = { x: e.clientX, y: e.clientY, id: id++ };
        setTrail((prev) => [...prev.slice(-8), t]);
        setTimeout(() => setTrail((prev) => prev.filter((p) => p.id !== t.id)), 800);
      }
    };
    addEventListener("mousemove", move);
    return () => {
      removeEventListener("mousemove", move);
      document.documentElement.classList.remove("cursor-none-all");
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]">
      {trail.map((t) => (
        <span
          key={t.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 text-rose"
          style={{ left: t.x, top: t.y, animation: "fade-out 0.8s ease-out forwards" }}
        >
          ♥
        </span>
      ))}
      <span
        className="absolute -translate-x-1/2 -translate-y-1/2 text-2xl text-rose drop-shadow-[0_0_8px_oklch(0.74_0.19_350)] transition-transform duration-75"
        style={{ left: pos.x, top: pos.y }}
      >
        ♥
      </span>
    </div>
  );
}
