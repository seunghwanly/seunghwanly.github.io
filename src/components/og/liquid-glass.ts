/**
 * Orbit Glass `LiquidGlass` (fluid) geometry and layers. A droplet-shaped
 * glass surface redrawn to fit its content: corners are elliptical arcs and
 * every straight edge bulges slightly through its midpoint, so the outline
 * never kinks. Port of the design system's bundle.js; keep the two in step.
 */
export type FluidShape = 1 | 2 | 3;
export type BlobShape = "trefoil" | "pebble";
export type Shape = FluidShape | BlobShape;

const FLUID: Record<FluidShape, Array<[number, number]>> = {
  1: [[96, 80], [112, 72], [104, 80], [88, 72]],
  2: [[112, 72], [92, 80], [88, 72], [108, 80]],
  3: [[104, 76], [104, 76], [92, 76], [116, 76]],
};
const INSET = 6;
const K = 0.6;
const f = (n: number) => Math.round(n * 10) / 10;

function edge(ax: number, ay: number, bx: number, by: number, nx: number, ny: number) {
  const len = Math.hypot(bx - ax, by - ay);
  if (len < 1) return "";
  const b = Math.min(5, len * 0.012);
  const mx = (ax + bx) / 2 + nx * b;
  const my = (ay + by) / 2 + ny * b;
  const dx = (bx - ax) / 4;
  const dy = (by - ay) / 4;
  return (
    `C${f(ax + dx)} ${f(ay + dy)} ${f(mx - dx)} ${f(my - dy)} ${f(mx)} ${f(my)}` +
    `C${f(mx + dx)} ${f(my + dy)} ${f(bx - dx)} ${f(by - dy)} ${f(bx)} ${f(by)}`
  );
}

/** `shrink` moves the outline inward by that many px (corners shrink with it). */
export function fluidPath(w: number, h: number, shape: FluidShape, shrink = 0) {
  const x0 = INSET + shrink, y0 = INSET + shrink, x1 = w - INSET - shrink, y1 = h - INSET - shrink;
  const maxRx = (x1 - x0) * 0.42, maxRy = (y1 - y0) / 2;
  const [tl, tr, br, bl] = FLUID[shape].map(
    ([rx, ry]) => [Math.max(4, Math.min(rx - shrink, maxRx)), Math.max(4, Math.min(ry - shrink, maxRy))] as const,
  );
  return (
    `M${f(x0 + tl[0])} ${f(y0)}` +
    edge(x0 + tl[0], y0, x1 - tr[0], y0, 0, -1) +
    `C${f(x1 - tr[0] + K * tr[0])} ${f(y0)} ${f(x1)} ${f(y0 + tr[1] - K * tr[1])} ${f(x1)} ${f(y0 + tr[1])}` +
    edge(x1, y0 + tr[1], x1, y1 - br[1], 1, 0) +
    `C${f(x1)} ${f(y1 - br[1] + K * br[1])} ${f(x1 - br[0] + K * br[0])} ${f(y1)} ${f(x1 - br[0])} ${f(y1)}` +
    edge(x1 - br[0], y1, x0 + bl[0], y1, 0, 1) +
    `C${f(x0 + bl[0] - K * bl[0])} ${f(y1)} ${f(x0)} ${f(y1 - bl[1] + K * bl[1])} ${f(x0)} ${f(y1 - bl[1])}` +
    edge(x0, y1 - bl[1], x0, y0 + tl[1], -1, 0) +
    `C${f(x0)} ${f(y0 + tl[1] - K * tl[1])} ${f(x0 + tl[0] - K * tl[0])} ${f(y0)} ${f(x0 + tl[0])} ${f(y0)}Z`
  );
}

/**
 * Decorative blobs from the design system, drawn on a fixed canvas. `content`
 * is the safe area for text as [left, top, width, bottom] fractions of that
 * canvas. The trefoil area is wider than the bundle's (0.17, 0.25, 0.56) so a
 * few paragraphs fit, and bottom keeps text above where the right lobe ends.
 */
export const BLOBS: Record<BlobShape, { w: number; h: number; d: string; content: [number, number, number, number] }> = {
  trefoil: { w: 400, h: 360, d: "M120 38C172 18 214 44 236 76C256 102 300 84 338 100C398 126 404 232 352 266C312 294 266 270 236 286C210 300 196 346 140 346C70 346 28 300 44 246C54 210 76 200 60 168C40 128 52 54 120 38Z", content: [0.17, 0.25, 0.6, 0.34] },
  pebble: { w: 400, h: 300, d: "M70 60C120 14 230 30 300 40C372 50 396 120 388 176C380 240 330 284 240 282C168 280 120 296 70 262C20 228 22 104 70 60Z", content: [0.17, 0.3, 0.6, 0.2] },
};

/**
 * The blob path stretched to w × h in pixels. Scaling the coordinates (not the
 * SVG) keeps rim strokes and blurs the same thickness when content makes the
 * blob taller than its natural shape.
 */
export function blobPath(w: number, h: number, shape: BlobShape, flip = false, shrink = 0) {
  const b = BLOBS[shape];
  // Shrinking scales the outline about its centre so it lands `shrink` px
  // inside the original along the bounding box (close to an offset curve).
  const sx = (w - 2 * shrink) / b.w, sy = (h - 2 * shrink) / b.h;
  let n = 0;
  return b.d.replace(/-?\d+(\.\d+)?/g, (v) => {
    const x = n++ % 2 === 0;
    const c = Number(v);
    return String(f(x ? shrink + (flip ? b.w - c : c) * sx : shrink + c * sy));
  });
}

/** Safe area for text, mirrored with the shape when it is flipped. */
export function blobContent(shape: BlobShape, flip = false): [number, number, number, number] {
  const [l, t, w, b] = BLOBS[shape].content;
  return [flip ? 1 - l - w : l, t, w, b];
}

/** Extra space between the text and the safe area's edge, on every side (px). */
export const BLOB_PAD = 16;

/**
 * The glass, as SVG markup for one size. Bottom to top:
 * colored shadow; the clipped HTML body (backdrop blur, set in CSS); the rim,
 * a band `t` px wide inside the outline, washed white and tinted with accent
 * blues like light split by thick glass, then shaded like a rounded tube (a
 * lit outer lip, a darker refracting middle, a soft glow where it meets the
 * face, with no hard inner line); a sheen on the face; and a thin outer edge.
 *
 * Every ring comes from strokes of the outline itself (a stroke 2t wide
 * reaches t px inward), so the rim is exactly t px everywhere, concave waists
 * included.
 */
export function glassLayers(id: string, w: number, h: number, shape: Shape, flip = false) {
  const blob = typeof shape === "string";
  const t = blob ? Math.round(Math.min(20, Math.max(14, Math.min(w, h) * 0.045))) : 10;
  const d = blob ? blobPath(w, h, shape, flip) : fluidPath(w, h, shape);
  const u = (s: string) => `url(#${id}${s})`;
  const box = `height="${h}" viewBox="0 0 ${w} ${h}" width="${w}"`;
  const user = `gradientUnits="userSpaceOnUse"`;
  const area = `maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"`;
  const full = `<rect height="${h}" width="${w}"`;
  const ring = (width: number, color: string, extra = "") =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"${extra}/>`;
  // Colors may be theme tokens ("--accent"), so they follow light and dark.
  // A ring mask from `from` to `to` px in from the outline. Its edges are
  // blurred (soft = std deviation), so neighbouring rings blend instead of
  // meeting at a hard line; the outline itself stays crisp through the clip.
  const soft = (sd: number) =>
    `<filter height="200%" id="${id}m${sd}" width="200%" x="-50%" y="-50%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;
  const band = (name: string, from: number, to: number, sd: number) =>
    `<mask id="${id}${name}" ${area}><g clip-path="${u("o")}">${ring(2 * to, "#fff", ` filter="${u(`m${sd}`)}"`)}</g>` +
    (from > 0 ? ring(2 * from, "#000", ` filter="${u(`m${sd}`)}"`) : "") +
    `</mask>`;
  const stops = (list: Array<[number, string, number?]>) =>
    list
      .map(([o, c, a = 1]) => `<stop offset="${o}" style="stop-color:${c.startsWith("--") ? `var(${c})` : c};stop-opacity:${a}"/>`)
      .join("");
  return (
    `<svg aria-hidden="true" class="og-lg-shadow" ${box}><defs>` +
    `<filter height="180%" id="${id}sh" width="160%" x="-30%" y="-30%"><feGaussianBlur stdDeviation="${blob ? 18 : 12}"/></filter></defs>` +
    `<path class="og-lg-shadow-fill" d="${d}" filter="${u("sh")}" transform="translate(0 ${blob ? 22 : 14})"/></svg>` +
    `<div class="og-lg-body" style="clip-path:${u("c")};-webkit-clip-path:${u("c")}"></div>` +
    `<svg aria-hidden="true" class="og-lg-svg" focusable="false" ${box}><defs>` +
    `<clipPath clipPathUnits="objectBoundingBox" id="${id}c"><path d="${d}" transform="scale(${1 / w} ${1 / h})"/></clipPath>` +
    `<clipPath id="${id}o"><path d="${d}"/></clipPath>` +
    `<filter height="140%" id="${id}b1" width="140%" x="-20%" y="-20%"><feGaussianBlur stdDeviation="1"/></filter>` +
    `<filter height="140%" id="${id}b3" width="140%" x="-20%" y="-20%"><feGaussianBlur stdDeviation="3"/></filter>` +
    `<filter height="140%" id="${id}b6" width="140%" x="-20%" y="-20%"><feGaussianBlur stdDeviation="6"/></filter>` +
    // Masks: the rim band, the face inside it, and thin rings at its inner edge.
    soft(1) + soft(2) + soft(4) + soft(6) +
    `<mask id="${id}band" ${area}><g clip-path="${u("o")}">${ring(2 * t, "#fff", ` filter="${u("m4")}"`)}</g></mask>` +
    `<mask id="${id}face" ${area}><path d="${d}" fill="#fff"/>${ring(2 * t, "#000", ` filter="${u("m6")}"`)}</mask>` +
    // Rings across the rim, as [from, to] px in from the outline: the rim reads
    // as a rounded glass tube, lit at its outer lip, darker where it bends
    // light through its middle, and glowing softly where it meets the face.
    band("lip", 1.5, 4.5, 1) +
    band("mid", t * 0.3, t * 0.8, 4) +
    band("inner", t - 6, t + 2, 2) +
    band("spill", t - 2, t + 12, 6) +
    // Dispersion in the accent family: tints travel around the rim, strongest
    // at the lower left and right.
    `<linearGradient id="${id}rb" ${user} x1="0" x2="${w}" y1="${h}" y2="0">` +
    stops([[0, "--glow-3"], [0.22, "--accent", 0.85], [0.45, "--glow-1"], [0.62, "#fff"], [0.8, "--accent", 0.7], [1, "--glow-3"]]) +
    `</linearGradient>` +
    `<linearGradient id="${id}rb2" ${user} x1="${w}" x2="0" y1="${h}" y2="0">` +
    stops([[0, "--accent", 0.8], [0.35, "--glow-2"], [0.65, "--glow-3"], [1, "--accent", 0.6]]) +
    `</linearGradient>` +
    // Where the hues show: lower half and the right side; the top stays clear.
    `<linearGradient id="${id}hm" ${user} x1="0" x2="${w * 0.3}" y1="0" y2="${h}">` +
    stops([[0, "#fff", 0.15], [0.45, "#fff", 0.5], [1, "#fff", 1]]) +
    `</linearGradient>` +
    `<mask id="${id}hue" ${area}>${full} fill="${u("hm")}"/></mask>` +
    // Light comes from the top: the upper rim is bright, the lower one dimmer.
    `<linearGradient id="${id}top" ${user} x1="0" x2="0" y1="0" y2="${h}">` +
    stops([[0, "#fff", 1], [0.3, "#fff", 0.35], [0.7, "#fff", 0.1], [1, "#fff", 0.6]]) +
    `</linearGradient>` +
    `<linearGradient id="${id}streak" ${user} x1="0" x2="0" y1="0" y2="${h}">` +
    stops([[0, "#fff", 1], [0.25, "#fff", 0], [0.78, "#fff", 0], [1, "#fff", 0.95]]) +
    `</linearGradient>` +
    `<radialGradient cx="${w * 0.28}" cy="${h * 0.12}" id="${id}sheen" r="${Math.max(w, h) * 0.8}" ${user}>` +
    stops([[0, "#fff", 0.5], [0.4, "#fff", 0.12], [1, "#fff", 0]]) +
    `</radialGradient>` +
    `</defs>` +
    // Rim band
    `<g mask="${u("band")}">` +
    `${full} class="og-lg-rim-wash"/>` +
    `<g mask="${u("hue")}">` +
    ring(2 * t, u("rb"), ` class="og-lg-rim-hue" filter="${u("b6")}"`) +
    ring(t, u("rb2"), ` class="og-lg-rim-hue" filter="${u("b3")}" transform="translate(2 2.5)"`) +
    `</g>` +
    ring(t * 1.2, u("top"), ` class="og-lg-rim-light" filter="${u("b3")}"`) +
    `</g>` +
    // Tube: lit lip, refracting middle, soft inner glow spilling onto the face
    `${full} class="og-lg-mid" mask="${u("mid")}"/>` +
    `${full} class="og-lg-lip" fill="${u("streak")}" mask="${u("lip")}"/>` +
    `${full} class="og-lg-inner" mask="${u("inner")}"/>` +
    `${full} class="og-lg-spill" mask="${u("spill")}"/>` +
    // Face sheen
    `<g mask="${u("face")}"><path class="og-lg-face-sheen" d="${d}" fill="${u("sheen")}"/></g>` +
    // Outer edge: a thin accent line, brightest at the top
    ring(1.5, u("rb"), ` class="og-lg-edge-out"`) +
    `</svg>`
  );
}

/**
 * A light version of `glassLayers` for phones. The full version builds each rim
 * ring from blurred strokes inside masks, and WebKit paints every filter and
 * mask into its own offscreen bitmap at device pixel ratio: eight cards held
 * about 770MB in iOS Safari (34MB without them), enough for iOS to kill the
 * tab. This one draws the same rings as plain gradient strokes along outlines
 * shrunk to each ring's depth, clipped to the shape. No filter, mask or group
 * opacity, so nothing is painted offscreen; the price is harder ring edges.
 */
export function glassLayersLite(id: string, w: number, h: number, shape: Shape, flip = false) {
  const blob = typeof shape === "string";
  const t = blob ? Math.round(Math.min(20, Math.max(14, Math.min(w, h) * 0.045))) : 10;
  const at = (shrink: number) => (blob ? blobPath(w, h, shape, flip, shrink) : fluidPath(w, h, shape, shrink));
  const d = at(0);
  const u = (s: string) => `url(#${id}${s})`;
  const box = `height="${h}" viewBox="0 0 ${w} ${h}" width="${w}"`;
  const user = `gradientUnits="userSpaceOnUse"`;
  // A band from `from` to `to` px in from the outline: the outline shrunk to
  // the band's middle, stroked as wide as the band.
  const band = (from: number, to: number, paint: string, cls: string) =>
    `<path class="${cls}" d="${at((from + to) / 2)}" fill="none" stroke="${paint}" stroke-width="${to - from}"/>`;
  const stops = (list: Array<[number, string, number?]>) =>
    list
      .map(([o, c, a = 1]) => `<stop offset="${o}" style="stop-color:${c.startsWith("--") ? `var(${c})` : c};stop-opacity:${a}"/>`)
      .join("");
  const lift = blob ? 22 : 14;
  return (
    // Shadow: a soft radial pool under the card instead of a blurred copy of it.
    `<svg aria-hidden="true" class="og-lg-shadow" ${box}><defs>` +
    `<radialGradient cx="50%" cy="50%" id="${id}sh" r="50%">` +
    stops([[0, "--lg-shadow", 1], [0.8, "--lg-shadow", 0.7], [1, "--lg-shadow", 0]]) +
    `</radialGradient></defs>` +
    `<ellipse class="og-lgl-shadow" cx="${w / 2}" cy="${h / 2 + lift}" fill="${u("sh")}" rx="${w * 0.47}" ry="${h * 0.5}"/></svg>` +
    `<div class="og-lg-body" style="clip-path:${u("c")};-webkit-clip-path:${u("c")}"></div>` +
    `<svg aria-hidden="true" class="og-lg-svg" focusable="false" ${box}><defs>` +
    `<clipPath clipPathUnits="objectBoundingBox" id="${id}c"><path d="${d}" transform="scale(${1 / w} ${1 / h})"/></clipPath>` +
    `<clipPath id="${id}o"><path d="${d}"/></clipPath>` +
    `<linearGradient id="${id}rb" ${user} x1="0" x2="${w}" y1="${h}" y2="0">` +
    stops([[0, "--glow-3"], [0.22, "--accent", 0.85], [0.45, "--glow-1"], [0.62, "#fff"], [0.8, "--accent", 0.7], [1, "--glow-3"]]) +
    `</linearGradient>` +
    // The hues show on the lower half; the top of the rim stays clear.
    `<linearGradient id="${id}hue" ${user} x1="0" x2="${w * 0.3}" y1="0" y2="${h}">` +
    stops([[0, "--accent", 0.08], [0.45, "--glow-1", 0.45], [1, "--accent", 0.85]]) +
    `</linearGradient>` +
    `<linearGradient id="${id}top" ${user} x1="0" x2="0" y1="0" y2="${h}">` +
    stops([[0, "#fff", 1], [0.3, "#fff", 0.35], [0.7, "#fff", 0.1], [1, "#fff", 0.6]]) +
    `</linearGradient>` +
    `<linearGradient id="${id}streak" ${user} x1="0" x2="0" y1="0" y2="${h}">` +
    stops([[0, "#fff", 1], [0.25, "#fff", 0], [0.78, "#fff", 0], [1, "#fff", 0.95]]) +
    `</linearGradient>` +
    `<radialGradient cx="${w * 0.28}" cy="${h * 0.12}" id="${id}sheen" r="${Math.max(w, h) * 0.8}" ${user}>` +
    stops([[0, "#fff", 0.5], [0.4, "#fff", 0.12], [1, "#fff", 0]]) +
    `</radialGradient>` +
    `</defs>` +
    // Face sheen, inside the rim
    `<path class="og-lgl-sheen" d="${at(t)}" fill="${u("sheen")}"/>` +
    // Rim: wash, hue, top light, refracting middle, lit lip, then the glow
    // where the rim meets the face, fading out in two steps.
    `<g clip-path="${u("o")}">` +
    band(0, t, "#fff", "og-lgl-wash") +
    band(0, t, u("hue"), "og-lgl-hue") +
    band(0, t * 0.6, u("top"), "og-lgl-light") +
    band(t * 0.3, t * 0.8, "var(--lg-mid)", "og-lgl-mid") +
    band(1.5, 4.5, u("streak"), "og-lgl-lip") +
    band(t - 4, t - 1, "#fff", "og-lgl-inner") +
    band(t - 1, t + 2, "#fff", "og-lgl-inner2") +
    band(t + 2, t + 6, "#fff", "og-lgl-spill") +
    band(t + 6, t + 12, "#fff", "og-lgl-spill2") +
    `</g>` +
    // Outer edge: a thin accent line
    `<path class="og-lgl-edge" d="${d}" fill="none" stroke="${u("rb")}" stroke-width="1.5"/>` +
    `</svg>`
  );
}
