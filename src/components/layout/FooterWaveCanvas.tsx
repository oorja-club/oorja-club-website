"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function FooterWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    let rafId = 0;
    let t = 0;

    const strands = [
      { color: "#D80000", freq: 2.1, speed: 1.35, phase: 0, width: 1.8 },
      { color: "#F8C000", freq: 2.5, speed: -1.1, phase: 1.4, width: 1.8 },
      { color: "#1E6BFF", freq: 1.8, speed: 0.95, phase: 2.8, width: 1.8 },
      { color: "#FFFFFF", freq: 2.9, speed: -1.55, phase: 4.1, width: 2.1 },
    ];

    const draw = () => {
      if (!isVisible && t > 0) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 1000;
      const h = canvas.clientHeight || 120;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      for (const s of strands) {
        ctx.beginPath();
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        ctx.globalAlpha = 0.85;
        const steps = 140;
        for (let i = 0; i <= steps; i++) {
          const xNorm = i / steps;
          const x = xNorm * w;
          // Gaussian standing-wave envelope concentrated cleanly at center
          const envelope = Math.exp(-Math.pow((xNorm - 0.5) * 3.1, 2));
          const y =
            h / 2 +
            envelope *
              (h * 0.38) *
              Math.sin(xNorm * Math.PI * 2 * s.freq + t * s.speed + s.phase);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      if (!prefersReduced) {
        t += 0.022;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className="h-24 w-full sm:h-32"
      aria-label="Three-phase standing harmonic wave visualization"
    />
  );
}
