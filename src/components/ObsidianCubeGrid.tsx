"use client";

import { useEffect, useRef } from "react";

export function ObsidianCubeGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      const w = (canvas.width = window.innerWidth);
      const h = (canvas.height = window.innerHeight);
      ctx.fillStyle = "#090A0C";
      ctx.fillRect(0, 0, w, h);

      const step = 48;
      const cols = Math.ceil(w / step) + 2;
      const rows = Math.ceil(h / step) + 2;
      const s = 14;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * step + (r % 2 === 0 ? 0 : step / 2);
          const y = r * (step * 0.65);
          const wave = Math.sin(c * 0.35 + r * 0.25) * 0.5 + 0.5;
          const alpha = 0.03 + wave * 0.07;
          ctx.strokeStyle = `rgba(232, 213, 169, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x, y - s * 0.6);
          ctx.lineTo(x + s, y);
          ctx.lineTo(x, y + s * 0.6);
          ctx.lineTo(x - s, y);
          ctx.closePath();
          ctx.stroke();
        }
      }
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="obsidian-cube-grid"
      className="fixed inset-0 -z-10 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
