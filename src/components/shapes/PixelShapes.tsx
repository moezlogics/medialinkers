import type { ShapeName } from "./geometry";
import { THEMES, type ShapeTheme } from "./themes";
import { cn } from "@/lib/utils";

type Item = {
  /** Shape slot in the theme (or a fixed shape) */
  s?: number | ShapeName;
  kind?: "outline" | "dots" | "sculpture";
  /** Which little scene of solids, for kind "sculpture" */
  scene?: Scene;
  /** Desktop centre, % of the section */
  x: number;
  y: number;
  /** Desktop size in px at a 1440px wide screen (scales down with the screen) */
  size: number;
  r?: number;
  /** Phone position and size [x %, y %, px]; items without it are hidden on phones */
  m?: [number, number, number];
  /** Scroll parallax distance in px */
  depth?: number;
};

type Scene = "balance" | "stack" | "ringToss" | "orbit" | "lean";

/**
 * Small accents for ordinary sections, in the margins; `seed` picks one so neighbouring
 * sections differ. Each has a little "sculpture" of solids that plays on its own
 * (a ball balancing on a pedestal, a ring tossed over a cone…) plus a single solid.
 */
const SECTION_LAYOUTS: Item[][] = [
  [
    { kind: "sculpture", scene: "balance", x: 95.6, y: 15, size: 122, depth: 40 },
    { s: 0, x: 3, y: 74, size: 64, m: [104, 6, 54], depth: 70 },
    { kind: "dots", x: 6, y: 62, size: 60 },
  ],
  [
    { kind: "sculpture", scene: "ringToss", x: 4.4, y: 18, size: 122, depth: 40 },
    { s: 1, x: 97.5, y: 76, size: 62, m: [-4, 6, 52], depth: 70 },
  ],
  [
    { kind: "sculpture", scene: "stack", x: 95.6, y: 16, size: 122, depth: 40 },
    { s: 2, x: 3, y: 74, size: 72, r: -20, m: [104, 6, 56], depth: 70 },
    { kind: "outline", x: 96, y: 78, size: 70 },
  ],
  [
    { kind: "sculpture", scene: "orbit", x: 4.4, y: 16, size: 122, depth: 40 },
    { s: 4, x: 97, y: 74, size: 70, m: [-5, 6, 52], depth: 70 },
    { kind: "dots", x: 94, y: 78, size: 60 },
  ],
  [
    { kind: "sculpture", scene: "lean", x: 95.6, y: 17, size: 122, depth: 40 },
    { s: 5, x: 3, y: 76, size: 70, m: [105, 92, 54], depth: 70 },
  ],
];

/** One little scene of solids; the moving parts are animated in CSS (globals.css, .pxa-*). */
function Sculpture({ scene }: { scene: Scene }) {
  const part = (shape: ShapeName, x: number, y: number, s: number, cls?: string, rot = 0) => (
    <g className={cls}>
      <use href={`#px3-${shape}`} transform={`translate(${x} ${y}) scale(${s})${rot ? ` rotate(${rot} 50 50)` : ""}`} />
    </g>
  );
  const shadow = (cx: number, cy: number, rx: number, cls?: string) => <ellipse className={cls} cx={cx} cy={cy} rx={rx} ry={rx * 0.22} fill="#0b0b0f" fillOpacity="0.1" />;
  switch (scene) {
    case "balance":
      // A ball gently bouncing on top of a pedestal
      return (
        <>
          {shadow(50, 96, 26)}
          {part("cylinder", 24, 44, 0.52)}
          {shadow(50, 59, 12, "pxa-shadow")}
          {part("sphere", 33, 18, 0.34, "pxa-bob")}
        </>
      );
    case "stack":
      // Two cubes stacked, the top one wobbling, a small ball resting beside them
      return (
        <>
          {shadow(48, 96, 30)}
          {part("cube", 16, 46, 0.56)}
          {part("cube", 30, 16, 0.38, "pxa-wobble")}
          {part("sphere", 72, 78, 0.2)}
        </>
      );
    case "ringToss":
      // A ring floating up and down around a cone
      return (
        <>
          {shadow(50, 96, 28)}
          {part("cone", 20, 30, 0.6)}
          {part("torus", 22, 52, 0.56, "pxa-ring")}
        </>
      );
    case "orbit":
      // A small ball circling a bigger one
      return (
        <>
          <ellipse cx="50" cy="52" rx="44" ry="13" fill="none" stroke="#9ea3ac" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="2 3" transform="rotate(-14 50 52)" />
          {part("sphere", 26, 28, 0.48)}
          {part("sphere", 44, 46, 0.14, "pxa-orbit")}
        </>
      );
    case "lean":
    default:
      // A capsule leaning against a cube, swaying a little
      return (
        <>
          {shadow(52, 96, 32)}
          {part("cube", 40, 46, 0.5)}
          {part("capsule", 2, 34, 0.6, "pxa-lean", 28)}
        </>
      );
  }
}

const px = (n: number) => `${n}px`;
/** Desktop size: true size at 1440px, scales with the screen, never below 60%. */
const dsize = (size: number) => `clamp(${px(Math.round(size * 0.6))}, ${(size / 14.4).toFixed(2)}vw, ${px(size)})`;

/**
 * Small silver solids (sphere, cube, cone…) floating in the margins of a section.
 * Pure SVG + CSS (no JavaScript), drawn instantly with the page: the parent needs `relative isolate`.
 */
export default function PixelShapes({
  theme = "default",
  seed = 0,
  dark = false,
  className,
}: {
  theme?: ShapeTheme;
  seed?: number;
  /** Section has a dark background */
  dark?: boolean;
  className?: string;
}) {
  const t = THEMES[theme] || THEMES.default;
  const items = SECTION_LAYOUTS[Math.abs(seed) % SECTION_LAYOUTS.length];

  return (
    <div aria-hidden="true" className={cn("px-wrap px-scroll", dark && "px-dark", className)}>
      {items.map((it, i) => {
        const shape: ShapeName = typeof it.s === "string" ? it.s : t.shapes[(it.s ?? 0) % t.shapes.length];
        const ds = dsize(it.size);
        const style = {
          "--dx": `${it.x}%`,
          "--dy": `${it.y}%`,
          "--ds": ds,
          "--x": `${it.m ? it.m[0] : it.x}%`,
          "--y": `${it.m ? it.m[1] : it.y}%`,
          "--s": it.m ? px(it.m[2]) : ds,
          "--py": px(it.depth ?? 20),
        } as React.CSSProperties;
        const motion = {
          "--r": `${it.r ?? 0}deg`,
          "--t": `${20 + ((i * 5 + seed * 3) % 11)}s`,
          "--dl": `-${((i * 3.7 + seed * 2) % 20).toFixed(1)}s`,
          "--fx": px(i % 2 ? -14 : 16),
          "--fy": px(i % 3 ? -20 : 18),
          "--fr": `${i % 2 ? 10 : -12}deg`,
        } as React.CSSProperties;
        return (
          <div key={i} className={cn("px-item", !it.m && "max-md:hidden")} style={style}>
            <div className={cn("px-float", (it.kind === "outline" || it.kind === "sculpture") && "px-slow")} style={motion}>
              <svg viewBox="0 0 100 100" className={cn("px-svg", it.kind && "px-flat")}>
                {it.kind === "dots" ? (
                  <use href="#px-dots" className={dark ? "fill-white/25" : "fill-ink/20"} />
                ) : it.kind === "sculpture" ? (
                  <Sculpture scene={it.scene || "balance"} />
                ) : it.kind === "outline" ? (
                  <circle cx="50" cy="50" r="46" fill="none" stroke={dark ? "#d9dce1" : "#9ea3ac"} strokeOpacity={dark ? 0.5 : 0.7} strokeWidth={Math.max(1.4, 240 / it.size)} />
                ) : (
                  <use href={`#px3-${shape}`} />
                )}
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** The silver solids and their gradients, defined once per page and reused by every PixelShapes. */
export function PixelDefs() {
  const dots: string[] = [];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) dots.push(`M${14 + x * 24} ${14 + y * 24}m-4.5 0a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0`);
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        {/* Lit from the top left: bright highlight, satin body, darker edge with a little reflected light */}
        <radialGradient id="pxs-ball" cx="0.36" cy="0.3" r="0.72">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#eceef0" />
          <stop offset="0.72" stopColor="#b6bac1" />
          <stop offset="0.9" stopColor="#9a9fa8" />
          <stop offset="1" stopColor="#c6c9ce" />
        </radialGradient>
        <linearGradient id="pxs-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a5aab2" />
          <stop offset="0.28" stopColor="#f5f6f7" />
          <stop offset="0.55" stopColor="#d2d5d9" />
          <stop offset="0.88" stopColor="#979da6" />
          <stop offset="1" stopColor="#c1c4c9" />
        </linearGradient>
        <linearGradient id="pxs-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dcdfe3" />
        </linearGradient>
        <linearGradient id="pxs-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4e6e9" />
          <stop offset="1" stopColor="#b7bbc2" />
        </linearGradient>
        <linearGradient id="pxs-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bcc0c7" />
          <stop offset="1" stopColor="#8e939c" />
        </linearGradient>
        <linearGradient id="pxs-ring" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f8f9" />
          <stop offset="0.45" stopColor="#cfd2d6" />
          <stop offset="0.8" stopColor="#959ba4" />
          <stop offset="1" stopColor="#c4c7cc" />
        </linearGradient>
        <linearGradient id="pxs-pill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.4" stopColor="#dadde1" />
          <stop offset="0.85" stopColor="#a1a6ae" />
          <stop offset="1" stopColor="#c5c8cd" />
        </linearGradient>

        <g id="px3-sphere">
          <circle cx="50" cy="50" r="44" fill="url(#pxs-ball)" />
        </g>
        <g id="px3-cube" strokeLinejoin="round" strokeWidth="2.5">
          <path d="M50 10L86 30L50 50L14 30Z" fill="url(#pxs-top)" stroke="#f3f4f6" />
          <path d="M14 30L50 50V92L14 72Z" fill="url(#pxs-left)" stroke="#d3d6da" />
          <path d="M50 50L86 30V72L50 92Z" fill="url(#pxs-right)" stroke="#a9aeb6" />
        </g>
        <g id="px3-cone">
          <path d="M50 8L86 76A36 12 0 0 1 14 76Z" fill="url(#pxs-side)" />
        </g>
        <g id="px3-cylinder">
          <path d="M14 26V76A36 12 0 0 0 86 76V26Z" fill="url(#pxs-side)" />
          <ellipse cx="50" cy="26" rx="36" ry="12" fill="url(#pxs-top)" />
        </g>
        <g id="px3-torus">
          <path d="M50 24C75 24 94 35 94 50S75 76 50 76S6 65 6 50S25 24 50 24ZM50 42C40 42 32 45 32 49S40 56 50 56S68 53 68 49S60 42 50 42Z" fillRule="evenodd" fill="url(#pxs-ring)" />
          <path d="M32 49C32 45 40 42 50 42S68 45 68 49" fill="none" stroke="#8e939c" strokeOpacity="0.55" strokeWidth="2" />
        </g>
        <g id="px3-capsule">
          <rect x="8" y="32" width="84" height="36" rx="18" fill="url(#pxs-pill)" transform="rotate(-30 50 50)" />
        </g>
        <g id="px3-pyramid" strokeLinejoin="round" strokeWidth="2">
          <path d="M50 8L12 78L50 92Z" fill="url(#pxs-left)" stroke="#dfe1e4" />
          <path d="M50 8L50 92L88 78Z" fill="url(#pxs-right)" stroke="#a9aeb6" />
        </g>
        <g id="px3-dome">
          <path d="M8 64A42 42 0 0 1 92 64A42 12 0 0 1 8 64Z" fill="url(#pxs-ball)" />
        </g>
        <path id="px-dots" d={dots.join("")} />
      </defs>
    </svg>
  );
}
