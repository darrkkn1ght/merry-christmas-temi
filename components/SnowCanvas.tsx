"use client";

import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftX: number;
  opacity: number;
  golden: boolean;
}

export function SnowCanvas({ flurryBoost = 0 }: { flurryBoost?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boostRef = useRef(0);

  useEffect(() => {
    if (flurryBoost > 0) {
      boostRef.current = 1;
    }
  }, [flurryBoost]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const count = w < 640 ? 42 : 72;
    const flakes: Flake[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.4,
      speedY: 0.35 + Math.random() * 0.75,
      driftX: (Math.random() - 0.5) * 0.35,
      opacity: 0.25 + Math.random() * 0.55,
      golden: i % 5 === 0,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (boostRef.current > 0.01) {
        boostRef.current *= 0.985;
      } else {
        boostRef.current = 0;
      }

      const speedMult = 1 + boostRef.current * 2.2;

      for (const f of flakes) {
        f.y += f.speedY * speedMult;
        f.x += f.driftX + Math.sin(f.y * 0.01) * 0.2;

        if (f.y > h + 8) {
          f.y = -8;
          f.x = Math.random() * w;
        }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle =
          f.golden || boostRef.current > 0.25
            ? `rgba(223, 192, 134, ${Math.min(0.9, f.opacity + 0.2)})`
            : `rgba(250, 246, 240, ${f.opacity})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}
