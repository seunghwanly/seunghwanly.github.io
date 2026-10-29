import type { KeywordGroup } from "@/lib/schema.dto";

export type Palette = { light: string; dark: string; stripe: string };

/**
 * Each group is a family of planets. The first palette is the family's face
 * (the legend uses it); the others are cousins so neighbours don't look
 * cloned. `stripe` colours the surface pattern.
 */
export const palettes: Record<KeywordGroup, Palette[]> = {
  principle: [
    { light: "#ffb3d9", dark: "#b0237a", stripe: "#5a0f4a" },
    { light: "#f59ad8", dark: "#8a2bb8", stripe: "#3d0f5a" },
  ],
  area: [
    { light: "#8ff0ee", dark: "#2f78d6", stripe: "#13286b" },
    { light: "#7fd8ff", dark: "#3a4fc8", stripe: "#101f5a" },
    { light: "#9ff5d0", dark: "#1f8fa0", stripe: "#0c3a4f" },
  ],
  company: [
    { light: "#ffe27a", dark: "#f0782c", stripe: "#9a3a1a" },
  ],
  service: [
    { light: "#c8ffbf", dark: "#2fa27f", stripe: "#0f3f4a" },
    { light: "#e2ff8a", dark: "#4fae3a", stripe: "#1f4f1a" },
    { light: "#ffc79a", dark: "#e04f6a", stripe: "#6a1a3a" },
  ],
  tech: [
    { light: "#bde2ff", dark: "#5866ff", stripe: "#2a1478" },
    { light: "#c9b8ff", dark: "#7a3fd8", stripe: "#2f0f6a" },
    { light: "#a8f0ff", dark: "#3f6fe0", stripe: "#142a7a" },
    { light: "#f0b8ff", dark: "#9a3fd0", stripe: "#3f0f5a" },
  ],
};

type Surface = "stripes" | "bands" | "craters" | "spots" | "swirl";
export type Extra = "none" | "ring" | "rings" | "halo" | "moons" | "corona";

const surfaces: Surface[] = ["stripes", "bands", "craters", "spots", "swirl"];
/** "none" twice, so about a third of planets stay bare. */
const extras: Extra[] = ["none", "none", "ring", "rings", "halo", "moons"];

/** A stable number per keyword, so a planet looks the same on every visit. */
function hash(text: string) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

/** mulberry32: a tiny seeded generator, so every surface detail is stable. */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(list: T[], next: () => number) {
  return list[Math.floor(next() * list.length)];
}

/**
 * Surfaces are painted on an equirectangular texture that wraps the sphere:
 * TEXTURE_HEIGHT pole to pole, twice that around. The painters measure in
 * "radii" of half the height, so the texture is PERIOD radii around and any
 * pattern that repeats every PERIOD radii meets itself at the seam.
 */
const TEXTURE_HEIGHT = 256;
const PERIOD = 4;

type Paint = {
  context: CanvasRenderingContext2D;
  radius: number;
  palette: Palette;
  next: () => number;
};

/* ---------- Surfaces: painted on the repeating strip ---------- */

/** A sine across the whole strip whose wavelength divides the period. */
function wave(
  context: CanvasRenderingContext2D,
  radius: number,
  y: number,
  amplitude: number,
  cycles: number,
  phase: number,
  reverse = false,
) {
  const width = radius * PERIOD * 2;
  const frequency = (cycles * Math.PI * 2) / (radius * PERIOD);
  const steps = 64;
  for (let i = 0; i <= steps; i++) {
    const x = ((reverse ? steps - i : i) / steps) * width;
    context.lineTo(x, y + amplitude * Math.sin(x * frequency + phase));
  }
}

/** Draws a blob at `x` and again one period either side, so it wraps. */
function wrapped(radius: number, x: number, draw: (x: number) => void) {
  const period = radius * PERIOD;
  for (const shift of [-period, 0, period, period * 2]) draw(x + shift);
}

const paintSurface: Record<Surface, (paint: Paint) => void> = {
  // Thin contour lines, like the first reference.
  stripes({ context, radius, palette, next }) {
    const bands = 7 + Math.floor(next() * 6);
    const cycles = 1 + Math.floor(next() * 3);
    const amplitude = radius * (0.08 + next() * 0.15);
    const phase = next() * Math.PI * 2;
    context.strokeStyle = palette.stripe;
    context.globalAlpha = 0.45;
    context.lineWidth = Math.max(0.5, radius * 0.07);
    for (let band = 0; band <= bands; band++) {
      context.beginPath();
      wave(context, radius, -radius * 1.3 + (radius * 2.6 * band) / bands, amplitude, cycles, phase + band * 0.7);
      context.stroke();
    }
  },

  // Broad gas-giant bands, every other one darker.
  bands({ context, radius, palette, next }) {
    const count = 4 + Math.floor(next() * 3);
    const cycles = 1 + Math.floor(next() * 2);
    const phase = next() * Math.PI * 2;
    context.fillStyle = palette.stripe;
    for (let band = 0; band < count; band += 2) {
      const top = -radius + (radius * 2 * band) / count;
      const bottom = -radius + (radius * 2 * (band + 1)) / count;
      const amplitude = radius * (0.06 + next() * 0.12);
      context.globalAlpha = 0.22 + next() * 0.18;
      context.beginPath();
      wave(context, radius, top, amplitude, cycles, phase + band);
      wave(context, radius, bottom, amplitude, cycles, phase + band + 1, true);
      context.closePath();
      context.fill();
    }
  },

  // Moon-like craters with a lit lower rim.
  craters({ context, radius, palette, next }) {
    const count = 6 + Math.floor(next() * 5);
    for (let i = 0; i < count; i++) {
      const x0 = next() * radius * PERIOD;
      const y = (next() * 1.6 - 0.8) * radius;
      const size = radius * (0.1 + next() * 0.16);
      wrapped(radius, x0, (x) => {
        context.globalAlpha = 0.4;
        context.fillStyle = palette.stripe;
        context.beginPath();
        context.ellipse(x, y, size, size * 0.85, 0, 0, Math.PI * 2);
        context.fill();
        context.globalAlpha = 0.35;
        context.strokeStyle = palette.light;
        context.lineWidth = Math.max(0.5, size * 0.25);
        context.beginPath();
        context.arc(x, y, size * 0.9, Math.PI * 0.1, Math.PI * 0.9);
        context.stroke();
      });
    }
  },

  // Light marbled patches, like the yellow and pink ones.
  spots({ context, radius, palette, next }) {
    const count = 14 + Math.floor(next() * 12);
    context.fillStyle = palette.light;
    for (let i = 0; i < count; i++) {
      const x0 = next() * radius * PERIOD;
      const y = (next() * 2 - 1) * radius;
      const size = radius * (0.08 + next() * 0.22);
      const squash = 0.5 + next() * 0.5;
      const angle = next() * Math.PI;
      const alpha = 0.25 + next() * 0.25;
      wrapped(radius, x0, (x) => {
        context.globalAlpha = alpha;
        context.beginPath();
        context.ellipse(x, y, size, size * squash, angle, 0, Math.PI * 2);
        context.fill();
      });
    }
  },

  // A couple of spirals over loose waves, like the green swirl planets.
  swirl({ context, radius, palette, next }) {
    context.strokeStyle = palette.stripe;
    context.lineWidth = Math.max(0.6, radius * 0.08);
    context.globalAlpha = 0.4;
    for (let i = 0; i < 3; i++) {
      context.beginPath();
      wave(context, radius, (i - 1) * radius * 0.6, radius * 0.15, 1 + i, next() * 6);
      context.stroke();
    }
    const spirals = 1 + Math.floor(next() * 2);
    for (let i = 0; i < spirals; i++) {
      const x0 = next() * radius * PERIOD;
      const cy = (next() * 1.2 - 0.6) * radius;
      const size = radius * (0.25 + next() * 0.2);
      wrapped(radius, x0, (cx) => {
        context.beginPath();
        for (let t = 0; t <= Math.PI * 5; t += 0.2) {
          const r = (size * t) / (Math.PI * 5);
          context.lineTo(cx + Math.cos(t) * r, cy + Math.sin(t) * r * 0.7);
        }
        context.stroke();
      });
    }
  },
};

/* ---------- Spec: everything the scene needs to build one planet ---------- */

export type MoonSpec = {
  /** Size as a fraction of the planet's radius. */
  size: number;
  palette: Palette;
  /** Where it starts on the orbit, in radians. */
  phase: number;
  /** Radians per second; negative goes the other way. */
  speed: number;
};

export type PlanetSpec = {
  palette: Palette;
  /** The wrapped surface, ready to become a texture. */
  surface: HTMLCanvasElement;
  extra: Extra;
  /** Lean of rings and orbits, in radians. */
  tilt: number;
  /** Lean of the spin axis, in radians. */
  axis: number;
  /** Radians per second around the axis. */
  spin: number;
  moons: MoonSpec[];
};

function paintTexture(kind: Surface, palette: Palette, next: () => number) {
  const canvas = document.createElement("canvas");
  canvas.width = TEXTURE_HEIGHT * 2;
  canvas.height = TEXTURE_HEIGHT;
  const context = canvas.getContext("2d")!;

  // Lit colour at the north pole, shadow colour at the south: the light in
  // the scene does the rest of the shading.
  const base = context.createLinearGradient(0, 0, 0, TEXTURE_HEIGHT);
  base.addColorStop(0, palette.light);
  base.addColorStop(1, palette.dark);
  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const radius = TEXTURE_HEIGHT / 2;
  context.translate(0, radius);
  paintSurface[kind]({ context, radius, palette, next });
  return canvas;
}

/**
 * The keyword picks the palette, surface, extra and motion, so each planet is
 * stable across visits but different from its neighbours. Companies are suns.
 */
export function planetSpec(id: string, group: KeywordGroup): PlanetSpec {
  const next = random(hash(id));
  const palette = pick(palettes[group], next);
  const surface = paintTexture(pick(surfaces, next), palette, next);
  const extra: Extra = group === "company" ? "corona" : pick(extras, next);
  const direction = next() < 0.5 ? -1 : 1;
  const moons =
    extra === "moons"
      ? [0, Math.PI].map((start) => ({
          size: 0.18 + next() * 0.1,
          palette: pick(palettes[pick(Object.keys(palettes) as KeywordGroup[], next)], next),
          phase: start + next() * 1.2,
          speed: direction * (0.35 + next() * 0.4),
        }))
      : [];

  return {
    palette,
    surface,
    extra,
    tilt: (next() * 50 - 25) * (Math.PI / 180),
    axis: (next() * 50 - 25) * (Math.PI / 180),
    spin: (0.25 + next() * 0.35) * (next() < 0.2 ? -1 : 1),
    moons,
  };
}

/** A soft round glow, white so a sprite's colour can tint it. */
export function glowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d")!;
  const glow = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  glow.addColorStop(0, "rgba(255,255,255,1)");
  glow.addColorStop(0.35, "rgba(255,255,255,0.45)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, size, size);
  return canvas;
}

/**
 * A wobbling flame edge around a sun, like the second reference. The sun
 * itself fills the middle third of the texture.
 */
export function coronaTexture(id: string, palette: Palette) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d")!;
  const next = random(hash(id) ^ 0x5bd1e995);
  const lobes = 10 + Math.floor(next() * 4);
  const radius = size / 3;

  context.translate(size / 2, size / 2);
  const glow = context.createRadialGradient(0, 0, radius * 0.9, 0, 0, radius * 1.5);
  glow.addColorStop(0, palette.dark);
  glow.addColorStop(1, "rgba(255,200,90,0)");
  context.fillStyle = glow;
  context.beginPath();
  for (let t = 0; t <= Math.PI * 2 + 0.01; t += 0.03) {
    const r = radius * (1.22 + 0.13 * Math.sin(t * lobes) + 0.05 * Math.sin(t * lobes * 2.3));
    context.lineTo(Math.cos(t) * r, Math.sin(t) * r);
  }
  context.closePath();
  context.fill();
  return canvas;
}
