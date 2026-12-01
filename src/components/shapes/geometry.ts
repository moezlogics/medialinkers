/**
 * Shape outlines in the spirit of Pixel / Material You wallpapers: soft cookies, clovers,
 * bursts, half circles, pills, arches and rounded polygons. Every outline is drawn in a
 * 100 × 100 box centred on (50, 50) and generated once on the server.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;
const C = 50;

/** Closed path from a polar radius function r(θ) (radius in box units). */
function polar(fn: (a: number) => number, steps = 120) {
  let d = "";
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2 - Math.PI / 2;
    const r = fn(a);
    d += `${i ? "L" : "M"}${r1(C + r * Math.cos(a))} ${r1(C + r * Math.sin(a))}`;
  }
  return d + "Z";
}

/** Polygon with every corner rounded by a quadratic curve (t = share of each edge used). */
function roundedPolygon(pts: [number, number][], t = 0.3) {
  const n = pts.length;
  const lerp = (a: [number, number], b: [number, number], k: number) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  let d = "";
  for (let i = 0; i < n; i++) {
    const p = pts[(i - 1 + n) % n];
    const v = pts[i];
    const nx = pts[(i + 1) % n];
    const a = lerp(v, p, t);
    const b = lerp(v, nx, t);
    d += `${i ? "L" : "M"}${r1(a[0])} ${r1(a[1])}Q${r1(v[0])} ${r1(v[1])} ${r1(b[0])} ${r1(b[1])}`;
  }
  return d + "Z";
}

function regular(n: number, r: number, rot = -Math.PI / 2, sy = 1, dy = 0): [number, number][] {
  return Array.from({ length: n }, (_, i) => {
    const a = rot + (i / n) * Math.PI * 2;
    return [C + r * Math.cos(a), C + dy + r * Math.sin(a) * sy] as [number, number];
  });
}

/** Scalloped "cookie": n soft bumps around a circle. */
const cookie = (n: number, amp: number, R = 46) => polar((a) => R * (1 - amp + amp * Math.cos(n * a)));
/** Lobed shapes (clover / flower / burst): deeper, rounder lobes. */
const lobes = (n: number, inner: number, pow: number, R = 47) =>
  polar((a) => R * (inner + (1 - inner) * Math.pow((1 + Math.cos(n * a)) / 2, pow)), 180);

export const SHAPES = {
  circle: "M50 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92Z",
  oval: "M50 18c25.4 0 46 14.3 46 32S75.4 82 50 82S4 67.7 4 50s20.6-32 46-32Z",
  half: "M6 66c0-24.3 19.7-44 44-44s44 19.7 44 44q0 8-8 8H14q-8 0-8-8Z",
  quarter: "M10 24Q10 10 24 10A76 76 0 0 1 90 76Q90 90 76 90H24Q10 90 10 76Z",
  pill: "M30 28h40a22 22 0 0 1 0 44H30a22 22 0 0 1 0-44Z",
  arch: "M10 84V50a40 40 0 0 1 80 0v34q0 8-8 8H18q-8 0-8-8Z",
  squircle: polar((a) => {
    const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
    return 45 / Math.pow(Math.pow(c, 4) + Math.pow(s, 4), 0.25);
  }),
  cookie4: cookie(4, 0.11),
  cookie6: cookie(6, 0.085),
  cookie9: cookie(9, 0.065),
  cookie12: cookie(12, 0.05),
  clover4: lobes(4, 0.6, 0.9),
  clover8: lobes(8, 0.72, 1.1),
  sunny: cookie(8, 0.1),
  burst: lobes(12, 0.74, 2),
  flower: lobes(8, 0.58, 1.5),
  sparkle: polar((a) => 47 * (0.34 + 0.66 * Math.pow(Math.abs(Math.cos(2 * a)), 3)), 180),
  triangle: roundedPolygon(regular(3, 50, -Math.PI / 2, 1, 8), 0.32),
  pentagon: roundedPolygon(regular(5, 47, -Math.PI / 2, 1, 2), 0.3),
  diamond: roundedPolygon(regular(4, 48, -Math.PI / 2, 1), 0.28),
  slanted: roundedPolygon([[22, 14], [92, 14], [78, 86], [8, 86]], 0.22),
  heart: "M50 88C24 70 6 54 8 34C10 16 30 8 44 20L50 26L56 20C70 8 90 16 92 34C94 54 76 70 50 88Z",
  ring: "M50 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92ZM50 30a20 20 0 1 0 0 40a20 20 0 1 0 0-40Z",
} as const;

export type ShapeName = keyof typeof SHAPES;

/**
 * Silver finishes: gradient stops [offset, colour] from the lit edge to the shaded edge,
 * with a soft reflected light at the end so every shape reads as brushed metal / pearl.
 */
export const COLORS = {
  pearl: [[0, "#ffffff"], [0.5, "#eeeeec"], [0.82, "#cfcfcb"], [1, "#e4e4e1"]],
  silver: [[0, "#fbfbfc"], [0.45, "#dfe1e5"], [0.8, "#b3b7be"], [1, "#d3d6db"]],
  platinum: [[0, "#f7f6f3"], [0.5, "#dddbd5"], [0.82, "#b9b6ae"], [1, "#d6d4cf"]],
  chrome: [[0, "#f1f3f6"], [0.4, "#c9cdd4"], [0.78, "#959ba5"], [1, "#c2c6cd"]],
  steel: [[0, "#d9dce1"], [0.45, "#a9aeb7"], [0.8, "#767c87"], [1, "#9ea3ac"]],
} as const satisfies Record<string, readonly (readonly [number, string])[]>;

export type ColorName = keyof typeof COLORS;
