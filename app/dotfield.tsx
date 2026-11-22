"use client";

import { useEffect, useRef } from "react";

const GAP = 22;
const RADIUS = 140;

export function DotField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let s = 0;
    let target = 0;

    const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const ink = css("--ink");
      const accent = css("--accent");
      for (let y = 0; y <= h + GAP; y += GAP) {
        for (let x = 0; x <= w + GAP; x += GAP) {
          const dx = x - px;
          const dy = y - py;
          const d = Math.hypot(dx, dy);
          let ox = 0;
          let oy = 0;
          let r = 1.15;
          let alpha = 0.16;
          let color = ink;
          if (s > 0.001 && d < RADIUS) {
            const t = d / RADIUS;
            const f = (1 - t) * (1 - t) * s;
            const push = (f * 22) / (d || 1);
            ox = dx * push;
            oy = dy * push;
            r = Math.max(0.2, 1.15 + 1.2 * f * t - 0.9 * f * (1 - t));
            alpha = 0.16 + 0.7 * Math.min(1, f * 2.5);
            color = accent;
          }
          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      px += (tx - px) * 0.2;
      py += (ty - py) * 0.2;
      s += (target - s) * 0.12;
      draw();
      const moving = Math.abs(tx - px) + Math.abs(ty - py) > 0.5;
      raf = Math.abs(target - s) > 0.002 || moving ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };

    const move = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
      if (target === 0) {
        px = tx;
        py = ty;
      }
      target = 1;
      kick();
    };
    const leave = () => {
      target = 0;
      kick();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const dark = matchMedia("(prefers-color-scheme: dark)");
    dark.addEventListener("change", draw);
    if (!reduce) {
      host.addEventListener("pointermove", move);
      host.addEventListener("pointerleave", leave);
    }
    resize();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      theme.disconnect();
      dark.removeEventListener("change", draw);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`dotmask pointer-events-none absolute inset-0 -z-10 size-full ${className}`}
    />
  );
}
