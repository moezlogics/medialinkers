import { COLORS, SHAPES, type ColorName, type ShapeName } from "./geometry";
import { THEMES, type ShapeTheme } from "./themes";
import { cn } from "@/lib/utils";

export type ShapesVariant = "hero" | "page" | "dark" | "corner" | "orbit" | "section";

type Item = {
  /** Shape slot in the theme (or a fixed shape name) */
  s?: number | ShapeName;
  /** Colour slot in the theme */
  c?: number;
  kind?: "outline" | "dots";
  /** Desktop centre, % of the section */
  x: number;
  y: number;
  /** Desktop size in px at a 1440px wide screen (scales down with the screen), or any CSS length */
  size: number | string;
  r?: number;
  /** Phone position and size [x %, y %, px]; items without it are hidden on phones */
  m?: [number, number, number];
  /** Scroll parallax distance in px */
  depth?: number;
};

/*
 * Compositions. Shapes sit in the margins and half off the edges, overlapping like a
 * Pixel wallpaper, so they frame the content instead of covering it.
 */
const LAYOUTS: Record<Exclude<ShapesVariant, "section">, Item[]> = {
  hero: [
    { s: 0, c: 0, x: 7, y: 30, size: 160, m: [99, 36, 96], depth: 40 },
    { s: "circle", c: 5, x: 12.6, y: 43, size: 62, m: [3, 47, 34], depth: 70 },
    { s: 1, c: 1, x: 4.5, y: 84, size: 190, r: 24, m: [-2, 60, 118], depth: 30 },
    { kind: "dots", x: 13.5, y: 69, size: 92 },
    { s: 2, c: 2, x: 92.5, y: 24, size: 184, r: -38, m: [102, 79, 104], depth: 50 },
    { s: 3, c: 3, x: 86, y: 63, size: 96, r: 14, depth: 80 },
    { s: 4, c: 4, x: 96.5, y: 87, size: 172, r: 10, depth: 30 },
    { kind: "outline", s: "circle", c: 0, x: 98, y: 47, size: 70 },
  ],
  page: [
    { s: 0, c: 0, x: 85, y: 42, size: 240, m: [101, 20, 118], depth: 40 },
    { s: 1, c: 1, x: 71, y: 86, size: 124, r: -12, depth: 60 },
    { s: 3, c: 2, x: 95.5, y: 88, size: 84, r: 18, m: [96, 92, 46], depth: 70 },
    { kind: "outline", s: "circle", c: 3, x: 69, y: 17, size: 58 },
    { kind: "dots", x: 94, y: 13, size: 84 },
  ],
  dark: [
    { s: 0, c: 0, x: 88, y: 30, size: 200, m: [100, 10, 100], depth: 40 },
    { s: 1, c: 1, x: 74, y: 84, size: 130, r: 160, depth: 60 },
    { s: 2, c: 2, x: 97, y: 80, size: 124, r: 56, m: [101, 93, 70], depth: 50 },
    { kind: "dots", x: 70, y: 20, size: 72 },
  ],
  corner: [
    { s: 0, c: 0, x: 97, y: 8, size: 124, m: [101, 4, 66], depth: 40 },
    { s: 1, c: 1, x: 3, y: 94, size: 92, r: 30, depth: 50 },
    { kind: "dots", x: 8.5, y: 84, size: 60 },
  ],
  orbit: [
    { kind: "outline", s: "circle", c: 3, x: 50, y: 50, size: "88%" },
    { s: 0, c: 0, x: 84, y: 15, size: "27%", m: [84, 15, 0] },
    { s: 1, c: 1, x: 12, y: 82, size: "22%", r: 20, m: [12, 82, 0] },
    { s: 3, c: 2, x: 93, y: 74, size: "15%", r: -12, m: [93, 74, 0] },
    { kind: "dots", x: 16, y: 18, size: "16%", m: [16, 18, 0] },
  ],
};

/** Small accents for ordinary sections; `seed` picks one so neighbouring sections differ. */
const SECTION_LAYOUTS: Item[][] = [
  [
    { s: 0, c: 0, x: 98, y: 16, size: 112, m: [104, 6, 58], depth: 50 },
    { kind: "outline", s: "circle", c: 1, x: 2, y: 80, size: 72 },
    { kind: "dots", x: 5.5, y: 76, size: 62 },
  ],
  [
    { s: 1, c: 1, x: 1, y: 30, size: 124, r: 90, m: [-4, 6, 58], depth: 50 },
    { s: "circle", c: 2, x: 97.5, y: 78, size: 56, depth: 70 },
  ],
  [
    { s: 2, c: 2, x: 97, y: 26, size: 136, r: -50, m: [104, 6, 64], depth: 50 },
    { s: 3, c: 3, x: 3, y: 78, size: 62, r: 12, depth: 70 },
    { kind: "dots", x: 95, y: 80, size: 64 },
  ],
  [
    { s: 4, c: 4, x: 2, y: 18, size: 104, m: [-5, 6, 56], depth: 50 },
    { kind: "outline", s: 3, c: 0, x: 98, y: 72, size: 80 },
  ],
  [
    { s: 5, c: 1, x: 98, y: 78, size: 104, r: -8, m: [105, 92, 58], depth: 50 },
    { s: 6, c: 0, x: 3, y: 20, size: 60, r: 10, depth: 70 },
  ],
];

const px = (n: number) => `${n}px`;
/** Desktop size: true size at 1440px, scales with the screen, never below 60%. */
const dsize = (size: number | string) => (typeof size === "string" ? size : `clamp(${px(Math.round(size * 0.6))}, ${(size / 14.4).toFixed(2)}vw, ${px(size)})`);

/**
 * Decorative silver shapes in the style of Pixel wallpapers for the section it is placed in.
 * Pure SVG + CSS (no JavaScript): the parent needs `relative isolate`.
 */
export default function PixelShapes({
  variant = "section",
  theme = "default",
  seed = 0,
  dark: onDark = false,
  className,
}: {
  variant?: ShapesVariant;
  theme?: ShapeTheme;
  seed?: number;
  /** Section has a dark background */
  dark?: boolean;
  className?: string;
}) {
  const t = THEMES[theme] || THEMES.default;
  const dark = variant === "dark" || onDark;
  const items = variant === "section" ? SECTION_LAYOUTS[Math.abs(seed) % SECTION_LAYOUTS.length] : LAYOUTS[variant];

  return (
    <div aria-hidden="true" className={cn("px-wrap", variant === "hero" ? "px-hero" : "px-scroll", variant === "orbit" && "px-open", dark && "px-dark", className)}>
      {items.map((it, i) => {
        const shape: ShapeName = typeof it.s === "string" ? it.s : t.shapes[(it.s ?? 0) % t.shapes.length];
        const pick: ColorName = t.colors[(it.c ?? 0) % t.colors.length];
        const color: ColorName = dark && pick === "steel" ? "silver" : pick;
        const ds = dsize(it.size);
        const style = {
          "--dx": `${it.x}%`,
          "--dy": `${it.y}%`,
          "--ds": ds,
          "--x": `${it.m ? it.m[0] : it.x}%`,
          "--y": `${it.m ? it.m[1] : it.y}%`,
          "--s": it.m && it.m[2] ? px(it.m[2]) : ds,
          "--py": px(it.depth ?? 20),
          "--in": `${120 + i * 90}ms`,
        } as React.CSSProperties;
        const motion = {
          "--r": `${it.r ?? 0}deg`,
          "--t": `${20 + ((i * 5 + seed * 3) % 11)}s`,
          "--dl": `-${((i * 3.7 + seed * 2) % 20).toFixed(1)}s`,
          "--fx": px(i % 2 ? -16 : 18),
          "--fy": px(i % 3 ? -22 : 20),
          "--fr": `${i % 2 ? 12 : -14}deg`,
        } as React.CSSProperties;
        // Outline strokes stay about 2px whatever the size
        const strokeW = typeof it.size === "number" ? Math.max(1.4, 240 / it.size) : 1.4;
        return (
          <div key={i} className={cn("px-item", !it.m && "max-md:hidden")} style={style}>
            <div className={cn("px-float", it.kind === "outline" && "px-slow")} style={motion}>
              <svg viewBox="0 0 100 100" className={cn("px-svg", it.kind && "px-flat")}>
                {it.kind === "dots" ? (
                  <use href="#px-dots" className={dark ? "fill-white/25" : "fill-ink/20"} />
                ) : it.kind === "outline" ? (
                  <use href={`#px-${shape}`} fill="none" stroke={dark ? "#d9dce1" : "#9ea3ac"} strokeOpacity={dark ? 0.5 : 0.7} strokeWidth={strokeW} />
                ) : (
                  <>
                    {/* Pearl body, soft shading towards the bottom edge and a glossy highlight: reads as a 3D pillow shape */}
                    <use href={`#px-${shape}`} fill={`url(#pxg-${color})`} />
                    <use href={`#px-${shape}`} fill="url(#pxg-shade)" />
                    <use href={`#px-${shape}`} fill="url(#pxg-shine)" />
                    <use href={`#px-${shape}`} fill="none" stroke="url(#pxg-rim)" strokeWidth={2.2} />
                  </>
                )}
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Shape outlines and colour gradients, defined once per page and reused by every PixelShapes. */
export function PixelDefs() {
  const dots: string[] = [];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) dots.push(`M${14 + x * 24} ${14 + y * 24}m-4.5 0a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0`);
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        {(Object.keys(COLORS) as ColorName[]).map((c) => (
          <linearGradient key={c} id={`pxg-${c}`} x1="0.1" y1="0" x2="0.9" y2="1">
            {COLORS[c].map(([o, col]) => <stop key={o} offset={o} stopColor={col} />)}
          </linearGradient>
        ))}
        {(Object.keys(SHAPES) as ShapeName[]).map((s) => (
          <path key={s} id={`px-${s}`} d={SHAPES[s]} fillRule={s === "ring" ? "evenodd" : undefined} />
        ))}
        <radialGradient id="pxg-shine" cx="0.32" cy="0.26" r="0.55">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pxg-shade" x1="0.3" y1="0.2" x2="0.75" y2="1">
          <stop offset="0.45" stopColor="#3b3f47" stopOpacity="0" />
          <stop offset="1" stopColor="#3b3f47" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id="pxg-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.35" />
        </linearGradient>
        <path id="px-dots" d={dots.join("")} />
      </defs>
    </svg>
  );
}
