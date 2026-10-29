"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  /** 0 is far away and barely moves with the page, 1 is close. */
  depth: number;
  phase: number;
  speed: number;
  hue: string;
};

/** Real star colours: mostly white, then blue-white, a few warm. */
const hues = [
  "255,255,255",
  "255,255,255",
  "236,243,255",
  "214,229,255",
  "214,229,255",
  "255,226,200",
  "255,196,150",
];

/** Roughly one star per this many square pixels. */
const DENSITY = 2600;

/**
 * A fixed canvas of twinkling stars behind the whole site. Nearer stars drift
 * further as the page scrolls, so the sky has depth. With reduced motion the
 * sky is drawn once and stays still.
 */
export function Starfield() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const seed = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      stars = Array.from({ length: Math.round((width * height) / DENSITY) }, () => {
        const depth = Math.random() ** 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.3 + depth * 1.3,
          depth,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.6,
          hue: hues[Math.floor(Math.random() * hues.length)],
        };
      });
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const scroll = window.scrollY;

      for (const star of stars) {
        const y = (((star.y - scroll * star.depth * 0.25) % height) + height) % height;
        const twinkle = still ? 1 : 0.8 + 0.2 * Math.sin(time * 0.001 * star.speed + star.phase);
        const alpha = (0.25 + star.depth * 0.75) * twinkle;

        context.beginPath();
        context.arc(star.x, y, star.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(${star.hue},${alpha})`;
        context.fill();

        // The brightest few bloom, like an overexposed photograph.
        if (star.depth > 0.85) {
          const bloom = context.createRadialGradient(star.x, y, 0, star.x, y, star.r * 6);
          bloom.addColorStop(0, `rgba(${star.hue},${alpha * 0.35})`);
          bloom.addColorStop(1, `rgba(${star.hue},0)`);
          context.fillStyle = bloom;
          context.fillRect(star.x - star.r * 6, y - star.r * 6, star.r * 12, star.r * 12);
        }
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      seed();
      if (still) draw(0);
    };

    const redraw = () => draw(0);

    seed();
    if (still) {
      redraw();
      window.addEventListener("scroll", redraw, { passive: true });
    } else {
      frame = requestAnimationFrame(loop);
    }
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", redraw);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_40%,#0b1020_0%,transparent_70%)]"
      />
      <canvas
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 size-full"
        ref={canvas}
      />
    </>
  );
}
