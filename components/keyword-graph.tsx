"use client";

import { useEffect, useRef } from "react";
import type { KeywordGraph, KeywordGroup } from "@/lib/schema.dto";
import { groupColors } from "./keyword-colors";
import type { PlanetScene } from "./planet-scene";

type Body = {
  id: string;
  group: KeywordGroup;
  weight: number;
  radius: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

/* Physics, tuned so the keywords rest as a loose cluster and drift home
   a couple of seconds after the pointer scatters them. */
/**
 * Pull toward the centre, per pixel at a 520px frame. It is measured against
 * each axis's half-length, so the cluster takes the frame's shape: wide on a
 * desk, tall on a phone, instead of a circle squashed against two walls.
 */
const GRAVITY = 0.0022;
/** Keep planets and their labels this far inside the frame. */
const WALL = 32;
/** Repulsion and rest length grow with the frame, measured against 520px. */
const REPULSION = 650;
const SPRING = 0.0008;
const REST_LENGTH = 115;
const DAMPING = 0.9;
const STIR_RADIUS = 110;
const MAX_SPEED = 12;
/** Pointer speed, in px per frame, that is just looking rather than stirring. */
const STIR_DEADZONE = 4;

/** Keywords used in at least this many experiences always show their name. */
const LABEL_WEIGHT = 5;

/**
 * The keywords of the knowledge graph, linked when the same experience uses
 * both. They sit huddled in the middle; dragging the pointer through them
 * shoves the nearby ones along the stroke, and the springs and a gentle pull
 * to the centre bring them back. The physics runs here in pixels; the planets
 * and links are drawn in 3D by `planet-scene`, loaded on demand, with the
 * labels on a 2D canvas over them. The picture is aria-hidden: the keywords
 * are listed for screen readers by the caller.
 */
export function KeywordGraphCanvas({
  graph,
  className,
}: {
  graph: KeywordGraph;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const wrapper = host.current;
    const glCanvas = stage.current;
    const context = element?.getContext("2d");
    if (!element || !wrapper || !glCanvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Phones get smaller planets so 72 of them still have room to breathe.
    const compact = wrapper.clientWidth < 640 ? 0.72 : 1;
    const bodies: Body[] = graph.nodes.map((node, index) => {
      // A sunflower spiral keeps the start even instead of clumped.
      const angle = index * 2.399963;
      const distance = 6 * Math.sqrt(index);
      return {
        ...node,
        radius: (5 + Math.sqrt(node.weight) * 3.6) * compact,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        vx: 0,
        vy: 0,
      };
    });
    const byId = new Map(bodies.map((body) => [body.id, body]));
    const links = graph.links.flatMap((link) => {
      const a = byId.get(link.source);
      const b = byId.get(link.target);
      return a && b ? [{ a, b, weight: link.weight }] : [];
    });
    const neighbours = new Map<Body, Set<Body>>();
    for (const { a, b } of links) {
      if (!neighbours.has(a)) neighbours.set(a, new Set());
      if (!neighbours.has(b)) neighbours.set(b, new Set());
      neighbours.get(a)!.add(b);
      neighbours.get(b)!.add(a);
    }

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let ratio = 1;
    let disposed = false;
    /** Recent stirring, 0 to 1, fading out; the stars react to it. */
    let stirLevel = 0;
    /** The 3D planets, once three.js has loaded; dots are drawn until then. */
    let scene: PlanetScene | null = null;
    const index = new Map(bodies.map((body, i) => [body, i]));

    /** Pointer in canvas space, relative to the centre; null when outside. */
    const pointer = { x: 0, y: 0, vx: 0, vy: 0, inside: false, time: 0 };

    const step = () => {
      stirLevel *= 0.94;
      const scale = Math.max(0.6, Math.min(width, height) / 520);

      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        a.vx -= (a.x / (width / 2)) * GRAVITY * 260;
        a.vy -= (a.y / (height / 2)) * GRAVITY * 260;

        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy + 25;
          // Big keywords push harder, so the hubs spread out instead of
          // piling their labels on top of each other.
          const mass = (a.radius * b.radius) / 64;
          const force = (REPULSION * scale * scale * mass) / d2;
          const d = Math.sqrt(d2);
          a.vx += (dx / d) * force;
          a.vy += (dy / d) * force;
          b.vx -= (dx / d) * force;
          b.vy -= (dy / d) * force;
        }
      }

      for (const { a, b, weight } of links) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const pull = (d - REST_LENGTH * scale) * SPRING * Math.sqrt(weight);
        a.vx += (dx / d) * pull;
        a.vy += (dy / d) * pull;
        b.vx -= (dx / d) * pull;
        b.vy -= (dy / d) * pull;
      }

      if (pointer.inside && !still) {
        const speed = Math.hypot(pointer.vx, pointer.vy);
        // Slow movement only hovers; only the part of a stroke beyond the
        // dead zone pushes anything.
        const stir = Math.min(Math.max(0, speed - STIR_DEADZONE), 20);
        const along = speed ? stir / speed : 0;
        stirLevel = Math.max(stirLevel, stir / 20);
        for (const body of bodies) {
          const dx = body.x - pointer.x;
          const dy = body.y - pointer.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d > STIR_RADIUS) continue;
          // Closer bodies get shoved harder, faster strokes shove harder,
          // and they fly partly along the stroke, partly away from it.
          const falloff = (1 - d / STIR_RADIUS) ** 2;
          const push = falloff * stir * 0.15;
          body.vx += (dx / d) * push + pointer.vx * along * falloff * 0.1;
          body.vy += (dy / d) * push + pointer.vy * along * falloff * 0.1;
        }
        // The stroke is spent once it has been applied.
        pointer.vx *= 0.5;
        pointer.vy *= 0.5;
      }

      const halfW = width / 2 - WALL;
      const halfH = height / 2 - WALL;
      for (const body of bodies) {
        body.vx *= DAMPING;
        body.vy *= DAMPING;
        const speed = Math.hypot(body.vx, body.vy);
        if (speed > MAX_SPEED) {
          body.vx *= MAX_SPEED / speed;
          body.vy *= MAX_SPEED / speed;
        }
        body.x += body.vx;
        body.y += body.vy;
        // Soft walls: bounce back in rather than leaving the frame.
        if (Math.abs(body.x) > halfW) {
          body.x = Math.sign(body.x) * halfW;
          body.vx *= -0.5;
        }
        if (Math.abs(body.y) > halfH) {
          body.y = Math.sign(body.y) * halfH;
          body.vy *= -0.5;
        }
      }
    };

    const nearest = () => {
      if (!pointer.inside) return null;
      let best: Body | null = null;
      let bestDistance = 18;
      for (const body of bodies) {
        const d = Math.hypot(body.x - pointer.x, body.y - pointer.y) - body.radius;
        if (d < bestDistance) {
          best = body;
          bestDistance = d;
        }
      }
      return best;
    };

    const draw = (seconds = 0) => {
      context.clearRect(0, 0, width, height);
      context.save();
      context.translate(width / 2, height / 2);

      const focus = nearest();
      const lit = focus ? neighbours.get(focus) : null;

      if (scene) {
        scene.render({
          positions: bodies,
          seconds,
          focus: focus ? index.get(focus)! : -1,
          lit: new Set([...(lit ?? [])].map((body) => index.get(body)!)),
          pointer,
          stir: stirLevel,
        });
      } else {
        // Without WebGL (or before it loads) the planets are plain dots.
        for (const { a, b } of links) {
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.strokeStyle = "rgba(238,240,255,0.06)";
          context.lineWidth = 0.7;
          context.stroke();
        }
        for (const body of bodies) {
          const dim = focus && body !== focus && !lit?.has(body);
          context.beginPath();
          context.arc(body.x, body.y, body.radius, 0, Math.PI * 2);
          context.fillStyle = `rgba(${groupColors[body.group]},${dim ? 0.25 : 1})`;
          context.fill();
        }
      }

      context.textAlign = "center";
      context.textBaseline = "top";
      for (const body of bodies) {
        const near = pointer.inside
          ? 1 - Math.min(1, Math.hypot(body.x - pointer.x, body.y - pointer.y) / 140)
          : 0;
        const highlighted = body === focus || lit?.has(body);
        let alpha = body.weight >= LABEL_WEIGHT ? 0.85 : near;
        if (focus) alpha = highlighted ? 1 : alpha * 0.25;
        if (alpha < 0.05) continue;

        const size = 11 + Math.min(body.weight, 20) * 0.3;
        context.font = `${body === focus ? 700 : 500} ${size}px Pretendard, sans-serif`;
        context.fillStyle = `rgba(238,240,255,${alpha})`;
        context.fillText(body.id, body.x, body.y + body.radius + 4);
      }

      context.restore();
    };

    const loop = (time: number) => {
      step();
      draw(time / 1000);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = wrapper.clientWidth;
      height = wrapper.clientHeight;
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      scene?.resize(width, height, ratio);
      if (still) draw();
    };

    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - width / 2;
      const y = event.clientY - rect.top - height / 2;
      const now = event.timeStamp;
      if (pointer.inside && now > pointer.time) {
        // Velocity in pixels per 16ms frame.
        const elapsed = Math.max(now - pointer.time, 8) / 16;
        pointer.vx = (x - pointer.x) / elapsed;
        pointer.vy = (y - pointer.y) / elapsed;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.time = now;
      pointer.inside = true;
      if (still) draw();
    };

    const leave = () => {
      pointer.inside = false;
      pointer.vx = 0;
      pointer.vy = 0;
      if (still) draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrapper);
    resize();

    // Settle before the first paint so the cluster neither bursts open nor
    // drifts for the first few seconds.
    for (let i = 0; i < 600; i++) step();

    import("./planet-scene")
      .then(({ createPlanetScene }) => {
        if (disposed) return;
        scene = createPlanetScene(
          glCanvas,
          bodies,
          links.map(({ a, b, weight }) => ({ a: index.get(a)!, b: index.get(b)!, weight })),
          groupColors,
        );
        scene.resize(width, height, ratio);
        if (still) draw();
      })
      .catch(() => {
        // No WebGL: keep the dots.
      });

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !still) frame = requestAnimationFrame(loop);
    });
    intersection.observe(element);

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerdown", move);
    element.addEventListener("pointerleave", leave);
    element.addEventListener("pointercancel", leave);

    if (still) draw();
    else frame = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      scene?.dispose();
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerdown", move);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("pointercancel", leave);
    };
  }, [graph]);

  return (
    <div className={`relative ${className ?? ""}`} ref={host}>
      <canvas
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
        ref={stage}
      />
      <canvas
        aria-hidden="true"
        className="absolute inset-0 block size-full cursor-crosshair touch-pan-y"
        ref={canvas}
      />
    </div>
  );
}
