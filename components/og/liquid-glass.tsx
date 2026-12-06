"use client";

/**
 * Orbit Glass `LiquidGlass` (fluid). A droplet-shaped glass surface that is
 * redrawn to fit its content: corners are elliptical arcs and every straight
 * edge bulges slightly through its midpoint, so the outline never kinks.
 * Port of the design system's bundle.js; keep the two in step.
 */
import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

type Shape = 1 | 2 | 3;

const FLUID: Record<Shape, Array<[number, number]>> = {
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

export function fluidPath(w: number, h: number, shape: Shape) {
  const x0 = INSET, y0 = INSET, x1 = w - INSET, y1 = h - INSET;
  const maxRx = (x1 - x0) * 0.42, maxRy = (y1 - y0) / 2;
  const [tl, tr, br, bl] = FLUID[shape].map(
    ([rx, ry]) => [Math.min(rx, maxRx), Math.min(ry, maxRy)] as const,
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

function Layers({ id, d, w, h }: { id: string; d: string; w: number; h: number }) {
  const url = (s: string) => `url(#${id}${s})`;
  const sy = Math.max(18, h * 0.2);
  const ty = Math.min(16, h * 0.12);
  return (
    <svg aria-hidden="true" className="og-lg-svg" focusable="false" height={h} viewBox={`0 0 ${w} ${h}`} width={w}>
      <defs>
        <clipPath clipPathUnits="objectBoundingBox" id={`${id}c`}>
          <path d={d} transform={`scale(${1 / w} ${1 / h})`} />
        </clipPath>
        <clipPath id={`${id}u`}>
          <path d={d} />
        </clipPath>
        <filter height="140%" id={`${id}b6`} width="140%" x="-20%" y="-20%">
          <feGaussianBlur stdDeviation={5} />
        </filter>
        <filter height="140%" id={`${id}b2`} width="140%" x="-20%" y="-20%">
          <feGaussianBlur stdDeviation={2} />
        </filter>
        <linearGradient id={`${id}rim`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop className="og-lg-stop-blue" offset=".3" />
          <stop offset=".55" stopColor="#ffffff" />
          <stop className="og-lg-stop-pink" offset=".8" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <g clipPath={url("u")}>
        <path className="og-lg-rim-soft" d={d} fill="none" filter={url("b6")} strokeWidth={30} />
        <path className="og-lg-fringe-blue" d={d} fill="none" filter={url("b2")} strokeWidth={10} transform="translate(5 4)" />
        <path className="og-lg-fringe-pink" d={d} fill="none" filter={url("b2")} strokeWidth={10} transform="translate(-5 -3)" />
        <path className="og-lg-rim-core" d={d} fill="none" filter={url("b2")} strokeWidth={8} />
      </g>
      <path d={d} fill="none" stroke={url("rim")} strokeWidth={2.5} />
      <ellipse className="og-lg-spec" cx={w * 0.84} cy={sy} filter={url("b2")} rx={22} ry={7} transform={`rotate(18 ${w * 0.84} ${sy})`} />
      <ellipse className="og-lg-spec" cx={w * 0.3} cy={ty} filter={url("b2")} opacity={0.8} rx={30} ry={5} transform={`rotate(-6 ${w * 0.3} ${ty})`} />
      <ellipse className="og-lg-spec" cx={Math.min(16, w * 0.12)} cy={h * 0.66} filter={url("b2")} opacity={0.6} rx={4} ry={Math.min(26, h * 0.15)} />
    </svg>
  );
}

export type LiquidGlassProps = {
  shape?: Shape;
  padding?: "s" | "m" | "l";
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export function LiquidGlass({ shape = 1, padding = "m", as: Tag = "div", className, style, children }: LiquidGlassProps) {
  const ref = useRef<HTMLElement>(null);
  const id = `oglg${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [size, setSize] = useState<[number, number] | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const w = el.offsetWidth, h = el.offsetHeight;
      setSize((s) => (s && s[0] === w && s[1] === h ? s : [w, h]));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const d = size && size[0] > 0 && size[1] > 0 ? fluidPath(size[0], size[1], shape) : null;

  return (
    <Tag className={["og-lg", `og-pad-${padding}`, className].filter(Boolean).join(" ")} ref={ref} style={style}>
      {d && size ? (
        <>
          <svg aria-hidden="true" className="og-lg-shadow" height={size[1]} viewBox={`0 0 ${size[0]} ${size[1]}`} width={size[0]}>
            <defs>
              <filter height="160%" id={`${id}b14`} width="160%" x="-30%" y="-30%">
                <feGaussianBlur stdDeviation={14} />
              </filter>
            </defs>
            <path className="og-lg-shadow-fill" d={d} filter={`url(#${id}b14)`} transform="translate(0 18)" />
          </svg>
          <div className="og-lg-body" style={{ clipPath: `url(#${id}c)`, WebkitClipPath: `url(#${id}c)` }} />
          <Layers d={d} h={size[1]} id={id} w={size[0]} />
        </>
      ) : null}
      <div className="og-lg-flow">{children}</div>
    </Tag>
  );
}
