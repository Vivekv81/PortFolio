"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
};

type Pulse = {
  from: number;
  to: number;
  t: number;
  speed: number;
};

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "").trim();
  const full =
    value.length === 3
      ? value
          .split("")
          .map((c) => c + c)
          .join("")
      : value.padEnd(6, "0").slice(0, 6);
  const int = parseInt(full, 16);
  if (Number.isNaN(int)) return [34, 81, 255];
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

export function NeuralCanvas({ className }: { className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = reduceQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let visible = true;
    let palette = { accent: "34, 81, 255", ink: "21, 23, 28" };

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      const accent = styles.getPropertyValue("--accent").trim() || "#2251ff";
      const ink = styles.getPropertyValue("--foreground").trim() || "#15171c";
      palette = {
        accent: hexToRgb(accent).join(", "),
        ink: hexToRgb(ink).join(", "),
      };
    };

    const seed = () => {
      const count = Math.round(
        Math.min(58, Math.max(20, (width * height) / 24000)),
      );
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.4 + 0.7,
        accent: Math.random() > 0.72,
      }));
      pulses = Array.from({ length: 3 }, () => ({
        from: Math.floor(Math.random() * count),
        to: Math.floor(Math.random() * count),
        t: Math.random(),
        speed: 0.0016 + Math.random() * 0.0018,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(true);
    };

    const draw = (staticFrame = false) => {
      ctx.clearRect(0, 0, width, height);
      if (width === 0 || height === 0) return;

      const maxDistance = Math.min(168, Math.max(110, width * 0.22));

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > maxDistance) continue;
          const strength = 1 - dist / maxDistance;
          const isAccent = a.accent && b.accent;
          ctx.strokeStyle = isAccent
            ? `rgba(${palette.accent}, ${0.26 * strength})`
            : `rgba(${palette.ink}, ${0.13 * strength})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = node.accent
          ? `rgba(${palette.accent}, 0.85)`
          : `rgba(${palette.ink}, 0.34)`;
        ctx.fill();
      }

      if (staticFrame) return;

      for (const pulse of pulses) {
        const a = nodes[pulse.from];
        const b = nodes[pulse.to];
        if (!a || !b) continue;
        const x = a.x + (b.x - a.x) * pulse.t;
        const y = a.y + (b.y - a.y) * pulse.t;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 7);
        gradient.addColorStop(0, `rgba(${palette.accent}, 0.85)`);
        gradient.addColorStop(1, `rgba(${palette.accent}, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.accent}, 0.95)`;
        ctx.fill();
      }
    };

    const step = () => {
      if (!visible || reduce) return;

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < -10) node.x = width + 10;
        if (node.x > width + 10) node.x = -10;
        if (node.y < -10) node.y = height + 10;
        if (node.y > height + 10) node.y = -10;
      }

      for (const pulse of pulses) {
        pulse.t += pulse.speed;
        if (pulse.t >= 1) {
          pulse.t = 0;
          pulse.from = pulse.to;
          pulse.to = Math.floor(Math.random() * nodes.length);
        }
      }

      draw();
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce) {
        draw(true);
        return;
      }
      raf = requestAnimationFrame(step);
    };

    readPalette();
    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) {
          start();
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(canvas);

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible) start();
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMotionChange = (event: MediaQueryListEvent) => {
      reduce = event.matches;
      start();
    };
    reduceQuery.addEventListener("change", onMotionChange);

    const themeObserver = new MutationObserver(() => {
      readPalette();
      draw(true);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    start();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduceQuery.removeEventListener("change", onMotionChange);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none h-full w-full", className)}
    />
  );
}
