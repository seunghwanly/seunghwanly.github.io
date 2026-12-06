"use client";

/**
 * Orbit Glass `GlassSheet`: a large sheet of clear glass in the spirit of
 * Apple's Liquid Glass. Mostly transparent; what sits behind is blurred just
 * enough to read over, and bent near the edges as if seen through a thick
 * lens. A thin specular rim catches light from the top left.
 *
 * The lens is an SVG displacement filter used in `backdrop-filter`, which only
 * Chromium renders. Other browsers get the same sheet without the bending.
 */
import { type ElementType, type ReactNode, useId, useLayoutEffect, useRef, useState } from "react";

const BAND = 30; // px from the edge where the glass bends what is behind it
const RADIUS = 44;
const SCALE = 0.5; // the map is drawn at half size and stretched

/** Displacement map: R/G = how far to sample inward, strongest at the rim. */
function lensMap(w: number, h: number) {
  const cw = Math.max(2, Math.round(w * SCALE)), ch = Math.max(2, Math.round(h * SCALE));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(cw, ch);
  const r = RADIUS * SCALE, band = BAND * SCALE;
  for (let py = 0; py < ch; py++) {
    for (let px = 0; px < cw; px++) {
      // Distance to the rounded-rect edge, and the inward direction.
      const qx = Math.max(r - px, px - (cw - 1 - r), 0);
      const qy = Math.max(r - py, py - (ch - 1 - r), 0);
      let dist: number, nx: number, ny: number;
      if (qx > 0 && qy > 0) {
        const len = Math.hypot(qx, qy);
        dist = r - len;
        nx = (px < cw / 2 ? 1 : -1) * (qx / len);
        ny = (py < ch / 2 ? 1 : -1) * (qy / len);
      } else {
        const dl = px, dr = cw - 1 - px, dt = py, db = ch - 1 - py;
        dist = Math.min(dl, dr, dt, db);
        nx = dist === dl ? 1 : dist === dr ? -1 : 0;
        ny = nx !== 0 ? 0 : dist === dt ? 1 : -1;
      }
      const m = dist < band ? (1 - Math.max(0, dist) / band) ** 2 : 0;
      const i = (py * cw + px) * 4;
      img.data[i] = 128 + nx * m * 127;
      img.data[i + 1] = 128 + ny * m * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

// Safari parses url() in backdrop-filter but does not draw it, so test for Chromium too.
const lensSupported = () => /Chrome\//.test(navigator.userAgent) && CSS.supports("backdrop-filter", "url(#a)");

export type GlassSheetProps = {
  as?: ElementType;
  className?: string;
  children?: ReactNode;
};

export function GlassSheet({ as: Tag = "div", className, children }: GlassSheetProps) {
  const ref = useRef<HTMLElement>(null);
  const id = `ogls${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [lens, setLens] = useState<{ map: string; w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !lensSupported()) return;
    let last = "";
    const draw = () => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const key = `${w}x${h}`;
      if (!w || !h || key === last) return;
      last = key;
      const map = lensMap(w, h);
      if (map) setLens({ map, w, h });
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <Tag
      className={["og-sheet", lens && "og-sheet-lens", className].filter(Boolean).join(" ")}
      ref={ref}
      style={lens ? { backdropFilter: `blur(16px) saturate(1.8) url(#${id})` } : undefined}
    >
      {lens ? (
        <svg aria-hidden="true" className="og-sheet-defs" focusable="false" height="0" width="0">
          <filter colorInterpolationFilters="sRGB" height={lens.h} id={id} width={lens.w} x="0" y="0" filterUnits="userSpaceOnUse">
            <feImage height={lens.h} href={lens.map} preserveAspectRatio="none" result="map" width={lens.w} x="0" y="0" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={BAND * 1.4} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      ) : null}
      <div className="og-sheet-content">{children}</div>
    </Tag>
  );
}
